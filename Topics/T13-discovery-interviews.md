# T13 — Discovery interviews and watching the work

This topic is about **discovery interviews and watching the work**. The decision it trains is: whom to ask, what to watch, which sentences stay claims, which sentences you can already point at as facts, and what request to write next. A later reader of your notes must be able to reconstruct the session without you in the room.

Read [How to use this library](00-how-to-use.md) if this is your first topic. Prerequisites are named in section 4.

## 1. What this topic is, and the decision it trains

A **discovery interview** is a structured conversation whose purpose is to learn how work is actually done, who owns each decision, which documents and systems hold the facts, and which sentences in the room are still untested. **Watching the work** is the companion method: you sit with a person while they do a real instance of the job, and you record the nouns they use, the verbs they perform, the workarounds they no longer mention, and the clocks they actually follow.

The decision this topic trains has four parts.

1. **Whom to interview, and whom to watch.** A sponsor, a vendor, and a person who lives with the work hold different knowledge. Interviewing only the first two learns the org chart's version of the work.
2. **What to treat as a claim, a request, or a fact.** A confident sentence stays a claim until evidence supports it. A request is what you will do next. A fact is a sentence you can point at in a file, a log, or a measurement you hold.
3. **When a conversation is enough, and when you must watch.** People summarize. Habitual steps drop out of a spoken account. If the floor is open, watch a real instance. If the floor is closed, ask for a past instance and write the missing observation as an open question.
4. **What a reconstructable note must contain.** Session metadata, exact quotations kept apart from interpretation, claim, request, and fact labels, the follow-up that moved past the opening line, floor nouns and verbs, and open questions with an owner.

Refuse to treat the sponsor sentence as the plan. Refuse to stop at the opening line. Refuse to put paraphrase inside quotation marks. Refuse to promote a leader's figure into a measured fact. Evidence that would change the decision includes a held file that prints the named circular, a log that times the named clock, a watched instance that contradicts the spoken account, and a document in force that assigns a decision to a named person.

A weak engineer interviews the sponsor, records the slogan, and starts building. A practitioner writes the slogan as a claim, unpacks the jobs, asks for last Tuesday, watches when the floor is open, and leaves reconstructable notes.

## 2. Why an FDE needs it

A forward deployed engineer embeds with one client, discovers what is actually true, and leaves a system the client can run. Discovery is the first professional act of that embedding. Later measurement, approach choice, integration, and handover all inherit whatever the first conversations treated as true.

RAND's 2024 interviews with experienced AI practitioners ranked misunderstanding of intent and purpose as a leading reported cause of AI-project failure. Treat that finding as interview evidence about what practitioners believe. Quote no failure-rate slogan from it. The teaching point is narrower: the request that arrives is usually a proposed solution. Treat the solution as a hypothesis about a problem nobody has tested yet.

The sponsor knows the board's figure, the vendor's figure, and the date. The clerk who stamps the paper knows which circular is actually used, which clock the desk uses, and which workaround keeps the queue moving. People answer the question asked. A discovery that never reaches the floor learns the org chart.

OpenAI's public FDE descriptions treat discovery through production as one path. Palantir's original field pairing put discovery beside the technical outcome. Vinoo Ganesh, writing in Latent Space in September 2026, describes the field job as collecting a business's nouns and verbs. Nielsen Norman Group asks you to watch the work, because people summarize. Rob Fitzpatrick's *The Mom Test* asks for specific past instances. This topic puts those habits onto claim, request, and fact, and onto reconstructable notes.

Without this skill, later artifacts copy the sponsor sentence. An approach memo then assigns a model to a product name. A readout then reports a hoped-for reduction with no offered-call denominator.

## 3. Learning objectives

By the end of this topic you should be able to do the following.

1. Separate a **claim**, a **request**, and a **fact** in a kickoff, an interview, an observation, and a written note.
2. Unpack a sponsor product sentence into **jobs-to-be-done**, and name the person who currently does each job.
3. Collect **nouns and verbs** from the floor, keep sponsor vocabulary and floor vocabulary as two lists, and mark floor words as interview claims until a held file prints them.
4. Ask for a **past instance** of the work, and refuse a question that invites a slogan, a compliment, or a hypothetical future.
5. Conduct **contextual inquiry** when the floor is open: watch a real instance, record observed steps, and keep interpretation in a separate column.
6. Write **reconstructable interview notes**: metadata, exact quotations, labels, the follow-up that moved past the opening line, and open questions with an owner.
7. Mark every number as said, counted, or measured, and keep two disagreeing accounts as two rows.
8. Name the next request after a session: a document, a system, a clock, an owner, or a later observation.
9. Stop discovery at the gate you are actually in, and refuse to treat interview notes as a build authorization.
10. Produce notes a later reader can reconstruct without the author.

## 4. Prerequisites

Read [T01 — What a forward deployed engineer is](T01-forward-deployed-engineer.md) first. You need the operating-model test: one client, a production outcome, and a system the client can run after you leave. Discovery interviews serve that outcome.

You also need the course meanings of claim, request, and fact, as stated in the lecture [frameworks](../Lecture%20Notes/frameworks.md) page and in this library's [glossary](glossary.md). This topic reuses those words.

Related later topics, which this page does not replace: [T14](T14-workflow-mapping.md) for workflow mapping, [T15](T15-problem-framing.md) for problem framing, [T16](T16-baselines-measurement.md) for baselines, and [T18](T18-stakeholder-mapping.md) for stakeholder mapping. Interview notes feed those later pages. They do not close them.

## 5. Mental model

Hold seven pictures.

**The arriving sentence is usually a hire.** A **job-to-be-done** is the progress a person is trying to make in a situation. A product name is usually a proposed hire for several jobs. Unpack the verbs. Discovery lists the jobs. It chooses none.

**Three kinds of sentence sit in every session.** A **claim** is their sentence, or a figure they published. A **request** is what you will do next. A **fact** is a sentence you can point at in a file, a log, or a measurement you hold. A leader's wish does not override a document that is in force. Two documents that disagree stay as two accounts.

**People answer the question asked.** An opening line is a claim. If your question returns the opening line, the question missed. Ask a goal the floor already cares about, then ask for the document, the system, the clock, the owner, the noun, and the verb.

**A past instance beats a hypothetical.** "Would you use a desk that tells you when payment will happen?" invites a polite yes. "Walk me through the last claim that came back for missing papers" asks for a Tuesday that already happened. That Tuesday remains a claim until a held file supports it.

**Watching reveals what speech drops.** **Contextual inquiry** observes a person doing real work in the real setting. The person at the desk is the master of that work. A conference-room summary is a claim about how the work is remembered.

**The floor has its own language.** A **noun** is an object the floor treats as real. A **verb** is an action that moves a noun. Collect sponsor words and floor words as two lists. Canonical names belong to later design.

**A note is a reconstruction, and a reconstruction needs labels.** Quotation marks hold exact words. Interpretation sits outside the marks. Open questions name an owner.

The loop: hear the ask, unpack the jobs, separate claim from fact, ask for a past instance, watch when you can, collect nouns and verbs, write reconstructable notes, name the next request, stop at the open gate.

## 6. Decision rules

Use these rules when the room is impatient.

**Rule 1. Write the sponsor sentence in their words, then mark it as a claim.** A date and a product name are part of the claim. Weak move: paraphrase the wish into a charter and treat the paraphrase as scope.

**Rule 2. Unpack the product sentence into jobs, and name users as people.** Reach language such as "every desk" describes coverage. Weak move: write the facility list as the user list.

**Rule 3. Interview the people who live with the work, and the people who own the constraints.** The sponsor holds the board figure. The clerk holds the circular, the clock, and the workaround. Weak move: interview the sponsor and the vendor, then close the notebook.

**Rule 4. Ask for a past instance.** A hypothetical future invites a polite answer. Weak move: ask whether the person would use the proposed product.

**Rule 5. If the opening line returns, write the miss and change the question.** A restated slogan teaches the slogan. Weak move: record the opening line and treat the session as complete.

**Rule 6. A confident interview sentence stays a claim until you can point at a file you already hold.** If the named document is absent, request it through the proper path. Weak move: promote a named circular because the interviewee sounded certain.

**Rule 7. An interview sentence about last Tuesday remains a claim until a held file supports it.** A vivid recollection is still recollection. Weak move: treat a walked-through Tuesday as a measured fact.

**Rule 8. Watch the work when the floor is open.** People summarize, and habitual steps drop out of speech. Weak move: accept a conference-room walkthrough as observation.

**Rule 9. Record what you saw in one column, and what you inferred in another.** Weak move: write "the clerk was confused" as if it were a watched fact.

**Rule 10. Collect nouns and verbs from the floor, and keep sponsor words and floor words as two lists.** Weak move: keep only the sponsor's product vocabulary, or canonicalize on the first morning.

**Rule 11. Mark every number as said, counted, or measured.** Weak move: copy a board figure into a design with no clock.

**Rule 12. Two documents that disagree stay as two accounts.** Write what is settled and what still needs an owner. Weak move: cite the convenient sentence as history.

**Rule 13. A document that is in force beats a wish.** A draft remains a draft. Weak move: treat a senior preference as a temporary exception.

**Rule 14. Quotation marks hold exact words.** Paraphrase sits outside the marks. Weak move: put a cleaned sentence inside quotation marks.

**Rule 15. Every open question names an owner.** Weak move: write "need more information" with no person and no next request.

**Rule 16. Keep personal data, secrets, and private papers out of notes that will travel.** Interview notes are copies. Weak move: paste a claimant letter into the note "for context."

**Rule 17. Discovery notes do not authorize construction.** A stage gate is a required approval. Weak move: start a chat window because the interviews were interesting.

**Rule 18. If a named person already owns a decision, write that ownership as a constraint.** Weak move: treat a sponsor wish to automate that decision as a job the system should take.

**Rule 19. Stop at the gate you are actually in.** Weak move: write later-gate language as if the interviews had closed it.

## 7. Foundations at working depth

### 7.1 Claim, request, fact

The [frameworks](../Lecture%20Notes/frameworks.md) page states the frame you will use in interviews, approach memos, readouts, and proposals.

| Kind | What it is | What you do with it |
| --- | --- | --- |
| Claim | Their sentence, or a figure they published | Write it in their words. Leave it marked as theirs. |
| Request | What you will do next | Make it an action you can finish. |
| Fact | A sentence you can point at in a file, a log, or a measurement you hold | Cite the file. Keep the quotation exact. |

A claim can be sincere, senior, and still untested. The Head of Operations can believe the board figure. The figure remains a claim until you hold the producing file, and even then you mark it as their figure. A published vendor containment figure remains a claim about the site that produced it. **Containment**, in contact-center language, is the share of conversations a bot handles without a person. Attach every published figure to the site and the year that produced it.

A request is an action with a finish line. "Understand the claims process" is a mood. "Obtain the in-force claims procedure and last Thursday's bounce rows from the intake log, through the access path the client named" is a request. Write requests after each session.

A fact requires a pointer. "The in-force claims procedure says a named SIU officer owns fraud referral" is a fact if you hold that procedure and can cite the clause. "The clerk said the SIU officer owns fraud referral" is an interview claim until you hold the procedure. "The procedure says this" can be a fact about a held file even when the sentence inside the file is itself a rule the client wrote. Keep those two layers distinct: the file exists and says X; whether X is the operational truth of last Tuesday still needs a log, a watch, or a measurement.

Mark every number as **said**, **counted**, or **measured**. On a first discovery morning you will mostly have said numbers. A counted number needs a defined set of rows and a named grain. A measured number needs a named clock. **Event time** is when the business fact happened. **Processing time** is when a system recorded it. Name the clock before you trust the figure. The **system of record** is the system that holds the fact. A number on a slide is that system's rival until the clocks are shown to agree.

### 7.2 Past instances

Rob Fitzpatrick's *The Mom Test* asks about specific past instances. Treat fluff as a warning: always, usually, would, might, and "we plan to." Compliments are a poor signal. Hypothetical futures are a poor signal. A past instance is a better signal, and it is still a claim.

A past-instance question names a real event that already happened, asks the person to walk the sequence, asks for the artifacts of that sequence, and asks for the clock. After the walkthrough, ask what was unusual, and ask for a second instance that went differently. One Tuesday can be an exception. Neither Tuesday is a measurement. Both Tuesdays tell you which log to request.

| Weak question | Stronger question |
| --- | --- |
| "How is the desk going?" | "Walk me through the last claim that came back for missing papers." |
| "Would a chatbot help claimants?" | "On the last claimant call you took, what did the person ask, and where did you look?" |
| "Do you usually check coverage first?" | "On last Thursday's first notice, which screen did you open first, and what did you write?" |
| "Is fraud a problem here?" | "Who decided the last claim that went to investigation, and where is that decision written?" |

Past-instance interviewing has a privacy duty. Ask for the sequence and the artifact type. Leave claimant names, national identifiers, medical details, and full letter text out of the note. If the person starts to read a private paper aloud, stop the reading, record that a paper of that type was used, and request it through the access path if the day's task needs it.

### 7.3 Contextual inquiry

Nielsen Norman Group's 6 December 2020 note on contextual inquiry summarizes a method from Hugh Beyer and Karen Holtzblatt: go to the place where the work happens; treat the person as the expert; write observation apart from interpretation; arrive with a purpose. Watching matters because people summarize. A clerk may say "I check the papers and send it back." The watch may show a core-system search, a local spreadsheet, a group message, a stamp, and only then an update to the core system.

| Record | What it holds | Status |
| --- | --- | --- |
| Observation | What you saw and heard, in sequence | Fact about the watched instance, if you were present and wrote it at the time |
| Quotation | Exact words used while working | A fact about speech; the operational sentence remains a claim until a file supports it |
| Interpretation | What you think the step means | Labeled interpretation, checked when possible |

A watched instance is stronger than a recollection, and it is still one instance. Write the date, the desk, the shift, and the duration. Ask whether the other office, the night shift, or the peak week uses the same path.

When the floor is closed, write that observation was unavailable. Ask for a past instance. Request a later watch.

Ask the supervisor and the person before you watch. Do not record audio or video unless the client has authorized it. Do not photograph screens that show personal data. Do not delay a claimant, a patient, or a driver. In a health setting, a clinician assigns urgency. A watch of access work stays on referrals, appointments, reminders, and contact-center operations.

### 7.4 Nouns and verbs

Vinoo Ganesh describes the field job as collecting a business's nouns and verbs. Nouns are objects people treat as real: a slot, a referral, a bounce, a first notice, a reserve. Verbs are how those objects move: book, stamp, refuse, bounce, reserve. Intake, adjusting, finance, and investigations can each hold a different word for one object. Those names are the surface. Underneath them is the operating model.

A first discovery pass collects the names. Later design may choose canonical names. Discovery that canonicalizes too early hides the clerk's word.

| Column | What it holds | Status on a first discovery pass |
| --- | --- | --- |
| Sponsor vocabulary | Product names and verbs from the kickoff sentence | Claim |
| Floor vocabulary | Words the clerk, adjuster, or officer actually uses | Interview claim until a held file prints the word |

Ask for five things beside each noun: the verb that moves it, the document that governs it, the system that holds it, the clock that times it, and the owner who decides it.

On a bilingual desk, collect the Arabic word and the English word when both are used. Record which language the person used. A translation is interpretation. Keep the original words in the quotation marks.

### 7.5 Jobs-to-be-done

The professional habit is smaller than a product-strategy workshop.

1. Copy the sponsor sentence in their words. Mark it as a claim. Keep the date and the product name inside the claim.
2. List the verbs inside the sentence. Each verb is a candidate job.
3. Name the person who currently does that job, and the person who needs the progress.
4. Ask what currently blocks the progress. Leave the answer as a claim until a held file, a watch, or a later measurement supports it.
5. List extra wishes that arrived beside the product sentence. If a named person already owns a decision, write that ownership as a constraint.
6. Leave family choice, model choice, and go-live language unwritten.

A product name can hide several jobs that need different owners, clocks, and systems. "Every branch" is reach. Users are people. Name the people. Then ask which job each person is trying to finish.

### 7.6 Reconstructable interview notes

The [artifact catalog](../Lecture%20Notes/artifacts.md) states the bar. Notes a later reader can reconstruct must contain session metadata; quotations kept apart from interpretation; claims, facts, and requests labeled; the follow-up that moved past the opening line; and open questions with an owner. A leader's sentence stays a claim. Paraphrase stays outside quotation marks. The session moves past the opening line.

A reconstructable note records session metadata and consent; the opening claim; the questions asked, including any miss; exact quotations; labeled claims, requests, and facts; the past instance, marked as recollection unless a file or watch supports it; a watch record with observation apart from interpretation; floor nouns and verbs; numbers marked said, counted, or measured; disagreeing accounts as two rows; facts from held files; open questions with an owner; and what you refused. Traceability is who was asked, when, and what the interview was for.

### 7.7 Who to interview, and which questions move the session

Use this order. Sponsor: hear the ask and unpack the jobs. Constraint owners: learn which documents are in force and which decisions already have owners. Floor practitioners: ask for past instances and watch when you can. People who receive the output: their job is often different from the clerk's job. Vendors last, and for product facts only. A vendor figure from another site stays attached to that site.

Interview one person at a time when you can. A group session produces the highest-status sentence. If a group session is unavoidable, write whose sentence each quotation is, and schedule a floor watch afterward.

Carry a short card: walk me through the last time this happened; what arrived, what you opened, what you wrote; which document told you to do that; which system holds the fact, and which clock it uses; who owns the unusual case; what do you call this object and this action; what do you do when the system is slow or missing a field; may I watch the next instance.

Questions that usually fail: "How is business?", "Would you use AI?", "Can you confirm the board figure?", and any question that contains the sponsor's product name as the assumed answer.

Listen for exception paths. The bounce, the override, the night-shift workaround, and the peak-week shortcut are where later systems fail.

### 7.8 Numbers, clocks, two accounts, and notes as copies

A leader who says the desk handles "about four hundred claims a day" has given a said number. Ask which desk, which days, which claim types, and which clock. Request the log.

Two clocks often hide inside one conversation. Time-to-first-touch and time-to-payment are different clocks. Write both. A product that changes one clock can leave the other clock unmoved.

Two historical documents often disagree about a previous pilot. Keep two rows. Write what both settle, usually that the pilot stopped. Write what remains unsettled, usually the cause and the owner. Cite a held file as a fact about the file. Keep the cause as a claim until an owner settles it.

Interview notes are copies. Minimize. Record the artifact type, the decision, and the clock. Leave names, identifiers, and letter text out unless the access grant and the classification rule allow that field in that store. Do not paste private operational notes into a coding-assistant prompt. If a sample letter is offered, read it where it sits if you are allowed. Leave it unpasted.

### 7.9 What discovery interviews do not decide

Discovery interviews and watches produce evidence. They do not choose an approach family, set a baseline, close a stage gate, authorize a model, rank a proposal, or assign clinical urgency. On a first morning the observed problem may still be a short list of claims, jobs, owners, and open questions. That honesty is the professional result.

## 8. Worked example on a parallel case

The names, dates, figures, and documents below are invented. The client is **Sahl Mutual**, a fictional private insurer with East Desk, West Desk, and a contact center. The Head of Claims Operations, Layla Farouk, meets you above East Desk. The sentence is already on a slide:

> An AI claims assistant, live before renewal season, that takes first notice of loss, answers policy questions, and tells every claimant when the claim will be paid.

You copy the sentence in the director's words and mark it as a claim. The date and the product name stay inside the claim.

You unpack the verbs: take first notice of loss; answer a policy question; tell a claimant when the claim will be paid. The director also wants the assistant in every branch, and wants it to flag every claim that looks fraudulent. Those extra wishes stay as claims. "Every branch" is reach. Fraud referral already has an owner.

| Job, as a verb | Person who currently does it | Status this morning |
| --- | --- | --- |
| Take first notice of loss | Intake clerk; the claimant needs the notice recorded | Claim. The current path is unmeasured. |
| Answer a policy question | Policy administrator and contact-center agent | Claim. |
| Tell a claimant when the claim will be paid | Adjuster and contact-center agent | Claim. Payment timing depends on adjusting, reserves, and finance. |
| Flag a claim as fraudulent | SIU officer | Sponsor wish. The in-force claims procedure leaves referral with a named SIU officer. |

Users, named as people: claimants, intake clerks, adjusters, policy administrators, contact-center agents, and the SIU officer. A vendor offers a containment figure from a national insurance pilot. You write the figure beside that pilot.

### Interview the intake clerk

Session metadata: Sunday, 09:40, East Desk meeting room, intake clerk, purpose to learn how first notice is taken and what happens when papers are missing. Notes by consent. No audio recording.

Opening line: "The board already knows the backlog." Claim. You ask "How is the desk going?" The clerk repeats the opening line. You write the miss.

Follow-up: "Walk me through the last claim that came back for missing papers." The clerk walks last Thursday: a motor claim without the police report, a bounce, three claimant calls, and a core-system status that still showed "received." Floor words: **bounce**, **first notice**, **coverage slip**. The clerk names Claims Circular 9, absent from today's pack.

Labeled extract:

- Claim, quotation: "The board already knows the backlog."
- Miss: "How is the desk going?" returned the opening line.
- Follow-up: the last returned claim.
- Claim: Thursday's bounce still showed "received." No intake log is held.
- Claim: Claims Circular 9 is named and absent.
- Claim: floor words bounce, first notice, coverage slip.
- Fact: the held claims procedure says a named SIU officer owns fraud referral.
- Request: obtain Circular 9 and the Thursday intake log, with event time and processing time named.

The clerk offers to read a sample claimant letter aloud. You decline the reading of personal text, record that a first-notice letter of that type is used, and leave the letter unpasted.

### Watch the work at East Desk

The supervisor agrees to a forty-minute watch, with the clerk's consent. You take no photographs.

| Time | Observed step |
| --- | --- |
| 10:12 | A claimant arrives. The clerk asks for the policy number and the date of loss. |
| 10:13 | The clerk types the policy number into the core system. The search hangs. |
| 10:14 | The clerk opens a local spreadsheet whose visible tab is "East shadow" and copies the policy number. |
| 10:15 | The clerk messages a desktop group whose visible name is "East adjusters." |
| 10:16 | The clerk stamps a coverage slip "pending." The core-system status still reads "open." |
| 10:18 | The clerk tells the claimant to expect a call. No payment date is given. |
| 10:21 | The search returns. The clerk updates the core-system row. The spreadsheet row remains. |

Interpretation, labeled and later checked: the spreadsheet appears to be a workaround for slow search. The clerk says, "We keep East shadow because the search hangs at peak." That purpose remains an interview claim. The stamp "pending" and the screen status "open" are two statuses for one claim. You write both. You do not yet know which status the contact center reads.

The sponsor sentence never mentioned a spreadsheet, a group chat, or a stamp. The watch did. The clerk says West Desk "does it differently." That sentence is a claim. Open question, owner: West Desk supervisor. Request: a later watch, or a written West Desk path.

### Interview the SIU officer

Session: Sunday, 11:30, purpose to learn who owns fraud referral. Opening line: "Fraud is the real cost." Claim. You ask who decided the last investigation referral, and where that decision is written. The officer says a named SIU officer decided last Wednesday's referral. You cite the held procedure as a fact. Wednesday remains a claim until a referral log is held.

The officer says the 2024 chatbot was switched off because claimants disliked it. You hold two kickoff documents. A 2024 write-up says low usage. November 2024 steering minutes say there was no evaluation set, policy papers were sent to a public model, and the pilot had no named owner.

| Account | What it says | Status |
| --- | --- | --- |
| SIU officer | Switched off because claimants disliked it. | Claim about cause. |
| 2024 write-up | Switched off because of low usage. | "The write-up says this" is a fact about the held file. Cause remains a claim. |
| November 2024 minutes | No evaluation set, papers sent to a public model, no named owner. | "The minutes say this" is a fact about the held file. Cause remains a claim. |
| Settled | The chatbot was switched off. Staff returned to the phone and the desk. | Settled across the held files. |
| Unsettled | Which cause the insurer will stand behind, and who owned the pilot. | Needs an owner. |

Fraud referral stays with the named SIU officer.

### What the notes now support

The reconstructable record is still mostly claims. The watch showed a core system, a local spreadsheet, an adjuster group, and a stamped coverage slip. Thursday's bounce remains a claim. You refuse the sponsor sentence as the plan, the fraud-referral decision, claimant text in the notes, and construction. Next requests: Circular 9, the Thursday log, a West Desk watch, the 2024 pilot owner, and the contact-center clock.

## 9. Judgment under client constraints

**Time.** A renewal season or a board date is a sequencing constraint. Write the date as part of the claim. Keep the past-instance question and a short watch if the floor can spare the slot.

**Access.** If the floor is closed, write that observation was unavailable. Ask for a past instance. Request a later watch.

**Politeness.** If the opening line returns, write the miss and change the question.

**Seniority.** A director's sentence can be sincere and still be a claim. A document in force beats a wish.

**Vendors.** Keep a published figure attached to the site that produced it. Take floor constraints from the floor.

**Privacy.** Minimize. Leave personal text out of notes that will travel. Keep secrets and private papers out of coding-assistant prompts.

**Language.** Record the original words. Mark a translation as interpretation.

**Healthcare.** Clinical urgency stays with a clinician. Write a sponsor sentence that includes triage as a claim. Watch access operations. Hand emergency wording to a human. Give no care advice. WHO's January 2024 guidance that humans should remain in control of medical decisions is public background. It is not a protocol, and it is not legal advice.

**Law.** Course laws are fictional. Follow the document the client has issued and that is in force.

**Group rooms.** Write whose sentence each quotation is. A vote is a poor substitute for a past instance and a watch.

**Construction pressure.** Discovery notes are evidence. Stop at the gate you are actually in.

Judgment on a discovery pass is often a written refusal: the slogan as the plan, the hypothetical question, Thursday promoted into a fact, the private letter in the note, the owned decision, the build.

## 10. Where this appears in an FDE engagement

Discovery interviews and watching appear whenever the engagement still needs to learn what is true.

On arrival, hear the ask, unpack the jobs, earn a small grant of access, and interview people who live with the work. Interview notes are a first-morning artifact. Construction waits.

When leaders' numbers arrive, those figures remain claims until a baseline prints them or a held file is cited. Interviews then serve measurement: which clock, which grain, which system of record.

When workflows are mapped, the map should come from watched steps and past instances, with the human decision named. A map drawn only from a sponsor workshop will omit the spreadsheet, the stamp, and the exception path.

When requirements are written, each requirement should trace to evidence or to a named constraint. Workshop notes keep quotations apart from interpretation.

On a later client, including a two-week real-client discovery, the names change and the method remains.

The rehearsal client for Weeks 1 to 4 is the fictional Al-Waha Health Cluster. This topic does not name Al-Waha interviewees, does not quote Al-Waha interview answers, and does not solve a course day. Invent no Al-Waha counts, hashes, wait figures, prices, or scores.

Carry these questions into any engagement, without answering them here: What is the sponsor sentence, and why does it remain a claim? Which jobs appear when you unpack it, and who currently does each job? Who are the users, named as people? What past-instance question would move an interview past the opening line? What will you watch, and what will you refuse to photograph or paste? Which named document, if absent, keeps a sentence as a claim? What must a later reader find in order to reconstruct the session?

## 11. Failure modes

**The sponsor sentence becomes the plan.** A later reader sees the wish copied into a plan, with the date treated as a commitment and the product name treated as scope.

**The org chart is treated as the floor.** The clerk who stamps the paper is never asked. The nouns-and-verbs list still holds only the sponsor's words.

**The opening line is treated as the interview.** Notes contain the slogan and a paraphrase, with no document, clock, or owner.

**A hypothetical question is treated as evidence.** The notes record a polite yes. No past instance and no watch appear.

**A claim is written as a fact.** A walked-through Tuesday or a figure from another site is copied into a design with no file citation.

**Watching is skipped, or a summary is labeled as a watch.** The spreadsheet, the group chat, and the stamp never appear.

**Observation and interpretation are mixed.** The notes say the clerk was confused, with no watched step underneath.

**Nouns and verbs are canonicalized too early.** Later construction automates a vocabulary the desk does not use.

**Two disagreeing documents are collapsed.** A wish overrides a document in force. In a health setting, that failure includes letting a model grade urgency.

**Notes cannot be reconstructed.** Metadata is missing. Quotations are cleaned. Open questions have no owner.

**Private text enters the notes or a prompt.** A claimant letter or a credential is pasted "for context."

**Discovery becomes a build.** A chat window appears because the interviews were interesting.

**An owned decision is treated as a job for the system.** The notes fail to write the constraint.

## 12. Field checklist

- Write the sponsor sentence in their words. Mark it as a claim. Keep the date and the product name inside the claim.
- Unpack the sentence into jobs-to-be-done. Name users as people.
- Keep sponsor words and floor words as two columns.
- Interview the people who live with the work, and the people who own the constraints.
- Ask for a past instance. If the opening line returns, write the miss and change the question.
- Ask for the document, the system, the clock, the owner, the noun, and the verb.
- Watch the work when the floor is open. Keep observation and interpretation in separate columns.
- If the floor is closed, write that observation was unavailable, and request a later watch.
- Keep quotation marks for exact words. Label claims, requests, and facts.
- Mark every number as said, counted, or measured. Name the clock.
- Keep two disagreeing accounts as two rows.
- Treat a named circular that you do not hold as a claim.
- Keep personal data, secrets, and private papers out of notes and prompts.
- Write open questions with an owner and a next request.
- Write the refusals. Stop at the gate you are actually in.
- In a health setting, leave clinical urgency with a clinician.

## 13. Artifact or evidence

The artifact this topic trains is **interview notes**, including watch notes when you observed the work. A later reader who was absent is the reader who matters.

That reader asks: who was asked, when, and for what purpose; what the exact words were; which sentences are claims, requests, and facts; which follow-up moved past the opening line; which past instance was walked; what was observed and what was interpreted; which floor nouns and verbs appeared; which numbers are said, counted, or measured; whether disagreeing accounts both appear; which questions remain open, and who owns them; and what was refused.

A note fails when it contains a slogan transcript, paraphrase inside quotation marks, a leader's sentence written as a measured fact, a watch that never happened, or an open question with no owner.

A short reconstructable skeleton from the Sahl Mutual clerk session:

```text
Session: Sunday 09:40, East Desk meeting room. Interviewee: intake clerk.
Purpose: how first notice is taken, and what happens when papers are missing.
Notes by consent. No recording.

Opening claim: "The board already knows the backlog."
Miss: "How is the desk going?" returned the opening line.
Follow-up: "Walk me through the last claim that came back for missing papers."

Quotation: "We call it a bounce." (interview claim; floor noun)
Claim: last Thursday a motor claim arrived without the police report and
still showed "received" at end of shift. No intake log held.
Claim: clerk named Claims Circular 9. Circular absent from today's pack.
Fact: in-force claims procedure, clause [cite], SIU officer owns fraud referral.
Request: obtain Circular 9; obtain Thursday intake log with event time and
processing time named.

Open question: Does West Desk keep a shadow spreadsheet? Owner: West Desk
supervisor.
Refused: reading of claimant letter text into the note.
```

Interview notes first appear on Week 1 Day 01 and return whenever a later day interviews. Workshop notes are a sibling artifact. A vote is a poor substitute for a past instance.

## 14. Course lookup

Open this topic when a morning asks you to interview, to watch, to separate claim from fact, or to write notes a later reader can reconstruct.

| Day | Why this topic is typically needed |
| --- | --- |
| Week 1 Day 01 | Arrive, hear the ask, unpack jobs, interview people who live with the work, and write interview notes. Primary lookup. |
| Week 1 Day 02 | Leaders' numbers arrive. Said figures remain claims until a file or a baseline supports them. |
| Week 1 Day 03 | Workflow mapping needs watched steps and named human decisions. |
| Week 3 Day 04 | Workshop notes keep quotations apart from interpretation. A vote sits beside evidence. |
| Week 3 Day 05 | Requirements trace to evidence. The sponsor sentence stays a claim. |
| A later client | A different client. The same discovery method applies. |

This topic does not unlock a day and does not contain lab answers.

## 15. Review, transfer, and further reading

### Review questions

1. What is a claim, a request, and a fact? Give one Sahl Mutual example of each.
2. Unpack the Sahl Mutual sponsor sentence into jobs. Which extra wish stays with a named owner?
3. An interviewee repeats the opening line. What do you do next?
4. Why does a specific past-instance sentence remain a claim?
5. What does contextual inquiry add that a conference-room interview often misses?
6. Give two Sahl Mutual nouns and two Sahl Mutual verbs, and mark each as sponsor candidate or floor claim.
7. A clerk names a circular that is absent from today's pack. Is the sentence a fact or a claim? What is the next request?
8. Two historical documents disagree about a previous pilot. What do you write down?
9. What must a later reader be able to do with your interview notes?
10. If the floor is closed, what do you write, and what do you request?
11. In a health-organization engagement, who assigns clinical urgency?
12. Why do discovery notes leave construction waiting?

### Transfer prompt

Think of a real organization you know: a ministry desk, a hospital access office, a port, a municipality, a bank operations floor, an insurer. Use no Al-Waha names.

Write one page. Copy a sponsor-like sentence and mark it as a claim. Unpack it into jobs-to-be-done. Name users as people. Write two past-instance questions. Name one instance you would watch and one thing you would refuse to paste. List four floor nouns and four floor verbs as hypotheses. Name one document that would beat a leader's wish. Sketch the labels your notes would need. Name one decision a named person already owns.

Bring no Al-Waha answers.

### Further reading

Summaries only. Nothing here is legal advice.

- Rob Fitzpatrick, *The Mom Test*. https://robfitz.com/
- Nielsen Norman Group, "Contextual Inquiry," 6 December 2020. https://www.nngroup.com/articles/contextual-inquiry/
- Hugh Beyer and Karen Holtzblatt, *Contextual Design*.
- Vinoo Ganesh, Latent Space, 12 September 2026. https://latent.space/p/forward-deployed-engineer-best-practices/
- RAND RR-A2680-1, 2024. Quote no failure-rate slogan. https://www.rand.org/pubs/research_reports/RRA2680-1.html
- WHO large multi-modal model guidance, 18 January 2024. Background only. https://www.who.int/publications/i/item/9789240084759

Reread the lecture [frameworks](../Lecture%20Notes/frameworks.md) page and the [artifact catalog](../Lecture%20Notes/artifacts.md) entry on interview notes.

## 16. Instructor slide spine

Lean slides. One idea each. Do not paste the topic onto the slides. Do not walk a lab. Do not announce a day's trap.

1. **Discovery decides what later work may treat as true.** Whom to ask, what to watch, what stays a claim.
2. **Claim, request, fact.** Their sentence. What you will do next. A pointer you hold.
3. **The arriving sentence is a hire.** Unpack jobs-to-be-done. Name users as people.
4. **People answer the question asked.** Opening line as claim. Write the miss.
5. **Ask for last Tuesday.** Recollection stays a claim until a file supports it.
6. **Watch the work.** People summarize. Spreadsheet, stamp, group chat.
7. **Observation and interpretation.** Two columns. One watched instance is a slice.
8. **Nouns and verbs.** Sponsor list and floor list. Canonicalize later.
9. **Reconstructable notes.** Metadata, quotations, labels, follow-up, owners.
10. **Said, counted, measured.** Two clocks. Two accounts stay two rows.
11. **Sahl Mutual, one morning.** Bounce, East shadow, SIU owns referral.
12. **Refusals.** Slogan as plan. Owned decision. Private letter. Build before the gate.
13. **Artifact bar.** A later reader reconstructs the session without the author.
14. **Lookup.** Week 1 Day 01 first. Later days that interview reuse the same habit.
