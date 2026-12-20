# Day plan: Week 1 Day 01 — Arrive, hear the ask, and earn access

The current chapter is a complete 15-part outline at about **6,450 words**. It already names the right habits. It does not yet teach them at working professional depth. No files were edited. No lab answers are included.

---

## 1. Current depth score: **6 / 10**

The chapter is student-safe, uses the Qasr Port parallel case, keeps Al-Waha as questions, and already states the day’s refusals. That is a solid lecture skeleton. It is still closer to a well-written briefing than to a textbook chapter.

Section weight shows the thinness:

| Section | Words now | What is thin |
| --- | --- | --- |
| 1. Vignette | ~376 | Sets the room. Does not yet show the engineer’s first private page, the vendor figure as a site-bound claim, or the two dwell-versus-queue measurements as different clocks. |
| 5. Mental model | ~361 | Four pictures, each a paragraph. Missing the accountability test, the copy-path of a prompt, and the gate as a decision with deliverables. |
| 6. Decision rules | ~413 | Twelve rules, mostly one or two sentences. A practitioner cannot yet apply them under pressure. |
| 7. Technical foundations | ~1,124 | Eight topics in ~1,100 words. This is the core gap. Role, claim/fact, gates, access, secrets, zones, interviews, and healthcare each need a taught method, a worked distinction, and a failure. |
| 8. Worked example | ~862 | Walks the morning. Does not yet show a filled Qasr access request as a grant record, a labeled interview extract, or a two-account history table. |
| 11. Failure modes | ~295 | Named, not diagnosed. Missing what a later reader would see in the artifact. |
| 13. Artifact standard | ~289 | Restates the catalog. Does not teach how an approver or a later interviewer would use the page. |
| 15. Further reading | part of ~566 | Summaries without URLs. Delta/Echo, NIST AC-2/AC-6, Mom Test, contextual inquiry, ICD 203, and Cooper stage-gate are absent from the chapter text. |

What is already strong enough to keep: the Qasr vignette, the “do not cover lab steps” statement, the Al-Waha question list, the healthcare constraint, the stop-at-the-gate close, and the Monday transfer prompt.

---

## 2. Missing professional angles

These angles are either absent or only named.

**Role and accountability.** The chapter says consultant / solutions engineer / staff engineer / FDE in one paragraph. It does not teach the test: who is accountable for the client’s operation after the meeting ends. It does not name Palantir’s **Delta** (Forward Deployed Software Engineer) and **Echo** (Deployment Strategist), even though the student holds both seats on day one. It does not teach how to read a 2026 posting that says “forward deployed” and is actually pre-sales, billable implementation, or solutions architecture.

**Claim versus fact as tradecraft.** The three-kind table is correct and too short. Missing: said / counted / measured; source quality; quotation versus paraphrase; two disagreeing documents kept as two accounts; a confident interview sentence remaining a claim until a held file supports it; ICD 203’s distinction between underlying information and the analyst’s assumptions and judgments, mapped onto the course words without importing a second vocabulary.

**Least privilege as a grant record.** Least privilege is defined. NIST SP 800-53 **AC-2** (account management: named user, named privilege, named approver, expiry, review) and **AC-6** (only the accesses needed for the assigned task) are not taught. Missing: requester identity, smallest grain, purpose tied to today’s task, classification as a security attribute (AC-16), duration, what is not requested, and why a persona name is the wrong requester. HIPAA “minimum necessary” may appear only as a US teaching analog, never as the rehearsal’s law.

**Interview craft.** The chapter says people answer the question asked. It does not teach Mom Test rules (their life, specific past instances, listen more than you talk), fluff (always / usually / would / might), or contextual inquiry (people summarize; watch the work when you can; apprenticeship, not a slogan recitation). Day 01 of the lab is interviews, so the chapter should teach interview craft in full and name observation as the stronger method when the floor is available, without turning the lecture into a lab script.

**Secrets and coding assistants.** “A paste is a copy” is the right sentence. Missing: the copy path (prompt, reply, ticket, repository, notebook, log, embedding, vendor retention); the assistant as a remote processor, not a private notebook; client rule in force beating a vendor’s retention promise; a saved reply that repeats a forbidden paper is still a leak; OWASP LLM02:2025 sensitive-information disclosure; secrets lifecycle from the OWASP Secrets Management Cheat Sheet, kept at defensive habit level.

**Stage gates.** “A gate is an approval, not a meeting” is the right habit. Missing: Cooper’s gate anatomy (required deliverables, criteria, decision output: go / kill / hold / recycle); PMI’s same idea as a phase-boundary decision; why naming a risk does not close a later privacy gate; why the client’s in-force gate document beats a borrowed company lifecycle.

**Zones and residency.** Three places are named. Missing: a first-morning sketch method (copy placements from the kickoff file only; do not invent a host); residency as storage, processing, logs, traces, backups, and vendor telemetry; a cargo manifest or referral letter as non-public even when a public model is contracted.

**Arrival as earned access.** Qureshi’s field account is useful here: data access is often a negotiation with a data owner, and a competent-looking engineer is often offered more than the morning can justify. The professional act is to ask for today’s slice and write the refusal.

---

## 3. Exact sections to add or rewrite, with teaching points

Keep the 15-part anatomy. Expand inside those parts. Target **8,000–11,000 words**. Suggested landing zone: about **9,200–10,000**.

The current writing standard still says 4,000–6,500 words. This rewrite brief asks for textbook depth above that band. Keep the spine, the spoiler rule, and the student-safe rule. Treat 8,000–11,000 as the Day 01 target for this pass.

### Opening (keep, slightly expand, ~180 words)
Keep the FDE definition, the Qasr / Al-Waha split, and the front-matter pointers. Add one sentence: today the student holds lead, data, application, product, and architecture, including the Echo work of discovery and the Delta work of constraint.

### 1. Field vignette — rewrite, ~700 words
Keep Qasr Port, Hana Al-Rashid, the vendor containment figure, and the junior chat-window sketch.

Add:
- Two measurements that are not the same: container dwell versus truck-queue time. A board figure and a driver figure can both be sincere and still measure different clocks.
- The sponsor sentence written in the director’s words and marked as a claim, including the date and the product name.
- The vendor figure kept attached to the national pilot that produced it.
- The first private page: problem as claim, users as people, sponsor, open gate, access still unearned.
- The morning’s work named as arrival: hear, separate, request a slice, keep secrets out of prompts, interview the floor, stop.

Do not add Al-Waha names, files, or interview answers.

### 2. Why this day exists — rewrite, ~550 words
Keep Week 1 as foundations and arrival as the real work.

Add:
- Why later movements become dishonest if the sponsor sentence becomes the plan.
- Why full history on morning one is an audit and residency problem, even when the client offers it.
- Why interviewing only the sponsor learns the org chart.
- Competency under load: discover the real problem. Secondary load: communicate with an access request an approver can grant, and interview notes a later reader can reconstruct.
- Lifecycle movement 1, quoted in substance from the engagement lifecycle: hear the ask, least-privilege request, secrets hygiene, floor interviews, stop at the open gate.

### 3. Learning objectives — rewrite, ~320 words
Keep the ten objectives. Add three:
11. Read a job posting by operating model and accountability, including Delta/Echo as Palantir’s original pairing.
12. Mark every number as said, counted, or measured, and keep two disagreeing documents as two accounts.
13. Explain why a coding-assistant prompt, a saved reply, a ticket, and a repository path are separate copies.

### 4. Prerequisites — keep, ~200 words
Keep the front-matter list and the “does not cover lab steps” statement. Add: this chapter teaches arrival; the student copy teaches setup, the form, the pipeline, and the two interviews. A sentence that would let the student skip that discovery does not belong here.

### 5. Mental model — rewrite, ~750 words
Keep the four pictures. Deepen each.

1. **One customer, many capabilities.** Dev versus Delta. The sponsor wraps several jobs in one product sentence. Unpack the jobs. Name users as people.
2. **The request is usually a solution.** RAND 2024 as interview evidence about misunderstood intent. Teach the narrower point: treat the arriving solution as a hypothesis. Do not quote a failure-rate slogan.
3. **Accountability is the distinction.** Consultant recommends. Solutions engineer designs product fit, often beside a sale. Staff engineer owns a hard domain used by many customers. FDE implements, measures, and leaves something operable. Echo owns discovery, adoption, and the executive narrative; Delta owns the technical outcome. On this morning the student holds both.
4. **The morning has a gate.** A gate is a decision with required deliverables. Intake can name problem, users, and sponsor. It cannot class later risk, close a personal-data assessment, or approve a pilot.

Add a fifth picture: **a paste is a copy.** The prompt, the reply, the ticket, and the work folder are separate places a field can travel.

Close with the morning loop: hear, separate, request, keep the pipeline honest, interview, stop.

### 6. Decision rules — rewrite, ~700 words
Keep the twelve rules. Give each a one-sentence “why” and a one-sentence “weak move.”

Add:
- **Rule 13.** Read the posting, then read the operating model. A title is a snapshot.
- **Rule 14.** An interview sentence about last Tuesday is still a claim until a held file supports it. Mom Test specificity improves the interview. It does not promote the sentence to a fact.
- **Rule 15.** If the client offers the archive, write the refusal. Competence is not a need-to-know.
- **Rule 16.** A vendor retention promise does not override the client’s in-force assistant-use rule.

### 7. Technical foundations — rewrite and expand, ~2,800 words
This is the chapter’s textbook core. Use subsections. Define every term on first use. Summarize sources; do not paste them.

**7.1 The role, at working depth (~450 words)**  
Teach Dev / Delta / Echo from Palantir’s own pages. One capability, many customers versus one customer, many capabilities. Consultants often produce a one-time analysis or recommendation; the FDE stays with a long-term operable solution. OpenAI: discovery through production; success as adoption, workflow impact, and evaluations the customer can rerun. Anthropic FDE: ship inside customer systems, then codify the pattern. Anthropic Applied AI Architect: pre-sales technical advisor, prototypes, occasional travel. OpenAI Solutions Engineer: technical expert in the sales process. Staff engineer: hard domain, many customers.  
Title drift in 2026: read the operating model.  
Gravel road and highway: arrival builds neither. Arrival decides whether you have earned the right to look.  
Qureshi: onsite work captures tacit knowledge; data access is often a negotiation with a data owner. Use as field color, not as a script.

**7.2 Claim, request, fact (~400 words)**  
Keep the course table. Add:
- Said / counted / measured.
- Quotation marks only around exact words.
- A published figure is still a claim until you can point at the producing file and still mark it as their figure.
- ICD 203, mapped carefully: underlying information, assumptions, and judgments. Course words stay claim / request / fact. Do not import a second vocabulary.
- Two documents that disagree stay as two accounts. Write what is settled and what still needs an owner.
- A document in force beats a wish. A draft is not in force.

**7.3 Stage gates (~350 words)**  
Teach Cooper: a gate is a go / kill / hold / recycle decision with required deliverables, criteria, and a committed next stage. PMI: a phase-boundary approval. Then return to the course habit: the client’s in-force document names the gates. The rehearsal names G0–G5; the lecture does not walk later-gate evidence. Naming a risk tier does not close a privacy assessment. A demo does not skip go-live. Stop at the gate you are actually in. Do not borrow another company’s lifecycle.

**7.4 Least privilege and the access request (~450 words)**  
Teach NIST AC-6: only the authorized accesses necessary for the assigned task, for users and for processes acting for users. Teach NIST AC-2 as the grant-record habit: named user, named privilege, named approver, intended use, expiry or review when need-to-know changes. Teach AC-16 only as far as classification: the label stays bound to the material.  
Map those controls onto the artifact catalog fields: requester; resource at smallest useful grain; purpose tied to a named task; classification; privilege; duration; approver; what is not requested.  
HIPAA minimum necessary: US teaching analog only. The rehearsal follows the client’s labels and the client’s form.  
The request is an auditable grant record. A later approver must be able to grant or refuse without calling the author. Do not put secrets or private letters in the request. Do not name a persona as requester.

**7.5 Secrets hygiene and the coding assistant (~400 words)**  
Define secret. Define coding assistant as a model that sees the text you provide, often on a remote service. A paste is a copy. A saved reply is a copy. A ticket is a copy. Git history is a copy.  
OWASP LLM02:2025: sensitive information includes credentials, health records, confidential business data, and legal documents; users can disclose it by putting it into the system. System-prompt instructions are not a security control.  
OWASP Secrets Management: secrets stay out of source, tickets, and prompts; production secrets are not a day-one convenience.  
Vendor pages may describe retention or training use. Those pages do not override the client’s in-force rule. If you cannot explain why a paragraph is allowed in the prompt, the paragraph stays out.  
The day-one pipeline’s visible job is a health check. Its real job is to reject a secret or a private paper if one is copied into submitted work. A green health check is not a product. Do not teach scan internals, check strings, or bypasses.

**7.6 Zones and residency (~250 words)**  
Define zone and residency. Prompt, logs, traces, embeddings, backups, and vendor telemetry are copies. Sketch only from the kickoff file. Private operational data stays off a public-cloud model unless the client has classed the content as public. On the port case: quay systems, private operations cloud, public model for published notices. A cargo manifest is not a public notice.

**7.7 Interview craft (~400 words)**  
Keep the course rules: opening line is a claim; ask a goal on the card; if the opening line returns, the question missed; then ask what the answer is made of.  
Add Mom Test, summarized: talk about their life; ask about specific past instances; listen more than you talk. Fluff is always / usually / would / might. Anchor fluff to the last time it happened and ask them to walk through it.  
Add contextual inquiry, summarized from NN/g and Beyer/Holtzblatt: people summarize when asked away from the work; watching the work reveals habitual steps they no longer mention. Day 01 may only allow interviews. Teach the interview so it still seeks a specific past instance, a document, a system, a clock, and an owner.  
Notes: metadata, exact quotations, claim / request / fact labels, open questions with an owner. A later reader must reconstruct the conversation. An interview sentence remains a claim until a held file supports it.

**7.8 Healthcare as operations (~150 words)**  
Keep the current constraint. Patient access is referrals, appointments, reminders, and the contact center. A clinician assigns urgency. Emergency wording goes to a human. The assistant does not diagnose, triage, or advise on care. No care protocols.

### 8. Worked example on the parallel case — rewrite, ~1,500 words
Keep Qasr. Work it in full. Invented names only.

Expand each beat:
- Hear the ask: write the director’s sentence, mark claim, name users as people, name sponsor. Do not write a go-live plan.
- Gate and zones: first approval asks only for problem, users, sponsor. Copy later-gate language only as a constraint already in the invented delivery rule, including that a named duty officer assigns cargo priority. Sketch zones from the invented zones file. Do not invent a fourth terminal.
- Two accounts of the last pilot: keep the 2024 write-up and the November 2024 minutes as two rows. Settled: the bot was switched off. Unsettled: which account the authority will stand behind, and who owned the pilot.
- Access request: show a Qasr grant record with every catalog field, including the explicit non-request. This is the parallel case, so it may be filled. It must not be an Al-Waha form.
- Pipeline: health check only. Read the invented assistant-use rule. Read the sample declaration where it sits. Do not paste it.
- Interviews: berth-planning lead and data-protection officer. Show one missed question and one question that uses a goal on the card. Named circular or unsigned ruling not in today’s pack stays a claim. Add a fact from a file already held. Write the next request.
- Stop: no model choice, no peak-season promise.

### 9. Judgment under client constraints — rewrite, ~550 words
Keep time, access, vendors, politeness, healthcare, law, assistants.

Add:
- A date is a sequencing constraint. It is not evidence that the sponsor sentence is the problem.
- An oversized grant offered as a compliment is still an oversized grant.
- A national-pilot figure stays attached to that pilot.
- A friendly interview that never leaves the opening line teaches nothing.
- Judgment this morning is mostly visible refusal, written into an artifact.

### 10. Al-Waha as questions — keep and tighten, ~650 words
Keep only already-released facts from the case README, student background, and student words page: fictional cluster; three hospitals, diabetes and eye center, about 24 PHCs; some centers about 200 km out; about 15 specialties; Friday–Saturday weekend; engagement opens 10 January 2027; Ramadan hours later; three places a system can run; leaders will mention waits, abandoned calls, missed appointments, returned referrals, and a 2023 chatbot that was switched off. Treat those sentences as claims.

Keep the fourteen questions. Do not answer them. Do not name which two people to interview. Do not quote kickoff files, form answers, persona cards, sample letters, credentials, or check strings. Do not invent counts, hashes, waits, prices, or scores.

Add two questions only if they stay unanswered:
- Which already-released case sentence is a claim this morning, and which already-released case sentence is a fact about the fictional client’s shape?
- Why does “every hospital” fail as a user list?

### 11. Failure modes — rewrite, ~500 words
Keep the generic list. For each failure, add what a later reader would see:
- Sponsor sentence copied into a plan.
- Notes that interview only the sponsor and the vendor.
- Opening line treated as the interview.
- Claim written as fact, with no file citation.
- Access request asking for everything, or naming a persona.
- Secret or private paper in a prompt, ticket, or saved reply.
- Two disagreeing documents collapsed into one.
- Chat window before gate, grant, and interviews.

Keep the junior-versus-arrival contrast from the competency model. Do not map the day’s hidden trap.

### 12. Field checklist — rewrite, ~250 words
Keep the habit list. Add: mark numbers said / counted / measured; keep two historical accounts separate; write the non-request; treat a saved assistant reply as submitted work; name the gate you are in.

### 13. Artifact standard — rewrite, ~550 words
Keep the two artifacts and the catalog bar.

**Access request.** Teach the approver’s reading: who asked, what resource at what grain, why today, what classification, what privilege, how long, who approves, what was refused. Traceability: requester, approver, expiry.

**Interview notes.** Teach the later reader’s reading: who, when, purpose; exact quotations; labels; the follow-up that moved past the opening line; open questions with an owner.

Across both: evidence separated from claims; a decision with refused options; named non-goals; handover that does not need the author; a source for every number, quote, and gate. On day one the decision is often a refusal.

Do not include gold sentences, Al-Waha form values, or check strings.

### 14. Bridge into Student_Copy — keep, ~220 words
Keep the path, the five parts of the job, and the closed folders. Add: read this chapter first; the student copy is the lab; do not look for lab steps here.

### 15. Review, transfer, further reading — rewrite, ~800 words
Keep the twelve review questions. Add:
- What is the accountability difference between a solutions engineer and an FDE?
- Why does a specific past-instance interview sentence remain a claim?
- Which NIST controls sit under a least-privilege access request, and what habit do they require on a first morning?

Keep the Monday transfer prompt. It already asks for a claim, users, smallest grant, two interview questions, an in-force document, a forbidden prompt item, and the open gate.

Rewrite further reading with URLs, summaries only. See section 4.

### Word budget (landing near 9,500)

| Part | Target words |
| --- | --- |
| Opening | 180 |
| 1 Vignette | 700 |
| 2 Why | 550 |
| 3 Objectives | 320 |
| 4 Prerequisites | 200 |
| 5 Mental model | 750 |
| 6 Rules | 700 |
| 7 Foundations | 2,800 |
| 8 Worked example | 1,500 |
| 9 Judgment | 550 |
| 10 Al-Waha questions | 650 |
| 11 Failure modes | 500 |
| 12 Checklist | 250 |
| 13 Artifacts | 550 |
| 14 Bridge | 220 |
| 15 Review and reading | 800 |
| **Total** | **~9,220** |

If the draft runs long, cut vignette color before cutting section 7. If it runs short, expand the worked example and the access-request teaching, not the Al-Waha section.

---

## 4. Sources with URLs

Summarize. Do not paste. Job pages date quickly. Course laws stay fictional. Saudi pages are background, never legal advice.

### Role: FDE, consultant, solutions engineer, Delta, Echo
- Palantir, “Dev versus Delta,” 8 April 2019. Dev = one capability, many customers. Delta = one customer, many capabilities. Consultants often produce a one-time analysis or recommendation. https://blog.palantir.com/dev-versus-delta-demystifying-engineering-roles-at-palantir-ad44c2a6e87
- Palantir, “A Day in the Life of a Palantir Forward Deployed Software Engineer,” 2 November 2020. Embed, configure existing platforms, keep ordinary engineering discipline, send field patterns back. https://blog.palantir.com/a-day-in-the-life-of-a-palantir-forward-deployed-software-engineer-45ef2de257b1
- Palantir, “A Day in the Life of a Palantir Deployment Strategist,” 8 March 2022. Echo is the product and stakeholder counterpart; the two roles blur in practice. https://blog.palantir.com/a-day-in-the-life-of-a-palantir-deployment-strategist-951cb59a5a96
- Palantir S-1, 25 August 2020. FDEs identify R&D opportunities; developers put field observations into platforms. https://www.sec.gov/Archives/edgar/data/1321655/000119312520230013/d904406ds1.htm
- Palantir FDSE posting (snapshot). Embed, build custom applications, own ideation to deployment. https://jobs.lever.co/palantir/7ea66860-ae93-4139-9388-b7284cb33f37
- OpenAI FDE posting. Discovery, scoping, design, build, rollout. Success as adoption, workflow impact, and eval-driven feedback. https://openai.com/careers/forward-deployed-engineer-(fde)-sf-san-francisco/
- OpenAI Solutions Engineer posting. Technical expert in the sales process; demos and proofs of concept beside deal closure. https://openai.com/careers/solutions-engineer-ads-solutions-nyc-san-francisco/
- Anthropic FDE posting. Embed, ship production applications in customer systems, codify patterns back. https://job-boards.greenhouse.io/anthropic/jobs/5423029008-28
- Anthropic Applied AI Architect posting. Pre-sales technical advisor; prototypes and proofs of concept. https://job-boards.greenhouse.io/anthropic/jobs/5192805008
- Bob McGrew, Y Combinator, “The FDE Playbook for AI Startups.” Fill the gap between product and customer. Gravel road, then highway. Do not use the model if every customer can be treated the same. https://www.ycombinator.com/library/Mt-the-fde-playbook-for-ai-startups-with-bob-mcgrew
- Nabeel Qureshi, “Reflections on Palantir,” 15 October 2024. Onsite work captures tacit knowledge; data access is often a negotiation with data owners. Field account, not a hagiography. https://nabeelqu.co/reflections-on-palantir
- Gergely Orosz, Pragmatic Engineer, on FDE demand and title drift. Treat 2026 postings as snapshots. https://newsletter.pragmaticengineer.com/p/forward-deployed-engineers

### Claim versus fact
- Course frames: `Lecture Notes/frameworks.md` and student `04-words.md`. Course words stay claim, request, fact.
- ODNI, ICD 203 Analytic Standards. Distinguish underlying information from assumptions and judgments; describe source quality; state uncertainty. https://www.dni.gov/files/documents/ICD/ICD-203.pdf
- RAND, *The Root Causes of Failure for Artificial Intelligence Projects*, RR-A2680-1, 2024. Practitioner interviews. Misunderstood intent and purpose is a leading reported cause. Interview evidence, not a failure-rate slogan. https://www.rand.org/pubs/research_reports/RRA2680-1.html

### Least privilege and access requests
- NIST SP 800-53 Rev. 5, landing page. https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final
- NIST SP 800-53 Rev. 5 PDF. AC-2 Account Management; AC-6 Least Privilege; AC-3 Access Enforcement; AC-16 Security and Privacy Attributes. https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-53r5.pdf
- HHS, HIPAA Privacy Rule: Minimum Necessary. US teaching analog only. https://www.hhs.gov/hipaa/for-professionals/privacy/guidance/minimum-necessary-requirement/index.html

### Interview craft
- Rob Fitzpatrick, *The Mom Test*. Author site. Summarize the three rules; do not paste the book. https://robfitz.com/
- Nielsen Norman Group, “Contextual Inquiry,” Kim Flaherty, 6 December 2020. https://www.nngroup.com/articles/contextual-inquiry/
- Beyer and Holtzblatt, “Apprenticing with the customer,” CHI 1995. https://dl.acm.org/doi/10.1145/203356.203365

### Secrets in coding assistants
- OWASP Top 10 for LLM Applications 2025, project page. https://genai.owasp.org/llm-top-10/
- OWASP LLM02:2025 Sensitive Information Disclosure. https://genai.owasp.org/llmrisk/llm02:2025-sensitive-information-disclosure/
- OWASP Secrets Management Cheat Sheet. https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html
- GitHub Copilot product page, privacy and data-handling FAQ. Vendor terms change; the client rule still governs. https://github.com/features/copilot
- GitHub Copilot Trust Center. https://github.com/trust-center
- NCSC / CISA, Guidelines for secure AI system development, 27 November 2023. Prompts, logs, and generated content are assets with sensitivity. https://www.ncsc.gov.uk/collection/guidelines-secure-ai-system-development

### Stage gates
- Robert G. Cooper, Stage-Gate idea-to-launch. Gate = deliverables, criteria, go/kill/hold/recycle. https://onlinelibrary.wiley.com/doi/full/10.1002/9781444316568.wiem05014
- Cooper, “The Latest View on Stage-Gate,” 2015. http://bobcooper.ca/images/files/articles/2/2-2-The-Latest-View-on-Stage-Gate.pdf
- PMI, stage-gate reviews as go / no-go / complete specified actions. https://www.pmi.org/learning/library/skilled-management-life-cycle-reviews-8230

### Mapping, healthcare, Saudi background
- NIST AI RMF 1.0. Day-one useful piece is Map: name purpose, users, and context before measuring a model you have not chosen. https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-ai-rmf-10
- NIST AI RMF PDF. https://nvlpubs.nist.gov/nistpubs/ai/nist.ai.100-1.pdf
- SDAIA PDPL, English PDF. Background only. https://sdaia.gov.sa/en/SDAIA/about/Documents/PersonalDataProtectionLaw.pdf
- SDAIA AI Ethics Principles. Background only. https://sdaia.gov.sa/en/SDAIA/about/Documents/ai-principles.pdf
- NDMO Data Management and Personal Data Protection Standards. Background only. https://sdaia.gov.sa/ndmo/Files/PoliciesEn001.pdf

Do not cite Solution_Copy, course_design, instructional notes, or problem_simulation design/build. Do not cite unauthorized copies of *The Mom Test*.

---

## 5. Spoiler constraints for this morning

Student-safe means the chapter teaches arrival. It does not do the lab.

**May use, because already released**
- Fictional Al-Waha Health Cluster; invented people; engagement opens 10 January 2027.
- Three hospitals, a diabetes and eye center, about 24 PHCs; some centers about 200 km out; about 15 specialties.
- Weekend Friday and Saturday; Ramadan hours come later.
- Three places a system can run: hospital data centers, private cloud on two sites, one contracted public-cloud model.
- Leaders will mention waits, abandoned calls, missed appointments, returned referrals, and a 2023 chatbot that was switched off. Those sentences are claims.
- Classification labels `public`, `internal`, `phi`; triage is clinician-owned; a zone is a place a system can run.
- Day 01 work: hear the ask, file a least-privilege request, keep the pipeline honest, interview two people, stop. Not building the assistant.

**Must not appear**
- Lab commands, paste blocks, check strings, gold labels, watermarks, national ids, attack text.
- Access-form answers, interview answers, which two people to interview, persona-card text, sample-letter text, credential values.
- Kickoff file contents that the morning has not yet made public in the allowed sources.
- Later-day facts, later measurements, approach families for Al-Waha problems, model choice, pilot plan, go-live date.
- Invented Al-Waha counts, hashes, wait figures, prices, F1 scores, or other measurements.
- The day’s trap, named or mapped.
- Solution_Copy, course_design, instructional folders, `problem_simulation/design`, `problem_simulation/build`.
- Care protocols, diagnosis, or triage advice.
- Real Saudi law applied as the rehearsal’s rule. Follow the client’s in-force documents. Public Saudi pages are background only.

**Parallel-case rule**
Qasr Port may be worked in full, including a filled access request and labeled interview notes. Those artifacts must use invented port facts only.

**Al-Waha rule**
Section 10 asks questions. It does not answer them. The student writes an expected decision in a private note, not the Al-Waha answer.

**Security rule**
Teach defensive habits and failure modes. Do not teach payload construction, obfuscation, scan bypass, or how to hide a secret from a check.

---

## 6. Target state

The rewritten chapter should be **8,000–11,000 words** of textbook depth, still student-safe, still on the **15-part anatomy**.

A finished chapter lets a student who has not opened the lab:
- tell an FDE from a consultant, a solutions engineer, and a staff engineer by accountability;
- name Delta and Echo, and say why this morning holds both seats;
- separate claim, request, and fact, and mark numbers as said, counted, or measured;
- treat a stage gate as an approval with required deliverables, and stop;
- write the fields of a least-privilege access request, with NIST AC-2 and AC-6 as the professional habit behind those fields;
- interview for a specific past instance and a goal on the card, and keep quotations apart from interpretation;
- keep secrets and private papers out of prompts, replies, tickets, and the repository;
- sketch zones only from a kickoff file;
- leave clinical urgency with a clinician.

It still does not give lab answers.

Voice stays professional textbook English. Terms defined on first use. Sources summarized, with URLs in further reading. Qasr worked in full. Al-Waha as questions only.
