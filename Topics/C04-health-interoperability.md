# C04 — Health-sector interoperability as one vertical example

This context topic uses health access as **one vertical example**. Healthcare stays operational. It is not a care protocol and not legal advice. A clinician assigns urgency. Emergency wording is handed to a human. The assistant does not triage, diagnose, or advise on care.

Read [How to use this library](00-how-to-use.md) if this is your first topic. Prerequisites are named in section 4.

## 1. What this topic is, and the decision it trains

Health systems exchange referrals, appointments, and messages through mixed feeds: FHIR, HL7, files, and phones. A clinician assigns urgency. The decision is: which operational fact the assistant may handle, and which decision stays with a clinician.

The decision has four parts.

1. **Operational jobs.** Referrals, appointments, reminders, hours, status, contact-center handoff. These are access operations.
2. **Owned clinical decisions.** Urgency, diagnosis, care advice, triage. These stay with a clinician. The assistant does not take them.
3. **Feeds.** FHIR as a record shape. HL7 v2 as messages. Files and phones as ordinary paths. A version change is integration work. A file-only site gets queued updates.
4. **What evidence would change a path.** A live interface. A clinician owner. A feed specification. A non-goal written. A sponsor request to "triage" refused.

A **claim** is their sentence, or a figure they published. A **request** is what you will do next. A **fact** is a sentence you can point at in a file, a log, or a measurement you hold. "The assistant should triage" is a claim and a refused job. The operational fact — hours, a booked slot the system of record holds, a reminder due — can be a tool result.

This page is one vertical example. Later clients may be other sectors. The method is the same: operational work, human owners, honest feeds. [C05](C05-government-verticals.md) carries that transfer.

## 2. Why an FDE needs it

The rehearsal is a fictional health cluster. Later clients may be other sectors. Practitioners still need a clear operational boundary when the nouns are clinical. A fluent assistant that grades urgency has left engineering and entered a care decision. This library does not train that decision.

[T41](T41-legacy-feeds.md) carries legacy and sector feeds. [T38](T38-human-in-the-loop.md) carries human waits. This page shows those ideas on health-access nouns, without care protocols.

Public MOH pages such as Sehhaty are access context only. SFDA medical-device questions are background and must be escalated. This page is not legal advice.

## 3. Learning objectives

By the end of this topic you should be able to do the following.

1. Treat patient access as operations.
2. Keep clinical urgency with a clinician.
3. Integrate FHIR and HL7 as feeds.
4. Refuse triage as an assistant job.
5. Hand emergency wording to a human.
6. Sequence a file-only site as queued updates.
7. Treat FHIR version changes as integration work.
8. Escalate medical-device and legal questions.
9. Produce a health-access boundary note.
10. Transfer the owned-decision habit to a non-health client.

## 4. Prerequisites

[T41 — Legacy and sector feeds](T41-legacy-feeds.md), [T38 — Human-in-the-loop and bounded agency](T38-human-in-the-loop.md).

Neighbors: [T14](T14-workflow-mapping.md), [T19](T19-systems-of-record.md), [C01](C01-saudi-public-sector.md), [C05](C05-government-verticals.md), [T56](T56-responsible-ai.md).

## 5. Mental model

Hold five objects.

**Access operations.** Book a follow-up slot the calendar can confirm. Answer hours. Send a reminder. Show status. Hand a call to an agent with a summary.

**Clinical owner.** A clinician assigns urgency. A routing-list phrase hands to a human. The assistant does not grade.

**Feeds.** FHIR resources, HL7 messages, nightly files, phone calls. Each has a clock.

**System of record.** The schedule, the referral, the appointment. A chat sentence is not that system.

**Non-goal.** Triage, diagnosis, care advice. Written.

```text
patient access question
      |
operational?  ->  hours, status, slot, reminder
      |
clinical urgency or care?  ->  human clinician
      |
emergency wording  ->  human
      |
feed clock  ->  live, message, or file
      |
boundary note
```

Referrals, appointments, reminders, and the contact center are operational. Diagnosis and urgency are not the assistant's job.

## 6. Decision rules

1. **A clinician owns urgency.** Weak move: the assistant ranks the queue by symptoms.
2. **Emergency wording hands to a human.** Weak move: the assistant continues the chat.
3. **FHIR version changes are integration work.** Weak move: assume last year's resource shape.
4. **HL7 is a feed.** Weak move: treat a message ack as a completed clinical act.
5. **No care protocol in the assistant.** Weak move: advice on treatment, dose, or diagnosis.
6. **Live promise only where the interface can confirm.** Weak move: booked on a file-only site.
7. **Status is a tool result.** Weak move: hours from model memory.
8. **Handoff carries a summary.** Weak move: empty screen pop.
9. **Escalate device and legal questions.** Weak move: decide SFDA scope from a blog.
10. **Write the boundary note.** Weak move: a verbal "we won't triage."

Evidence that would change a path includes a live schedule interface, a named clinician owner, a feed spec, and a written non-goal. A sponsor request to triage leaves the clinical owner unchanged.

## 7. Foundations at working depth

### 7.1 Access is operations

Patient access work includes referrals, appointments, reminders, hours, status, and the contact center. These jobs have systems of record, clocks, and human coordinators. An FDE can help those jobs. The FDE does not become a clinician.

### 7.2 Urgency stays with a clinician

A clinician assigns urgency. The assistant does not triage. Emergency wording is handed to a human. A routing list can name phrases that create a handoff. This page gives no care protocol, no symptom list as advice, and no triage rule. The engineering rule is the handoff and the non-goal.

### 7.3 FHIR as a record shape

FHIR is a public interoperability standard. Resources such as Patient, Appointment, Schedule, and Slot are shapes for operational records. Versions change. A version change is integration work: read the spec the client runs, map fields, test. This page does not teach clinical content of those resources. It teaches that the shape is a feed contract. [T08](T08-http-api-contracts.md) carries contracts. [T41](T41-legacy-feeds.md) carries sector feeds.

### 7.4 HL7 v2 as messages

HL7 v2 is a message feed. Scheduling messages, acknowledgements, and retries are integration facts. An acknowledgement is not a completed clinical decision. Receipt, ack, and the business write stay distinct. [T40](T40-events-idempotency.md) carries idempotency.

### 7.5 Files and phones

Some sites publish only a nightly file. Daytime requests stay queued. Invent no wait. Phones remain a channel. A phone-only patient needs a path they can use. [T61](T61-delivery-judgment.md) and [T62](T62-adoption-training.md) carry those habits.

### 7.6 Public access context

Public MOH pages and Sehhaty are access context: people book and look up services. They are not a care protocol for the assistant. Confirm current official pages. Do not freeze a figure from memory.

### 7.7 Medical-device questions

SFDA medical-device questions are background and must be escalated. Whether a given assistant is a regulated device is a legal and regulatory question. This page does not answer it. Write the question. Escalate.

### 7.8 WHO ethics as background

WHO health AI ethics materials are public background on accountability and human oversight. They are not a care protocol and not Saudi legal advice. Escalate application questions.

### 7.9 Contact-center handoff

When a call moves to an agent, the screen carries a short summary. Empty summary fails. Full transcript as summary fails the agent. Operational handoff, not clinical grading.

### 7.10 Transfer

If the client is not health, name the equivalent owned decision: eligibility, sanction, dispatch priority, certificate issuance. The method stays. The nouns change. [C05](C05-government-verticals.md).

### 7.11 Identity and audience

A patient, a clerk, a clinician, and a service identity are different actors. A service token must not open a staff console. A patient must not see a staff note. [T42](T42-identity-sso.md), [T33](T33-permission-aware-retrieval.md). Audience is an access rule. This page does not discuss clinical content of staff notes.

### 7.12 Clocks in access work

Referral time, booking time, arrival time, and file time answer different questions. A wait figure that uses the booking date as the start can hide a long referral wait. Name the clock. [T19](T19-systems-of-record.md). Invent no wait figure.

### 7.13 Reminders as operational messages

A reminder is an operational message about a booked slot or a due access step. It is not care advice. If the slot is cancelled, the reminder path must hear the cancellation. [T40](T40-events-idempotency.md). A late HR leave that cancels a published session is an operational event. This page gives no clinical instruction about the visit.

### 7.14 Two-site honesty

One site may have a live calendar. Another may have a nightly file. The assistant may confirm only where the interface can confirm. [T61](T61-delivery-judgment.md). Write the site rule in the boundary note.

### 7.15 What this page will not contain

No diagnosis criteria. No triage categories as advice. No treatment. No dose. No interpretation of a lab. No emergency clinical protocol. The operational rule is handoff to a human and a named clinician owner.

### 7.16 Operational access, clinical ownership

Health access work includes referrals, appointments, reminders, hours, and contact-center handoff. Those jobs are operational. Diagnosis, treatment, and urgency are not the assistant's job. A clinician assigns urgency. Emergency wording is handed to a human. The assistant does not triage. Give no care protocol.

FHIR is a record shape. A version change is integration work. HL7 v2 is a feed. A site that only drops a nightly file cannot support a live promise. [T41](T41-legacy-feeds.md).

Public MOH pages, including access channels such as Sehhaty, are access context only. They are not a care protocol and not this client's interface contract. Confirm current official pages.

SFDA medical-device questions are background and must be escalated. The FDE does not decide whether a tool is a medical device. Counsel and the clinical-safety owner answer.

A sponsor may ask the assistant to triage. The FDE refuses and writes the non-goal. The first slice can still be status, booking of an already-approved follow-up, or a reminder.

Later clients may be other sectors. The method transfers. The clinical boundary stays when the client is clinical. [C05](C05-government-verticals.md).

This topic is not legal advice. Course laws stay fictional. The rehearsal client is fictional.

### 7.17 Mixed feeds on a clinic path

A clinic group may have one site on a modern appointment API and another site on a nightly file. Offer live status where the interface can confirm it. Offer queued updates for the file-only site. Do not promise a live slot the file cannot confirm. [T39](T39-enterprise-integration.md).

Identity still matters. One person is not one row. A reminder sent to the wrong contact is an operational failure. [T21](T21-identity-resolution.md).

The contact center needs a short handoff: who, what was asked, what was done, what remains. Emergency wording is handed to a human. The assistant does not grade urgency.

The health-access boundary note names operational jobs, the clinical owner, the feeds, and the non-goal of triage. Give no care protocol. Not legal advice.

### 7.18 What the assistant may do in patient access

The assistant may show appointment hours, referral status, missing documents, and reminder facts, when the feed and the authorization allow it. The assistant may hand emergency wording to a human. The assistant may not triage, diagnose, or advise on care. A clinician assigns urgency.

FHIR version changes are integration work. HL7 is a feed. A nightly file changes the promise. Public access pages are context only. Medical-device questions are escalated. Give no care protocol. This topic is not legal advice.

The boundary note is the artifact: operational jobs, clinical owner, feeds, non-goals.

### 7.19 Access jobs versus clinical jobs

Access jobs: hours, status, missing documents, reminders, handoff. Clinical jobs: urgency, diagnosis, treatment. The assistant may support access jobs. A clinician owns clinical jobs. Emergency wording is handed to a human. Mixed feeds still change the promise. Give no care protocol. Not legal advice.

A later non-health client still uses the same method. The clinical boundary applies when the client is clinical. [C05](C05-government-verticals.md).

### 7.20 Boundary note

The health-access boundary note names operational jobs, the clinical owner, the feeds and clocks, the non-goal of triage, and the handoff for emergency wording. A clinician assigns urgency. The assistant does not triage, diagnose, or advise on care. Give no care protocol. This topic is not legal advice.

A file-only site gets queued updates. A live promise waits for a live interface. Public access pages remain context only. Medical-device questions are escalated.

### 7.21 Operational boundary

Keep the assistant on access jobs. Keep urgency with a clinician. Hand emergency wording to a human. Treat FHIR and HL7 as feeds. Refuse triage. Give no care protocol. Escalate medical-device questions. This topic is not legal advice.

The rehearsal is fictional. Later health clients reuse the boundary. Later non-health clients reuse the method, not the clinical nouns.

### 7.22 Contact-center handoff on an access path

A contact-center agent who receives a transferred call needs a short summary: who called, what was asked, what the system already showed, and what remains. An empty summary forces the caller to start again. The assistant may prepare that summary from operational facts the agent may see. The assistant may not add an urgency grade. If the caller uses emergency wording, the path hands the call to a human and stops the access script.

The handoff is an operational object. It has an owner, a clock, and a refused clinical field. A screen pop that pastes a full transcript is not a handoff. A screen pop that hides the remaining task is not a handoff either. [T38](T38-human-in-the-loop.md) and [T68](T68-operator-interfaces.md). A reminder that goes to the wrong contact is an operational failure, not a clinical one. Identity stays a data problem. [T21](T21-identity-resolution.md). The boundary note records that failure mode beside the clinical non-goal. Hours, status, and reminders stay operational facts. Urgency stays with a clinician. A live slot promise waits for a live calendar.

## 8. Worked example on a parallel case

A fictional clinic group wants an assistant to book follow-up slots and answer hours. The invented facts belong to this group. They are not the rehearsal client.

Urgency stays with the clinician. Emergency wording hands to a human. Hours come from the circular in force, retrieved and cited. A slot at the main site can be held and confirmed on the live calendar after a coordinator acts. A site with only a nightly file gets queued updates. The patient screen says queued. Invent no wait.

The sponsor asks the assistant to "triage inbound messages." The FDE refuses and writes the non-goal. The contact-center handoff carries a short summary. No care advice appears in the assistant.

## 9. Judgment under client constraints

A sponsor may ask the assistant to "triage." The FDE refuses and writes the non-goal.

A file-only site may be politically loud. Sequence queued updates. Do not promise live confirmation.

A FHIR version may differ across sites. Treat it as integration work.

A device-classification question may arise. Escalate.

## 10. Where this appears in an FDE engagement

The whole rehearsal, as operational healthcare. Later health clients reuse the boundary. Non-health clients reuse the owned-decision habit.

The running rehearsal client is the fictional Al-Waha Health Cluster. This topic leaves Al-Waha questions for the course. It names no Al-Waha feeds, counts, or measurements. It gives no care protocol.

On a later health client, name operational jobs, name the clinician owner, name the feeds, and write the non-goal.

## 11. Failure modes

**Assistant grades urgency.** Clinical owner skipped.

**Care advice.** Protocol entered the assistant.

**Live promise on a file-only site.** Interface lie.

**FHIR version assumed.** Integration skipped.

**HL7 ack as completion.** Write skipped.

**Emergency wording continued in chat.** Handoff skipped.

**Hours from memory.** System of record skipped.

**Empty handoff summary.** Agent rediscovers the call.

**Device question answered from a blog.** Escalation skipped.

**Boundary note missing.** Triage remains a wish.

## 12. Field checklist

- Operational jobs named.
- Clinical owner named.
- Feeds named, with clocks.
- Non-goal written: no triage, no diagnosis, no care advice.
- Emergency wording handed to a human.
- File-only site queued.
- FHIR version named.
- HL7 treated as a feed.
- Handoff summary named.
- Device and legal questions escalated.
- Boundary note written.

## 13. Artifact or evidence

A health-access boundary note.

**Must contain.** Operational jobs. Clinical owner. Feeds and clocks. Non-goals. File-only sites. Handoff. Open regulatory questions.

**Must not claim.** That the assistant may triage. That this page is a care protocol. That this page is legal advice.

**Traceability.** A later reader can see which jobs the assistant may handle and which decision stays with a clinician.

## 14. Course lookup

Week 1 Day 01 onward, as background for the rehearsal. Later health clients.

This topic does not unlock a day and does not contain lab answers. Healthcare stays operational.

## 15. Review, transfer, and further reading

### Review

1. What may the assistant do in patient access?
2. Who owns urgency?
3. What happens to emergency wording?
4. Why is FHIR a feed shape?
5. Why is HL7 a feed?
6. What does a file-only site get?
7. Why escalate SFDA questions?
8. What belongs in the boundary note?
9. What must the note not claim?
10. If the client is not health, what is the equivalent owned decision?

### Transfer prompt

If your client is not health, name the equivalent owned decision. Write the operational jobs the assistant may handle.

### Further reading

Confirm current official pages. Not legal advice. Not a care protocol.

- FHIR public overview. https://hl7.org/fhir/
- [T41](T41-legacy-feeds.md); [T38](T38-human-in-the-loop.md).
- WHO health AI ethics, as background.
- Public MOH and Sehhaty pages, as access context only.

## 16. Instructor slide spine

Lean slides. One idea each. Do not paste the topic onto the slides.

1. **Access is operations.**
2. **Clinician owns urgency.**
3. **Emergency wording to a human.**
4. **FHIR and HL7 as feeds.**
5. **No triage by the assistant.**
6. **File-only site.** Queued updates.
7. **Clinic-group example.** Book and hours. No triage.
8. **Boundary note.**
9. **Transfer.** Owned decision in another sector.
10. **Not a care protocol. Not legal advice.**
