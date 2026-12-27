# C03 — Generative AI use in government

This context topic is **public background** on government use of generative AI. It is not legal advice. Official texts prevail. Official Arabic texts prevail. Confirm the current official SDAIA text. Do not freeze a guideline from memory.

Read [How to use this library](00-how-to-use.md) if this is your first topic. Prerequisites are named in section 4.

## 1. What this topic is, and the decision it trains

Public SDAIA materials for government generative AI emphasize classification, human review, and care with critical decisions. The decision is: which content may go to which model, and which decisions stay with a person.

The decision has four parts.

1. **Classify the content.** Public guidelines for government employees, as published, limit use of generative tools with government data and, in the published English text, tell users to refrain from entering data classified as restricted or higher, and to limit use to data classified as public, unless a client ruling says otherwise. Confirm the current official text. The client's classification remains the rule.
2. **Keep human review on consequential outputs.** Public guideline text says results should be human-reviewed. A draft is not an issued act.
3. **Keep critical decisions with a person.** Public guideline text says government entities must refrain from using generative AI in critical decision-making processes that affect individuals or the vital interests of the Kingdom. The FDE writes that boundary as a non-goal and escalates application questions.
4. **What evidence would change a path.** A classification. A written client ruling. A named human reviewer. A zone. A disclosure rule the client treats as in force.

A **claim** is their sentence, or a figure they published. A **request** is what you will do next. A **fact** is a sentence you can point at in a file, a log, or a measurement you hold. A vendor demo is a claim. A government ruling is a written client or official position. This page is not that ruling.

## 2. Why an FDE needs it

Government FDEs will be asked to "use generative AI" on services that affect people. The public guidance is a reason to keep humans accountable. A practitioner who pastes applicant files into a public tool can leak classified or personal data. A practitioner who lets a model issue a refusal has taken a decision a person owns.

[C02](C02-sdaia-pdpl.md) is data-institution background. [T43](T43-hybrid-environments.md) is zones. [T56](T56-responsible-ai.md) is human accountability. This page is the public generative-AI government background those topics sit beside.

SDAIA publishes two public guideline versions: one directed toward government employees, and one for the public. Confirm the current official pages. This topic summarizes. It does not paste the guideline.

## 3. Learning objectives

By the end of this topic you should be able to do the following.

1. Limit public models to content classed as public, unless the client ruling says otherwise.
2. Keep human review on consequential acts.
3. Disclose AI use when the client's rule requires it.
4. Escalate application questions.
5. Refuse AI as the decision-maker on critical individual outcomes.
6. Treat user text and retrieved documents as untrusted inputs.
7. Keep private and sensitive content off a public model unless a written ruling allows it.
8. Produce a government-use note: content class, model zone, human review, open rulings.
9. Confirm the current official guideline text.
10. Keep this page as background, not legal advice.

## 4. Prerequisites

[C02](C02-sdaia-pdpl.md), [T43](T43-hybrid-environments.md), [T56](T56-responsible-ai.md).

Neighbors: [T31](T31-prompt-retrieve-adapt.md), [T38](T38-human-in-the-loop.md), [T53](T53-ai-security.md), [C01](C01-saudi-public-sector.md).

## 5. Mental model

Hold five objects.

**Content class.** Public, or a higher class the client names. Unclassified is not the same as public.

**Model zone.** Public tool, private model, or another place the ruling names.

**Human review.** A named person reviews consequential output before it is issued.

**Critical decision.** An outcome that affects an individual or a vital interest. Stays with a person.

**Disclosure.** When the client's rule requires it, people can tell that content was generated, and can reach a non-automated path.

```text
classify content
      |
choose model zone
      |
human review on consequential output
      |
critical decision stays human
      |
disclose if the rule requires
      |
escalate open rulings
```

Generative AI can draft and retrieve. It does not become the accountable official.

## 6. Decision rules

1. **Classify the content.** Weak move: paste first, classify later.
2. **Keep private and sensitive content off a public model unless a written ruling allows it.** Weak move: a temporary paste treated as harmless.
3. **Human review on consequential outputs.** Weak move: issue the draft.
4. **No AI as the decision-maker on critical individual outcomes.** Weak move: the model refuses, grants, or ranks urgency.
5. **Escalate.** Weak move: interpret the guideline as a license to skip the DPO.
6. **Confirm the current official text.** Weak move: freeze a 2025 summary from memory.
7. **Treat prompts as copies.** Weak move: ignore retention and training terms of a public tool.
8. **Disclose when the rule requires it.** Weak move: hide generated text in an issued letter.
9. **Offer a human path when the rule requires it.** Weak move: AI-only service.
10. **Write the government-use note.** Weak move: a verbal "we were careful."

Evidence that would change a path includes a classification, a written ruling, a named reviewer, and a zone. A vendor demo leaves the path unchanged.

## 7. Foundations at working depth

### 7.1 The public guideline as background

SDAIA's *Generative Artificial Intelligence Guidelines for Government* is a public regulatory-guideline document. A published English version is dated 2025 and numbered SDAIA-P116 in public copies. Confirm the current official text on SDAIA's site. The document says it may be updated. It aligns itself with Kingdom regulations on data governance, privacy, security, intellectual property, and human rights. This page does not interpret those alignments as legal advice.

Public text says government employees should use generative AI only where they can identify risks and avoid or mitigate them. It asks for critical thinking. Generated content is not inherently reliable.

### 7.2 Ethics principles as background

Public guideline text requires adherence to SDAIA AI Ethics Principles across the tool life cycle. Those principles are background. They are not a substitute for the client's policy. Ask which client policy is in force.

### 7.3 Classification and public data

Public English guideline text, in the user rules commonly published, includes:

- Refrain from entering data classified as restricted or higher.
- Limit use to data classified as public.
- Check privacy policies of tools, including disclosure and sharing terms.
- Do not enter data that is not properly classified.

Confirm the current official wording. The FDE's working rule in this library: classify with the client; keep non-public content off a public model unless a written ruling allows it; escalate.

Unclassified is a reason to stop, not a reason to paste.

### 7.4 Human review and critical decisions

Public text says all results should be human-reviewed to support integrity, prevent harm, and address accuracy and bias. Public text says entities must refrain from using generative AI in critical decision-making processes that affect individuals or the vital interests of the Kingdom.

Working translation for an FDE, still not legal advice: draft and retrieve may be in play; issuing an individual outcome stays with a named person; urgency, eligibility, sanction, and similar owned decisions stay with their owners. Escalate borderline cases.

### 7.5 Disclosure and human alternatives

Public text says government entities must prioritize transparency by disclosing content created with generative AI, provide ways to identify such content, and offer alternatives to non-automated communication when users prefer human interaction. Ask the client which disclosure rule they treat as in force for this service. Bilingual disclosure may be required. [C01](C01-saudi-public-sector.md) is language background.

### 7.6 Risks the guideline names

Public text names data leakage, misinformation, deepfake, bias, and decisions affecting safety. Public tools may store prompts. That is a reason to keep restricted data out, and a reason to read the tool's terms. [T53](T53-ai-security.md) carries defensive security. User text is untrusted. This topic does not teach attack construction.

### 7.7 Prompt hygiene as published examples

Public guideline appendices give good and bad command examples. The teaching point: do not put project names, budgets, employee names, or classified data into a public tool. Prefer a general template over a live classified brief. Confirm the current appendix. Do not paste client secrets into a prompt to "see what the guideline would say."

### 7.8 Client policy still governs the engagement

A public guideline is background. The client's in-force AI policy, classification rule, and DPO position govern today's work. A vendor demo is not a government ruling. [T57](T57-regulation-sign-off.md) carries sign-off. This page tells you to escalate.

### 7.9 Healthcare stays operational

When the client is clinical, a clinician assigns urgency. Emergency wording is handed to a human. The assistant does not triage, diagnose, or advise on care. Public generative-AI background does not become a care protocol. Give no care protocol.

### 7.10 The government-use note

Content class. Model zone. Human reviewer. Critical decisions kept human. Disclosure rule. Open rulings. Sources and dates of official texts consulted.

### 7.11 Two public versions

SDAIA's public pages describe a guideline for government employees and a guideline for the public. Use the government text when the user is a government employee or a contractor handling government data, and confirm which text the client treats as applicable. This page does not decide applicability as counsel.

### 7.12 Contractors and government data users

Public guideline definitions include contractors and others who issue, prepare, process, or store government data among government data users. An FDE on a government engagement may be such a user. Follow the client's rules for that seat. Do not assume a contractor laptop is outside the guideline.

### 7.13 Reliability and citation

Public text says generated content is not inherently reliable and should be checked against trustworthy sources. For a client assistant, a citation of an in-force document beats a fluent paragraph. [T32](T32-rag.md), [T33](T33-permission-aware-retrieval.md). Human review still applies to consequential output.

### 7.14 Bias and fairness as background

Public text asks users to scrutinize bias and stereotypical associations. Treat that as a reason to evaluate and to keep human review, not as a license to skip measurement. [T45](T45-llm-evaluation.md), [T56](T56-responsible-ai.md).

### 7.15 Entity policies

Public text says government entities must establish clear policies for responsible generative-AI use, consult experts on legal risks, and educate users. Ask for the client's policy. If none is in force, escalate. Do not write the client's policy from this page.

### 7.16 Public guidance as background, client ruling as the rule

Public SDAIA generative-AI materials for government, as background, emphasize care with content class, human review, and critical decisions. Read the current official text. Do not freeze a guideline from memory. This topic is not legal advice.

Classify the content before choosing a model path. Public FAQ text is a different job from applicant files. A public model may be a candidate for public text. Private and sensitive content stays off that model unless a written ruling allows it. [T43](T43-hybrid-environments.md).

Human review stays on consequential outputs. A draft letter that a person sends is a different use case from a letter the system sends. [T38](T38-human-in-the-loop.md) and [T56](T56-responsible-ai.md).

Critical individual outcomes stay with the accountable official. The assistant does not become the decision-maker. Eligibility, refusal, sanction, and clinical urgency are examples when the client's rule says a person owns them.

A vendor demo is not a government ruling. A workshop vote is not a ruling. Ask the DPO and the named approver. [T57](T57-regulation-sign-off.md).

Disclose AI use when the rule requires it. Escalate. The rehearsal's fictional laws stay fictional.

### 7.17 Narrow jobs and refused jobs

A narrow job is public FAQ drafting from public leaflets, with a citation and a human owner of the published page. A refused job, until rulings exist, is drafting refusal letters from applicant files on a public model. Write both jobs. Do not let the narrow job quietly become the refused job.

Retrieval of an in-force circular is a different design from pasting applicant files into a prompt. [T31](T31-prompt-retrieve-adapt.md) and [T32](T32-rag.md).

If the rule requires disclosure, the user sees the notice. If the rule requires human review, the queue is staffed. Escalate unclear duties. Not legal advice.

The government-use note records content class, model zone, human review, disclosure, and open rulings.

### 7.18 Human review, disclosure, and zone

Name the human who reviews a consequential draft. Name the queue. Name whether disclosure is required, and where the user sees it. Name the model zone. Private files stay off a public model unless a written ruling allows it. A vendor demo does not close those questions. Confirm the current official SDAIA text. This topic is not legal advice.

Public FAQ drafting from public leaflets is a narrow job. Drafting refusal letters from applicant files is a different job. Do not let a pilot quietly move from the first job to the second. [T57](T57-regulation-sign-off.md).

The assistant does not become the accountable official. Critical individual outcomes stay with a person. Escalate.

### 7.19 What the government-use note contains

Content class. Model zone. Human reviewer and queue. Disclosure path. Open rulings. Refused jobs. Statement that the note is not legal advice. Confirm the current official text. Do not freeze a guideline from memory.

### 7.20 Artifact

The artifact is a government-use note: content class, model zone, human review, disclosure, refused jobs, and open rulings. It is not a legal opinion. Confirm the current official text. This topic is not legal advice.

### 7.21 Not legal advice

This context topic uses public generative-AI guidance as background. The client's written ruling and named approver govern the engagement. Confirm the current official text. Escalate.

### 7.22 Keep the jobs apart

Public FAQ drafting and applicant-file drafting are different jobs. A pilot that starts on public leaflets does not silently acquire applicant files. Human review stays on consequential output. Critical individual outcomes stay with a person. Escalate open rulings. Not legal advice. Confirm the current official text before treating any summary, including this page, as current. The client's written ruling and named approver still govern the engagement.

## 8. Worked example on a parallel case

A fictional authority wants a public model to draft refusal letters from applicant files. The invented facts belong to this authority.

The FDE refuses that path until classification, residency, and human approval are settled. Applicant files are not treated as public. The public model does not see them. A named officer remains the issuer of any refusal. Human review is required before issue.

Public FAQ drafting is a different, narrower job: public leaflets, a public or otherwise allowed model, human review before publication, disclosure if the client's rule requires it. The two jobs are not the same requirement.

A vendor demo that drafts a refusal from a sample file is a claim. It is not a ruling.

## 9. Judgment under client constraints

A vendor demo is not a government ruling.

A sponsor may want speed. Keep classification and review. Do not paste a private file as a one-time exception.

A private model in the allowed zone may be a different path from a public tool. Still classify. Still review. Still escalate.

A disclosure rule may be unclear. Ask. Do not invent the wording of a legal notice.

## 10. Where this appears in an FDE engagement

Approach choice, residency, and Weeks 5–6. Also Week 1 Day 02 and Week 3 Day 02 as background when a model path is chosen.

The rehearsal is fictional. This page is background for real government work. It is not legal advice.

On a later client, classify, name the zone, name the reviewer, and escalate.

## 11. Failure modes

**Public model on private files.** Classification skipped.

**No human review.** Draft issued.

**Guidelines as a license to skip the DPO.** Escalation skipped.

**Critical decision by the model.** A person is replaced.

**Vendor demo as ruling.** Background skipped.

**Unclassified pasted.** Stop skipped.

**Disclosure ignored.** The client's rule unread.

**Prompt retention ignored.** Public tool terms unread.

**Frozen guideline.** Official text has moved.

**Care protocol.** When the client is clinical, the model advises on care.

## 12. Field checklist

- Content classified.
- Model zone named.
- Human review named.
- Critical decisions kept human.
- Disclosure rule asked.
- Official text confirmed, with date.
- DPO or policy owner escalated.
- Vendor demo marked as a claim.
- Government-use note written.
- When the client is clinical, urgency stays with a clinician.

## 13. Artifact or evidence

A government-use note: content class, model zone, human review, open rulings.

**Must contain.** Class. Zone. Reviewer. Decisions kept human. Disclosure. Open questions. Sources and dates.

**Must not claim.** That this page is legal advice. That a vendor demo is a ruling. That public FAQ drafting authorizes applicant-file drafting.

**Traceability.** A later reader can see which content may go where, who reviews, and which ruling is still open.

## 14. Course lookup

Week 1 Day 02. Week 3 Day 02. Weeks 5–6.

This topic does not unlock a day and does not contain lab answers. It is not legal advice.

## 15. Review, transfer, and further reading

### Review

1. Which content may a public model see, as a working rule in this library?
2. Which decisions stay with a person?
3. Why is a vendor demo not a ruling?
4. Why confirm the current official text?
5. What does human review mean before issue?
6. Why is unclassified a reason to stop?
7. When does disclosure enter the note?
8. Why escalate rather than interpret?
9. What belongs in the government-use note?
10. What must the note not claim?

### Transfer prompt

Name one government drafting job that could use a model, and one decision that must not. Mark both as questions for the client's policy owner.

### Further reading

Confirm current official pages. Not legal advice.

- SDAIA Generative AI Guidelines for Government, official PDF. https://sdaia.gov.sa/en/SDAIA/about/Files/GenAIGuidelinesForGovernmentENCompressed.pdf
- SDAIA regulations page. https://sdaia.gov.sa/en/sdaia/about/pages/regulationsandpolicies.aspx
- [T31](T31-prompt-retrieve-adapt.md); [C02](C02-sdaia-pdpl.md); [T56](T56-responsible-ai.md).

## 16. Instructor slide spine

Lean slides. One idea each. Do not paste the topic onto the slides.

1. **Public background.** Not legal advice.
2. **Classify content.**
3. **Public model for public content,** unless a written ruling says otherwise.
4. **Human review.**
5. **Critical decisions stay human.**
6. **Vendor demo is not a ruling.**
7. **Refusal-letter example.** FAQ drafting is a narrower job.
8. **Government-use note.**
9. **Neighbors.** C02, T43, T56.
10. **Escalate.**
