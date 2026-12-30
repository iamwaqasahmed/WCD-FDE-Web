# T46 — Usability, accessibility, and user acceptance

This topic is about **whether a person can finish the work**. The decision it trains is: which journeys must be completable, including low-literacy, caregiver, bilingual, and phone-only users, and when an unfinished journey is a defect.

Read [How to use this library](00-how-to-use.md) if this is your first topic. Prerequisites are named in section 4.

## 1. What this topic is, and the decision it trains

**Usability** is whether the intended user can finish the task in the real situation: the right outcome, without unreasonable effort, and with a path back when something fails. **Accessibility** is whether people with different abilities, devices, and assistive technologies can perceive, operate, and understand that path. **User acceptance testing**, or **UAT**, is acceptance against real work, with the people who will do that work, on tasks they actually face. A demo tour is a walkthrough the builder controls. UAT is a test the user can fail.

A **journey** is a named task from start to finish: check application status, book an interview, hand a letter to a clerk, recover from a wrong tap. An **unfinished journey** is a defect, even when the backend returned a correct row. A correct backend that a caregiver cannot finish is a failed system.

The decision this topic trains has four parts.

1. **What to do.** Write usability tasks with a named user, a start state, a success condition, and a time or step budget the desk agrees. Include the short path, the caregiver path, the phone-only path, and the bilingual path the client requires. Test status messages, labels, and error recovery. Run UAT on real work. Record failures. Fix. Retest. Treat an unfinished journey as a defect. Keep healthcare operational: a clinician assigns urgency; emergency wording goes to a human.
2. **What to refuse.** A demo tour sold as UAT. A status check that requires a paragraph of policy reading. A desktop-only path when the desk's users are phone-only. A caregiver who must impersonate the claimant with a shared password. A rich chat as the only channel when the floor needs a short status. An accessibility claim with no keyboard, screen-reader, or contrast check the client's standard names.
3. **What evidence would change the decision.** A task the named user finished, with the store in the expected state. A task the named user could not finish. A phone viewport that hid the status. A bilingual label that used a machine translation the store never issued. A UAT record that shows the real clerk's path, not the builder's path.
4. **What weak work looks like.** Steering watches a fluent demo and signs acceptance. The caregiver on a phone cannot find the status. The clerk returns to the old spreadsheet. The unfinished journey is called "training needed."

[T14](T14-workflow-mapping.md) named the work and the human decisions. [T68](T68-operator-interfaces.md) named operator screens. This topic is the acceptance test of those floors: can the intended person finish.

## 2. Why an FDE needs it

A forward deployed engineer leaves a system the client can run. Running includes the people at the desk, the claimant on a phone, the caregiver helping a parent, and the clerk who must recover when a feed is late. Government and benefits services often need bilingual labels, plain language, and a path that does not assume a large screen or a high reading level.

The deployment gap is the distance between a builder who already knows the screens and a first-time user who does not. Nielsen Norman Group's public usability work treats observation of real users on real tasks as the evidence. WCAG 2.2 treats status messages, labels, contrast, and keyboard access as accessibility requirements a public service cannot treat as decoration. The FDE does not need to become a full-time accessibility specialist. The FDE needs to refuse a ship that the intended user cannot finish.

The harm is operational. A claimant misses an interview because the status sat under a policy paragraph. A caregiver shares a password because the portal has no helper path. A phone user cannot tap the confirm control. An Arabic label is a machine translation that disagrees with the issued letter. A clerk cannot tell queued from confirmed and promises a slot the file-only site has not accepted. [T41](T41-legacy-feeds.md) named queued versus confirmed. Usability asks whether the person can see that distinction.

Clients will offer shortcuts. A sponsor will ask for a rich chat. A designer will ship a desktop mock. A vendor will demo with a trained operator. A team will call a hallway test UAT. An assistant will answer in a long paragraph when the user asked "where is my application."

Later topics reuse this record. Adoption asks whether the floor uses the path. Training cannot repair a journey that cannot be finished. Handover asks whether staff can complete the operator tasks. Incidents ask whether a confusing error caused a wrong write. Evaluation grades model quality. Usability grades the person's finish.

## 3. Learning objectives

After this topic you should be able to do the following.

1. Define usability, accessibility, UAT, journey, and unfinished journey.
2. Write a usability task with user, start state, success condition, and budget.
3. Include caregiver, phone-only, low-literacy, and bilingual paths the client requires.
4. Apply plain language to status checks and error messages.
5. Treat WCAG status messages, labels, and keyboard paths as working requirements.
6. Separate a demo tour from UAT on real work.
7. Record failures, fix, and retest.
8. Treat an unfinished journey as a defect, not as a training gap alone.
9. Keep person-facing sentences aligned with queued versus confirmed, and with healthcare bounds.
10. Write usability notes and a UAT record a later reader can follow.

## 4. Prerequisites

Read these topics first.

- [T14 Workflow mapping and human decisions](T14-workflow-mapping.md). The journey starts from the work, the nouns, and the human decisions the floor already has.
- [T68 Operator interfaces and internal tools](T68-operator-interfaces.md). Clerk and operator screens are journeys too. A public portal and a staff console both need finishable tasks.

Useful neighbors: [T18](T18-stakeholder-mapping.md), [T25](T25-documents-bilingual.md), [T41](T41-legacy-feeds.md), [T42](T42-identity-sso.md), [T44](T44-software-testing.md), [T62](T62-adoption-training.md). You should already be able to map a workflow, name a user, and separate a claim from a fact.

## 5. Mental model

Hold five objects in mind, and keep them separate.

The **user** is the person who must finish: claimant, caregiver, clerk, supervisor, phone-only applicant. The builder is not the user. A trained demo operator is not the user.

The **task** is the job in the person's words: "see whether my application is approved," "book a morning interview," "find why the payment is held." The task has a start state and a success condition. Success includes the store, not only a feeling of completion.

The **path** is the sequence of screens, messages, and channels the person uses. The short path is the fewest steps that still tell the truth. The caregiver path is the helper's legal and operational route. The phone path is the same job on a small screen and a slow network. The bilingual path uses issued labels.

The **barrier** is anything that stops the finish: a paragraph of policy, a hidden status, a control too small to tap, a label in the wrong language, a timeout with no recovery, a sign-in step the person cannot complete, a chat that never offers a human.

The **acceptance record** is the evidence: who tried, which task, what happened, whether the store matched, what failed, what was fixed, what was retested. A demo attendance list is not that record.

A useful picture is a clinic reception with a paper token and a glass window. The person needs to know whether to sit or to come back tomorrow. A poster of the full policy does not answer that. A clerk who can see the token status can. The screen is the window. If the status is not visible, the person cannot finish.

The path runs in order. Name the users. Write the tasks. Include the hard paths. Observe the finish. Record barriers. Fix. Retest. Write the UAT record. Refuse a demo tour as acceptance.

## 6. Decision rules

**Test the short path and the caregiver path.** The claimant's own path and the helper's path are different journeys. Both must be named.

**Do not require a paragraph of reading for a status check.** Status first. Policy behind a labelled link. Plain language. The issued term beside the plain term when the client requires both.

**UAT uses real tasks.** The user starts from the real start state and tries to finish. The builder does not click ahead.

**Phone-only users need a channel.** If the desk's users arrive by phone, the journey works on a phone, or a staffed phone channel finishes the same task. A desktop-only portal is a refused ship for that desk.

**Bilingual labels use issued language.** A machine translation is a derived copy unless the store issued it. [T25](T25-documents-bilingual.md) named that split.

**An unfinished journey is a defect.** Training may still be needed. Training does not close a hidden status or an untappable control.

**Status messages must be perceivable.** A success, a wait, and an error must be available to assistive technology, not only as a color change. WCAG 2.2 status-message guidance is the public source.

**Queued and confirmed stay visible.** The person-facing sentence matches the interface clock. [T41](T41-legacy-feeds.md) named the honesty. Usability asks whether the person can see it.

**Sign-in friction is part of the journey.** A step-up that the person cannot complete is an unfinished booking. [T42](T42-identity-sso.md) named assurance. Usability tests the person's path through that step-up.

**Healthcare stays operational.** The assistant does not triage. Emergency wording is handed to a human. The journey for emergency wording is a handoff, not a diagnosis.

What would change the decision: a finished task with the store in the expected state; a failed finish; a phone viewport that hid the status; a UAT record from the real clerk.

## 7. Foundations at working depth

### 7.1 Usability as finish, not as taste

Nielsen Norman Group describes usability with learnability, efficiency, memorability, errors, and satisfaction. The FDE can use a simpler operational test: can this named user finish this named task, and recover from the named error, without the builder's help.

Taste arguments ("the chat feels modern") are claims. Finish evidence is a fact: the user reached the status, the store showed the same status, the user could say what happens next.

Observation beats opinion. Ask the user to think aloud if the client's protocol allows. Watch where they pause, mis-tap, or give up. Do not coach them through the path and then record a pass.

### 7.2 Writing a usability task

A task card names: user class, device, language, start state, instruction in the user's words, success condition, store check, and budget. The instruction does not name the button. "Find whether your application is approved" is a task. "Click Status then Details" is a tour.

Success is observable. The user can state the status. The store agrees. The user knows the next step: wait, book, or call. A user who says "I think it worked" while the store is unchanged has not finished.

Budgets are desk agreements, not universal constants. A status check on a phone may have a step budget the desk names. The report records the budget and the result.

### 7.3 The short path

Many operational tasks are short: status, next date, required document, office hours. A rich assistant that answers with a policy essay fails the short path. The first screen or the first reply gives the status, the clock, and the next action. Detail remains available.

Low-literacy users need short sentences, issued terms, and visible next actions. A wall of text is a barrier even when every sentence is accurate.

The short path still tells the truth. "Approved" when the store says pending is not a short path. It is a false finish.

### 7.4 Caregiver and helper paths

A caregiver, a family helper, or a community assistant often does the digital work for the person who owns the case. The portal that requires the claimant's password forces sharing. Sharing destroys attribution and creates a security defect. [T42](T42-identity-sso.md) named shared logins.

A helper path, when the client's rules allow it, names how the helper is authorized, what the helper may see, and what the helper may not do. If the rules forbid helper access, the desk needs a staffed channel. The FDE does not invent a legal proxy. This library is not legal advice. The client's rule remains in force.

UAT includes a helper user when helpers are part of the real work. A claimant-only UAT will miss the path the desk actually uses.

### 7.5 Phone-only and constrained devices

Phone-only means the person has a phone, not a laptop. The journey must work on a small viewport, with touch targets a person can hit, with status visible without horizontal scrolling, and with a recovery path when the network drops.

A chat that requires a long paste fails on a phone. A file upload that requires a desktop scanner fails for a phone user unless a photo path exists and the client's document rules allow photos. [T25](T25-documents-bilingual.md) named scans and photos as different objects.

Test on a real phone, not only a resized desktop window. Record the device. A pass on a large monitor is not a phone pass.

### 7.6 Bilingual and issued language

Government and clinic desks often issue Arabic and English. Labels, status words, and error messages follow the issued language. A mixed screen that translates status into a word the letter never uses will confuse the person who holds the letter.

Right-to-left layout is part of the path. A status that sits off-screen in Arabic is an unfinished journey. Dates, digits, and identifiers need a rule the desk can read. The FDE records the client's rule. The FDE does not invent a digit policy.

UAT includes users who work in each required language. A bilingual product tested only in English is unfinished.

### 7.7 Accessibility at working depth

WCAG 2.2 is the public accessibility standard many clients cite. The FDE uses it as a checklist of working requirements, not as a certification claim. Common operational items:

- Text contrast that the client's standard names.
- Keyboard access to every control a mouse can reach.
- Visible focus.
- Labels on inputs.
- Error identification that names the field and the fix.
- Status messages that assistive technology can announce, including "queued," "confirmed," and "could not save."
- No information by color alone.
- Captions or transcripts when the path uses audio.

A screen-reader pass on the status journey is evidence. An automated checker is a helper. It does not replace a keyboard walk and a status-message check.

Accessibility failures are unfinished journeys for the users they block. They are defects.

### 7.8 Status, error, and recovery

A status message says what happened and what to do next. "Something went wrong" is not a recovery path. "The Quay diary confirms after the morning file. Your request is queued. Reference 1842." is a recovery path, if 1842 is an invented teaching identifier for the parallel case.

Timeouts, session expiry, and failed payments need a path back. The person should not lose a half-filled form without warning. The store should not hold a half-write the person cannot see.

Error messages stay plain. They do not leak stack traces, tokens, or another person's data. [T42](T42-identity-sso.md) named token hygiene. Usability still needs a sentence the person can act on.

### 7.9 UAT versus a demo tour

A demo tour is led by the builder. The path is known. Failures are skipped. The audience watches.

UAT is led by the task. The user tries. The observer records. Failures are the point. The store is checked. The environment is as close to production as the client allows, with test identities.

Acceptance criteria are written before UAT: which tasks, which users, which devices, which languages, which pass rule. A criterion invented after a failed task is a claim.

UAT does not replace software tests. A green suite can sit beside a failed caregiver journey. [T44](T44-software-testing.md) grades the store on pinned journeys. UAT grades the person.

### 7.10 Operator journeys

Clerks and supervisors are users. Their tasks include: find a queued request, see a missed file alert, reassign a session after a leave event, recover a dead letter, sign in after a drill. [T68](T68-operator-interfaces.md) named operator screens. UAT includes those tasks. A public portal that works and a clerk console that cannot finish the morning queue is a failed system.

Operator UAT uses the real morning sequence, not a cleaned demo queue.

### 7.11 Assistants and chat as channels

A chat can be a channel for the short path if the first reply gives status, clock, and next action, and if a human handoff exists. A chat that only produces paragraphs fails low-literacy and phone users.

The assistant must not invent a confirmation the interface cannot give. Usability and feed honesty meet here. The person who hears "booked" will stop trying. That is a false finish.

Handoff to a human needs a summary the next person can use. [T41](T41-legacy-feeds.md) named the summary. Usability tests that the person is not asked to repeat everything.

### 7.12 Recording, fixing, and retesting

The UAT record names date, build, users, tasks, devices, languages, passes, failures, store checks, and severity. A failure is fixed or accepted in public by the owner. A fix is retested with the same task. A new build without retest is a claim.

Severity follows harm: a blocked status check on the primary channel is high. A cosmetic spacing issue is lower. The desk's harm decides.

## 8. Worked example on a parallel case

The invented **Naseem Benefits Portal** lets a claimant check application status and later book an interview. Many claimants are helped by a caregiver. Many arrive on a phone. The authority issues Arabic and English letters. Status words on the portal must match the issued letter.

A weak UAT is a demo tour. The builder signs in on a laptop, opens a rich chat, and asks a fluent question. Steering watches. Acceptance is recorded. A second weak design puts the status under a long policy paragraph. A third weak design requires the claimant password, so caregivers share it.

The FDE writes task cards.

**Task 1. Claimant status on a phone, Arabic.** Start: signed-in claimant, phone, Arabic. Instruction: find whether the application is approved, and what to do next. Success: the user states the issued status word, the store agrees, and the next action is visible without reading a policy paragraph. Budget: the desk's named step budget.

**Task 2. Caregiver status on a phone.** Start: helper authorized under the authority's rule, phone. Instruction: find the claimant's status. Success: the helper finishes without the claimant password. If the authority forbids helper access, the task becomes: reach the staffed channel and finish there. The FDE does not invent a proxy.

**Task 3. Book an interview after status.** Start: status allows booking, assurance as the identity note requires. Success: the store holds one booking, the person sees confirmed or queued according to the site's interface, and a file-only site does not say booked.

**Task 4. Recover from a dropped network.** Start: half-filled booking on a phone. Success: the person can resume or restart without a silent double booking.

**Task 5. Clerk morning queue.** Start: clerk console, overnight file applied. Success: the clerk can separate queued and confirmed, and can see a missed-file alert.

UAT uses real users the authority names, not the build team. Failures are recorded. In the invented run, Task 1 fails: the Arabic status sits below a policy paragraph, and the phone user gives up. Task 2 fails: the helper path is absent. Task 3 passes on the live site and fails on the file-only site because the sentence says booked. Task 5 passes.

The FDE treats the unfinished journeys as defects. Status moves to the top, in issued language. The helper path is designed to the authority's rule, or the staffed channel is named. The file-only sentence is corrected to queued. Retest uses the same tasks. Training is scheduled after the journeys can be finished.

The portal names and task results are invented for Naseem Benefits Portal. They are not measurements from any other client.

## 9. Judgment under client constraints

A sponsor wants a rich chat. The floor needs a short status. The FDE can ship chat as an extra channel if the short path remains. Chat as the only path is a refused ship when status tasks fail.

The authority may lack budget for a full accessibility audit. The FDE still runs the status journey with keyboard, phone, and status messages, and records what was not tested. An untested claim of full WCAG conformance is refused.

Real users may be hard to recruit. The FDE still refuses a builder-only tour as UAT. A small UAT with the right user classes beats a large demo audience.

Bilingual copy may lag. The ship can wait, or can ship one language with the other labelled as unavailable. A machine translation presented as issued language is a refused shortcut.

Helper rules may be legally sensitive. The FDE asks the owner. This library is not legal advice. Until the rule is written, the helper path stays closed and the staffed channel is named.

When journeys fail, say so. A partial ship of the clerk console can proceed while the phone status journey is fixed, if steering accepts that in public. A blended acceptance is not.

## 10. Where this appears in an FDE engagement

Test day is the obvious home, beside software tests and operator screens. Adoption later asks whether the floor uses the path. Training cannot close an unfinished journey. Handover asks whether staff can finish operator tasks. A site change reopens UAT for the new site's queued versus confirmed sentences.

The rehearsal client in this program is the fictional Al-Waha Health Cluster. This topic leaves Al-Waha questions for the course. It names no Al-Waha journeys, counts, or measurements. When a course morning needs this idea, open the course map. Open this topic when a rehearsal morning uses the idea. The day's files stay the lab.

On a later real-client project the nouns change. The duties stay: name the user, write the task, include the hard paths, observe the finish, and treat an unfinished journey as a defect.

## 11. Failure modes

**Demo tour as UAT.** The builder clicks. Steering signs. The caregiver cannot finish.

**No caregiver path.** Helpers share passwords. Attribution dies. The real desk path is untested.

**No phone path.** The portal works on a laptop. The desk's users arrive by phone.

**Policy paragraph before status.** The user gives up. The backend was correct.

**Low-literacy wall of text.** Accurate sentences nobody finishes.

**Machine translation as issued language.** The screen disagrees with the letter.

**Queued shown as confirmed.** The person stops trying. The file-only site has not accepted the request.

**Status by color alone.** A user who cannot see the color cannot finish.

**Error with no recovery.** "Something went wrong." The form is lost.

**Sign-in step-up untested with real users.** Booking fails at the door.

**Operator journey skipped.** Clerks cannot run the morning queue.

**Chat as the only channel.** Phone and low-literacy users cannot get a short status.

**Builder coaching during UAT.** The pass is a claim.

**Fix without retest.** The new build is assumed good.

**Training as the repair for a hidden status.** The defect remains.

**Healthcare triage in the journey.** Out of bounds. Emergency wording goes to a human.

**Acceptance criteria written after the run.** The gate moves to fit the demo.

## 12. Field checklist

1. Name user classes: claimant, caregiver, clerk, phone-only, each required language.
2. Write task cards: start state, instruction, success, store check, budget.
3. Include the short status path.
4. Include the caregiver or staffed-channel path.
5. Include a phone device, not only a resized window.
6. Use issued bilingual labels. Record the digit and date rule.
7. Check keyboard, labels, contrast, and status messages against the client's standard.
8. Keep queued and confirmed visible and honest.
9. Test error recovery and session expiry.
10. Test operator morning tasks.
11. Write UAT criteria before the run.
12. Observe real users. Do not coach. Do not substitute a demo tour.
13. Record failures, store checks, and severity.
14. Fix unfinished journeys as defects.
15. Retest the same tasks on the new build.
16. Leave usability notes and the UAT record for handover.

If any line is unanswered, acceptance is unfinished.

## 13. Artifact or evidence

The learner should produce **usability notes** and a **UAT record**.

The notes name users, tasks, devices, languages, barriers, and fixes. The UAT record names date, build, who tried, which tasks passed or failed, store checks, and retest results. Acceptance criteria sit in front of the record.

A demo attendance list is incomplete. A screenshot of a laptop chat is incomplete. A pass without a store check is incomplete.

A second, smaller piece of evidence is a **task card** for the short status path: user, device, language, success, and the last observed result.

## 14. Course lookup

Open this topic when a morning uses usability tasks, accessibility, UAT, caregiver paths, phone paths, or operator finish.

The [course map](course-map.md) lists **Week 2 Day 03** as the morning that typically needs this topic, beside [T44](T44-software-testing.md) and [T68](T68-operator-interfaces.md). **Week 4 Day 05** returns at adoption and handover. Open this topic when the morning uses the idea. The day's files stay the lab. This topic leaves that day's answers in the day's files.

Return here when a demo tour, a hidden status, or an unfinished caregiver journey is the thing to get right.

## 15. Review, transfer, and further reading

### Review questions

1. What decision does this topic train, and which four parts does that decision have?
2. Why is a correct backend not enough?
3. Why is a demo tour not UAT?
4. Who is the caregiver user?
5. Why must a status check avoid a paragraph of policy reading?
6. What does phone-only change in the journey?
7. Why must bilingual labels use issued language?
8. What is a status message, and why must it be perceivable?
9. Why is an unfinished journey a defect?
10. How do queued and confirmed appear in person-facing sentences?
11. Why do operator journeys belong in UAT?
12. On Naseem Benefits Portal, why did the demo tour fail as acceptance?
13. What evidence would let the phone status task pass?
14. Why does healthcare language in this topic stay operational?

### Transfer prompt

Choose a real desk you know: a factory catalog, an insurer's claims intake, a municipal permit counter, a port gate, a benefits portal. Keep Al-Waha names off the page. Write one task a non-expert must finish at work. Name the user, the device, the success condition, and the store check. Name one barrier that would make the journey unfinished. If you cannot observe a real user, mark the finish as a claim.

### Further reading

Public sources are summarized here. Read the primary pages when you need the detail.

- WCAG 2.2: https://www.w3.org/TR/WCAG22/
- WCAG 2.2 status messages, success criterion 4.1.3: https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html
- Nielsen Norman Group, usability heuristics: https://www.nngroup.com/articles/ten-usability-heuristics/
- Nielsen Norman Group, usability testing: https://www.nngroup.com/articles/usability-testing-101/
- GOV.UK service manual, user research and accessibility, as public service practice: https://www.gov.uk/service-manual
- Course anchors: [T14](T14-workflow-mapping.md), [T25](T25-documents-bilingual.md), [T41](T41-legacy-feeds.md), [T42](T42-identity-sso.md), [T44](T44-software-testing.md), [T68](T68-operator-interfaces.md)

Client accessibility standards remain the rule in force. This topic is not a conformance certificate.

## 16. Instructor slide spine

Lean slides. One idea each. Do not paste the topic onto the slides.

1. **The decision.** Which journeys must be completable. An unfinished journey is a defect.
2. **Finish the job.** The intended user. The real task. The store agrees.
3. **Short path.** Status first. Policy behind a link.
4. **Caregiver and phone.** Helper path or staffed channel. Real phone, not only a laptop.
5. **Issued language.** Bilingual labels match the letter.
6. **Accessibility.** Keyboard, labels, contrast, status messages.
7. **UAT on real work.** Criteria first. Observe. Do not coach.
8. **Naseem Benefits Portal.** Demo tour fails. Phone status fails. File-only site must not say booked.
9. **Constraint.** Rich chat requested. Short status remains.
10. **Failure.** Demo as UAT. No caregiver path. No phone path.
11. **Artifact.** Usability notes and UAT record.
12. **Neighbors.** T14, T44, T68, T62.
13. **Course lookup.** Week 2 Day 03. Week 4 Day 05.
14. **Transfer.** One task a non-expert must finish at work.
