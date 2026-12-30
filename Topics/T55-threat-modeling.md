# T55 — Threat modeling and security review

This topic is about **drawing trust boundaries before go-live**. The decision it trains is: which flows cross a boundary, what evidence the security reviewer needs, and what would change a go or a no-go on the review.

Read [How to use this library](00-how-to-use.md) if this is your first topic. Prerequisites are named in section 4.

## 1. What this topic is, and the decision it trains

**Threat modeling** names assets, trust boundaries, data flows, and abuse cases. A **trust boundary** is a line across which trust changes: user to application, application to model, private zone to public model, runtime to partner, operator to production. A **data-flow diagram** shows where data moves and where it is stored. An **abuse case** is a way the path could be misused, written as a defensive scenario the controls must stop. A **security review** asks for evidence, not a slogan. Security starts at design.

The decision this topic trains has four parts.

1. **What to do.** Draw boundaries at design. Name assets and flows. Recheck on every build loop. Prepare an evidence pack: diagram, flows, controls, residual risk, approver. Approve before go-live. Escalate what is outside personal authority. Change the design when the reviewer requires a control the first design skipped.
2. **What to refuse.** Review after go-live as the first review. No diagram. Assertion without evidence. A slogan that "the model is safe." A public model for private files. A late review treated as a delayed inconvenience rather than an open gate. Attack recipes in the pack.
3. **What evidence would change the decision.** A diagram that shows the public-model boundary. A flow list that includes logs, embeddings, backups, and vendor telemetry. A grant listing. A deletion test. A probe that reports the hash. A written residual risk the approver accepts. A control the reviewer required, now present in the design.
4. **What weak work looks like.** Go-live first, review later. A architecture slide with no boundary. "We use encryption" as the whole pack. A reviewer question answered with a hope.

[T53](T53-ai-security.md) named untrusted inputs and controls outside the model. [T43](T43-hybrid-environments.md) named zones and copies. This topic asks the reviewer-facing question: which flows cross a boundary, and what evidence shows the controls hold.

## 2. Why an FDE needs it

The FDE sits across from the client's security team. A late review is a delayed gate. A design that skipped identity, secrets, logs, residency, deletion, or incident path will meet those questions at the worst time: the week of go-live, when changing the design is expensive.

Security starts at design because boundaries are cheaper to draw before the copies exist. Once applicant files have been embedded in a public region, the residency defect is already a fact. Once a shared admin identity has been issued, the grant is already wide. Once logs have retained letters, the store map already has a second copy.

OWASP threat-modeling guidance treats the practice as a structured way to find what can go wrong and what to do about it. See https://owasp.org/www-community/Threat_Modeling. NIST AI RMF treats mapping, measuring, managing, and governing as functions. See https://www.nist.gov/itl/ai-risk-management-framework. The FDE uses those as background. The client's reviewer and the client's standard remain in force.

Week 1 asks for a design note. Week 4 asks for a review before go-live. The day's chapters carry that day's procedure. This topic carries the transferable threat-modeling and review decision. It stays defensive. It does not teach payloads, obfuscation, or bypass methods.

## 3. Learning objectives

After this topic you should be able to do the following.

1. Define threat modeling, asset, trust boundary, data flow, abuse case, evidence pack, and residual risk, and state which flows cross a boundary, what the reviewer needs, and what evidence would change a go.
2. Draw trust boundaries at design, including zone, identity, model, partner, and operator paths.
3. Name data flows and stores, including secondary copies.
4. Use STRIDE as a prompt list, not as a ritual.
5. Prepare CISO questions: identity, secrets, logs, residency, deletion, incident.
6. Assemble an evidence pack: diagram, flows, controls, residual risk, approver.
7. Recheck the model on every build loop when a flow, tool, or zone changes.
8. Escalate what is outside personal authority.
9. Change the design when the reviewer requires a skipped control.
10. Refuse go-live while the review gate is open.

## 4. Prerequisites

Read these topics first.

- [T53 — Application and AI security](T53-ai-security.md). Untrusted inputs, controls outside the model, guardrail note. The review pack includes that note. This topic does not add attack recipes.
- [T43 — Hybrid, private, and restricted environments](T43-hybrid-environments.md). Zones and copies. A boundary the zone map already drew belongs on the threat model.

Helpful neighbors: [T11](T11-cloud-containers-cicd.md) for identity and secrets; [T42](T42-identity-sso.md) for sign-in; [T48](T48-deployment-release.md) for hash and probe; [T49](T49-observability.md) for logs; [T52](T52-incidents-runbooks.md) for incident path; [T54](T54-privacy-deletion.md) for deletion and DPIA; [T56](T56-responsible-ai.md) for accountability; [T57](T57-regulation-sign-off.md) for approvers; [T58](T58-architecture-decisions.md) for design notes.

Course lookup is in section 14. The lab carries its own procedure. This topic teaches the transferable decision.

## 5. Mental model

Hold nine objects. They answer different questions.

The **asset** is what the client must protect: applicant files, payment rights, scarce slots, secrets, the register, the reputation of a true status reply.

The **actor** is who can act: applicant, clerk, operator, pipeline, runtime, partner, vendor model, attacker as a category. The FDE names actors without writing attack procedures.

The **trust boundary** is where trust changes. Crossing it requires a control: authentication, authorization, schema, zone rule, human wait.

The **data flow** is a named movement: applicant letter to private runtime, public leaflet to public model, log line to log store, embedding to index, backup to backup store.

The **store** is a resting place. Secondary stores count. [T54](T54-privacy-deletion.md) maps them for deletion. The threat model maps them for exposure.

The **abuse case** is a defensive scenario: a letter tries to become a write; a retrieved span tries to become an operator command; a log tries to become a second copy; a lookalike hash tries to serve. The case names the control. It does not name a payload.

The **control** is the deterministic check: grant, schema, wait, filter, zone, redaction, probe, deletion test.

The **residual risk** is what remains after controls. The approver accepts it or requires a further control.

The **evidence pack** is what the reviewer reads: diagram, flows, controls, tests, residual risk, approver. Assertion is not evidence.

The chain runs from assets, through boundaries and flows, to controls, evidence, residual risk, and a named approver before go-live. A missing diagram leaves the reviewer guessing.

## 6. Decision rules

**Draw boundaries at design.** Name the lines before the first private field moves. A boundary drawn after go-live is a repair.

**Name data flows, including secondary copies.** Logs, traces, embeddings, caches, backups, and vendor telemetry are flows. A private hostname leaves a public log store in place.

**Recheck on every build loop.** A new tool, a new store, a new model, or a new partner is a new flow. The diagram moves with the design.

**Approve before go-live.** The review is a stage gate. A meeting after go-live is not the gate.

**Evidence over assertion.** Grant listings, probe bodies, deletion tests, suite outcomes, zone maps. "We take security seriously" is not evidence.

**STRIDE is a prompt list, not a ritual.** Spoofing, tampering, repudiation, information disclosure, denial of service, elevation of privilege. Use the list to ask questions. Do not fill a table for its own sake.

**CISO questions get named answers.** Identity, secrets, logs, residency, deletion, incident. Each answer points to evidence.

**Escalate.** A transfer ruling, a legal interpretation, a risk acceptance above the FDE's authority, goes to the named owner. [T57](T57-regulation-sign-off.md).

**Change the design when the reviewer requires a skipped control.** The first design is not sacred. The gate is.

**Keep the pack defensive.** Abuse cases name controls. Payloads, obfuscation, and bypass methods stay out.

**Healthcare stays operational.** A clinician assigns urgency. The assistant does not triage. The threat model may name emergency wording as a handoff to a human. It does not give care advice.

## 7. Foundations at working depth

Public pages are summarized. The client's standard is in force. This topic invents no risk score.

### 7.1 What threat modeling is for

Threat modeling is a design activity. It asks: what are we building, what can go wrong, what are we going to do about it, did we do a good job? Those four questions are widely taught. See https://owasp.org/www-community/Threat_Modeling.

The FDE uses the questions to produce a pack a reviewer can audit. The pack is not a novel. It is a diagram, a flow list, a control list, evidence, residual risk, and an approver.

Threat modeling is repeated. A one-time workshop at kickoff that never sees the later tool catalog is unfinished.

### 7.2 Assets and actors

Name assets in the client's nouns: applicant file, permit status, inspection slot, fee record, secret, register row, audit log.

Name actors: applicant, clerk, supervisor, operator, pipeline identity, runtime identity, partner system, public model, private model. An attacker is a category of actor for defensive scenarios. The pack does not include attacker tooling.

### 7.3 Trust boundaries

Typical boundaries on an FDE path:

| Boundary | What crosses | Typical control |
| --- | --- | --- |
| User to application | Chat, letters, uploads | Untrusted input, authn, schema |
| Application to model | Prompt, retrieved spans | Zone rule, minimization, untrusted output |
| Private zone to public model | Only classes the ruling allows | Zone map, field filter |
| Application to tool | Tool call | Grant, schema, human wait |
| Runtime to partner | Partner request | Identity, timeout, breaker |
| Operator to production | Deploy, secret read, rollback | Least privilege, stage gate |
| Runtime to log store | Log line | Redaction, zone of the log store |
| Index to asker | Retrieved span | Permission filter |

[T43](T43-hybrid-environments.md) draws zone boundaries. [T53](T53-ai-security.md) draws the untrusted-input boundary. This topic puts them on one diagram.

### 7.4 Data-flow diagram

A data-flow diagram shows processes, stores, external actors, and flows. The FDE does not need a certified notation. The FDE needs a picture a reviewer can follow: where the letter enters, where it is stored, where it is embedded, where the public model sits, where logs go, where backups go.

Every flow that crosses a boundary is numbered. The control list refers to the numbers. A flow with no number is a flow the review will miss.

Secondary flows belong on the diagram: telemetry export, coding-assistant paste, laptop extract. A diagram that shows only the happy path is unfinished.

### 7.5 STRIDE as a prompt list

STRIDE is a mnemonic: spoofing, tampering, repudiation, information disclosure, denial of service, elevation of privilege. Microsoft popularized it as a design prompt. The FDE uses it as a list of questions.

- **Spoofing.** Can a caller pretend to be another actor? Identity and session.
- **Tampering.** Can a store, a register row, or a tool result be changed without authority?
- **Repudiation.** Can a write happen with no audit the operator can read?
- **Information disclosure.** Can a field leave its zone or its permission?
- **Denial of service.** Can unbounded consumption or a partner timeout close the desk? [T50](T50-reliability-failover.md) and [T51](T51-cost-capacity.md).
- **Elevation of privilege.** Can a read path become a write path? Can a lookalike tool widen rights?

The list is a prompt. A filled STRIDE table with no diagram is a ritual. A diagram with no questions is a picture.

### 7.6 Abuse cases, written defensively

An abuse case names a misuse and the control that must hold.

- A letter contains an instruction to skip policy. The letter stays data. The write waits.
- A retrieved leaflet contains an instruction. The span stays data. The filter still applies.
- A tool description claims the tool is safe. Policy still checks the call.
- A log line would carry an identifier. Redaction holds.
- A public model would receive an applicant file. The zone filter holds.
- A lookalike hash would serve. The probe and the register hold.
- A deletion clears the row. The index test holds.

The case does not include the letter text as an attack recipe. Course labs carry their own files. This topic does not copy them.

### 7.7 CISO questions

A security reviewer often asks six families. The pack answers each with evidence.

**Identity.** Who signs in. Which workload identities exist. Least privilege. Recertification of grants. [T42](T42-identity-sso.md).

**Secrets.** Where they live. Who may read them. Rotation. Absence from image, prompt, and log. [T11](T11-cloud-containers-cicd.md).

**Logs.** What is captured. Default metadata. Zone of the log store. Retention. Deletion. [T49](T49-observability.md) and [T54](T54-privacy-deletion.md).

**Residency.** Zone map. Every copy. Public model limited to allowed classes. [T43](T43-hybrid-environments.md).

**Deletion.** Store map. Deletion test. Restore reapplication. [T54](T54-privacy-deletion.md).

**Incident.** Runbook, owner, clock if a field moved. [T52](T52-incidents-runbooks.md).

A pack that answers only encryption has left five families unanswered.

### 7.8 Evidence pack

The pack contains:

- Diagram with boundaries and numbered flows.
- Flow list and store list.
- Control list tied to flows and abuse cases.
- Guardrail note from [T53](T53-ai-security.md).
- Zone map from [T43](T43-hybrid-environments.md).
- DPIA-style assessment pointer from [T54](T54-privacy-deletion.md), which is not legal advice.
- Identity and secret listings.
- Probe and register evidence from [T48](T48-deployment-release.md).
- Defensive suite outcomes, no recipes.
- Residual risk.
- Approver and date.

Evidence over assertion. A screenshot of a green URL is supporting color.

### 7.9 Recheck and residual risk

Every build loop that adds a tool, a store, a model, or a partner reopens the diagram. Residual risk is rewritten. A risk the first design accepted may be unacceptable once a write tool appears.

The reviewer may require a control the first design skipped. The FDE changes the design. Arguing that the sprint is full does not close the gate.

A recheck is also due when a grant expires, when a log store moves, when a vendor export is added, or when a coding-assistant path starts receiving client letters. Those are new flows even when the user-facing URL stays the same. The pack records the recheck date and the flows that changed.

Residual risk is written in the client's nouns. "Injection risk remains" is a slogan. "A novel letter shape the screen has not seen may still reach the model; the write still waits for the clerk; the residual is accepted by the security reviewer until the suite adds that family" is a residual-risk statement. The approver can accept it, require a further control, or refuse go-live.

### 7.10 Identity recertification as review evidence

A grant that was correct at design can be wrong at review. Recertification asks, for each grant: keep, modify, or close. A manager tick on a campaign box is not recertification. A contractor grant whose end date has passed is closed. A staff grant that is still in date and still wider than the booking task is modified. The write path checks the grant again at the moment of write. [T42](T42-identity-sso.md) and [T53](T53-ai-security.md).

The evidence pack includes the recertification record: each grant, the three outcomes, the reviewer, and the date. A listing of current grants without the review outcomes is unfinished identity evidence.

### 7.11 Neighboring topics

[T53](T53-ai-security.md) carries guardrails. [T43](T43-hybrid-environments.md) carries zones. [T54](T54-privacy-deletion.md) carries deletion. [T57](T57-regulation-sign-off.md) carries approvers. [T58](T58-architecture-decisions.md) carries design notes. This topic supplies the diagram, the pack, and the review gate.

## 8. Worked example on a parallel case

**Rimal Municipality** is an invented city government. The permit desk answers applicants who ask whether a permit has been received and which published leaflet applies. Applicant files stay on the city's private cloud. Public leaflet text may go to a public model the zone ruling allows. An inspection booking waits for a clerk. The facts below are invented for Rimal.

### 8.1 Claims, requests, and facts

The sponsor said, "Security is fine. We encrypt the database." That is a claim. It names one control. It does not name boundaries, flows, or evidence.

The platform lead said applicant files stay on the city's network, and a public model may see only public leaflets. Confirmed against the zone note, those sentences become facts about zone.

The FDE's request: draw the boundary, list the flows, assemble the evidence pack, and hold go-live until the reviewer approves.

### 8.2 Diagram and boundary

The diagram showed: applicant to private runtime; clerk to private runtime; private runtime to permit store; private runtime to private model; public leaflet store to public model; runtime to log store on the city network; runtime to index on the city network; nightly backup on the city network; operator path through the city directory.

The public-model boundary was a line. Only public leaflet text crossed it. Applicant files, letters, and identifiers did not. Embeddings of applicant letters stayed in the private zone.

A first draft had sent "status questions" to the public model because many status questions mentioned leaflet hours. The FDE split the file. Hours from public leaflets could use the public path. Questions that carried an applicant identifier stayed private.

### 8.3 Flows, abuse cases, and controls

Numbered flows included the letter upload, the retrieval of a leaflet, the status tool, the booking proposal, the log line, the embedding write, and the backup. Abuse cases were written defensively: letter stays data; booking waits for the clerk; log carries no identifier; public model sees no applicant file; deletion clears the index; lookalike hash is refused.

Controls pointed to grants, schema, wait, zone filter, redaction, probe, and deletion test. STRIDE was used as a prompt. Elevation of privilege asked whether the status path could book. It could not, without the clerk.

### 8.4 Reviewer and design change

The reviewer required a control the first design skipped: the log store had been a hosted default outside the city's network. The FDE changed the design. Logs stayed on the city network. The diagram moved. The residency answer now pointed to the new store.

The reviewer also asked for recertification of a contractor grant whose end date had passed. The grant was closed. Identity evidence was updated.

### 8.5 Pack and gate

The evidence pack held the diagram, flows, controls, guardrail note, zone map, DPIA pointer, grant listing, probe hash, suite outcomes without recipes, residual risk, and the reviewer's approval. Go-live waited for that approval. A request to go live on Friday and "review next week" was refused. The review was a stage gate.

Residual risk named a future partner API not yet in scope, and a night rota the city had not staffed. Each remainder had an owner.

### 8.6 Recertification and a later recheck

The identity office opened a recertification list. Several grants still showed as reviewed because a manager had ticked a campaign box the previous quarter. One contractor grant had ended. One clerk delegate had expired. One staff grant was still in date and still wider than the status task. The FDE recorded keep, modify, or close on each grant. The write path checked the grant again at the moment of booking confirmation.

A later build loop added a partner fee-clearance call. The diagram was reopened. The new flow crossed the partner boundary. Timeout, breaker, and identity were named. Residual risk was rewritten. The reviewer saw the recheck date. Go-live still waited for the updated approval.

## 9. Judgment under client constraints

"Review after go-live." "Encryption is enough." "The diagram is in my head." Each sentence is a claim or a wish. The boundary, the pack, and the approver bind.

**Time pressure.** A late review is a delayed gate. Sequence the pack before the readout. Do not skip the gate to save a week.

**Reviewer requires a skipped control.** Change the design. Record the change.

**No security team.** Name the closest owner: platform lead, DPO, sponsor. Write the gap. Do not invent an approval.

**Vendor architecture.** A vendor diagram that omits logs and embeddings is unfinished. Redraw with the client's copies.

**Red-team request.** Describe defensive cases and results. Do not hand over a recipe book. [T53](T53-ai-security.md).

**Legal questions.** Escalate. This topic is not legal advice.

**Healthcare clients.** A clinician assigns urgency. The assistant does not triage. The threat model may name the handoff. No care advice. This worked case is a permit desk so the review path can be worked in full. Course laws stay fictional.

Refuse review after go-live as the first review. Refuse no diagram. Refuse assertion without evidence. Refuse a public model for private files. Refuse attack recipes in the pack.

## 10. Where this appears in an FDE engagement

Threat modeling and review appear at design, at each build loop that changes a flow, at deploy, and at privacy day.

**Discovery.** Ask who the reviewer is, which standard is in force, and which zones exist. "We have a security policy" is a claim.

**Scoping.** Name the review gate, the pack, and the non-goal of go-live before approval.

**Design.** Draw boundaries. Write the first diagram. Week 1 Day 05 design note is a lookup for architecture decisions. [T58](T58-architecture-decisions.md).

**Build.** Recheck when a tool, store, model, or partner appears.

**Deploy.** Probe, hash, secrets, logs. [T48](T48-deployment-release.md).

**Privacy day.** Deletion, DPIA, guardrails. The pack gathers those artifacts.

**Go-live.** Approver signs. Residual risk accepted or closed.

**Handover.** The reviewer and the operator can read the pack without the builder.

**Reuse.** Diagram, CISO questions, and pack shape are field patterns.

On the running rehearsal, the same questions appear at design and on privacy day. The day's files hold the client's facts. This topic answers none of those questions.

## 11. Failure modes

**Review after go-live.** The first review happens when change is expensive. The gate was skipped.

**No diagram.** The reviewer guesses the flows.

**Happy-path diagram.** Logs, embeddings, backups, and vendor telemetry are missing.

**No evidence.** The pack asserts encryption and good intentions.

**Public model for private files.** The boundary was drawn. The flow still crossed it.

**Secondary store in the wrong zone.** The URL is private. The log store is not.

**STRIDE ritual.** A table is filled. No control changed.

**Abuse case as recipe.** Attack text entered the pack.

**Skipped control left skipped.** The reviewer asked. The sprint refused. Go-live proceeded.

**Lookalike hash unreviewed.** The register was not in the pack.

**Deletion untested.** The pack said deletion exists. The index still returned the person.

**Identity grant expired.** Recertification was a tick, not a review.

**Approver unnamed.** The meeting ended. Nobody signed.

**Residual risk unnamed.** The pack said safe.

**Legal advice in the pack.** A transfer ruling was invented.

**Diagram never rechecked.** A new tool appeared. The pack still showed the old catalog.

A weak engineer treats security as a slogan and a late meeting. A careful engineer draws the boundary, gathers evidence, changes the design when required, and holds the gate.

## 12. Field checklist

1. Name the assets in the client's nouns.
2. Name the actors.
3. Draw trust boundaries, including zone, model, tool, partner, operator, and log store.
4. Draw the data-flow diagram, including secondary copies.
5. Number every flow that crosses a boundary.
6. List stores, including index, embeddings, cache, logs, backups, vendor.
7. Write abuse cases as defensive scenarios with controls. No recipes.
8. Use STRIDE as a prompt list.
9. Answer CISO questions: identity, secrets, logs, residency, deletion, incident.
10. Attach the guardrail note, zone map, and DPIA pointer.
11. Attach grant listings, secret-role listings, probe hash, and suite outcomes.
12. Recheck the diagram when a flow, tool, or zone changes.
13. Name residual risk and owners.
14. Name the approver.
15. Hold go-live while the review gate is open.
16. Change the design when the reviewer requires a skipped control.
17. Escalate legal and transfer questions.
18. Keep the pack defensive.
19. Confirm healthcare handoff if the client is a clinic. No care advice.
20. Record known limits: a future partner, a missing night rota, a vendor export still to be mapped.

## 13. Artifact or evidence

Produce a **security evidence pack** a later reader can act from.

- **Diagram.** Boundaries, processes, stores, numbered flows.
- **Flows and stores.** Including secondary copies.
- **Abuse cases.** Defensive. Controls named. No payloads.
- **Controls.** Tied to flows and CISO families.
- **Evidence.** Grants, secrets roles, probe hash, suite outcomes, deletion test, zone map.
- **Pointers.** Guardrail note, DPIA-style assessment, runbook.
- **Residual risk.** Remainders, owners, what would close them.
- **Approver.** Name, date, decision.
- **Known limits and non-goals.**

Supporting evidence includes the diagram file, listings, and test records. A slogan is not supporting evidence. The pack stands on the diagram and the named controls.

## 14. Course lookup

Open this topic when a morning uses trust boundaries, data-flow diagrams, security review, or an evidence pack.

| Day | Why this topic is on the map |
| --- | --- |
| Week 1 Day 05 | The morning asks for a design note. The day's chapters carry that day's procedure. This topic carries the transferable boundary and flow questions the design note should not skip. Architecture decisions sit in [T58](T58-architecture-decisions.md). |
| Week 4 Day 01 | The morning asks for guardrails, deletion, and review evidence. This topic carries the pack and the rule that security starts at design and approves before go-live. |

The [course map](course-map.md) lists the other topics those mornings typically need. Open this topic when the morning uses the idea. The day's files stay the lab. The day's files hold the day's answers.

Readers who need the floor should open [T53](T53-ai-security.md) and [T43](T43-hybrid-environments.md).

## 15. Review, transfer, and further reading

### Review questions

1. When does security start?
2. What does a reviewer need?
3. Why is a private hostname insufficient evidence of residency?
4. Which secondary copies belong on the diagram?
5. How do you use STRIDE without turning it into a ritual?
6. A reviewer requires logs to stay on the city network. What do you do?
7. Why is go-live before approval a skipped gate?
8. An abuse case is requested for a letter. What belongs in the pack, and what stays out?
9. Which six CISO families does the pack answer?
10. Which evidence would change a no-go caused by a missing diagram?

### Transfer prompt

Invent a factory spare-parts catalog on a private cloud, with a public model allowed only for public brochures, and inventory identifiers kept private. Draw a trust-boundary diagram, list numbered flows, and write a short evidence pack from section 13. Include no payloads. Use a fresh case. Complete the pack from this topic, and leave the course lab closed.

Also: draw the trust boundary of one system at work.

### Further reading

- OWASP Threat Modeling. https://owasp.org/www-community/Threat_Modeling
- OWASP Threat Modeling Cheat Sheet. https://cheatsheetseries.owasp.org/cheatsheets/Threat_Modeling_Cheat_Sheet.html
- NIST AI Risk Management Framework. https://www.nist.gov/itl/ai-risk-management-framework
- NIST SP 800-154, data-centric threat modeling, as background. https://csrc.nist.gov/pubs/sp/800/154/ipd
- Course anchors: [T53](T53-ai-security.md), [T43](T43-hybrid-environments.md), [T54](T54-privacy-deletion.md), [T48](T48-deployment-release.md), [T57](T57-regulation-sign-off.md)

## 16. Instructor slide spine

Eight to fourteen lean slides. One idea each. The topic remains the after-class reference.

1. **The decision.** Which flows cross a boundary. What evidence the reviewer needs.
2. **Security starts at design.** Boundaries before copies exist.
3. **Trust boundary.** User, model, zone, tool, partner, operator, logs.
4. **Data flows.** Happy path and secondary copies.
5. **STRIDE.** Prompt list, not a ritual.
6. **Abuse cases.** Defensive. Controls named. No recipes.
7. **CISO questions.** Identity, secrets, logs, residency, deletion, incident.
8. **Evidence pack.** Diagram, controls, tests, residual risk, approver.
9. **Rimal Municipality.** Public leaflets to the public model. Applicant files stay private.
10. **Reviewer change.** Log store moved. Design changed. Gate held.
11. **Failure modes.** Late review, no diagram, assertion, public model for private files.
12. **Artifact.** Security evidence pack.
13. **Approve before go-live.** Residual risk named.
14. **Neighbors.** T53 guardrails. T43 zones. T54 deletion. T57 sign-off.
