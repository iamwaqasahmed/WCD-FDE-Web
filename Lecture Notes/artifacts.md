# Artifact catalog

The course already asks for written pieces. This catalog states the professional bar. It does not give gold sentences, check strings, or Al-Waha answers.

A later reader must be able to act: an approver can grant access, a designer can see why a choice was made, an on-call engineer can restore service, a privacy reviewer can read a DPIA, an executive can approve a proposal.

Across artifacts, reviewers look for five things: evidence separated from claims; a decision with the refused options; named non-goals; a handover that does not need the author; and a source for every number, quote, and gate.

## Access request

**First appears:** Week 1 Day 01. Returns on Week 4 Day 01.

**Purpose:** An auditable grant record.

**Must contain:** requester; resource at the smallest useful grain; purpose tied to a named task; classification; least privilege; duration; approver; what is not requested.

**Must not claim:** full history, production secrets, or later-week files when the day's work needs a slice. Do not name a persona as the requester. Do not copy secrets or patient letters into the request.

**Traceability:** who asked, who approved, when it expires.

## Interview notes

**First appears:** Week 1 Day 01. Returns whenever a later day interviews.

**Purpose:** A discovery record a later reader can reconstruct.

**Must contain:** session metadata; quotations kept apart from interpretation; claims, facts, and requests labeled; the follow-up that moved past the opening line; open questions with an owner.

**Must not claim:** that a leader's sentence is a measured fact. Do not put paraphrase inside quotation marks. Do not stop at the opening line.

**Traceability:** who was asked, when, and what the interview was for.

## Approach memo

**First appears:** Week 1 Day 02. Revised on Week 3 Day 02.

**Purpose:** A diagnostic of which family fits each problem, and why.

**Must contain:** problem; family; measured or claimed size, labeled as such; citation; system of record; reason the family fits; blocked work marked as blocked.

**Must not claim:** a sponsor money figure as a measurement. Do not assign a model to a workflow problem. Do not leave blocked work unmarked.

**Traceability:** every measured cell points at a baseline line or a file.

## Architecture diagram

**First appears:** Week 1 Day 05. Returns on later deployment and handover days.

**Purpose:** A picture that stands alone.

**Must contain:** a title that states type and scope; a legend; named elements; labeled arrows; the human step; zones and trust boundaries; audience-appropriate zoom.

**Must not claim:** a future state the design note says will not be built. Do not leave arrows unlabeled.

**Traceability:** the diagram matches the written zones, tools, and non-goals.

## Design note

**First appears:** Week 1 Day 05.

**Purpose:** Why this design won.

**Must contain:** context and scope; goals and non-goals; the design; alternatives considered; security, privacy, and observability; open questions.

**Must not claim:** that an implementation sketch is a design. Non-goals are real exclusions, not negated wishes such as "the system should not crash."

**Traceability:** alternatives name what was refused and what would change the answer.

## Deployment note

**First appears:** Week 2 Day 04. Updated on Week 2 Day 05.

**Purpose:** Tell operations what is shipping and how to undo it.

**Must contain:** artifact identity; scope of change; pre-deploy evidence; go or no-go; rollout shape; monitoring; rollback target; operator steps; known limits.

**Must not claim:** "deployed successfully" with no version or hash. Do not promise a live capability the interface cannot confirm.

**Traceability:** the probe, the register, and the zone map agree.

## DPIA

**First appears:** Week 4 Day 01. The privacy gate is G2. Naming a risk tier does not close it.

**Purpose:** A design document for processing that is likely to be high risk.

**Must contain:** purpose; nature, scope, and context; stores; residency; necessity and proportionality; risks to people; mitigations; residual risk; breach clock; sign-off path.

**Must not claim:** that a privacy-only paragraph is a DPIA. Do not omit logs, memory, the vector index, or the external model.

**Traceability:** the processing description matches the architecture.

## Benchmark report

**First appears:** Week 3 Day 04. Updated on Week 3 Day 05.

**Purpose:** A decision document, not a trophy number.

**Must contain:** the question and decision rule, written before results; system under test; data and splits; protocol; results with slices; named failures with evidence; limitations; when to re-evaluate.

**Must not claim:** improvement without a second measured run. Do not average failures away. Do not treat an uncalibrated judge as a score.

**Traceability:** a reviewer can see what was run, on which slice, against which budget.

## Requirements spec

**First appears:** Week 3 Day 05.

**Purpose:** A brief a later team can start from.

**Must contain:** observed problem; outcome and metric; functional and non-functional needs; interfaces; non-goals; open gates; acceptance criteria; sources.

**Must not claim:** the sponsor sentence as the plan. Do not leave triage in scope. Do not treat a workshop vote as the value model.

**Traceability:** each requirement traces to evidence or to a named constraint.

## Operations plan

**First appears:** Week 4 Day 05.

**Purpose:** Let someone else run the system.

**Must contain:** owners; what "working" means; monitoring and runbooks; dependencies and degraded modes; access without secrets; change and rollback; incident path; clinical-safety owner; go-live gate; known limits.

**Must not claim:** "contact the team" as the incident path. Do not leave the clinical-safety cell empty.

**Traceability:** a supporter who did not build the system can start, stop, restore, and escalate.

## Incident timeline

**First appears:** Week 4 Day 02. The breach timeline on Week 4 Day 01 is the privacy form of the same habit.

**Purpose:** A timestamped screenplay of the incident.

**Must contain:** incident id and timezone; detection; user impact over time; actions by role; failed mitigations; recovery and exit criterion; evidence pointers. For a personal-data incident, the awareness or notice time that starts the clock.

**Must not claim:** opinions as facts. Do not start the clock at "when we noticed" if the notice names a different timestamp. Do not put personal data in the shared timeline.

**Traceability:** timestamps match traces.

## Runbook

**First appears:** Week 4 Day 02.

**Purpose:** A recipe someone who did not build the system can follow.

**Must contain:** the symptom that means you are in the right book; detect; scope; impact; first checks; diagnosis on observable signals; mitigations with expected result and stop conditions; escalation; recovery check; owner and last verified date.

**Must not claim:** an architecture essay as a runbook. Do not put secrets in it. "Looks better" is not a recovery check.

**Traceability:** a newly onboarded engineer can follow it without the author in the room.

## Executive proposal

**First appears:** Week 4 Day 05. Earlier readouts are the rehearsal.

**Purpose:** A decision request.

**Must contain:** the client; the ranking and its dependencies; the roadmap; the plan; success metrics the team measured; adoption, including phone-only patients; value counted once; residual risks; the ask.

**Must not claim:** the sponsor's opening wish as the plan. Do not start the roadmap with a non-goal. Do not count the same calls twice. Do not invent a survey count the file does not hold.

**Traceability:** after the first page, the reader can state the ask, the cost, and what will not be done.

## Cross-cutting weaknesses

1. Sponsor sentence as plan.
2. Claim treated as measurement.
3. Non-goals omitted.
4. Handover that needs the author.
5. Privacy as a label.
6. Evaluation as a trophy number.
7. Executive writing as a technical dump.
