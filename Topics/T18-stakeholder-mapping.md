# T18 — Stakeholder mapping and organizational reality

This topic is about **who holds a decision, and who can stop the next step**. The decision it trains is: whom to treat as sponsor, operator, security, data owner, domain owner, and procurement; which person decides a named question; which person can block; what to refuse when a title is treated as authority; and what evidence would change the map.

Read [How to use this library](00-how-to-use.md) if this is your first topic. Prerequisites are named in section 4.

## 1. What this topic is, and the decision it trains

**Stakeholder mapping** names the people and named roles who can affect a change, who are affected by it, and who must authorize it, then records what each person decides and what each person can stop. **Organizational reality** is the set of decision rights, vetoes, clocks, and informal habits that actually govern the client's operation. An org chart shows reporting lines. Reality is who can grant access on Tuesday, who stamps the paper, who owns a field's meaning, and who can refuse a vendor.

A **stakeholder**, in this topic, is a named person or a named role whose decision, refusal, or daily work can change whether the engagement proceeds, whether a system may run, or whether the client's operation actually changes. "The business," "IT," and "the users" hide the person who will later say yes or no.

The six seats this topic requires are:

| Seat | Working meaning |
| --- | --- |
| **Sponsor** | The person who asked for the work, holds the outcome the board will ask about, and can keep the engagement alive. The sponsor sentence is a **claim**: their sentence, or a figure they published. |
| **Operator** | The person who does the current work on the floor: opens the file, stamps the paper, books the slot, or answers the caller. The operator holds the floor's nouns and verbs. |
| **Security** | The person or named office that decides whether a grant, a zone, a vendor processor, or a copy of material is allowed. Security can stop a path the sponsor wants. |
| **Data owner** | The person accountable for a named data set: its classification, its permitted use, and whether an extract may leave the system that holds it. |
| **Domain owner** | The person who owns the business decision and the meaning of the work. If a person already owns a decision, the work of automating that decision is **blocked**. |
| **Procurement** | The person or named office that decides whether a purchase, a license, a contract, or a vendor onboarding can proceed, and on what clock. |

**Who decides** is a question about a named decision. "Who is in charge of this project?" is too coarse. Finish the verb: who may use this data set for this purpose; who may let this vendor process this class of text; who stamps a file complete; who assigns urgency; who can buy before a date.

**Who can block** is a question about a named next step. A person can block by refusing a required approval, withholding a grant, declining to use the path, owning a decision the system must leave alone, or failing to complete a purchase before a clock the sponsor has already named. A **stage gate** is a required approval on the path from idea to go-live. A gathering can discuss a gate. The person who holds the approval can block.

After a first conversation you should be able to write six named seats, decisions with one decider each, next steps with the person who can stop each step, and a refusal: sponsor enthusiasm is not permission, the org chart is not the floor, and construction waits while a named blocker remains unasked. Evidence that would change the map includes a document that is **in force** (status, dates, and site make it the rule today), a grant record, a RACI row, an operator interview, and a procurement clock you can point at.

A weak map lists titles from a slide. A working map names people, decisions, and vetoes, and marks every sentence as claim, request, or fact. A **request** is what you will do next. A **fact** is a sentence you can point at in a file, a log, or a measurement you hold.

## 2. Why an FDE needs it

A **forward deployed engineer** embeds with one client, owns a production outcome, and leaves something the client can run. Outcome ownership means done is a change in the client's operation. A system that the operator will not use, that security will not allow, that the data owner will not release, that the domain owner will not accept, or that procurement cannot contract, has not reached that outcome.

RAND's 2024 interviews with practitioners on failed artificial-intelligence projects named misunderstanding of intent among the leading reported causes. Treat that as interview evidence, not as a census. In the field, that misunderstanding often arrives as a stakeholder error: the team heard the sponsor, treated the sponsor as the organization, and later found that a different person owned the decision, the data, the grant, or the purchase.

Arrival work already asks you to hear the ask, unpack a product sentence into jobs, and interview people who live with the work. Stakeholder mapping is the companion habit. Interviewing only the sponsor learns the org chart's version of the work. The sponsor knows the board's figure, the vendor's figure, and the date. The operator knows which circular is actually used. Security knows which grant the morning can honestly request. The data owner knows which extract is allowed. The domain owner knows which decision stays with a person. Procurement knows whether a license can exist before the date on the sponsor's slide.

Palantir's original pairing named the product and stakeholder work **Echo** and the technical outcome work **Delta**. Stakeholder mapping sits in the Echo seat and protects the Delta seat. A design that cannot name who decides and who can block later fails as architecture, access, or adoption. Those failures were already present on the first morning as unnamed people.

The competency under load is **discover the real problem**. A discovery that never reaches the six seats learns a wish. Secondary load sits on communication: a map a later reader can use, an access request an approver can grant or refuse, and a readout that names the open gate and the unnamed owner.

Later course work returns to the same seats: a statement of work needs a sponsor; a data contract needs a data owner; a security review needs security; blocked work needs a domain owner; rent-versus-buy needs procurement timing; handover needs one Accountable person per operating row. The first map is incomplete. It is still required.

## 3. Learning objectives

By the end of this topic you should be able to do the following.

1. Define stakeholder mapping as a record of named people, named decisions, and named vetoes, and distinguish that record from an org chart.
2. Name the six required seats — sponsor, operator, security, data owner, domain owner, and procurement — and state what each seat typically decides and what each seat can block.
3. Separate "who decides" from "who can block," and write both as questions about a named decision or a named next step.
4. Treat a sponsor sentence, including a date and a product name, as a claim, and keep the sponsor distinct from the domain owner.
5. Treat an org chart, a workshop vote, and a confident title as claims until a document in force, a grant record, or a floor interview supports the decision right.
6. Write a RACI row with exactly one Accountable person, and refuse "the team," a department, or a model as Accountable.
7. Mark blocked work when a named person already owns the decision, and leave that decision with its owner.
8. Record procurement timing as a constraint on the path, including a purchase that cannot arrive before a named date.
9. Produce a stakeholder map a later reader can use: seats, decisions, blockers, evidence labels, open questions, and the next request.
10. Carry the same method to a later client, including the course rehearsal, without treating this topic as a solved case.

## 4. Prerequisites

Read [T13 — Discovery interviews and watching the work](T13-discovery-interviews.md) before this topic. T13 trains the interview: the other person answers the question you asked; an opening line is a claim; a useful follow-up asks for a past instance, a document, a system, a clock, an owner, and the floor's nouns and verbs. Stakeholder mapping depends on that craft. A map written from a kickoff slide, with no interview of the operator and no request for the document that names an approver, is a guess.

You should already hold the course meanings of claim, request, fact, stage gate, and in force, as used in [the glossary](glossary.md). You should also be willing to stop at the gate you are actually in. This topic does not teach lab steps, and it does not answer the rehearsal client's questions.

Nearby topics you may open later: [T14](T14-workflow-mapping.md) for the path the operator actually walks, [T17](T17-scoping-sow.md) for non-goals and the statement of work, [T51](T51-cost-capacity.md) for procurement timing, [T57](T57-regulation-sign-off.md) for use-case sign-off, and [T63](T63-handover.md) for operating ownership after you leave.

## 5. Mental model

Hold seven pictures in mind.

**Six seats, one client.** The client is one organization and many decision rights. A sponsor can open a door and still be unable to grant an extract, approve a zone, buy a license, or take a domain decision. Fill the six seats. An empty seat is a finding: write "unnamed," and write the request that would name it.

**Authority is decision-specific.** Finish the verb: grant, classify, stamp, pay, buy, go live, assign urgency, refuse a file.

**A veto is a fact about the path.** If a gate document in force requires security approval before a pilot, security can block the pilot. If the operator must use the path, the operator can block adoption. If a person already owns a decision, that owner can block automation of it. The path predicts the veto.

**The org chart is a claim about reporting.** Reporting lines do not tell you who stamps the paper, who holds the circular in force, who can approve a grant this week, or who can stop a vendor. Start from the chart. Confirm rights from documents, grant records, and interviews.

**Informal power still has a name.** The clerk who knows which draft the counter uses, the Thursday deputy, and the vendor who can delay a credential belong on the map as people. Their sentences stay claims until a held file supports them. Informal power does not replace a named Accountable person.

**The map is evidence, and it changes.** Date the map. An interview, a circular, a refused grant, or a lead time can move a name. Two disagreeing documents stay as two accounts until someone with authority settles them.

**Decide, consult, inform, and block are different acts.** A consulted person may be unable to decide. An informed person may still block later if a required approval was skipped. RACI, defined in section 7, is the compact form. The six seats tell you whom to place. RACI tells you what each person does on one named row.

The loop is short. Hear the sponsor. Name the six seats. Ask who decides. Ask who can block. Interview the operator. Request the approver's document. Mark claims. Write the refusal. Update the map when evidence arrives.

A power-interest grid is a first sort for a quiet blocker. It does not replace the decision-rights table. A data owner with little interest in the product name can still hold high power over an extract.

## 6. Decision rules

Use these rules when the room is impatient.

**Rule 1. Fill the six seats with named people or named roles.** If a seat is unknown, write "unnamed" and the request that would name it. Weak move: "stakeholders include the business and IT."

**Rule 2. Keep the sponsor sentence as a claim, and keep the sponsor distinct from the domain owner.** A date and a product name stay inside the claim. Weak move: treat the sponsor as owner of every verb in the opening sentence.

**Rule 3. Ask "who decides?" only with a finished verb.** Extract use, completeness, urgency, vendor processing, and purchase are different questions. Weak move: one owner for the whole engagement.

**Rule 4. Ask "who can block?" for each next step.** Access, data use, zone, domain decision, purchase, pilot, go-live, and daily use are different steps. Weak move: assume a supportive sponsor has cleared every later approval.

**Rule 5. A document in force beats a wish, and it beats a title.** A draft remains a draft. Weak move: treat a senior preference as a temporary exception.

**Rule 6. The org chart starts the name list. It does not close the map.** Confirm each right from a document, a grant record, or a floor interview. Weak move: copy the chart and stop.

**Rule 7. One Accountable person per decision row.** "The team," a committee with no chair named, and a model are unfinished Accountable cells. Weak move: two Accountable names so that nobody is offended.

**Rule 8. If a person already owns the decision, mark the work blocked.** Leave the decision with its owner. Weak move: put the verb in scope because the product sentence included it.

**Rule 9. Security and the data owner can stop a path the sponsor wants.** A grant, a classification, a zone, and a permitted use are their decisions. Weak move: request full history because the sponsor offered "whatever you need."

**Rule 10. Procurement timing is a constraint on the first map.** Ask whether a license or onboarding can exist before the sponsor's date. Weak move: treat buying as later administration.

**Rule 11. The operator can block adoption.** Outcome ownership includes use. Weak move: treat a sponsor demo as evidence of adoption.

**Rule 12. An unasked blocker is still a blocker.** Write the seat, the unasked status, and the request. Weak move: omit security or procurement because they missed the kickoff.

**Rule 13. Two accounts stay as two accounts.** Keep both names until someone with authority settles them. Weak move: cite the convenient name as history.

**Rule 14. Update the map when evidence arrives, and date the change.** Weak move: keep kickoff names after the floor has named different owners.

## 7. Foundations at working depth

### 7.1 Stakeholder identification as a professional habit

ISO/IEC/IEEE 29148 describes requirements as obligations that address stakeholder concerns. A capture that records only the sponsor's opening line has skipped that work. Zowghi and Coulin treat finding sources and analysing stakeholders as elicitation work. Those pages are background. The engagement rule is local: name the people, then ask what each person decides.

Freeman's definition of a stakeholder as a party who can affect or is affected by objectives is wide enough to include applicants and callers. The working artifact still needs the six seats, the decisions, and the vetoes.

Mitchell, Agle, and Wood sort stakeholders by power, legitimacy, and urgency. A person with power and legitimacy, and little urgency about the sponsor's date, can still block. Mendelow's power-interest grid is a workshop sketch. High-power, low-interest people need enough contact that they are not surprised into a late veto. Operators often sit in low power and high interest, and they hold the floor. The grid is a sort. The decision-rights table is the map.

### 7.2 The six seats at working depth

**Sponsor.** The sponsor asked for the work, or will answer for the outcome. The sponsor typically decides whether the engagement continues, which outcome the board will see, and whether a proposed scope is worth defending. The sponsor can block by withdrawing support, refusing a readout, or insisting on a date the path cannot keep. The sentence remains a claim. Assume sponsor and domain owner are different people until evidence joins the seats. Unpack the product sentence into jobs, then ask which jobs already have an owner.

**Operator.** The operator does the current work: opening letters, stamping completeness, receiving drawings, admitting a truck, answering a caller. The operator decides how the path is walked, which exception is used today, and whether a new path is usable. The operator can block adoption by keeping the old path, refusing a tool that adds steps, or withholding the noun the design needed. Interview the operator. Watch the work when you can. Operator sentences stay claims until a held file supports them. "The users" is an unfinished seat.

**Security.** Security decides whether a person, service, vendor, or copy of material may hold a named privilege, in a named **zone** (a place a system can run), for a named duration. **Residency** is where a field may be stored and processed. Security can block an access request, a vendor processor, a public-cloud path for private text, a personal assistant license, and a go-live that skipped a required review. On a first morning, security is often the least-privilege approver, or the office that names that approver. The requester is the engineer who will hold the access. A persona name is someone you may interview. Security also owns, or jointly owns, the assistant-use rule in force. Training use, retention, and subprocessors are three facts.

**Data owner.** The data owner is accountable for a named data set: classification, permitted purpose, retention as the client's rule states it, and whether an extract may be created. A **data steward** cares for the data day to day. Record both when both exist. A department on a catalog page is not an owner. The data owner can block an extract, a join, a training use, a retrieval index, and a notebook copy. Name the register, the letter store, the payment file, or the identity table. DAMA distinguishes ownership, stewardship, and custody. A **system of record** holds the fact. The data owner answers for that set. A dashboard is not the owner.

**Domain owner.** The domain owner holds the business decision and the meaning of the work: coverage, a completeness exception, payment urgency, permit priority, cargo priority. In a health setting, a clinician assigns urgency. The assistant does not triage. Leave the decision with that owner. Give no care protocol. **Blocked** means a named person already owns the decision. Do not build it. If two clocks disagree, the domain owner settles which clock the operation uses. If the seat is absent from the kickoff, write "unnamed" and request the interview.

**Procurement.** Procurement decides whether a purchase, license, vendor statement of work, or onboarding can proceed, and on what clock. Procurement can block a sketched vendor, a late license, a contract that cannot keep processing in the allowed zone, and a renewal the operation assumed would continue. A lead time is a clock. A sponsor date is a claim. Record the collision when the date sits inside the lead time. T51 later treats cost and procurement timing. This topic requires the seat and the clock on the first map. A vendor account manager is a stakeholder, and is neither procurement nor the sponsor.

### 7.3 Who decides, and who can block

Write two tables. The first table is decisions. Each row is one verb. Each row has one decider.

| Decision | Typical decider | Evidence that would confirm |
| --- | --- | --- |
| Continue or stop the engagement | Sponsor | Charter, kickoff note, later readout |
| Permit a data set for this purpose | Data owner | Classification rule, extract approval |
| Grant access to a named resource | Security, or the approver security names | Grant record, access rule in force |
| Allow a vendor or a zone for a class of text | Security, sometimes with the data owner | Zone map, assistant-use rule, contract |
| Stamp a file complete, or refuse it | Operator, under a rule the domain owner holds | Circular in force, observed stamp |
| Assign urgency, coverage, or another owned call | Domain owner | Rule in force, named role |
| Buy, license, or onboard a vendor | Procurement | Buying rule, lead-time note |
| Pass a stage gate | The approver the gate document names | Stage-gate document in force |
| Use the path in daily work | Operator | Observed use, adoption refusal |

The second table is blockers. Each row is a next step. Each row names who can stop it.

| Next step | Who can block | How the block appears |
| --- | --- | --- |
| Interview the floor | Sponsor, operator's manager, or access rules | Floor remains closed |
| Receive a data slice | Data owner, security | Extract refused or delayed |
| Place text in a model | Security, data owner | Zone or classification refusal |
| Automate an owned decision | Domain owner | Decision marked blocked |
| Buy the sketched vendor | Procurement | Lead time, contract, or zone failure |
| Call the work a pilot | Gate approver, security, domain owner | Gate remains open |
| Change the operation | Operator | Path unused |

A person can appear in both tables. Security decides grants and can block a pilot. The domain owner decides an owned call and can block automation of that call. The operator decides daily use and can block the outcome. Consulted people can delay. Informed people can escalate. Keep "decides" and "can block" as the two columns that change the next action.

### 7.4 RACI as the compact form

**RACI** assigns Responsible, Accountable, Consulted, and Informed. Several people may be Responsible. Accountable is the single person who answers for that row. PMI's public note states the carrying rule: every row has exactly one Accountable person. "The team" is not Accountable. An assistant is not Accountable.

Use RACI after the six seats are named. After interviews, the operator may be Responsible for a stamp, the domain owner Accountable for the completeness rule, security Consulted on the grant, and the sponsor Informed. RACI does not replace the blocker table. A Consulted security office can still hold a required approval. If the gate document in force requires that approval, write it on the blocker table.

### 7.5 Evidence labels, gates, deputies, and what changes the map

Every cell on a stakeholder map is a claim, a request, or a fact. A kickoff name stays a claim until a document in force or a confirmed interview supports the right. A grant security issued is a fact about that grant. A lead time in a buying note remains their figure until you have timed a purchase. Mark every number as said, counted, or measured. If the sponsor said "security is fine with it," write that claim and request the security seat.

Cooper's Stage-Gate writing treats a gate as deliverables, criteria, and a go, kill, hold, or recycle decision. The client's in-force document names the gates and the approvers. Intake can name a problem, users, and a sponsor. It leaves later risk unclassified, a personal-data assessment unopened, and a pilot unapproved. Stop at the gate you are actually in. NIST AI RMF Map asks for purpose, users, setting, and constraints. Map does not close a gate.

Record a named deputy. Record absence as a clock. A workshop vote is a preference record. People who can block may be absent.

A name on the map changes when a document in force names an approver, data owner, or domain owner; a grant record appears; an operator interview is confirmed by a held file; a lead time collides with the sponsor's date; security, the data owner, the domain owner, or the operator refuses; or a named authority settles two disagreeing documents. A sponsor restatement, a vendor figure from another site, a workshop vote, and a laptop prototype do not change the map.

## 8. Worked example on a parallel case

The facts below are invented for this parallel case. They are distinct from any rehearsal-client file. Protected claimant text stays out of prompts.

You arrive at **Sadir Mutual**, a fictional insurer with motor and property claims offices. Winter storm season is eight weeks away. **Days-to-first-contact** runs from a letter arriving until a clerk speaks to the claimant. **Days-to-payment** runs from a complete file until payment is released. Clerks repeat first-contact. The board repeats payment. Both clocks can be sincere and still differ.

The Head of Claims Operations, Rana Al-Mutairi, meets you above the motor office. The slide already says:

> An AI intake desk, live before winter storms, that reads every claim letter, books every inspection, and decides which claims are urgent enough to pay first.

You copy the sentence in Rana's words and mark it as a claim. You unpack the verbs: read a letter, book an inspection, decide payment urgency. Users are people: claimants, intake clerks, inspection schedulers, and the adjudicator who currently decides payment order.

Rana says, "Everyone who matters is in this room. Security already knows. Procurement can catch up. The adjudicators will follow the desk." You write those sentences as claims.

| Seat | First-morning name | Label |
| --- | --- | --- |
| Sponsor | Rana Al-Mutairi, Head of Claims Operations | Claim from the kickoff. She asked for the work. |
| Operator | Intake clerks on the motor and property counters | Seat named as a role. People unnamed. |
| Security | Unnamed. Rana said "security already knows." | Request the office and the approver. |
| Data owner | Unnamed. The claims register was mentioned as "our system." | Request the owner of the register and of the letter store. |
| Domain owner | Unnamed. Payment urgency was described as a desk decision. | Request the person who currently decides payment order. |
| Procurement | Unnamed. Rana said procurement can catch up. | Request the buying office and the lead time for a new model vendor. |

You refuse to treat the room as the organization. Next requests: interview an intake clerk; request the assistant-use rule, the zone note, the completeness circular, the data-owner name, and the procurement lead time.

Intake clerk Yusuf Rahman walks through the last letter refused as incomplete. He says the counter uses Circular 14. He says draft Circular 18 is "what the new desk will use." He says the duty adjudicator decides payment order after a file is complete. He says clerks already book inspections, and the painful step is chasing missing papers. He says a vendor laptop was once refused because security had issued no visitor grant. Those sentences stay claims. You request both circulars. You do not paste a sample letter into a coding assistant.

Huda Saleh is named on a catalog page as steward of the claims register. The same page names "Claims Operations" as owner. Steward and owner are different seats. "Claims Operations" is a department. You request the named data owner.

Circular 14, in force, arrives. Completeness requires the listed papers. The duty adjudicator decides payment order among complete files. Clerks stamp completeness and do not assign payment order. Draft Circular 18 remains a draft and a second account.

Circular 14 names the duty adjudicator role. This week's person is still unnamed. Rana's verb "decides which claims are urgent enough to pay first" is blocked. A named role already owns that decision.

The access office names Faisal Nouri as Information Security Officer. Faisal writes that claimant letters are internal, that a public-cloud model may receive only public-classed content, and that a first grant can cover the kickoff pack and a development credential. Full letter history stays off the request. Faisal can block a pilot that sends letter text to the public model. Those sentences stay claims until the zone note and the assistant-use rule are held.

Procurement's buying note says a new unapproved model vendor needs contract review and onboarding. The said lead time is ten weeks. Storm season is eight weeks away. Both numbers are said. Procurement can block the sketched vendor even if a prototype runs. You record the seat, the clock, and the collision. You choose no vendor.

| Decision | Decider on this map | Label |
| --- | --- | --- |
| Continue the engagement | Rana Al-Mutairi | Claim from kickoff |
| Stamp a file complete | Intake clerk, under Circular 14 | Fact from Circular 14 |
| Decide payment order among complete files | Duty adjudicator | Fact from Circular 14; person this week still unnamed |
| Permit the claims register for this purpose | Named data owner, still unnamed; Huda Saleh is steward | Owner unnamed |
| Grant today's access | Faisal Nouri | Claim until the grant record exists |
| Allow letter text into a model | Faisal Nouri, with the data owner | Claim until zone note and classification rule are held |
| Buy or onboard a new model vendor | Procurement office | Buying note received; contact name still a request |
| Use a new intake path daily | Intake clerks | Adoption untested |

| Next step | Who can block | Status |
| --- | --- | --- |
| Receive letter history | Data owner and Faisal Nouri | Full history refused for this morning |
| Send letter text to a public model | Faisal Nouri | Path not allowed on current claims |
| Automate payment urgency | Duty adjudicator; Circular 14 | Blocked |
| Onboard a new vendor before storms | Procurement | Said lead time exceeds said season clock |
| Call the work a pilot | Gate approver named in the delivery rule | Gate still open |
| Change first-contact time | Intake clerks | Unasked as a group |

RACI for "stamp a file complete": Responsible, intake clerk. Accountable, duty adjudicator, because Circular 14 places the completeness rule with adjudication. Consulted, Huda Saleh. Informed, Rana Al-Mutairi. The Accountable cell is a reading of Circular 14, still to be confirmed. Rana does not take that cell merely because she sponsored the desk.

You refuse Rana's sentence as scope, payment urgency as a model job, draft Circular 18 as today's rule, full letter history as a first grant, an untimed vendor as a sketch, the work as a pilot, and "everyone who matters is in this room" as a map.

Asked when the desk will be live, you answer with the map: six seats, who decides, who can block, claims marked, stop at the open gate. A junior sketch that ranked payment urgency assumed the sponsor as domain owner, omitted security and procurement, treated the steward as the data owner, and treated the operator as "users."

## 9. Judgment under client constraints

Judgment on this topic is mostly visible refusal, written into the map.

**The sponsor is impatient.** Write the date inside the claim. Ask who decides each verb and who can block the next step. Offer the map as the morning's artifact. A prototype that ranks an owned decision has spent the date on blocked work.

**Security was absent from the kickoff.** Write the seat as unnamed or as named-from-a-claim. Request the approver. File a least-privilege access request in your own name. An absent security office can still block.

**The data owner is a department.** Write the department as an unfinished cell. Request the named person. A steward who answers tickets is a useful interview. The steward is not automatically the owner.

**The domain owner disagrees with the sponsor.** Keep both sentences. If the domain owner's rule is in force, it governs the decision. If no rule is in force, write that the decision right is unsettled and name who must settle it.

**Procurement cannot meet the date.** Record the collision. Ask which already-approved path, if any, can proceed inside the allowed zone. Do not promise a vendor the buying clock cannot deliver.

**The operator will not use the path.** Treat that sentence as a claim and as a blocker risk. Ask for the last time a new tool was refused, and why. A sponsor demo does not retire the operator seat.

**A workshop voted.** Record the vote as a preference. Invite the absent blocker. A vote cannot unblock a domain decision a circular left with a named role.

**The client is a public body.** Request the buying rules, classification rules, and named approvers that are in force. Real public institutions may appear only as background. Course laws stay fictional. Nothing here is legal advice.

**The client is a health organization.** A clinician assigns urgency. Emergency wording is handed to a human. The assistant does not triage. If a sponsor sentence includes triage, write it as a claim and leave urgency with the clinician who owns it. Give no care protocol.

**Two sites disagree.** Keep two accounts. Ask which document is in force for which site.

**The vendor offers to "handle stakeholders."** Record the vendor as a party. Keep the client's security, data-owner, domain-owner, and procurement seats with the client's people.

**The team is small.** The same person may occupy two seats. Record the join as a fact when evidence supports it. Do not skip the questions.

## 10. Where this appears in an FDE engagement

Stakeholder mapping appears on the first morning and returns whenever a new decision, grant, data set, vendor, or gate appears.

On arrival, the map names the sponsor, the users as people, and the seats that can stop access. The access request names the approver. Interview notes name the operator and the owner the operator mentioned. Intake can honestly claim a problem, users, and a sponsor. Later seats may still be unnamed. Unnamed is written down.

When leaders' numbers arrive, each figure needs an owner and a clock. When a thin slice is proved, the slice must stop where a person decides. When systems are connected, each interface has an owner who can block the path. When data is made honest, the data owner decides permitted use. When a use case is signed off, the gate document names the approver. When cost and capacity are chosen, procurement timing sits beside residency. When the system is handed over, each operating row needs one Accountable person.

The course rehearsal uses a fictional health cluster. This topic does not answer that client's questions, and it does not name that client's people as findings. Carry the method into the lab. Ask who the sponsor is, who the operators are, who can grant access, who owns the relevant data, who owns clinical urgency, and who can stop a purchase or a vendor path. The files and the interviews are where those names become your work.

On a later client the names change. The six seats remain. Who decides remains a finished verb. Who can block remains a next step.

## 11. Failure modes

These failures are generic. For each one, a later reader can see the damage in the artifact.

**The sponsor is treated as the organization.** Security, the data owner, the domain owner, and procurement are absent. The first refused grant arrives as a surprise.

**The org chart is treated as the floor.** The clerk who stamps the paper is never asked. The nouns-and-verbs list still holds only the sponsor's words.

**The domain owner is collapsed into the sponsor.** Payment urgency, permit priority, or clinical urgency is written as a product feature. Blocked work is unmarked.

**The steward is treated as the data owner.** An extract proceeds with no accountable owner.

**Security is treated as a later review.** The prototype uses a zone the assistant-use rule would refuse.

**Procurement is treated as administration after the build.** The lead time exceeds the date. The promise cannot be kept.

**"Who decides" is answered with a department.** A later reader cannot tell who will answer the next refusal.

**"Who can block" is never asked.** The gate, the grant, the owned decision, and the unused path were all able to stop the work.

**A workshop vote is treated as a decision.** Absent blockers remain absent.

**Two disagreeing accounts are collapsed.** A draft circular replaces the circular in force. The unsettled cause is hidden.

**The operator is named as "users."** Adoption is assumed.

**The map is never dated or updated.** The next request goes to the wrong person.

**Informal power is treated as gossip, or as authority.** The clerk's sentence is ignored, or it is written as a fact without a held file.

**The vendor fills a client seat.** A sales path is recorded as a client approval.

Junior work arrives with a sponsor, a product name, and a date. Arrival mapping starts the opposite habit: six seats, finished verbs, named blockers, claims marked, and a stop while a required owner remains unasked.

## 12. Field checklist

- Write the sponsor sentence in their words. Mark it as a claim. Keep the date and the product name inside the claim.
- Fill six seats: sponsor, operator, security, data owner, domain owner, procurement. Write "unnamed" where you cannot yet name the seat.
- Keep the sponsor distinct from the domain owner until evidence joins them.
- Ask who decides, with a finished verb, for each live question.
- Ask who can block each next step: access, data use, zone, owned decision, purchase, pilot, go-live, daily use.
- Treat the org chart as a starting name list. Confirm rights from a document in force, a grant record, or a floor interview.
- Interview the operator. Ask for a past instance, a document, a system, a clock, an owner, and the floor's nouns and verbs.
- Distinguish data owner from data steward. Refuse a department as an owner.
- If a person already owns the decision, mark the work blocked and name the owner.
- Request the security approver and the assistant-use rule. Keep secrets and private papers out of prompts.
- Request the procurement contact and the lead time. Compare that clock with the sponsor's date. Mark both numbers as said, counted, or measured.
- Write one RACI row for the live decision. One Accountable person. Refuse "the team."
- Keep two disagreeing documents as two accounts. A draft remains a draft.
- Date the map. Write open questions with an owner. Write the next request.
- Name the gate you are in. Stop. Choose no vendor and no model on the strength of an unfinished map.

## 13. Artifact or evidence

The learner should be able to produce a **stakeholder map** a later reader can use without the author in the room. The purpose is a decision-rights record.

The page contains: a header with client, date, author, purpose, and the gate the work is actually in; the sponsor sentence in exact words, marked as a claim; six seats, each with a name or "unnamed," the source of the name, and the label claim or fact; a decision table with one decider per live verb; a blocker table with who can stop each next step and a status of unasked, asked, refused, cleared, or blocked; a RACI slice with one Accountable person; clocks marked said, counted, or measured; disagreements kept as two accounts; refusals; and next requests, each with an owner.

A later reader must be able to answer: who asked for the work; who does the work; who can grant access; who owns the data; who owns the domain decision; who can buy; who decides each live verb; who can block each next step; what remains unnamed; and what you will do next.

The page must not claim that a sponsor wish is a decision right. It must not leave blocked work unmarked. It must not name a persona as the access requester. It must not paste secrets or private papers. It must not treat a workshop vote as a gate.

A thin first-morning map is acceptable. An empty seat written as "unnamed," with a request, is honest. A missing seat with no request is unfinished.

## 14. Course lookup

Open this topic on **Week 1 Day 01**, when arrival asks you to hear the ask, name users as people, earn access, and interview people who live with the work. The lecture chapter comes first. The lab comes after the lecture. This topic does not unlock the day and does not contain lab answers.

The same seats return later. Week 1 Day 02 asks who owns a clock and which decision is blocked. Week 2 asks who owns an interface and a sign-in path. Week 3 asks who owns a data set and a guideline in force. Week 4 asks who owns a grant, a vendor clock, a go-live approval, and an operating row. Weeks 5 and 6 are a different client. The six seats remain.

The [course map](course-map.md) lists the topics each day typically needs. T13 remains the interview craft this map depends on.

## 15. Review, transfer, and further reading

### Review questions

1. Why is an org chart a poor substitute for a stakeholder map?
2. Name the six required seats, and give one decision each seat typically holds.
3. Why must "who decides" be asked with a finished verb?
4. Give one example of a person who cannot decide the outcome and can still block the next step.
5. Why does the sponsor sentence remain a claim even when the sponsor is senior?
6. How does a data owner differ from a data steward?
7. What does blocked mean, and who can place a decision in that state?
8. Why can procurement block a date the sponsor has already announced?
9. Why does a RACI row need exactly one Accountable person?
10. A workshop votes to automate an owned decision. What do you write on the map?
11. Two documents name two different data owners. What do you keep?
12. What evidence would change a name on the map, and what evidence would leave the name as a claim?
13. Why is the operator a blocker of adoption?
14. On the Sadir Mutual case, which verb was blocked, and which document supported that reading?
15. What belongs on a first-morning stakeholder map, and what stays off it?

### Transfer prompt

Think of a real organization you know: a ministry desk, a hospital access office, a port, a municipality, a bank operations floor, an insurer. Use no rehearsal-client names.

Write one page: a sponsor-like sentence marked as a claim; six seats; three "who decides" rows; three "who can block" rows; one blocked owned decision; one document that would beat a leader's wish; one buying clock that could collide with a date; the next interview and document request.

Bring the page to the next teaching morning. Bring no rehearsal-client answers.

### Further reading

Summaries only. Job pages date quickly. Course laws stay fictional. Public pages are background. Nothing here is legal advice.

- RAND, *The Root Causes of Failure for Artificial Intelligence Projects*, 2024. https://www.rand.org/pubs/research_reports/RRA2680-1.html
- ISO/IEC/IEEE 29148, requirements engineering. Stakeholder concerns as a source of obligations.
- Zowghi and Coulin, survey of requirements elicitation. Finding sources and analysing stakeholders.
- PMI, stakeholder management and RACI note, 29 July 2026. https://www.pmi.org/blog/blog-posts/2026/07/27/15/54/stakeholder-management-raci
- Robert C. Cooper, Stage-Gate. A gate as deliverables, criteria, and a decision.
- NIST AI RMF Map playbook. https://airc.nist.gov/airmf-resources/playbook/map/
- Mitchell, Agle, and Wood, 1997. Stakeholder salience: power, legitimacy, urgency.
- Mendelow, 1991. Power-interest grid as a first sort.
- DAMA-DMBOK public descriptions of data ownership and stewardship.
- Palantir, Deployment Strategist day-in-the-life, 8 March 2022. https://blog.palantir.com/a-day-in-the-life-of-a-palantir-deployment-strategist-951cb59a5a96
- Rob Fitzpatrick, *The Mom Test*. Past instances, used with T13.
- Nielsen Norman Group, contextual inquiry. Watch the work when the floor is open.

## 16. Instructor slide spine

Eight to fourteen lean slides. One idea each. Do not paste this topic onto the slides.

1. **The decision.** Name who decides and who can block. A title is not a map.
2. **Six seats.** Sponsor, operator, security, data owner, domain owner, procurement. Empty seats written as unnamed.
3. **Org chart versus reality.** Reporting lines start the name list. Documents, grants, and the floor confirm rights.
4. **Who decides.** Finish the verb. One decider per row.
5. **Who can block.** Access, data, zone, owned decision, purchase, gate, daily use.
6. **Sponsor is not domain owner.** The opening sentence is a claim. An owned decision is blocked.
7. **Data owner is not steward.** A department is an unfinished cell.
8. **Procurement is a clock.** A lead time can beat a slide date.
9. **RACI.** One Accountable person. "The team" is unfinished.
10. **Sadir Mutual, one table.** Payment order stays with the duty adjudicator. Circular 14 is in force. Draft 18 is a draft.
11. **Failure.** Sponsor treated as the organization. Unasked blocker. Vote treated as authority.
12. **Artifact.** Seats, decisions, blockers, labels, refusals, next requests.
13. **Course lookup.** Week 1 Day 01. Files and interviews name the rehearsal seats. This topic does not.
14. **Stop.** Unnamed required seat, open gate, no construction.
