# T57 — Regulation, compliance, and use-case sign-off

This topic is about **which rules apply, and who must approve**. The decision it trains is: go, reshape, or stop, when to escalate, and what evidence would change that choice. This is not legal advice.

Read [How to use this library](00-how-to-use.md) if this is your first topic. Prerequisites are named in section 4.

## 1. What this topic is, and the decision it trains

Laws, sector rules, and internal policies apply from the start. The FDE identifies them as questions for the owner, names the accountable approvers, and stops when a question is outside personal competence. A **use-case sign-off** is a recorded approval that a named use case may proceed. A **stage gate** is a required approval on the path from idea to go-live. Sign-off belongs before build and again before go-live.

The FDE is not the lawyer. The FDE knows when to stop. A use case can be technically possible and still unapproved. A meeting is not a gate. A risk-tier label does not close a privacy assessment. An organizational AI-management certificate is a neighbouring assessment. It does not fill the privacy gate. [T54](T54-privacy-deletion.md).

The decision this topic trains has four parts.

1. **What to do.** After discovery, name candidate rules and ask the owner. During value definition, include compliance cost. Before build, get use-case sign-off. Before go-live, get sign-off again. Disclose AI use when required. Escalate. Write open questions. Stop a slice that is unapproved, and continue a slice that is approved.
2. **What to refuse.** Playing lawyer. Skipping sign-off. Treating a meeting as a gate. Treating a risk-tier label as the privacy gate. Inventing a transfer ruling from memory. Building an automated refusal the legal owner has not approved. Treating a public Saudi page as the course's law.
3. **What evidence would change the decision.** A written sign-off from the named approver. A DPO ruling on a transfer or a disclosure duty. A legal owner's approval of automated refusal. A privacy assessment that matches the architecture. A go-live sign-off after the design changed. A recorded stop on the unapproved slice.
4. **What weak work looks like.** "Legal will be fine with it." Build starts. Automated refusal letters go out. The Friday discussion is recorded as G4. The FDE quotes a statute from a slide.

[T15](T15-problem-framing.md) named go, reshape, or stop. [T18](T18-stakeholder-mapping.md) named who must be in the room. This topic asks which rules apply, who must approve, and when the FDE escalates.

## 2. Why an FDE needs it

A use case can be technically possible and still unapproved. Automated refusal letters can be drafted by a model. If legal has not approved automated refusal, the slice stops. Status lookup can continue. The FDE who builds the unapproved slice has skipped the gate.

Regulation is cross-cutting. The FDE Council Professional Capability Framework, public draft, treats regulation as a competency domain, not as a certification standard. The FDE does not need to become counsel. The FDE needs to list candidate rules as questions, name approvers, put compliance cost into the value case, and escalate.

Course laws stay fictional. Real Saudi public institutions may be mentioned only as background, clearly separated from any case, and never as legal advice. Public materials from SDAIA, NDMO, and published PDPL texts appear in [C02](C02-sdaia-pdpl.md). Official texts prevail. Counsel interprets them. The rehearsal's fictional laws are not real PDPL.

Week 1 asks the cohort to arrive knowing that rules apply from the start. Week 3 asks for a brief with open gates. Week 4 asks for privacy and security gates before go-live. The day's chapters carry that day's procedure. This topic carries the transferable sign-off decision.

## 3. Learning objectives

After this topic you should be able to do the following.

1. Define candidate rule, approver, use-case sign-off, stage gate, escalate, and compliance cost, and state go, reshape, or stop, when to escalate, and what evidence would change the choice.
2. List applicable rules as questions for the owner, not as legal opinions.
3. Name approvers: legal, DPO, security, accountable professional, sponsor, as the client requires.
4. Put compliance cost into the value case: assessment time, review time, control build, residual process.
5. Get use-case sign-off before build, and again before go-live.
6. Disclose AI use when the rule requires it. [T56](T56-responsible-ai.md).
7. Stop an unapproved slice and continue an approved slice.
8. Treat a meeting as unfinished until the approval is recorded.
9. Keep course laws fictional, and keep public Saudi pages as background.
10. Write a sign-off note: use case, candidate rules, approvers, open questions. This is not legal advice.

## 4. Prerequisites

Read these topics first.

- [T15 — Problem framing](T15-problem-framing.md). Go, reshape, or stop. A use case that is unapproved is a stop or a reshape, not a silent build.
- [T18 — Stakeholder mapping](T18-stakeholder-mapping.md). Who must approve. Who is informed. Who is the DPO, the legal owner, the security reviewer.

Helpful neighbors: [T03](T03-engagement-lifecycle.md) for stage gates in the lifecycle; [T17](T17-scoping-sow.md) for non-goals; [T43](T43-hybrid-environments.md) for zone rulings; [T54](T54-privacy-deletion.md) for the privacy gate; [T55](T55-threat-modeling.md) for security review; [T56](T56-responsible-ai.md) for disclosure and accountability; [C01](C01-saudi-public-sector.md) and [C02](C02-sdaia-pdpl.md) for public background, not legal advice.

Course lookup is in section 14. The lab carries its own procedure. This topic teaches the transferable decision.

## 5. Mental model

Hold nine objects. They answer different questions.

The **candidate rule** is a law, sector rule, or internal policy that might apply. The FDE lists it as a question. The owner answers. The FDE does not interpret the statute.

The **internal policy** is the client's own rule: acceptable use, residency, disclosure, records retention, change window. Internal policy is in force even when a statute is silent.

The **approver** is the person who may say go. Legal, DPO, security, the accountable professional, the sponsor. One use case may need more than one approver.

The **use case** is the named job: status lookup, draft explanation, automated refusal, eligibility send. Sign-off is per use case. An approved status lookup does not approve automated refusal.

The **sign-off** is a recorded approval: who, when, which use case, which conditions, which open questions remain.

The **stage gate** is a required approval on the path. Before build. Before go-live. A Friday discussion is not a gate.

The **compliance cost** is the time and work the rules require: DPIA, review, disclosure, human wait, residency controls. A value case that ignores that cost is unfinished.

The **escalation** is the stop when the question is outside personal competence. Transfer, lawful basis, device classification, automated-decision duties: ask the owner.

The **open question** is a written remainder. An open question with no owner is a skipped gate.

The chain runs from discovery, through candidate rules and approvers, to sign-off before build, build inside the approval, sign-off again before go-live, and a note a later reader can audit. A missing approver leaves the use case unapproved.

## 6. Decision rules

**After discovery, name candidate rules and ask the owner.** List laws, sector rules, and internal policies as questions. Do not answer them from memory.

**During value definition, include compliance cost.** Assessment, review, controls, residual human process. A saving that ignores the wait is a false saving.

**Before build, get use-case sign-off.** The named use case, the approver, the conditions. Build of an unapproved use case is a refused start.

**Before go-live, get sign-off again.** The design may have changed. A new tool, a new model, a new disclosure path reopens the gate.

**Disclose AI use when required.** Ask the owner whether disclosure applies. If it does, the path shows it. [T56](T56-responsible-ai.md).

**Stop the unapproved slice. Continue the approved slice.** Automated refusal waits. Status lookup proceeds. A whole engagement does not have to stop because one slice is unapproved.

**Escalate.** Outside personal competence: stop and ask. Playing lawyer is a failure mode.

**A meeting is not a gate.** Record the approval. A discussion with no written go is an open gate.

**A risk-tier label does not close a privacy assessment.** Neighbouring papers do not fill the privacy gate. [T54](T54-privacy-deletion.md).

**Keep course laws fictional.** Public Saudi pages are background. They are not the course's law and not legal advice.

**Healthcare stays operational.** A clinician assigns urgency. The assistant does not triage. Device-classification questions go to the client's owner. This topic gives no care advice and no legal opinion on device status.

## 7. Foundations at working depth

Public pages are summarized. Official texts prevail. Nothing here is legal advice.

### 7.1 The FDE is not the lawyer

The FDE can read a public page, name a candidate rule, and ask a question. The FDE cannot issue a legal opinion, invent a transfer ruling, or decide that a use case is lawful. When a colleague asks "is this allowed under PDPL?", the FDE maps the fields, names the DPO, and waits for the written ruling.

Course laws in the rehearsal are fictional. They train the habit of asking and stopping. They are not real statutes. A student who quotes a fictional article as Saudi law has left the course contract.

### 7.2 Candidate rules as questions

A useful question list looks like this. Each line is a question, not an answer.

- Which internal policies apply to this use case?
- Which sector rules does the owner say apply?
- Which personal-data rules does the DPO say apply?
- Where may each field be processed? [T43](T43-hybrid-environments.md).
- Is disclosure of AI use required? [T56](T56-responsible-ai.md).
- Which decisions must stay with a person?
- Is automated refusal, payment, or eligibility send approved?
- Which assessments are gates: privacy, security, clinical safety, records?
- Who signs before build, and who signs before go-live?

The FDE Council draft framework treats regulation as cross-cutting. The FDE uses that as a reminder to ask early. The framework is not a certification standard.

### 7.3 Approvers

Name approvers after stakeholder mapping. [T18](T18-stakeholder-mapping.md).

| Question | Typical approver | What the FDE writes |
| --- | --- | --- |
| May this use case proceed? | Sponsor and legal owner | Sign-off note |
| May this field leave the zone? | DPO and platform owner | Zone ruling pointer |
| May this write skip a person? | Accountable professional and legal | Non-goal or approval |
| May this design go live? | Security reviewer and sponsor | Review pack pointer |
| May this privacy assessment close? | DPO | DPIA pointer, not legal advice |

One person may hold more than one seat. The note still names the seats.

### 7.4 Sign-off before build and before go-live

Before build, the use case is named, the candidate rules are listed as questions, the approvers have answered or the open questions are written, and the approved slices are named. Build starts on approved slices.

Before go-live, the design that will run is the design that was approved, or a new sign-off covers the change. A new public-model call, a new write tool, or a new disclosure path is a change.

Go-live sign-off gathers: privacy gate, security review, accountable owner, disclosure path, operating owner. [T55](T55-threat-modeling.md), [T54](T54-privacy-deletion.md), [T52](T52-incidents-runbooks.md).

### 7.5 Stage gates are approvals

A stage gate is a required approval. The course uses gate language for privacy, security, and go-live. The transferable rule is: name the gate, name the approver, record the decision. A meeting that ends with "we discussed it" leaves the gate open.

Week 3 Day 05 leaves a brief with non-goals and open gates. An open gate stays open until the approval is recorded. Naming a risk tier does not close a privacy assessment.

### 7.6 Compliance cost in the value case

Compliance cost includes:

- Time for DPIA-style assessment and security review.
- Build of controls: zone filters, human waits, disclosure, deletion.
- Residual human process: officer send, clerk confirmation.
- Delay if a ruling is pending.

A value case that counts only model speed, and ignores the officer wait the rule requires, overstates the saving. [T04](T04-outcome-metrics.md). Finance and the sponsor see the honest case.

### 7.7 Stop, reshape, continue

**Stop** the unapproved slice. Automated refusal waits for legal.

**Reshape** when a smaller approved slice still delivers value. Status lookup and draft explanations may proceed while refusal waits.

**Continue** the approved slice. Do not freeze the whole engagement because one slice is open, unless the client says the slices cannot be separated.

**Go** when the named approvers have signed the named use case, with conditions recorded.

### 7.8 Disclosure and automated decisions

Disclosure of AI use is a question for the owner. If the rule requires it, the path shows it. [T56](T56-responsible-ai.md).

Automated decisions that affect a person — refusal, eligibility, payment — are questions for legal and the accountable professional. The FDE does not decide that automation is allowed. The FDE stops the slice until the approval exists.

### 7.9 Public background, not the course's law

Public Saudi pages may be background. SDAIA generative-AI guidelines for government, published PDPL materials, and NDMO standards are names a later-client reader may meet. [C01](C01-saudi-public-sector.md), [C02](C02-sdaia-pdpl.md), [C03](C03-government-generative-ai.md). Read current official texts. Do not rely on a cached summary. Do not treat those pages as the rehearsal's law. Do not give legal advice.

Real-client work on a later client follows the client's counsel and DPO. This topic still applies: list questions, name approvers, escalate.

### 7.10 Conditions, expiry, and change of use

A sign-off often carries conditions: applicant files stay private; disclosure shows; refusal stays with the clerk; a named model hash may be served. The build stays inside those conditions. A condition that is ignored is a skipped gate.

A sign-off can expire when the client's rule says so, or when the use case changes. A status-lookup approval does not survive a later decision to send automated refusals. A change of model, a change of zone, or a change of disclosure path reopens the gate even when the use-case name stays the same.

The note records conditions, expiry if any, and the change that would reopen sign-off. An approval with no conditions and no reopen rule is unfinished when the design is still moving. The FDE does not treat yesterday's go as today's go when the path that will run is a different path.

### 7.11 Neighboring topics

[T15](T15-problem-framing.md) carries go, reshape, stop. [T18](T18-stakeholder-mapping.md) carries approvers. [T54](T54-privacy-deletion.md) carries the privacy gate. [T55](T55-threat-modeling.md) carries security review. [T56](T56-responsible-ai.md) carries disclosure and owners. This topic supplies the sign-off note and the escalation habit.

## 8. Worked example on a parallel case

**Rimal Municipality** is an invented city government. The permit desk answers applicants who ask whether a permit has been received, which office holds it, and which published leaflet applies. The desk also drafts inspection explanations. A clerk owns inspection outcomes. The facts below are invented for Rimal.

### 8.1 Claims, requests, and facts

The sponsor said, "Automate refusal letters. The model can write them. Legal will be fine with it." Those sentences are claims and a wish. Legal has not approved automated refusal. Once the legal owner's written position is read, the absence of approval becomes a fact.

The FDE's request: list candidate rules as questions, name approvers, stop the automated-refusal slice, continue status lookup, and write the sign-off note.

### 8.2 Questions, not opinions

The FDE listed questions for the owners: which internal policies apply; whether AI disclosure is required; whether automated refusal is approved; where applicant files may be processed; which assessments are gates; who signs before build and before go-live. The FDE did not answer those questions from a public page.

The DPO was named. The legal owner was named. The security reviewer was named. The clerk was named as the accountable professional for inspection outcomes.

### 8.3 Stop one slice, continue another

Legal had not approved automated refusal. The FDE stopped that slice. Status lookup continued. Draft inspection explanations continued as drafts the clerk confirms. The non-goal was written: automated refusal letters are out until legal approves.

A request to "build refusal anyway and get approval later" was refused. Sign-off belongs before build.

### 8.4 Compliance cost

The value case included DPIA time, security review time, clerk confirmation time, and disclosure build. A saving that assumed automated refusal was removed. The honest case counted status-lookup time saved and clerk-confirmed drafts.

### 8.5 Sign-off before build and before go-live

Before build, the legal owner signed status lookup and clerk-confirmed drafts, with conditions: applicant files stay private; disclosure shows when AI drafted; refusal stays with the clerk. The sign-off was recorded. A Friday discussion was not treated as the gate.

During build, a public model was proposed for applicant letters. That was a change. The DPO had not approved it. The change waited. Public leaflets could use the public model under the existing zone ruling.

Before go-live, sign-off was sought again. The privacy assessment matched the architecture. The security pack was approved. The clerk remained the owner. Go-live proceeded on the approved slices. Automated refusal stayed out.

The sign-off note listed the use cases, candidate rules as questions, approvers, recorded decisions, and open questions. The note stated that it is not legal advice.

### 8.6 Conditions and a later change of use

The recorded approval carried conditions: applicant files stay private; disclosure shows when AI drafted; refusal stays with the clerk; only the registered hash may serve. A later request to send automated refusals "under the same approval" was refused. That was a change of use. Sign-off reopened. Legal still had not approved automated refusal. The slice stayed stopped.

A later request to serve a lookalike hash under the same approval was refused. The condition named the registered hash. [T48](T48-deployment-release.md). Go-live sign-off checked the conditions again. The note recorded the reopen rule: a new write, a new zone, a new hash, or a new disclosure path reopens the gate.

## 9. Judgment under client constraints

"Legal will be fine." "We'll approve after the demo." "The risk tier is G1, so privacy is done." Each sentence is a claim or a wish. The approver, the recorded sign-off, and the open gates bind.

**Demo pressure.** A demo of an unapproved refusal slice can remain a demo on synthetic text the owner allows. Production send waits for approval.

**Meeting comfort.** Record the decision. A discussion is not a gate.

**Playing lawyer.** Stop. Ask. Write the question.

**Public Saudi pages.** Background for real-client work. Not the course's law. Not legal advice. Official texts prevail.

**Risk tier.** A label does not close the privacy gate.

**Neighbouring certificate.** An organizational AI-management note does not fill sign-off.

**Slice separation.** Continue approved work. Stop unapproved work. Write both.

**Healthcare clients.** A clinician assigns urgency. The assistant does not triage. Device-classification questions go to the client's owner. No care advice. No legal opinion on device status. This worked case is a permit desk so the sign-off path can be worked in full. Course laws stay fictional.

Refuse playing lawyer. Refuse skipping sign-off. Refuse treating a meeting as a gate. Refuse building an unapproved automated refusal. Refuse treating a risk-tier label as the privacy gate.

A condition on the approval is part of the approval. Serving a different hash, sending a private letter to a public model, or skipping disclosure is a change of use. Reopen the gate. Yesterday's go covers yesterday's path. Today's path needs today's recorded decision, with the same named approvers or a written statement that the earlier approval still covers the unchanged use case.

## 10. Where this appears in an FDE engagement

Regulation and sign-off appear at arrival, at requirements, at privacy day, at proposal, and whenever a use case changes.

**Arrival.** Ask which policies are in force, who the DPO is, who legal is, and which use cases are already approved. "We are allowed to use AI" is a claim.

**Discovery.** Add candidate rules as questions. Map approvers.

**Scoping.** Name approved slices, stopped slices, and compliance cost. [T17](T17-scoping-sow.md).

**Requirements.** Open gates stay visible. [T59](T59-requirements-writing.md).

**Build.** Build approved slices only.

**Privacy day.** Privacy gate, security review, disclosure. Week 4 Day 01.

**Go-live.** Sign-off again.

**Proposal.** Open gates and stopped slices appear on the readout. [T60](T60-executive-communication.md).

**a later client.** Real-client rules. Public background. Client counsel. Same habit.

**Handover.** The sign-off note travels with the pack.

On the running rehearsal, the same questions appear at arrival, at the brief, and on privacy day. The day's files hold the client's facts. This topic answers none of those questions. Course laws stay fictional.

## 11. Failure modes

**Playing lawyer.** A statute is interpreted from a slide. The DPO was not asked.

**Skipping sign-off.** Build starts. Approval is hoped for later.

**Meeting as a gate.** Friday discussion recorded as approval. No written go.

**Risk tier as privacy gate.** A label closed a neighbouring folder. The privacy assessment stayed open.

**Neighbouring certificate as sign-off.** An organizational note did not approve the use case.

**Automated refusal built.** Legal had not approved. Letters went out.

**Whole engagement frozen.** Status lookup could have continued. The team waited on one slice with no written split.

**Compliance cost omitted.** The value case assumed automation the rule forbids.

**Disclosure skipped.** The owner had required notice. The path showed none.

**Go-live on an old sign-off.** The design added a public-model call. Nobody reopened the gate.

**Public page as course law.** A Saudi guideline was quoted as the rehearsal's rule.

**Fictional course law as real law.** A rehearsal article was treated as PDPL.

**Open question with no owner.** The remainder sat unnamed.

**Approver unnamed.** "The business" was asked. Nobody signed.

**Cached summary as official text.** A blog stood in for the current PDF.

**Device question answered by the FDE.** A clinic use case was classified from memory. The owner's question was skipped.

A weak engineer builds what is technically possible and hopes legal agrees. A careful engineer lists questions, names approvers, stops the unapproved slice, and records the gate.

## 12. Field checklist

1. List candidate rules as questions, not as opinions.
2. Name internal policies in force.
3. Name approvers: legal, DPO, security, accountable professional, sponsor, as required.
4. Name each use case separately.
5. Record sign-off before build, with conditions.
6. Stop unapproved slices. Continue approved slices.
7. Include compliance cost in the value case.
8. Ask whether AI disclosure is required.
9. Ask which decisions must stay with a person.
10. Confirm a meeting is not treated as a gate.
11. Confirm a risk-tier label does not close the privacy assessment.
12. Confirm neighbouring certificates do not fill sign-off.
13. Reopen sign-off when the design changes.
14. Record sign-off again before go-live.
15. Write open questions with owners.
16. Escalate questions outside personal competence.
17. Keep course laws fictional.
18. Treat public Saudi pages as background, not legal advice.
19. Keep healthcare operational. Device questions go to the owner.
20. Write the sign-off note. State that it is not legal advice.

## 13. Artifact or evidence

Produce a **sign-off note** a later reader can act from. This is not legal advice.

- **Use cases.** Each named job: approved, stopped, or open.
- **Candidate rules.** Listed as questions for the owner.
- **Approvers.** Names and seats.
- **Recorded decisions.** Who, when, conditions.
- **Compliance cost.** Assessment, review, controls, residual human process.
- **Disclosure.** Question asked, owner answer, path if required.
- **Open gates.** Privacy, security, go-live, with owners.
- **Design changes.** Whether sign-off was reopened.
- **Open questions.** Transfer, automated refusal, device classification, with owners.
- **Statement.** Not legal advice. Course laws fictional. Official texts prevail.

Supporting evidence includes written approvals, DPO rulings, and review-pack pointers. A meeting invite is not supporting evidence of approval. The note stands on the recorded decisions.

## 14. Course lookup

Open this topic when a morning uses applicable rules, approvers, stage gates, or use-case sign-off.

| Day | Why this topic is on the map |
| --- | --- |
| Week 1 Day 01 | Arrival asks which rules and owners are in force. The day's chapters carry that day's procedure. This topic carries the transferable habit: list questions, name approvers, escalate. |
| Week 3 Day 05 | The morning leaves a brief with non-goals and open gates. This topic carries the rule that an open gate stays open until approval is recorded. |
| Week 4 Day 01 | The morning asks for privacy and security gates. This topic carries sign-off before go-live, and the rule that a risk-tier label does not close a privacy assessment. |

The [course map](course-map.md) lists the other topics those mornings typically need. Open this topic when the morning uses the idea. The day's files stay the lab. The day's files hold the day's answers.

Readers who need public background should open [C01](C01-saudi-public-sector.md) and [C02](C02-sdaia-pdpl.md). Those context topics are not legal advice.

## 15. Review, transfer, and further reading

### Review questions

1. Who must approve the use case?
2. When should the FDE escalate?
3. Why is a meeting not a gate?
4. Legal has not approved automated refusal. Which slice stops, and which slice may continue?
5. Why does sign-off belong before build and again before go-live?
6. A risk-tier label is filled. Does that close the privacy assessment?
7. Why is the FDE not the lawyer?
8. Why are public Saudi pages not the course's law?
9. What compliance cost belongs in the value case?
10. Which evidence would change a stop: a workshop vote, a written legal approval, or a green demo?

### Transfer prompt

Invent a benefits desk that wants automated eligibility refusals, while status lookup is already a candidate. Write a sign-off note from section 13. List candidate rules as questions. Name approvers. Stop the unapproved slice. State that the note is not legal advice. Use a fresh case. Complete the note from this topic, and leave the course lab closed.

Also: name the approver for one AI use case at work.

### Further reading

- FDE Council Professional Capability Framework, public draft. Competency domains, not a certification standard.
- NIST AI Risk Management Framework. https://www.nist.gov/itl/ai-risk-management-framework
- Course anchors: [T15](T15-problem-framing.md), [T18](T18-stakeholder-mapping.md), [T54](T54-privacy-deletion.md), [T55](T55-threat-modeling.md), [T56](T56-responsible-ai.md), [C02](C02-sdaia-pdpl.md)
- Public Saudi materials, as background only, official texts prevail: SDAIA, NDMO, published PDPL pages. Not legal advice.

## 16. Instructor slide spine

Eight to fourteen lean slides. One idea each. The topic remains the after-class reference.

1. **The decision.** Go, reshape, or stop. Escalate. Not legal advice.
2. **Rules from the start.** Candidate rules as questions.
3. **The FDE is not the lawyer.** Ask the owner. Official texts prevail.
4. **Approvers.** Legal, DPO, security, accountable professional, sponsor.
5. **Sign-off before build and before go-live.** A meeting is not a gate.
6. **Stop one slice.** Automated refusal waits. Status lookup continues.
7. **Compliance cost.** Put it in the value case.
8. **Risk tier is not the privacy gate.** Neighbouring papers do not fill it.
9. **Course laws fictional.** Public Saudi pages are background.
10. **Rimal Municipality.** Automated refusal stopped. Status lookup continued. Sign-off recorded.
11. **Failure modes.** Playing lawyer, skipping sign-off, meeting as gate.
12. **Artifact.** Sign-off note: use case, questions, approvers, open questions.
13. **Healthcare.** Clinician assigns urgency. Device questions go to the owner.
14. **Neighbors.** T15 go/reshape/stop. T54 privacy gate. T55 review. T56 disclosure.
