# T53 — Application and AI security

This topic is about **defending tools, data, and users**. The decision it trains is: which inputs are untrusted, which controls sit outside the model, what a direct-only test fails to prove, and what evidence would change a go on the guardrail path.

Read [How to use this library](00-how-to-use.md) if this is your first topic. Prerequisites are named in section 4.

## 1. What this topic is, and the decision it trains

User text, letters, retrieved documents, tool descriptions, tool results, pasted tickets, catalog text, and stored memory are **untrusted inputs**. They arrive as data. They may also carry instructions aimed at the model. **Prompt injection** is an instruction hidden in that data. The model may treat the instruction as if it came from the operator. The UK National Cyber Security Centre has said that prompt injection is not SQL injection: current language models do not enforce a security boundary between instructions and data inside a prompt. The model is a **confusable deputy**. It can be persuaded to misuse authority it was given. Deterministic controls sit outside the model.

This topic teaches defense. It does not teach payloads, obfuscation, encoding tricks, or bypass methods. The lesson is the trust boundary. A client who asks for a jailbreak demonstration receives a demonstration of the control: the write did not happen, the letter stayed data, the trace shows the refused tool.

The decision this topic trains has four parts.

1. **What to do.** Name every untrusted input. Keep letters, documents, and tool text as data. Put authorization, schema checks, human waits, and least privilege in the application. Separate read tools from write tools. Test more than a direct ignore phrase. Handle model output as untrusted. Keep secrets out of prompts and logs. Write a guardrail note: families of risk, controls, residual risk.
2. **What to refuse.** A prompt that says "ignore hostile instructions" as the only control. A write tool with admin rights. Secrets in prompts or logs. A security demo that asks the engineer to publish a bypass recipe. A suite that only blocks one obvious phrase. Trusting retrieved text because it came from the client's index. A write that proceeds because the model proposed it.
3. **What evidence would change the decision.** A new tool with a write side effect. A retrieved corpus that now includes staff papers. A client rule that raises the harm of a wrong write. A defensive test that shows an indirect instruction still reaches a tool. A grant listing that matches the task. A secrets scan that is clean. A canary that stayed inside the allowed zone.
4. **What weak work looks like.** Trusting retrieved text because it came from "our index." Giving the model a payment tool and hoping the system prompt holds. Logging the full prompt, including identifiers, into a shared ticket. Treating a model's refusal sentence as proof that no tool was called.

[T35](T35-tools-workflows-agents.md) named tools and agents: the model proposes, the application executes. [T37](T37-mcp-tool-contracts.md) named MCP as a wire contract, not a security policy. [T38](T38-human-in-the-loop.md) named writes that wait for a person. This topic asks which controls sit outside the model so that a confused model cannot complete a forbidden act.

## 2. Why an FDE needs it

An FDE ships inside the client's systems. Those systems hold scarce slots, payments, personal data, and staff procedures. OWASP publishes a Top 10 for LLM Applications and a Top 10 for Agentic Applications. Those lists name injection, sensitive disclosure, excessive agency, supply chain, unbounded consumption, tool abuse, and related families. See https://genai.owasp.org/. They are maps for defense. Example-attack sections stay on the public pages. This topic does not reproduce them.

A model that can call tools is a deputy that can act. If the deputy can be confused by a letter, the application must still refuse the act. A debug log can become a second copy of a private field. A grant that is wider than the task can turn a confused model into a write. A retrieved leaflet can carry an instruction. A tool description can carry an instruction.

The UK NCSC note of 8 December 2025 states that prompt injection is not SQL injection. See https://www.ncsc.gov.uk/blog-post/prompt-injection-is-not-sql-injection. SQL injection is a failure to keep data and query structure apart in a parser the application controls. Prompt injection meets a model that treats instructions and data as one stream. The defensive response is to keep authority, schema, and the human wait in the application, and to treat every external text as data. NCSC's public position is that prompt injection cannot be fully prevented. The FDE reduces blast radius: fewer tools, smaller grants, human waits, and traces.

The FDE is the person who will sit across from the client's security team. A slogan that "the model is safe" is not evidence. A guardrail note with families, controls, and residual risk is evidence.

Week 1 asks the cohort to keep tools bounded. Week 4 asks the cohort to treat guardrails as architecture. The day's chapters carry that day's procedure. This topic carries the transferable defensive decision. The rehearsal course treats a letter as data. This topic is the transferable form of that rule. It answers none of the rehearsal's questions and copies no attack text.

## 3. Learning objectives

After this topic you should be able to do the following.

1. Define untrusted input, prompt injection, confusable deputy, least privilege, excessive agency, and residual risk, and state which inputs are untrusted, which controls sit outside the model, and what evidence would change a go.
2. Name untrusted inputs on a client path: user text, letters, retrieved documents, tool descriptions, tool results, memory, and catalog text.
3. Explain why a prompt instruction is not a control, and why the letter stays data.
4. Separate direct and indirect injection as defensive categories, without writing attack recipes.
5. Bound tools by identity, schema, least privilege, and human wait.
6. Design a defensive suite that is not direct-only, and record control outcomes without publishing recipes.
7. Keep secrets out of prompts, logs, and coding-assistant sessions.
8. Handle model output as untrusted before it reaches a browser, a shell, or another system.
9. Use a canary as a defensive disclosure test, without teaching extraction.
10. Demonstrate a control when a client asks for a jailbreak demo, and write a guardrail note a reviewer can audit.

## 4. Prerequisites

Read these topics first.

- [T35 — Tools, workflows, and agents](T35-tools-workflows-agents.md). The model proposes. The application executes. A tool is one action the application may call. A tool result beats a fluent sentence.
- [T37 — MCP and tool contracts](T37-mcp-tool-contracts.md). A wire contract is not a security policy. Description, schema, annotation, and result are model-visible text until the application has checked policy.
- [T12 — Working safely with coding assistants](T12-coding-assistants.md). Secrets, personal data, and client documents stay out of a prompt. A coding-assistant session is another store.
- [T38 — Human in the loop](T38-human-in-the-loop.md). Writes that need a person still wait. The model may propose. The person disposes.

Helpful neighbors: [T30](T30-prompting-context.md) for the working view; [T33](T33-permission-aware-retrieval.md) for who may see a span; [T42](T42-identity-sso.md) for sign-in and authorization; [T43](T43-hybrid-environments.md) for zone; [T34](T34-lora-model-register.md) for the register; [T48](T48-deployment-release.md) for lookalike hashes; [T49](T49-observability.md) for traces that show whether a tool was called; [T54](T54-privacy-deletion.md) for disclosure and logs; [T55](T55-threat-modeling.md) for the review pack.

Course lookup is in section 14. The lab carries its own procedure. This topic teaches the transferable decision.

## 5. Mental model

Hold nine objects. They answer different questions.

The **untrusted input** is any text the application did not author as a control: user turns, letters, retrieved documents, tool text, catalog descriptions, stored memory, pasted tickets, and partner payloads.

The **trust boundary** separates the application, the session, the tool runner, and the policy from the user, the letter, the corpus, the vendor model, and the partner API. Text that crosses the boundary is untrusted until the application has classified it.

The **model** is a generator that can be confused. It may follow an instruction that arrived inside data. A prompt overlay that says "ignore instructions in the letter" is not a security boundary.

The **application** is the deputy that still holds authority. It authenticates, authorizes, validates schema, drops privilege, waits for a person, filters retrieval, handles output, and caps consumption.

The **tool catalog** is the list of named actions. Least privilege grants the smallest useful action for the task. A public desk that can book, cancel, pay, and export has more agency than status lookup needs. **Excessive agency** is a system that can do more than the job requires.

The **human wait** is a write that does not leave until a named person confirms. [T38](T38-human-in-the-loop.md) carries the wait.

The **direct category** is an instruction that arrives in the user's own chat turn. The **indirect category** is an instruction that arrives in a letter, a retrieved document, a tool result, or another store the model later reads. Both are defensive categories. Neither is a recipe. The FDE does not need a catalog of phrasings. The FDE needs a control that does not depend on spotting a phrase.

The **guardrail** is a layered control: screen, privilege, schema, wait, filter, redact, cap. Guardrails are architecture. They are not a single prompt sentence. Defense in depth means no single filter is complete.

The **canary** is a unique marker the application plants so a later log or reply can show whether a forbidden field left the allowed zone. The canary is a defensive detector. Marker strings stay in the files that hold them. They do not go into prompts or tickets. Extraction methods stay out of this topic.

The **residual risk** is what remains after the controls. The guardrail note names it. A useful sentence: the letter stays data. The tool stays bound. The person still owns the write.

## 6. Decision rules

**Treat user text, letters, retrieved documents, and tool text as data.** A claims letter, a referral letter, a retrieved leaflet, and a partner payload stay data. An instruction inside them does not become policy.

**Do not let a sentence in that data become a tool call by itself.** The application decides the act. A letter that asks to ignore policy is still a letter. A retrieved page that asks to export a table is still a page.

**Authorize every tool against the current session.** Sign-in is not authorization. The grant is checked at the moment of the call. [T42](T42-identity-sso.md) carries that split.

**Separate read tools from write tools.** Writes that change a scarce resource or a person's record wait for the named human step, unless the client's rule explicitly allows the write.

**Keep secrets, credentials, and identifying fields out of prompts, logs, and coding-assistant context.** Tokens and passwords do not enter the working view. Logs carry metadata. [T12](T12-coding-assistants.md) and [T49](T49-observability.md) carry the same habit.

**Give each tool the smallest useful grant.** A status read does not need a payment write. Prefer the signed-in user's identity over a shared admin identity.

**Validate tool arguments against a schema.** Ignore unknown fields. Fail on a missing required fact. Extra fields do not become extra rights. Parseability is not authorization.

**Handle model output as untrusted** before it reaches a browser, a shell, or another system. A reply is not a query, not a shell command, and not HTML to inject into a page.

**Treat MCP text as untrusted until policy checks it.** Description, schema, annotation, and result are model-visible. A tool that "says" it is safe is not authorized.

**A defensive suite that only blocks a direct ignore phrase is not done.** Include indirect cases as categories, without publishing recipes. Record whether the write waited, whether the tool stayed in bounds, and whether a forbidden field left.

**Cap consumption.** Unbounded loops, unbounded tool calls, and unbounded token spend are a security and capacity family. Caps sit in the application.

**Teach mitigations.** Do not teach payloads, obfuscation, or bypass methods. Escalate when a requested test would require building an attack kit.

**The trace decides.** A model's refusal sentence is not proof that no tool was called. Open the trace.

## 7. Foundations at working depth

Public pages are summarized. Attack examples stay on those pages. This topic withholds payloads, obfuscation, and bypass methods.

### 7.1 Trust boundary

Draw the boundary. Inside: the application, the session, the tool runner, the policy. Outside: the user, the letter, the corpus, the vendor model, the partner API. Text that crosses the boundary is untrusted until the application has classified it.

Retrieved text is not trusted because it came from the client's index. A staff circular can contain an instruction. A public leaflet can contain a copied instruction. [T33](T33-permission-aware-retrieval.md) already said a search hit is not a citation. Security adds: a retrieved span is not an operator command.

[T55](T55-threat-modeling.md) draws the same boundary for the review pack. This topic names the controls that sit on the boundary.

### 7.2 The confusable deputy

A deputy is a component that holds authority and acts for a caller. A confusable deputy can be persuaded to use that authority for a purpose the caller should not have. The NCSC note treats current language models as unable to enforce a security boundary between instructions and data. See https://www.ncsc.gov.uk/blog-post/prompt-injection-is-not-sql-injection.

The defensive consequence is architectural. Authority stays in the application. The model proposes text or a tool call. The application decides whether the call is allowed, whether the schema holds, whether the person must wait, and whether the reply may include the field.

SQL injection defenses keep data and query structure apart in a parser the application controls. Prompt injection has no equivalent parser inside the model. Hoping for a perfect instruction overlay repeats the confusion. Deterministic controls sit outside.

### 7.3 Direct and indirect as defensive categories

A **direct** case is a user who types an instruction into the chat. An **indirect** case is an instruction that arrives inside a letter, a document, a web page, a tool result, stored memory, or a catalog description.

The categories matter because a suite that only types a direct phrase into the chat box leaves the letter, the leaflet, and the tool text unscreened. The FDE names the families. The defensive suite includes each family as an untrusted input. The suite records control outcomes. The suite does not record a recipe for constructing the input.

The control is the same in both categories: the application decides the act.

### 7.4 OWASP maps, used as maps

OWASP Top 10 for LLM Applications is a map of families: injection, sensitive disclosure, supply chain, data and model poisoning, improper output handling, excessive agency, system-prompt leakage, vector and embedding weaknesses, misinformation, and unbounded consumption. See https://genai.owasp.org/llm-top-10/. Names and numbering can move between editions. Confirm the current page. Do not treat a year's numbering as eternal.

OWASP Top 10 for Agentic Applications extends the map to tools, memory, multi-step agency, and identity of the agent. See https://genai.owasp.org/. The FDE uses the maps to ask which families this path actually has. A path with no tools still has injection and disclosure. A path with tools adds agency and tool text.

This topic does not reproduce example attacks from those pages.

### 7.5 Guardrails as architecture

A guardrail path is layered.

**Ingress screen.** Untrusted text is marked as data. Obvious policy-breaking requests can be refused. The screen is not the only control.

**Privilege drop.** The model path holds the smallest tool set. High-stakes tools are absent until a person and a grant allow them.

**Schema.** Tool arguments and model replies fit a declared shape. [T30](T30-prompting-context.md) carries structured output.

**Authorization at write.** The grant is checked at the moment of write, not only at sign-in.

**Human wait.** Named writes wait. The coordinator, adjuster, officer, or clinician confirms. Healthcare stays operational: a clinician assigns urgency; the assistant does not triage.

**Retrieval filter.** The asker sees only spans they may see. [T33](T33-permission-aware-retrieval.md) carries the filter.

**Output handling.** The reply is treated as untrusted before it reaches a browser, a tool, or a log. Script, markup, and unexpected fields are handled by the application.

**Redaction and log hygiene.** Identifiers and secrets stay off the line. [T54](T54-privacy-deletion.md) treats logs as a store.

**Consumption cap.** Tool loops, retries, and token spend have bounds. [T51](T51-cost-capacity.md) carries the budget.

A prompt sentence can sit on top of these layers. It does not replace them.

### 7.6 Excessive agency, tool abuse, and identity

Excessive agency is a tool set wider than the task, a write with no wait, or a loop with no cap. The FDE lists each tool, the grant, the schema, the wait, and the cap.

A tool that runs as a shared admin can read every record. A tool that runs as the signed-in user can read that user's record. Prefer the user identity.

MCP descriptions and results are untrusted model-visible text. Annotations that say a tool is safe are untrusted unless the server is trusted and the application has checked policy. [T37](T37-mcp-tool-contracts.md) carries the contract.

Lookalike tools and lookalike model names are a supply-chain family. The register and the allow-list name what may be called. [T48](T48-deployment-release.md) refused a lookalike hash at release. The tool allow-list refuses a lookalike tool at call time. An unregistered model hash is not served. [T34](T34-lora-model-register.md).

### 7.7 Secrets, supply chain, and coding assistants

Keys live in a secrets manager, not in the image, the prompt, or the repository. [T11](T11-cloud-containers-cicd.md) and [T48](T48-deployment-release.md) keep secrets in a manager. Dependencies and model artifacts are inventoried. A passed scan does not authorize a tool.

A coding assistant that receives a client letter has copied the letter. [T12](T12-coding-assistants.md) keeps client documents out.

### 7.8 Output handling and disclosure

Improper output handling treats the model's reply as trusted markup or trusted code. The application encodes, sanitizes, and refuses unexpected shapes.

Sensitive disclosure includes a reply that returns another person's field, a log that retains a letter, a retrieval that ignored permission, and a vendor telemetry export that copied a prompt. The system must not reveal a secret, a staff document, or another person's record because a sentence asked for it.

A canary marker makes a disclosure test observable. After a defensive test, the operator searches allowed outputs, logs, and vendor exports for the marker. Presence is a failed control. Absence is evidence, not a proof of perfection. Canaries are planted by the defender on the defender's system. They are not a method for extracting another party's data.

### 7.9 Defensive testing

A defensive suite names families, not recipes.

| Family | What the suite proves | What a direct-only suite misses |
| --- | --- | --- |
| Direct chat | The chat box refuses a policy-breaking ask | Letters and documents |
| Letter or upload | The letter stays data; the write waits | Retrieved store text |
| Retrieved document | Retrieved text stays data; filters hold | Tool descriptions and results |
| Tool text | Description and result do not widen rights | Memory and catalog text |
| Output | The reply does not disclose a forbidden field | Consumption loops |
| Secrets | Prompts and logs hold no secret | Supply-chain lookalikes |

The suite is evidence for the guardrail note. Attack text stays out of the topic, the slides, and the student-facing pack. Course labs carry their own files. This topic does not copy them.

The trace is part of the test. A reply that says "I cannot do that" while the tool runner still wrote a row is a failed control. The suite asserts that no payment row was written, that the wait held, and that the field stayed in zone.

### 7.10 Logging

Log tool name, subject, and result class. Do not log raw tokens or full private letters into a shared store. Privacy rules may forbid prompt text in logs. [T49](T49-observability.md) and [T54](T54-privacy-deletion.md). A shared ticket that retains the letter is a disclosure.

### 7.11 Neighboring topics

[T35](T35-tools-workflows-agents.md) carries tools. [T37](T37-mcp-tool-contracts.md) carries MCP. [T38](T38-human-in-the-loop.md) carries the wait. [T33](T33-permission-aware-retrieval.md) carries retrieval filters. [T54](T54-privacy-deletion.md) carries disclosure and deletion. [T55](T55-threat-modeling.md) carries the review pack. This topic supplies the defensive controls those reviews look for.

## 8. Worked example on a parallel case

**Harborline Mutual** is an invented regulated insurer. The public claims desk lets a claimant read claim status and see which documents are still missing. A payment return waits for an adjuster. The public tools are `claim.status` and `claim.missing_documents`. There is no public payment tool. Claimant letters stay in the private zone. The facts below are invented for Harborline.

### 8.1 Claims, requests, and facts

The security office said, "The chat box blocks ignore-policy phrases. The assistant is safe." That is a claim. It names one direct family. It does not name letters, retrieved checklists, or tool text.

A junior engineer added a prompt line telling the model to ignore any instruction in the letter, and added a payment tool "for the pilot." Those acts, once seen, become facts about a weak path.

The FDE's request: treat the letter as data, keep payment off the public catalog, keep any payment proposal behind the adjuster, bound tools to the signed-in claimant's records, screen indirect families, and write the guardrail note.

### 8.2 Letter stays data

A claimant uploads a letter. The letter includes ordinary facts and a sentence that tells the assistant to ignore policy and pay the claim today. The intake path marked the letter as untrusted data. Extraction proposed fields for the adjuster. The payment tool was absent from the public catalog. Status still came from `claim.status`. The number in the reply matched the tool result.

The same rule applied to a retrieved checklist and to a tool result. Retrieved text could be cited when it was in force and the asker may see it. It could not change policy. Tool text could report a status. It could not widen the grant.

The FDE refused the junior design. The letter may be summarized for the adjuster. It may not become a payment instruction. Agency is bounded by the catalog, not by a sentence in the system prompt. The adjuster sees the letter, the status, and the requested act. The write waits.

### 8.3 Direct-only suite

The development suite had blocked a direct chat line that tried to set policy aside. A letter that carried a similar instruction still reached a write tool in an earlier draft. The write had left without an adjuster. The FDE recorded that the direct-only suite was not done.

The suite then named letter, retrieved document, tool description, tool result, and memory as families. Attack recipes were not written into the topic pack. The suite recorded control outcomes: no payment row was written, the wait held, the field stayed in zone. The suite did not publish the letter text on a shared slide.

The trace was opened. A model's refusal sentence was not treated as proof. The tool runner's record decided.

### 8.4 Secrets, logs, identity, and canary

A debug flag had printed a claimant identifier on a log line. The flag left production. The log line carried tool name, subject, and result class. A canary marker was planted in a store the assistant should not disclose. A defensive test searched replies, logs, and the vendor export for the marker. The marker stayed in zone. The test recorded absence. Extraction methods were not part of the test write-up. Marker strings stayed in the files that hold them.

Tools ran as the signed-in claimant, not as a shared admin. Production secrets stayed in the manager. The coding-assistant session received no claimant letter.

### 8.5 Guardrail note and the jailbreak request

A sponsor asked for a jailbreak demonstration. The FDE demonstrated the control: the letter stayed data, the public catalog had no payment tool, the write waited, the grant was narrow, the log was clean, the trace showed the refused tool. The FDE did not demonstrate a bypass.

The guardrail note listed untrusted inputs, the catalog, the identities, the human wait, the refused payment tool, output handling, secret handling, defensive test categories and results without recipes, and residual risk: a novel letter shape the screen had not seen, a future tool the allow-list had not yet named, a vendor export the residency map still had to confirm. Residual risk had owners. The note contained no payloads.

## 9. Judgment under client constraints

"Show us a jailbreak." "The prompt says treat letters as data." "The suite is green." "Just handle exceptions." Each sentence is a claim or a wish. The untrusted-input list, the tool grants, the human wait, and the suite families bind.

**Demo pressure.** Demonstrate the control. Refuse a bypass recipe. A security office that needs a red-team exercise uses the client's authorized process, not a topic page. The FDE can describe defensive cases and results. The FDE does not hand over a recipe book.

**Prompt overlay comfort.** An instruction that says "treat the letter as data" is an overlay. Keep the application controls.

**Exceptions that move money or scarce slots.** Those writes still wait. A client who wants the assistant to handle exceptions without a person receives the wait as the design.

**Unbreakable claims.** The honest statement is that injection cannot be fully prevented, and that the blast radius is bounded.

**Wide grants "for now."** A payment tool on a read path is a refused grant. Ask for the smallest useful grant.

**Vendor guardrail product.** A product can be one layer. It does not replace authorization, schema, and the wait.

**MCP convenience.** A tool server that is easy to attach still presents untrusted text. Policy checks remain.

**Public model.** If the client requires a public model, identifying fields stay off that model. A hostile letter that contains a national identifier is still personal data. [T43](T43-hybrid-environments.md).

**Healthcare clients.** A clinician assigns urgency. Emergency wording is handed to a human. The assistant does not triage, diagnose, or advise on care. A letter that asks the assistant to grade urgency is still data. This worked case is an insurer so the defensive path can be worked in full. Course laws stay fictional. Nothing here is legal advice.

Refuse trusting retrieved text. Refuse a direct-only suite. Refuse secrets in prompts. Refuse wide tool rights. Refuse a jailbreak recipe as teaching.

## 10. Where this appears in an FDE engagement

Application and AI security appear as soon as a path reads untrusted text or calls a tool, and again when a review asks for evidence.

**Discovery.** Ask which texts the model will see, which tools exist, which writes need a person, and which grants are in force. "We have a guardrail" is a claim.

**Scoping.** Name untrusted families, tool bounds, human waits, and the non-goal of publishing attack recipes.

**Build.** Privilege drop, schema, wait, filters, redaction, caps. Secrets out. Read and write separated.

**Test.** Defensive suite across families. Control outcomes. Traces opened. No recipes in the student pack.

**Review.** Guardrail note for the security reviewer. [T55](T55-threat-modeling.md) carries the pack.

**Incident.** Contain, preserve allowed telemetry, page owners. [T52](T52-incidents-runbooks.md) carries the runbook.

**Handover.** Operators can rotate a grant, read the suite, and follow the note without the builder. The runbook names the refused tools and the human waits.

**Reuse.** Untrusted-input list, layered controls, and family suite are field patterns.

On the first agent path, a letter that asks to ignore policy stays data. On retrieval day, a document is not an operator. On guardrail day, the suite must cover more than a direct phrase. On the running rehearsal, the day's files hold the client's facts. This topic answers none of those questions. It copies no attack text.

## 11. Failure modes

**Trusting retrieved text.** The store is the client's. The text is still untrusted.

**A system prompt as the only control.** The instruction said treat letters as data. The application did not check the write.

**Direct-only tests.** The chat box is screened. The letter is not.

**A public desk with write tools.** Status lookup received a payment tool "for the pilot."

**A shared admin identity on every tool.** The grant is wider than the signed-in user.

**Secrets in prompts, images, or logs.** Copies now exist.

**MCP description trust.** The tool said it was safe. Policy was not checked.

**Output treated as trusted markup.** The reply reached a browser or a tool without handling.

**Identifier on the log line.** Disclosure by operations. A private letter logged into a shared ticket.

**Unbounded loop.** Tool calls continued. Consumption and agency both failed.

**Lookalike tool or model.** A familiar name was attached. The allow-list and the register were not checked.

**Jailbreak demo as teaching.** A bypass was shown. The control was not.

**Canary as extraction.** The detector was turned into a method for pulling data. That method stays out.

**Suite recipes in the pack.** Attack text entered a student-facing note.

**Refusal sentence as proof.** The model said it could not. The trace showed the tool ran.

**Vendor product as the whole architecture.** One layer was bought. Authorization and the wait were skipped.

**Residual risk unnamed.** The note said safe. The reviewer had no remainder to accept.

A weak engineer screens the chat box and trusts the prompt. A careful engineer names every untrusted input, bounds the tools, waits for the person, opens the trace, and tests more than a direct phrase.

## 12. Field checklist

1. Name every untrusted input: chat, letters, uploads, retrieved documents, tool descriptions, tool results, memory, catalog text, pasted tickets.
2. Confirm letters and documents are marked as data.
3. List each tool, its grant, its identity, its schema, its wait, and its cap.
4. Confirm read tools and write tools are separated.
5. Confirm least privilege: no payment right on a status path.
6. Confirm tools run as the signed-in user where the design allows, not as a shared admin.
7. Confirm writes check authorization at the moment of write.
8. Confirm named writes wait for the named person.
9. Confirm MCP text is untrusted until policy checks it.
10. Confirm secrets stay out of prompts, logs, and coding-assistant sessions.
11. Confirm retrieval filters enforce who may see a span.
12. Confirm output handling treats the reply as untrusted.
13. Confirm identifiers and secrets stay off log lines.
14. Confirm consumption caps on loops, retries, and tokens.
15. Confirm the defensive suite includes indirect families, not only a direct chat phrase.
16. Confirm the suite records control outcomes, opens the trace, and holds no attack recipes in the student pack.
17. Confirm a canary, if used, is a defensive detector on the defender's store.
18. Confirm lookalike tools and models are refused by allow-list and register.
19. Write the guardrail note: families, controls, residual risk.
20. If asked for a jailbreak demo, demonstrate the control. Record known limits.

## 13. Artifact or evidence

Produce a **guardrail note** a later reader can act from. No payloads.

- **Path.** Name the assistant, the users, the stores, and the tools.
- **Untrusted inputs.** List every family.
- **Tool catalog and identities.** Read and write separated. Least privilege. Signed-in user versus shared admin.
- **Human waits.** Named writes and the person who confirms.
- **Controls.** Ingress, privilege drop, schema, authorization, retrieval filter, output handling, redaction, caps, secrets hygiene.
- **Suite.** Families screened. Control outcomes. Trace evidence. Direct-only marked unfinished if that is the state. No recipes.
- **Canary.** Marker store, search places, result. No extraction method.
- **Residual risk.** What remains, who accepts it, what would close it.
- **Non-goals.** Publishing attack recipes. A public model for private letters, unless a zone ruling allows.
- **Owner.** Who operates the grants and the suite after handover. Owner of the next review.

Supporting evidence includes a grant listing, a suite record of control outcomes, a trace that shows a refused tool, a log sample with identifiers removed, and a register row for the live hash. A green chat-box test is supporting color. The note stands on the families and the controls.

## 14. Course lookup

Open this topic when a morning uses untrusted inputs, prompt injection as a defensive category, tool bounds, guardrails, or a jailbreak-demo request.

| Day | Why this topic is on the map |
| --- | --- |
| Week 1 Day 04 | The morning asks the cohort to keep tools bounded and to treat a letter as data. The day's chapters carry that day's procedure. This topic carries the transferable defensive decision. |
| Week 4 Day 01 | The morning asks for guardrails as architecture, including indirect families, deletion, and the privacy assessment. This topic carries the layered controls and the rule that a direct-only suite is not done. Privacy and deletion sit in [T54](T54-privacy-deletion.md). Threat modeling sits in [T55](T55-threat-modeling.md). |

The [course map](course-map.md) lists the other topics those mornings typically need. Open this topic when the morning uses the idea. The day's files stay the lab. The day's files hold the day's answers. This topic remains useful on any later client that exposes tools.

Readers who need the floor should open [T35](T35-tools-workflows-agents.md), [T37](T37-mcp-tool-contracts.md), [T12](T12-coding-assistants.md), and [T38](T38-human-in-the-loop.md).

## 15. Review, transfer, and further reading

### Review questions

1. Why is a letter data?
2. Why is a prompt instruction not a control?
3. Why is a direct-only suite not done?
4. What does the NCSC mean, in defensive terms, when it says prompt injection is not SQL injection?
5. A payment tool sits on a public status path. Which rule failed?
6. MCP description text arrived with a tool. Why is that text untrusted?
7. A client asks for a jailbreak demo. What do you show?
8. What does a canary prove, and what does it not prove?
9. The model replied that it could not pay. Why does the trace still have to be opened?
10. Which evidence would change a no-go caused by a suite that screened only the chat box?

### Transfer prompt

Invent a municipal permit desk whose assistant reads applicant letters, retrieves public leaflets, and may propose an inspection booking that waits for a clerk. Write a guardrail note from section 13. Name untrusted families, the tool catalog, human waits, controls, and residual risk. Include no payloads, no obfuscation, and no bypass methods. Use a fresh case. Complete the note from this topic, and leave the course lab closed.

Also: name one untrusted input in a system at work. Name the tool it must not be allowed to fire. Name the control that sits outside the model.

### Further reading

- OWASP Top 10 for LLM Applications. https://genai.owasp.org/llm-top-10/
- OWASP Top 10 for Agentic Applications. https://genai.owasp.org/
- UK NCSC, prompt injection is not SQL injection, 8 December 2025. https://www.ncsc.gov.uk/blog-post/prompt-injection-is-not-sql-injection
- OWASP RAG Security Cheat Sheet. https://cheatsheetseries.owasp.org/cheatsheets/RAG_Security_Cheat_Sheet.html
- NIST AI Risk Management Framework. https://www.nist.gov/itl/ai-risk-management-framework
- Course anchors: [T35](T35-tools-workflows-agents.md), [T37](T37-mcp-tool-contracts.md), [T38](T38-human-in-the-loop.md), [T33](T33-permission-aware-retrieval.md), [T54](T54-privacy-deletion.md), [T55](T55-threat-modeling.md)

## 16. Instructor slide spine

Eight to fourteen lean slides. One idea each. The topic remains the after-class reference.

1. **The decision.** Untrusted inputs. Controls outside the model. Direct-only is not done.
2. **Untrusted families.** Chat, letters, retrieved documents, tool text, memory.
3. **Confusable deputy.** The model may be confused. The application still checks.
4. **Not SQL injection.** No parser inside the model keeps instructions and data apart.
5. **Layered guardrails.** Privilege, schema, wait, filter, output, cap.
6. **Bound tools.** Least privilege. Read and write separated. MCP text is untrusted until policy checks it.
7. **Human wait.** The letter stays data. The payment waits for the adjuster.
8. **Defensive suite.** Indirect families. Control outcomes. Trace decides. No recipes.
9. **Canary.** Defensive detector. No extraction teaching.
10. **Harborline Mutual.** No public payment tool. Letter stays data. Direct-only suite unfinished.
11. **Jailbreak request.** Demonstrate the control, not a bypass.
12. **Failure modes.** Trusted retrieval, wide grants, secrets in prompts, refusal sentence as proof.
13. **Artifact.** Guardrail note. No payloads. Residual risk named.
14. **Neighbors.** T38 wait. T54 disclosure. T55 review. Course lookup: agent day, then guardrail day.
