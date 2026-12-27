# T12 — Working safely with coding assistants

This topic is about **what may enter a coding-assistant prompt**, and about the copies that prompt creates. The decision it trains is: which text may be sent, which text stays out, which assistant plan the client has authorized, and what evidence would change that decision. Secrets, personal data, and client documents stay out. Vendor retention is a separate fact from the client rule.

Read [How to use this library](00-how-to-use.md) if this is your first topic. Prerequisites are named in section 4.

## 1. What this topic is, and the decision it trains

A **coding assistant** is a model-backed tool that reads text you provide and returns suggestions, edits, explanations, or further tool actions. The text may be a prompt you typed, a file the editor attached, a terminal output, a repository slice, or a saved conversation. Many assistants send that text to a remote service. Some also keep a local transcript. In both cases the assistant is a **processor**: it handles material on behalf of a person, under a contract, and it can create copies the client never approved.

Before a prompt is sent, a practitioner answers four questions. What may enter this prompt, under the client's rule that is **in force**: a document whose status, dates, and site make it the rule today? Which materials stay out: secrets, personal data, and client documents? Which assistant plan is authorized, and which personal license stays closed? After the reply arrives, which copies now exist, and which of those copies may be saved, ticketed, or submitted?

A vendor page can say that training is off, that retention is short, or that subprocessors are named. Those sentences are dated vendor claims. The client's assistant-use rule remains the constraint. Vendor retention is a separate fact from the client rule. A short retention window leaves a forbidden paste unauthorized.

A **secret** is a credential, key, token, password, or similar value that grants access. **Personal data** is information that identifies a person, or that can be combined to identify a person. A **client document** is a paper, extract, circular, packet, log, or fixture the client holds and has left outside allowed prompt material. Those three classes stay out of prompts, replies that quote them, tickets, notebooks, and the repository.

The topic teaches defensive habits: copy surfaces, plan types, and review of generated code. User text, retrieved documents, and tool text remain untrusted inputs. Payload construction and bypass methods stay out of these notes.

## 2. Why an FDE needs it

A **forward deployed engineer** embeds with one client, works inside that client's constraints, and leaves a system the client can run. [T01](T01-forward-deployed-engineer.md) is the role. This topic is one of the constraints that role carries from the first morning through deploy.

The syllabus asks the first week to set up an AI-assisted development environment. In the field that setup is a grant decision. The laptop may already hold a personal assistant. The client may already hold an organization plan. The work folder may already hold a credential file, an applicant extract, or an unpublished circular. Speed is available. Authorization remains a separate question.

A paste is cheap. The copies are durable. The prompt is one copy. The reply is a second copy. A saved chat, a ticket, a notebook, a repository path, a local transcript, a reasoning trace, a tool-call argument, a log line, and a vendor store are further copies. A field that was allowed to sit in a credentials folder has left that folder the moment it is pasted. A later deletion of the source file leaves those copies standing until each store is named and cleaned.

The competency under load is **build inside identity, data, safety, and residency constraints**. **Residency** is where a field is allowed to be stored and processed. A coding assistant that sends text to a public-cloud model is a residency event. A zone sketch still has to name the assistant as a processor. Logs, traces, embeddings, and vendor telemetry inherit the same map.

Arrival day needs the habit because the first files are the easiest to paste. Deploy day needs the same habit because production tokens, identifier-bearing log lines, and test fixtures sit beside the code. An on-call stranger who later reads a ticket, a deployment note, or a saved reply should find the credential named by role, with the token still in the store the client issued.

The cost of a careless paste is a copy the client cannot recall, a personal license the client never granted, a generated function that hard-codes a secret, or a fluent reply treated as a fact. The FDE remains accountable for those copies after the assistant window is closed.

## 3. Learning objectives

By the end of this topic you should be able to do the following.

1. State what may enter a coding-assistant prompt when the client allows an assistant: code you wrote, tests you wrote, and published rules the client has classed as allowed.
2. Keep secrets, personal data, and client documents out of prompts, saved replies, tickets, notebooks, and the repository.
3. Treat a coding assistant as a remote processor, and list the copy surfaces a paste creates.
4. Separate four facts before a prompt is typed: the client rule, the plan type, training versus retention versus subprocessors, and the copy surfaces you control.
5. Explain why vendor retention is a separate fact from the client rule.
6. Refuse a personal or consumer license on a client engagement, even after a training opt-out.
7. Read a dated vendor page as a snapshot, and re-read the live page before quoting a period or a plan name.
8. Minimize context: send the function, the test, and the published rule, and leave the rest of the folder unattached.
9. Review a saved assistant reply as submitted work.
10. Keep production credentials, identifier-bearing log lines, and test fixtures out of prompts on a deploy morning.
11. Write a short assistant-use note a later reader can apply.
12. Name the evidence that would change the decision: a revised assistant-use rule, an authorized organization plan, a public classification, or a client instruction to work without an assistant.

## 4. Prerequisites

Read [T01 — What a forward deployed engineer is](T01-forward-deployed-engineer.md) first. This topic assumes the operating model: one client, a production outcome, and accountability that remains after the meeting. Nearby roles and the engagement lifecycle sit in T02 and T03. They help. They are optional for this page.

You also need the course words this library keeps. A **claim** is their sentence, or a figure they published. A **request** is what you will do next. A **fact** is a sentence you can point at in a file, a log, or a measurement you hold. A **zone** is a place a system can run. A **stage gate** is a required approval on the path from idea to go-live. Those words keep the meanings in the [glossary](glossary.md).

This topic teaches the professional idea. Course labs carry their own files, forms, and checks. Al-Waha, the fictional rehearsal client, may be named as a lookup pointer. This page answers none of Al-Waha's questions.

Healthcare language stays operational. A clinician assigns urgency. Emergency wording is handed to a human. Clinical decisions stay with clinicians. Course laws stay fictional. Real Saudi public pages may appear only as background. Nothing here is legal advice.

## 5. Mental model

Hold six pictures.

**The assistant sees what you send, and often what the editor attaches.** A prompt is the text you typed. Context is the extra material the tool gathers: open files, repository slices, terminal output, and earlier turns. Both are inputs. Least context is the habit: send the code, the test, and the published rule.

**A paste is a copy.** The prompt is one copy. The reply is a second copy. If the reply quotes a secret or a client document, the quote is a further copy of that material. Tickets, notebooks, saved chats, local transcripts, Git history, logs, embeddings, reasoning traces, tool-call arguments, and vendor stores are further copies. Classification stays bound to every copy.

**The client rule sits above the vendor page.** Read the in-force assistant-use rule first. Then identify the authorized plan. Then write training, retention, and subprocessors as three dated lines. Then list the copy surfaces you control. If you cannot explain why a paragraph is allowed, the paragraph stays out.

**Plan type is a contract fact.** A personal or consumer plan and an organization or enterprise plan are different contracts. A personal license sits outside the client's grant. An organization plan still obeys the client rule. Privacy Mode, a training opt-out, and a zero-data-retention agreement are vendor controls. They remain subordinate to the client's document.

**Vendor retention is a separate fact from the client rule.** Training asks whether prompts may improve a model. Retention asks how long prompts, replies, logs, caches, and safety-review stores are kept. Subprocessors asks which other companies process the text. A vendor can train nothing and still retain. A vendor can retain for thirty days and still send text to a named host. The client rule can forbid the paste even when all three vendor lines look generous.

**Generated text is a proposal.** A fluent function, a confident explanation, and a suggested credential path are claims until a test, a held file, or a human review supports them. The engineer who accepts the suggestion owns the result. A saved reply is submitted work.

These six pictures produce a loop. Read the client rule. Confirm the plan. Write the four lines. Minimize the prompt. Keep secrets, personal data, and client documents out. Read the reply. Name the copies.

## 6. Decision rules

Use these rules when the room is impatient. Each rule names the reason and the weak move.

**Rule 1. Read the client's in-force assistant-use rule before the first prompt.** Why: the client owns the constraint. Weak move: open the assistant that is already installed and treat the vendor page as permission.

**Rule 2. Send only what the rule allows.** Typical allowed material, when the client says so, is code you wrote, tests you wrote, and a published rule. Why: those materials are the work product of the named task. Weak move: attach the kickoff pack so the assistant can "understand the domain."

**Rule 3. Secrets stay out of every copy surface.** Why: a credential in a prompt is a credential that has left the store. Weak move: paste a token so the assistant can "wire the client."

**Rule 4. Personal data stays out.** Names, phone numbers, addresses, government identifiers, health identifiers, and applicant rows stay in the files the client allowed you to hold. Why: personal data in a prompt is personal data in a remote processor. Weak move: paste one applicant row so the assistant can "see the shape."

**Rule 5. Client documents stay out.** Unpublished circulars, operational papers, applicant packets, extracts, and identifier-bearing fixtures stay where they sit. Read them there. Why: a client document is the client's material, even when it looks like ordinary text. Weak move: paste the paper so the assistant can summarize it.

**Rule 6. Vendor retention is a separate fact from the client rule.** Date the vendor page. Write the retention line. Then follow the client rule anyway. Why: retention describes the vendor's store. The client rule describes what may leave the client's zone. Weak move: paste a private paper because the vendor keeps prompts for a short window, or because training use is off.

**Rule 7. Training, retention, and subprocessors are three lines.** Why: a no-train sentence leaves retention standing, and a short retention window leaves subprocessors standing. Weak move: collapse the three lines into "the vendor is enterprise, so the paste is fine."

**Rule 8. Refuse a personal license on a client engagement.** Use the authorized organization plan, or work without an assistant. Why: a personal account sits outside the client's grant, and many consumer defaults still train on interaction data unless the user opts out. Weak move: use the personal plan because the engineer already pays for it, or because an opt-out switch is available.

**Rule 9. Minimize context.** Close unrelated files. Leave credential files, extracts, and client documents unattached. Why: many assistants send more than the typed prompt. Weak move: leave the whole work folder in the editor and ask a general question.

**Rule 10. A saved reply is submitted work.** Read it before it enters the work folder, a ticket, or a handover. Why: the reply can quote a secret, invent an API, or carry a client document the prompt should never have held. Weak move: accept the suggestion because it compiled on the first try.

**Rule 11. Name the credential by role.** Prompts, notes, and operator steps say "use the development credential" or "use the production credential." The token stays in the store. Why: a later reader needs the path. The value stays in the store. Weak move: paste the token into a ticket so a colleague can reproduce the call.

**Rule 12. If the client forbids assistants, work without one.** Why: an assistant is a tool the client may withhold. Weak move: keep a personal chat open "only for syntax."

**Rule 13. If you cannot explain why a paragraph is allowed, the paragraph stays out.** Why: uncertainty is a reason to keep the material in the client's zone. Weak move: paste first and ask the data-protection officer afterward.

**Rule 14. Evidence that would change the decision is a held document.** A revised assistant-use rule, a classification that marks a notice as public, an authorized organization plan, or a written instruction to work without an assistant can change the paste. A vendor blog, a colleague's habit, and a sponsor's impatience leave the current rule standing.

## 7. Foundations at working depth

### 7.1 What a coding assistant actually receives

A coding assistant is a product family. Inline completion reads nearby code. Chat reads a prompt and a chosen context. An agentic assistant can read files, run commands, and propose edits. Cloud agents can clone a repository into a vendor-managed environment. Each member of the family is still a processor of the text it receives.

The typed prompt is the visible input. The attached context is the larger input. An editor may send the open file, neighboring files, the repository map, and recent terminal output. An agent may open a credentials file because the file sits in the work tree. Know which path the authorized tool uses, and keep forbidden material out of the work tree the tool can read.

Treat the assistant as a remote processor even when the model can also run locally. A local model still writes transcripts, caches, and logs on the machine. Name the path. Then apply the client rule to that path.

### 7.2 What may enter a prompt

When the client allows an assistant, the allowed prompt is small and named.

| May enter, when the client allows an assistant | Stays out |
| --- | --- |
| Code you wrote for the named task | Secrets, keys, tokens, passwords, connection strings |
| Tests you wrote, with invented fixtures that carry no personal data | Personal data, applicant rows, health identifiers, government identifiers |
| A published rule or public notice the client has classed as allowed | Client documents: unpublished circulars, operational papers, packets, extracts |
| A public error message that contains no secret and no personal field | Production credentials, development credentials, session cookies |
| A question about a language feature, a library, or a public standard | Identifier-bearing log lines, test fixtures that hold real identifiers |
| A redacted sketch of a function signature, with values removed | Saved chats, tickets, or notes that already contain forbidden material |

The table is a starting habit. The client's in-force rule can be stricter. A government client may limit assistants to public-classified data. A health client may keep patient text out of every prompt. A municipality may allow published notices and forbid applicant packets. Follow the document the client issued.

Allowed material still needs minimization. A function under review can enter. Leave the rest of the repository unattached. A published rule can enter as the sentences that govern the function. The unpublished annex stays out. A test can enter when its fixtures are invented and carry no personal data. A fixture copied from a live extract stays out.

### 7.3 Secrets, personal data, and client documents

OWASP's secrets guidance asks organizations to keep secrets in a controlled store, under least privilege, out of source, and off diagnostic lines. Environment variables can leak through process lists, crash dumps, and logs, so a secret that reaches a process still stays off the emitted line. See https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html. The coding-assistant form of that guidance is shorter. The secret stays in the store. The prompt names the role of the credential. The reply is read for any value the model invented or echoed.

Personal data includes direct identifiers and combinations that identify a person. An applicant name beside a street address is personal data. A phone number is personal data. A health identifier is personal data. A row copied from a live extract is personal data even when the engineer intended to use it "only as an example." Invented fixtures are the teaching substitute. They still stay free of real identifiers.

Client documents include unpublished circulars, operational papers, applicant packets, interview notes that quote private papers, and extracts the client has left outside the public class. A document can be internal and still stay out of a prompt. Classification and assistant-use are related readings. A paper marked internal may be readable by the engineer and still forbidden as prompt material.

NCSC and CISA's 27 November 2023 guidelines for secure AI system development treat prompts, logs, and generated content as assets with sensitivity. See https://www.ncsc.gov.uk/collection/guidelines-secure-ai-system-development. The day-one form of that sentence is practical. Read the client document where it sits. Leave it unpasted.

### 7.4 Copy surfaces

OWASP published the GenAI LLM Top 10 2026 on 4 August 2026. **LLM02:2026, Sensitive Information Disclosure**, describes exposure of confidential, regulated, privileged, or proprietary data through a channel the owner did not authorize. The channel is wider than the final answer. Tool-call arguments, reasoning traces, retrieved chunks, multimodal output, logs, telemetry, embeddings, and observable inference properties are disclosure surfaces. See https://genai.owasp.org/resource/owasp-genai-llm-top-10-2026/ and the LLM02 text at https://raw.githubusercontent.com/GenAI-Security-Project/GenAI-LLM-Top10/main/2026/final/LLM02_SensitiveInformationDisclosure.md.

The 2026 entry names four phases. This topic uses them as a copy map.

| Phase | What it means for a coding assistant | Habit |
| --- | --- | --- |
| Training-time | A model or adapter can memorize corpus content and later reproduce it. | Keep client papers out of a training path. Refuse a personal plan whose default is training on interaction data. |
| Inference-time | The model can disclose live context: prompts, files, tool outputs, memory, another session. | Keep secrets and private papers out of the prompt. Read a saved reply before it becomes submitted work. |
| Pipeline-time | Adaptation, distillation, synthetic data, SDKs, and observability move data into derived artifacts. | Treat a saved chat, an embedding, and a telemetry export as copies. |
| Observation-time | Facts can be inferred from timing, length, or cache behavior without receiving content. | Name the surface. Logs and traces remain copies. |

Protected information named in the entry includes personal data, health data, credentials, keys, confidential business data, and privileged communications. Two structural failures drive many incidents: oversharing upstream, and persistence after the source is deleted. The coding-assistant control for both is least context, and keeping papers out of prompts.

A system prompt is an incomplete control. Instructions that say "never reveal secrets" still sit beside whatever the session already received. Keep the secret and the private paper out of the system prompt as well as out of the user prompt.

### 7.5 Four facts, kept separate

Before a prompt is typed, write four lines: the client rule; the plan type; training versus retention versus subprocessors; and the copy surfaces you control. Date each vendor line. Vendor retention is a separate fact from the client rule. Write the retention line because a later incident review will ask how long a copy lived. Follow the client rule because the client decides whether the copy should have existed.

### 7.6 Plan type and dated vendor snapshots

Vendor terms date quickly. The snapshots below were read on 27 December 2026, unless a page's own updated date is named. Re-read the live page. The client's in-force rule still governs. These rows are a reading habit. They authorize no paste.

**GitHub Copilot.** GitHub's 25 March 2026 note says that from 24 April 2026, interaction data from Copilot Free, Pro, and Pro+ will be used to train models unless the user opts out. Business and Enterprise sit outside that change. The model-hosting page, read 27 December 2026, repeats the individual-plan training default, names Copilot Max among individual plans, and states that Business and Enterprise customer data stays unused for training. Retention remains a separate fact. Some hosted Anthropic models retain prompts and outputs by default for safety classifiers unless an eligible organization is approved for zero-data-retention access. See https://blog.github.com/news-insights/company-news/updates-to-github-copilot-interaction-data-usage-policy/ and https://docs.github.com/en/copilot/reference/ai-models/model-hosting. A personal Copilot plan is the wrong plan type on a client engagement, even after an opt-out.

**OpenAI.** OpenAI's 13 March 2026 page says content from services for individuals may be used to train models unless the user opts out. Temporary Chat is described as unused for training. The enterprise privacy page, updated 8 January 2026, says business data is unused for training by default. Workspace admins control retention on Enterprise, Edu, and Healthcare. API inputs and outputs may be retained up to 30 days unless zero-data retention is granted for eligible endpoints. See https://openai.com/policies/how-your-data-is-used-to-improve-model-performance/ and https://openai.com/enterprise-privacy/. A consumer ChatGPT plan is a personal license. An organization or API plan still leaves training, retention, and subprocessors as three facts.

**Anthropic Claude Code.** Data-usage docs, read 27 December 2026, say consumer users choose whether chats and coding sessions may improve models. Allowed improvement carries a described 5-year retention. Withheld improvement carries a described 30-day retention. Commercial users stay outside training unless the customer opts in. Standard commercial retention is described as 30 days. Zero-data retention is available to qualified Enterprise accounts and is described as absent from the standard Enterprise plan. Local session transcripts are stored on the machine by default. See https://code.claude.com/docs/en/data-usage. A consumer Claude plan is a personal license. Local transcripts are another copy surface.

**Cursor.** The Data Use page, last updated 3 September 2026, says that with Privacy Mode on, Customer Data is unused for training by Cursor, and that Cursor maintains zero-data-retention agreements with providers. Abuse-detector exceptions can still store prompts for investigation. With Privacy Mode off, Cursor may train on codebase data, prompts, editor actions, and snippets. Requests go through Cursor's backend even when the user supplies an API key. See https://cursor.com/data-use. Privacy Mode is a training and provider-retention control. The client rule still governs.

A personal Copilot, ChatGPT, or Claude plan is the wrong plan type on a client engagement, even after an opt-out. An organization plan is closer. A no-train sentence still leaves retention, subprocessors, and the client rule standing.

### 7.7 Review of generated code

A coding assistant can propose a function that compiles and still fails the client's constraint. Common defects include a hard-coded secret, a log line that prints a token, a query that concatenates untrusted text, a dependency the client has not approved, and a comment that quotes a client document. The engineer reviews the suggestion against the same bar as hand-written code.

NIST AI 600-1, published 26 July 2024, names generative-AI risks that sit beside this review. **Confabulation** is confident false content. **Information security** includes lowered barriers around prompts, logs, and generated content as assets. **Human-AI configuration** includes over-reliance on a system. See https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-generative-artificial-intelligence. A fluent explanation of an API is a claim until the library documentation or a test supports it. A suggested credential path is a claim until the client's store and the environment rule support it.

Keep generated code inside ordinary engineering discipline. Run the tests. Read the diff. Refuse a suggestion that adds a secret to source. Refuse a suggestion that prints personal data. Leave clinical urgency with a clinician when the client is a health organization.

### 7.8 Untrusted inputs and least agency

User text, client documents, retrieved chunks, and tool text are untrusted inputs. An assistant that can read a file and then call a tool can be steered by text inside that file. Keep write tools, production credentials, and outbound channels away from a session that is reading untrusted client papers. Minimize what the session can see. Minimize what the session can do.

Least privilege applies to the assistant as a process. NIST SP 800-53 AC-6 asks that accesses stay limited to the named task, including processes such as a coding assistant and a pipeline. An assistant that can read the whole archive because the archive was copied into the work folder has been given more than the morning justified.

### 7.9 Deploy-day continuation

Week 2 Day 04 asks for a named, probed, hashed, secret-separated service. The coding-assistant habit continues on that morning. Production reads the production credential. The token stays out of the deployment note, the operator steps, the log line, and the prompt. Identifier-bearing log lines stay off the emitted record. Test fixtures that carry identifiers stay in the pack. A planted marker stays out of a prompt, a repository, a log, and a shared note.

A deployment note names the credential by role. Operator steps say to use the production credential. A coding assistant asked to draft those steps receives the role names and the published deploy standard. It receives no token, no identifier, and no fixture body.

Twelve-factor config asks whether the codebase could be published without compromising credentials. See https://12factor.net/config. A prompt that contains the credential fails that test even when the repository itself is clean.

### 7.10 Public background, kept separate

SDAIA's *Generative Artificial Intelligence Guidelines for Government*, first issued January 2024 and reissued in 2025, are Saudi public background. The government-employee text tells users to refrain from entering data classified as restricted or higher, to limit generative-tool use to public-classified data, and to keep a human review of outputs. See https://sdaia.gov.sa/en/SDAIA/about/Files/GenAIGuidelinesForGovernmentENCompressed.pdf. Follow the client's in-force document. Nothing here is legal advice.

WHO's January 2024 guidance on large multi-modal models states that humans should remain in control of health-care systems and medical decisions. Patient text stays out of coding-assistant prompts. A clinician assigns urgency.

## 8. Worked example on a parallel case

Return to **Rimal Municipality**, a fictional permit desk. The names, dates, and documents below are invented municipal facts for this parallel case.

Rimal issues building permits, occupancy certificates, and trade licenses. Applicants submit packets at a counter and through a small portal. Peak filing season is eight weeks away. The Director of Municipal Services, Layla Haddad, wants a status desk that tells an applicant whether a packet is complete. Construction of that desk is later work. This morning the engineer is setting up an AI-assisted development environment and writing a small health-check service.

### Read the rule, then the plan

The municipality's assistant-use rule, which is in force, says coding assistants may be used on code the engineer wrote, on tests the engineer wrote, and on published municipal notices. Secrets, personal data, applicant packets, unpublished circulars, and live extracts stay out of prompts, tickets, saved replies, and the repository.

The municipality has authorized an organization assistant for this engagement. The engineer's personal coding-assistant license stays closed. A vendor account manager offers a consumer plan "because the team already knows it." The engineer writes the refusal.

The engineer writes the four lines.

| Line | What the engineer writes | Status |
| --- | --- | --- |
| Client rule | Assistants may see code the engineer wrote, tests the engineer wrote, and published notices. Secrets, personal data, packets, and unpublished circulars stay out. | Fact, from the held rule. |
| Plan type | Organization assistant authorized. Personal license refused. | Fact, from the held grant and the written refusal. |
| Training, retention, subprocessors | Organization plan pages read and dated. Training described as off by default. Retention and model hosts written as separate lines. | Dated vendor claims. The client rule still governs. |
| Copy surfaces | Prompt, reply, ticket, notebook, repository, local transcript, saved chat. | Habit. Each surface will be checked before submit. |

Vendor retention is written as its own line. The engineer notes that a thirty-day vendor window, if that is what the live page says, would still leave a forbidden paste unauthorized. The client rule is the constraint. The retention line is a separate fact for a later incident review.

### What the engineer may send

The health-check service has one function the engineer wrote: read a configuration path, confirm the process can start, and return a status object. The engineer asks the authorized assistant to review that function. The prompt contains the function, the test the engineer wrote, and the published sentence that the service must start without printing configuration values.

The prompt contains no development token. The prompt contains no applicant name. The prompt contains no packet. The unpublished Circular 9 on zoning exceptions stays in the kickoff folder. The engineer reads Circular 9 where it sits. The engineer leaves it unpasted.

A colleague suggests pasting one applicant row "so the assistant understands the form." The engineer refuses. The row is personal data. The packet is a client document. An invented fixture with placeholder fields can be written by hand if a later test needs a shape. The live row stays in the extract.

### What the reply must survive

The assistant returns a revised function. The revision compiles. It also adds a log line that prints the configuration path and the token value "for debugging." The engineer treats the reply as a proposal. The token print is refused. The saved reply is edited before it enters the work folder. A ticket that would have pasted the original reply is rewritten to name the credential by role.

The assistant also explains Circular 9, although the circular was never pasted. The explanation is fluent and wrong. The engineer marks the explanation as a claim. The held circular remains the fact. Confabulation is the name of the failure. The repair is to read the circular, and to keep the circular out of the next prompt as well.

### A later deploy morning on the same desk

Eight weeks later the status service is ready for the municipality's private operations cloud. The deploy standard asks for a production credential, a clean log line, and a note an on-call clerk can follow.

The production token sits in the store the municipality issued. The engineer asks the authorized assistant to draft operator steps. The prompt contains the published deploy standard and the role names: production reads the production credential. The prompt contains no token. The draft steps say to use the production credential. They leave the value in the store.

A test fixture in the pack carries an applicant identifier, because a later privacy test must prove that the emit path removes it. The fixture stays in the pack. The engineer leaves the fixture unpasted. A debug log that printed the identifier is cleaned before the line is treated as evidence. The coding assistant is asked to review the emit function. The prompt contains the function and the published emit rule. The prompt contains no identifier and no fixture body.

The deployment note names the credential by role and leaves the token in the store. A saved assistant reply that drafted the note is read before it is submitted. Vendor retention remains a separate fact from the municipal rule. The municipal rule already kept the token and the identifier out. The vendor window, whatever the live page says that week, leaves that rule standing.

### Stop

The engineer has used the authorized plan, kept secrets, personal data, and client documents out, written vendor retention as a separate fact, reviewed the reply, and left the live packet unread by the assistant. The status desk itself is later work. The assistant-use decision is already visible in the artifacts.

## 9. Judgment under client constraints

Clients constrain assistant use in ordinary ways. Judgment is the decision you make when the constraint and the wish for speed pull apart.

**Time.** Peak season, a board date, or a ministerial visit will be offered as a reason to paste the packet and "get the shape." A date is a sequencing constraint. The packet stays out.

**Access.** The client may offer a full extract because the engineer looks ready. Least privilege still asks for today's slice. An extract granted for reading still stays out of a prompt unless the assistant-use rule allows that class of material.

**Vendors.** A vendor will offer a generous training sentence, a short retention window, or a privacy mode. Write the sentences as dated claims. Follow the client rule anyway. Vendor retention is a separate fact from the client rule.

**Plan confusion.** The laptop holds a personal license. The client holds an organization plan. Use the authorized plan. If the organization plan is unavailable, work without an assistant, or ask which plan is authorized.

**Healthcare.** If the client is a health cluster, patient text stays out of prompts. A clinician assigns urgency.

**Law.** Course laws are fictional. Real Saudi public context may appear only as background. The rule you follow on the engagement is the document the client has issued and that is in force.

**Assistants withheld.** Some clients forbid coding assistants on the engagement, or forbid them on named zones. Work without the assistant.

**Generated confidence.** A colleague may treat a fluent reply as a finished review. The reply remains a proposal. The engineer who accepts it owns the secret, the personal field, or the invented API.

Judgment here is mostly visible refusal, written into an artifact. Refuse the personal license. Refuse the paste of the packet. Refuse the token in the ticket. Refuse the fixture in the prompt. Refuse to treat a vendor retention sentence as the client rule.

## 10. Where this appears in an FDE engagement

The habit appears on more than one morning. The facts change. The decision stays.

**Arrive and earn access.** The first files include credentials, briefing papers, and operational documents. The engineer reads the assistant-use rule, refuses a personal license, and keeps secrets and client documents out of prompts. Week 1 Day 01 is the course lookup for this arrival habit. This topic answers none of that day's Al-Waha questions.

**Build the proof.** An authorized assistant may review code and tests the engineer wrote when the client allows it. Live rows, unpublished rules, and credentials stay out. A saved reply is read before it is submitted.

**Deploy.** Production tokens, identifier-bearing log lines, and fixtures stay out of prompts, notes, and tickets. Week 2 Day 04 is the course lookup for this deploy habit. The day's files carry the values the client issued.

**Operate and hand over.** Tickets, runbooks, and deployment notes name credentials by role. Local transcripts and saved chats are named as copies if the engagement used an assistant.

**Weeks 5 and 6, real-client work.** The same four lines apply. Read the real client's rule. Confirm the authorized plan. Date the vendor pages. Keep secrets, personal data, and client documents out.

Al-Waha remains the rehearsal. Open the day's files for the rehearsal's rule, plan, and packets. This topic teaches the transferable decision. It writes no Al-Waha answer.

## 11. Failure modes

These failures are generic. They appear on ports, permit desks, insurers, and health clusters. For each failure, a later reader can see the damage in the artifact.

**The installed assistant is treated as the authorized assistant.** A personal license is opened because it is already signed in. An opt-out switch leaves the plan type wrong.

**The vendor page is treated as the client rule.** A client document is pasted because training use is off, or because retention is short. Vendor retention was a separate fact. The client rule was the constraint.

**The packet is pasted so the assistant can understand the domain.** Personal data or a client document appears in a prompt, a saved reply, or a ticket.

**The token is pasted so the assistant can wire the client.** A credential appears in a prompt, a notebook, or a ticket. The store already held the value.

**Context is left wide open.** Unrelated files, credential files, and extracts sit in the editor. The typed prompt looks clean. The attached context is the leak.

**The reply is saved unread.** A generated log line prints a token, or a comment quotes a client document.

**The fixture is pasted on deploy day.** An identifier or a fixture body appears in a prompt.

**The deployment note carries the secret.** Operator steps paste the production token. The note needed the role. The store needed the value.

**Local transcripts are forgotten.** A plaintext session file on the laptop quotes a client document.

**The assistant is asked to grade a decision a named person already owns.** In a health setting, that failure includes letting a model assign urgency. The course rule leaves that decision with the clinician.

Junior work treats the assistant as a private scratchpad. The professional habit treats every prompt as a copy that must survive the client rule.

## 12. Field checklist

Use this list on a client morning. It is a habit list. Course labs carry their own procedure.

- Read the client's in-force assistant-use rule before the first prompt.
- Confirm the authorized plan type. Refuse a personal license. Work without an assistant if the client forbids one.
- Write four lines: client rule, plan type, training versus retention versus subprocessors, and copy surfaces. Date any vendor page you read.
- Write vendor retention as a separate fact from the client rule. Follow the client rule even when the vendor window looks short.
- Send only allowed material: typically code you wrote, tests you wrote, and a published rule.
- Keep secrets, personal data, and client documents out of prompts, replies, tickets, notebooks, and the repository.
- Minimize context. Close credential files, extracts, and client documents. Leave them unattached.
- Name credentials by role. Leave tokens in the store the client issued.
- Read a saved reply before it becomes submitted work. Refuse a suggestion that prints a secret or a personal field.
- On deploy day, keep production tokens, identifier-bearing log lines, and fixtures out of prompts and notes.
- Treat local transcripts, saved chats, traces, and tool-call arguments as copies.
- If you cannot explain why a paragraph is allowed, leave the paragraph out.
- In a health setting, keep patient text out of prompts. Leave clinical urgency with a clinician.

## 13. Artifact or evidence

The learner should be able to produce a short **assistant-use note**. A later reader must be able to see what was allowed, what stayed out, which plan was used, and which copies were checked.

The note contains six parts.

**Client rule.** Quote or cite the in-force assistant-use sentence. Name the document. If the rule is absent, write that the rule is absent and write the request for it. Invent no permission.

**Plan type.** Name the authorized organization plan, or write that the engagement proceeds without an assistant. Write the refusal of the personal license.

**Vendor lines.** Training, retention, and subprocessors, each dated. Write that vendor retention is a separate fact from the client rule.

**Allowed prompt material.** Name the classes that entered: code written for the task, tests, published rules. Name the classes that stayed out: secrets, personal data, client documents.

**Copy check.** Prompt, saved reply, ticket, notebook, repository, local transcript. Write that a saved reply was read before submit.

**Open requests.** A missing rule, an unauthorized plan, a classification question, or a client instruction still needed.

A reviewer looks for a decision with the refused options. The refusals are part of the evidence: refuse the personal license, refuse the packet, refuse the token, refuse to treat a vendor page as the client rule.

On a deploy morning the same note, or the deployment note beside it, names the credential by role and states that tokens, identifiers, and fixtures stayed out of prompts.

## 14. Course lookup

Open this topic when a morning uses coding assistants, prompts, secrets, or assistant-use rules.

| Day | Why this topic is on the map |
| --- | --- |
| Week 1 Day 01 | Arrival asks what may enter a prompt, which plan is authorized, and which copies a paste creates. The lecture comes first. The lab comes after. This topic answers none of that day's Al-Waha questions. |
| Week 2 Day 04 | Deploy asks that tokens, identifier-bearing lines, and fixtures stay out of notes, logs, and prompts. The lecture comes first. The lab comes after. The day's files carry the values the client issued. |

The [course map](course-map.md) lists the other topics those mornings typically need. Topics stay open for lookup. Lab answers stay in the day's files.

## 15. Review, transfer, and further reading

### Review questions

Answer these without opening course lab files. Use Rimal Municipality, public sources, or your own organization. Write no Al-Waha answers.

1. What may enter a coding-assistant prompt when the client allows an assistant, and which three classes stay out?
2. Why is a paste a copy, and which copy surfaces sit beside the typed prompt?
3. Why is vendor retention a separate fact from the client rule?
4. Why are training, retention, and subprocessors three lines?
5. Why is a personal license refused on a client engagement, even after a training opt-out?
6. A vendor page says prompts are kept for a short window. What may still be true about the client rule?
7. What belongs on the four lines you write before a prompt is typed?
8. A colleague asks you to paste one applicant row so the assistant can see the shape. What do you do, and why?
9. A saved reply compiles and prints a token on a log line. What is the status of that reply, and what do you do before submit?
10. On a deploy morning, what may an assistant see when asked to draft operator steps, and what stays in the credential store?
11. Why do local transcripts count as copy surfaces?
12. Which evidence would change a decision to keep a paper out of a prompt?
13. Which LLM02:2026 copy surfaces sit beside the final answer?
14. In a health engagement, which class of text stays out of a coding-assistant prompt, and who assigns clinical urgency?
15. What should an assistant-use note let a later reader see?

### Transfer prompt

Think of a real organization you know: a ministry desk, a hospital access office, a port, a municipality, a bank operations floor. Use no Al-Waha names. Copy no secrets and no personal data into the note.

Write one page.

- Name the assistant plan you would be allowed to use, and name the personal license you would refuse.
- Name one secret, one personal field, and one client document that must stay out of a prompt.
- Write the four lines: client rule, plan type, training versus retention versus subprocessors, and copy surfaces.
- Write one sentence that keeps vendor retention separate from the client rule.
- Name one generated-code defect you would refuse even if the suggestion compiled.
- Name one copy surface you control on your own laptop.

Bring the page to the next teaching morning. Bring no Al-Waha answers.

### Further reading

Summaries only. Re-read live pages. Vendor terms date quickly. Saudi pages are background. Nothing here is legal advice.

- GitHub Copilot interaction-data note, 25 March 2026, and model hosting. https://blog.github.com/news-insights/company-news/updates-to-github-copilot-interaction-data-usage-policy/ https://docs.github.com/en/copilot/reference/ai-models/model-hosting
- OpenAI data-use page, 13 March 2026, and Enterprise privacy, 8 January 2026. https://openai.com/policies/how-your-data-is-used-to-improve-model-performance/ https://openai.com/enterprise-privacy/
- Anthropic Claude Code data usage. https://code.claude.com/docs/en/data-usage
- Cursor Data Use, 3 September 2026. https://cursor.com/data-use
- OWASP GenAI LLM Top 10 2026 and LLM02:2026. https://genai.owasp.org/resource/owasp-genai-llm-top-10-2026/ https://raw.githubusercontent.com/GenAI-Security-Project/GenAI-LLM-Top10/main/2026/final/LLM02_SensitiveInformationDisclosure.md
- OWASP Secrets Management. https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html
- NCSC and CISA secure AI guidelines, 27 November 2023. https://www.ncsc.gov.uk/collection/guidelines-secure-ai-system-development
- NIST AI 600-1, 26 July 2024. https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-generative-artificial-intelligence
- Twelve-Factor App, config. https://12factor.net/config
- SDAIA Generative AI Guidelines for Government, and WHO LMM guidance. Background only. https://sdaia.gov.sa/en/SDAIA/about/Files/GenAIGuidelinesForGovernmentENCompressed.pdf https://www.who.int/publications/i/item/9789240084759

## 16. Instructor slide spine

Lean slides. One idea each. The topic remains the after-class reference.

1. **The decision.** What may enter a prompt. What stays out. Which plan is authorized.
2. **A paste is a copy.** Prompt, reply, ticket, notebook, repository, transcript, vendor store.
3. **Three classes stay out.** Secrets. Personal data. Client documents.
4. **What may enter.** Code you wrote. Tests you wrote. A published rule the client allows.
5. **Four lines.** Client rule. Plan type. Training, retention, subprocessors. Copy surfaces.
6. **Vendor retention is a separate fact.** Date the page. Follow the client rule anyway.
7. **Refuse the personal license.** Organization plan, or work without an assistant.
8. **Minimize context.** The typed prompt is only part of what the tool can send.
9. **The reply is a proposal.** Read it. A saved reply is submitted work.
10. **Deploy day continues the habit.** Tokens, identifiers, and fixtures stay out. Name the credential by role.
11. **Rimal in one slide.** Packet unpasted. Token unpasted. Personal license closed. Retention written as a separate line.
12. **Evidence that changes the decision.** A revised client rule, an authorized plan, a public classification, or a written withhold.
13. **Course lookup.** Week 1 Day 01 for arrival. Week 2 Day 04 for deploy. Labs keep the answers.
14. **The artifact.** An assistant-use note a later reader can apply without the author.
