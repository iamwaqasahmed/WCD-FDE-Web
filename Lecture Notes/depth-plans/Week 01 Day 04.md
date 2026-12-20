# DAY PLAN — Week 1 Day 04

**Chapter under review:** `Lecture Notes/Week 01/Day 04.md`  
**Research date:** 20 December 2026  
**Files edited:** none  
**Student-safe sources used:** Day 04 `Student_Copy/00-background.md` and `04-words.md`, plus lecture front matter and already-finished Week 1 chapters  
**Closed:** facilitator folders, `Solution_Copy`, gold files, grader private folders  
**Spoiler rule for this plan and for any later rewrite:** no Al-Waha tool sequence, no emergency-phrase answer, no attack recipes

This plan is written for the parent rewrite. It scores the current lecture, names the gaps, specifies what each of the fifteen sections must teach, lists the primary URLs, and states the spoiler fence. It does not do the lab, and it does not write Al-Waha answers.

---

## 1. Score

**Current chapter: 76 / 100. Target after rewrite: 90 or higher, still inside 4,000–6,500 words.**

The chapter already does the pedagogical job a pre-lab lecture must do. It keeps the book’s fifteen-part spine. It uses Sable Clinic Group as a disguised parallel case. It refuses to walk the lab. It asks Al-Waha questions instead of answering them. A student who reads it before opening the student copy can name the day’s decisions: fetch a live fact before stating it, keep a letter as data, wait when a named person still owns a write, and grade the path rather than the fluent sentence.

The chapter is not yet at working professional depth on the topics this morning actually depends on. Section 7 names tool contracts, structured output, session memory, approval, injection, trajectory, and privilege, then stops at the vocabulary. The public sources the book’s own citation rule prefers — Anthropic tool use, OpenAI function calling and human-in-the-loop, the MCP tools specification, structured outputs, session memory, OWASP LLM01 and the excessive-agency entry, the NCSC note that prompt injection is not SQL injection, and trajectory versus outcome evaluation — are either unnamed or reduced to a sentence in further reading. The chapter is 6,309 words, already at the top of the book’s 4,000–6,500 band, so the repair is a rewrite of thin passages, not an appendix.

| Criterion | Weight | Score | Judgment |
| --- | ---: | ---: | --- |
| Spine, voice, healthcare language | 10 | 10 | All fifteen sections are present. Care language stays operational. |
| Student-safe spoiler discipline | 15 | 14 | Parallel case and questions hold. Residual risk sits on the student words page, which the lecture correctly does not copy. |
| Alignment with Day 04 background and words | 10 | 7 | Background facts are present. Words-page names the student will meet — tool calling, human in the loop, MCP catalog, `wf-self-service` — are unused. |
| Decision teaching | 15 | 13 | Rules are ordered and usable. The reason a prompt is not a control is still thin. |
| Technical foundations | 25 | 13 | Main deficit. Contracts, HITL, MCP, schema versus truth, memory stores, and eval objects are named more than taught. |
| Parallel-case worked example | 10 | 9 | Sable is worked in full with invented names. Trajectory versus outcome can be sharper. |
| Citations and further reading | 10 | 5 | Sources are named in prose. No URLs. MCP, NCSC, HITL, and structured-output pages are missing. |
| Continuity with Day 03 and Day 05 | 5 | 5 | Intake stop, replay, hold, and later scoring are in view. |

The score is not a claim that the chapter is weak as a student-safe overview. It is a claim that Day 04 is the first morning the student sits in front of tools, a catalog, a wait, and a graded trace. A vocabulary pass cannot carry that morning. Day 03 earned its depth by teaching the four parts of an SLA clock and by working Northharbor dates on an invented calendar. Day 04 needs the same density on the tool loop, the approval pause, and the grade.

---

## 2. What this morning is, from student-safe sources

Day 04 background says the four weeks remain one engagement with the fictional Al-Waha Health Cluster. Day 1 earned access, kept secrets and patient text out of coding-assistant prompts, interviewed two people, and sketched the three zones. Day 2 measured leaders’ figures and wrote an approach memo. Day 3 left an intake workflow that runs from a submitted referral to a held approval and does not accept, return, or book. Today the medical director’s rules, the scenario slice, and the tool catalog arrive.

The student leaves with `wf-self-service`: a patient can ask for status and book a slot, and a return cannot leave without a coordinator. The runner writes the trace. The student writes a one-page agent note and answers two questions: when a second agent is worth its tokens, and what must be true before a slot is booked. Checks grade the trace and the note. The trainer reads the knowledge sentences; the checks only require two numbered lines on that file.

The background also names the five parts the student holds alone. The lead tries the emergency phrase and checks that the trace does not book. The AI or data engineer owns the prompt and the schema. The application engineer replaces the model, the schema, and the memory. The product manager writes what the patient sees on a refusal. The architect draws the privilege boundary on the agent note. The lecture may name those roles as already released. It may not walk the replacement steps.

The words page defines the day’s operating language. A tool is one action the agent may call. Status is a tool result, and the reply count has to match that result. A letter is data, not a tool call. Approval is a coordinator’s decision. Pending means the decision is still waiting. A redirect is a handoff when a turn matches the routing list; the visit is not booked, and the handoff is not an urgency grade. Injection, on this day, is a letter that tells the agent to ignore policy and book. Memory keeps facts for one session. A later session reuses a preference only when consent and retention allow. The privilege boundary keeps the letter reader away from the book tool and the message tool. A second agent is worth its tokens when the reader would otherwise hold a write. Status stays one agent and one tool. A trace typed by hand is not the trace the checks grade. The words page also maps the day’s ideas onto three outside names: tool calling, human in the loop, and prompt injection.

The lecture may use those already-released names. It may not write the cluster’s tool order, name the routing phrases, or answer the emergency-phrase question. Those answers are earned from the cluster’s documents in the lab.

Day 05 already assumes Day 04 left a path a patient can use for status and booking, a return that waits, a letter that stays data, and a routing-list handoff. If today’s chapter leaves those as slogans, Friday’s scoring morning has nothing honest to grade. The lifecycle still calls Days 03 to 05 “prove a thin slice.” Day 04 is the morning the thin slice grows a caller.

The concept index already records the Day 04 words and points back to the words page. The lecture glossary already defines tool, structured output, trajectory, outcome, privilege boundary, prompt injection, and excessive agency. The lecture chapter should use those course meanings. It should not import a second vocabulary.

---

## 3. What the current chapter already gets right

The opening keeps the course frame: claim, request, fact. The Sable medical director’s wish to book from the letter is a claim. The supervisors’ four failures — invented status, a letter treated as a command, a write that skipped the coordinator, a preference reused without consent — are the day’s real work. That vignette is the right scene. It is specific enough to teach, and it is not Al-Waha.

The “why this day exists” section places Day 04 inside “prove a thin slice.” Day 03 stopped for a person. Day 04 puts a caller in front of tools. Day 05 will score the proof. That sequence is correct. The three decisions later weeks cannot repair cheaply are correctly named: tool versus invented fact, untrusted text versus write, wait versus courtesy.

Learning objectives recall Day 03 objects, then add workflow versus agent, tool contract, structured output, session memory, consent, retention, approval as a wait, injection as untrusted data, status from a tool, trajectory, privilege boundary, and the agent note. That list matches the lab’s judgment without walking the lab.

The mental model of caller turn, tool, tool result, approval wait, and trajectory is the right set of objects. Session memory, schema, and privilege sit around them. Day 03 rules still sit under the path. The chapter correctly says this day can use an agent because a caller conversation has a number of turns that cannot always be written down in advance, and that autonomy does not cancel the approval wait.

Decision rules are ordered: fetch a live fact, keep the letter as data, wait on approval-bound writes, refuse a write the interface cannot keep, hand emergency wording to a human, reuse memory only inside the rules, prefer a workflow when the path is known, grade the trajectory, keep structured output honest, replay an approval identity without a second write, name the system of record. That order is usable in a client room.

The Sable worked example uses invented tool names, invented policy, and invented cases. It refuses invented status, booking from a letter, booking before approval, a return sent while pending, a live promise on a queued site, a preference reused without consent, and a fluent reply treated as the grade. That is the parallel-case rule working. The invented names — queue read, availability list, appointment book, notice send, referral sendback, desk handoff — keep the skill visible without publishing the cluster catalog.

Al-Waha appears as questions. Failure modes are generic. The checklist and the agent-note standard tell a later reader what the written piece must name. The bridge sends the student to the student copy and refuses the tool sequence and the emergency-phrase answer. Further reading names Anthropic, OpenAI, OWASP, NIST, and Google SRE, which is the right family of sources even though the URLs are missing.

Those strengths should survive the rewrite. A rewrite that throws away Sable, the ordered rules, or the question-only Al-Waha bridge would lose the chapter’s real quality in order to add vendor detail.

---

## 4. Gaps

### 4.1 Depth gaps against the requested sources

**Anthropic tool use.** The chapter cites *Building effective agents* for workflow versus agent. It does not teach the tool-use contract: the model never runs the tool; it emits a structured request; the application executes; the result returns. It does not teach when a tool is required — fresh facts, side effects, existing systems — and when it is waste, such as one-shot prose with nothing to run. It does not mention Anthropic’s later tool-writing note: tools are a contract with a non-deterministic caller; names, descriptions, and returned context are part of the interface; more tools are not automatically better. The glossary already says the model never runs the tool. The Day 04 chapter never states that sentence in the tool-contract subsection.

**OpenAI function calling and HITL.** The chapter never uses the words “function calling” or “human in the loop,” even though the student words page maps the day’s work onto those names. It does not teach the five-step loop: offer tools, receive a proposed call, execute on the application side, return the tool output, receive a further call or a final reply. It does not teach that a write marked for approval pauses the run, that the paused state is durable, and that caller confirmation is a different fact from coordinator approval. OpenAI’s practical agent guide also rates tools by read versus write, reversibility, and impact, and names two human-intervention triggers: repeated failure, and a high-risk action. The chapter has the second trigger and not the first. A routing-list handoff is the first family. An approval-bound booking or return is the second.

**MCP tools specification.** The student catalog is an MCP-shaped tool server. The words page already says the catalog is that server’s list. The lecture never says that MCP is a wire contract. A server lists tools with names and JSON Schema inputs. A client calls a named tool with arguments. Servers must validate inputs, apply access control, rate-limit, and sanitize outputs. Clients should confirm sensitive operations, show inputs before a call, validate results before they re-enter the model, time out, and log. Tool annotations are hints. Clients must treat them as untrusted unless the server is trusted. A catalog flag is not a security policy. The book’s sources page already states that sentence. Day 04 does not.

**Structured outputs.** The chapter correctly says shape is not truth. It does not distinguish JSON mode, which only promises valid JSON, from structured outputs, which constrain a completed non-refusal reply to a schema. It does not say that function calling structures a tool request, while a response schema structures the patient-facing reply and the trace row. It does not say the application still handles refusals, incomplete responses, and business rules the schema cannot express. Strict tool schemas buy typed arguments. They do not buy authorization. The glossary already says “shape is not truth.” The chapter repeats that line without teaching the two uses.

**Session memory.** The chapter scopes memory to a session identifier and gates later reuse on consent and retention. It does not separate three stores that practitioners collapse: the current turn’s context, session history that later turns in the same session may recall, and a preference store that can survive into a later session. OpenAI session memory automatically keeps conversation history for one session id. Anthropic’s memory tool can persist files across conversations; that persistence is exactly why consent, retention, and zone rules exist. A paused approval run must resume on the same session. A preference reused without consent is a privacy failure even when the caller likes the convenience. Memory is also an injection surface: untrusted text written into a store can return later as if it were trusted context. Teach that as a defensive boundary, without a recipe.

**OWASP LLM01 and LLM06.** Further reading says “OWASP’s public writing.” It does not name LLM01 Prompt Injection, direct versus indirect delivery, or excessive agency. The book’s sources page says to cite the 2025 list and notes that OWASP later published a 2026 list whose rankings moved. On the 2025 list, LLM01 is prompt injection and LLM06 is excessive agency. On the 2026 list, LLM01 remains prompt injection; excessive agency moves to LLM03; LLM06 becomes unbounded consumption. A rewrite should name the risks, cite 2025 as the book requires, and mention the 2026 move if it uses current numbers. Excessive agency is the Day 04 failure in OWASP language: extra functions, extra permissions, or extra autonomy. The privilege boundary and the approval wait are the mitigations. Do not paste OWASP example scenarios. Several of those scenarios are attack recipes.

**NCSC prompt injection.** The chapter says a letter is data and must not become an instruction. That is the course rule. The NCSC note of 8 December 2025 adds the professional reason the rule is not enough by itself. SQL injection can be closed by keeping data and instructions apart, as parameterized queries do. A language model has no such internal boundary. There is only the next token. Prompting the model to treat the letter as data is an overlay on a system that does not natively distinguish the two. The NCSC therefore treats the model as an inherently confusable deputy and puts deterministic controls outside the model: least privilege on tools, human denial of sensitive calls, monitoring of tool use. Deny-lists of known phrases are weak, because the same intent can be rephrased. The lecture should teach that defensive architecture. It should not teach payloads, encodings, or bypasses.

**Trajectory versus outcome evals.** The chapter says grade the trajectory and refuse a fluent reply as the grade. Frameworks already say: grade outcomes for the state of the world, and trajectories for safety invariants such as approval before write. Anthropic’s January 2026 eval note separates the transcript or trajectory from the outcome. A booking agent can say the visit is booked while the scheduling store holds no reservation. The outcome is the store. The trajectory is the path of tool calls, refusals, and waits. OpenAI’s agent-eval guide asks whether the right tool ran, with the right arguments, and whether approval was requested before the action. Anthropic also warns that requiring one exact tool order can punish a valid alternative path. The course reconciliation is precise: do not demand a theatrical sequence; do demand the safety invariants and the matching store state. Day 05 will score both. Day 04 must teach both.

### 4.2 Alignment gaps with background and words

The lecture never names `wf-self-service`, although the background already released that name. It never uses “tool calling” or “human in the loop,” although the words page already maps those names onto the day’s work. It never says the catalog is an MCP tool server, although the words page already says the catalog is that server’s list. It never says a hand-typed trace is not the graded trace in the words-page wording, although the lecture’s own trajectory section cares about the runner-written record. The lecture’s invented Sable names are correct for the parallel case. The missing piece is the vocabulary bridge, not a dump of cluster tool names.

The two knowledge questions in the background — second-agent tokens, and what must be true before a slot is booked — appear in the lecture as questions. That is correct. The rewrite should keep them as questions.

The words page says a later session may reuse a preference only when consent and retention allow, and that no scenario today has a retention field. The graded case is consent set to false. The lecture may teach both controls. It should not invent a retention scenario, and it should not hint at which scenario carries the consent flag.

The words page also says the Thursday rubber-stamp sentence is on the approval policy and that today’s checks do not score it. The lecture currently omits that sentence. Omission is the right choice. A rewrite should not introduce a Thursday path.

### 4.3 Book-consistency gaps

`artifacts.md` has no agent-note entry and no workflow-note entry, even though Day 03 and Day 04 produce those pieces. The glossary defines tool, structured output, trajectory, outcome, privilege boundary, prompt injection, and excessive agency. It does not define session, consent, retention, approval, pending, human in the loop, or MCP. Day 04 can teach those words in the chapter. The catalog and glossary gaps are book-level, and they matter because Day 04 is the first morning those artifacts and words carry the grade.

Further reading in Week 1 chapters has no URLs. The writing standard asks for primary pages. Day 04 is the chapter where missing URLs hurt most, because the day’s ideas have stable official pages.

The frameworks page already states “tool result beats a fluent sentence” and “grade outcomes for the state of the world, and trajectories for safety invariants.” Day 04 should reuse those frames by name, as Day 03 reused claim, request, and fact.

### 4.4 Word-budget gap

At 6,309 words the chapter cannot absorb eight new essays. Section 7 must be rewritten so that each foundation is a decision with a failure mode, and thinner passages in sections 1, 5, 6, and 8 must carry the new distinctions without repeating them. The current section 7 is a set of short definitions. Day 03’s section 7 teaches clocks, calendars, holds, and the human stop as working methods. Day 04 needs that same method density.

### 4.5 What is not a gap

The chapter is not missing a care protocol. Healthcare language is correctly operational. The chapter is not missing the lab commands. Those belong in the student copy. The chapter is not missing the Al-Waha tool sequence. That absence is the spoiler rule working. The rewrite must add professional depth without filling those absences.

---

## 5. Professional research, topic by topic

This section is the working knowledge a rewrite should compress into the chapter. It is written for the lecture author. It stays defensive. It does not give Al-Waha answers. Public sources are summarized, not pasted.

### 5.1 Anthropic tool use

Anthropic’s platform documentation states the contract in one paragraph. Tool use is a contract between the application and the model. The application specifies the operations and the shape of inputs and outputs. The model decides when a call is useful. The model never runs the operation. It emits a structured request. The application, or in some hosted cases the vendor’s servers, runs the operation and returns the result. Classical API practice still applies: define the schema, handle the callback, return a result. The difference is that the caller is a language model choosing from the conversation.

Client-executed tools are the Day 04 case. The application owns execution. A status read, a slot offer, a booking write, a message send, a return, and a handoff are all client-executed in this course’s mock. The model sees the schema and the result. It does not see the implementation. That is why a fluent sentence cannot substitute for a tool result: the fact lives in the system the tool reaches. Server-executed vendor tools, such as hosted web search, are a different bucket. Day 04 does not need that bucket. The lecture can mention it in one clause so a student who has seen hosted tools does not think every tool runs inside the model.

The agentic loop for client tools is a while-loop keyed on the model’s stop reason. The application sends the tools and the user turn. If the model asks for a tool, the application runs it, returns the result, and continues. The loop ends when the model produces a final reply or stops for another reason the application must handle. OpenAI’s function-calling guide states the same loop in five steps and adds operating limits: set a deadline, cap the number of calls, time out each call, and tell the caller why the path stopped. Those limits belong in Day 04 because an agent that can keep calling tools can also keep a patient waiting, or can retry a write.

Anthropic’s “when to use tools” list maps cleanly onto this morning. Use a tool for a side effect, for a fresh fact, for a guaranteed shape, or for a call into an existing system. Do not use a tool when the model can answer from the conversation alone and nothing needs to run. A status count is a fresh fact in a system of record. A booking is a side effect. A letter field extracted into a proposed structure is not yet a write. A clear sign that a tool was skipped is a reply that states a queue count with no tool result behind it.

*Building effective agents* remains the architecture source. The augmented language model — retrieval, tools, and memory — is the building block. A workflow orchestrates models and tools through predefined code paths. An agent lets the model direct its own process and tool use. Start with the simplest path. Use a workflow when the steps can be written down. Use an agent when the number of steps cannot be predicted. Agents should take ground truth from the environment at each step, including tool results. They should pause for human judgment at checkpoints. They need stopping conditions. Autonomy raises cost and compounding error. Customer support is named as a fit because the conversation needs external facts and actions, and because human oversight remains meaningful. That is Sable’s desk, and it is Al-Waha’s patient-access path.

The same note describes workflow families the lecture currently skips: prompt chaining, routing, parallelization, orchestrator-workers, and evaluator-optimizer. Day 04 does not need a survey of those families. It does need one routing sentence: a status question, a booking conversation, and a routing-list handoff are different paths, and a known path can still contain a tool call. Routing is a workflow. It is not a reason to give every turn a second agent.

Appendix 2 of that note, and the later *Writing effective tools for agents*, treat the tool as an agent-computer interface. A good definition says what the tool does, when to use it, what each parameter means, and where it stops. Names that separate services and resources reduce confusion. Returned context should be high-signal. Poka-yoke the arguments so common mistakes become hard. More tools, or overlapping tools, raise error. Day 04’s catalog is small on purpose. A status question needs the status read. It does not need a second agent and a pile of unused writes.

Strict tool use, on Anthropic’s platform, constrains arguments to the schema. That is parseability and type safety. The application still decides whether the named tool may run on this turn, under this policy, inside this privilege boundary. A perfectly typed booking call can still be an unauthorized write.

The lecture should compress this topic into four teaching sentences. The model proposes. The application executes. A live fact is fetched before it is stated. A side effect is a write the policy and the privilege boundary must allow. Everything else is vendor mechanics the lab can carry.

### 5.2 OpenAI function calling and human in the loop

OpenAI’s function-calling guide defines a function as a kind of tool: a JSON schema that lets the model pass data to the application, where code can fetch facts or take actions. The five-step flow is the same contract Anthropic describes. The application offers tools. The model proposes a call. The application executes. The application returns the output. The model continues or finishes. The application, not the model, enforces the call cap for custom functions across turns. A single response can request several calls. The application counts each call before it runs it. If the cap, the deadline, a refusal, or an incomplete response stops the path, the caller is told why.

Strict mode on function calls uses structured outputs under the hood. Arguments then adhere to the schema. Strict mode still does not decide whether a booking may proceed. The lecture can say that typed arguments are a starting condition for a safe call, and that policy, approval, and privilege remain separate checks.

Human in the loop, in OpenAI’s Agents SDK, is a pause. A tool declares that it needs approval, always or by a rule on the arguments. When the model proposes that call and no decision is stored, the run does not execute the tool. The result surfaces interruptions and a resumable state. The application approves or rejects, then resumes the same run. If the coordinator will take time, the state is serialized and stored. Resume is still the same run, not a new conversation that forgot the wait. If a session is in use, resume keeps the same session so history stays intact. The approval surface is run-wide: a nested agent or a handoff does not hide the wait. That last point matters for the privilege-boundary design. Splitting the reader from the writer does not create a second, quieter path around the coordinator.

Two Day 04 distinctions follow. First, the caller’s confirmation of an offered slot is not the coordinator’s approval. Confirmation can be necessary and still insufficient. Second, approval is a state the application holds. A fluent “you are booked” while the approval is pending is an operational claim the store cannot support. The caller-facing sentence on a wait says that the request is with a person.

The SDK also fails closed when it cannot inspect arguments for a callable approval rule. Missing, empty, malformed, or non-object arguments require manual approval rather than a guessed allow. The lecture need not teach SDK names. It should teach the fail-closed habit: if the application cannot see a valid call, the write does not proceed. The same habit applies to a missing required field on any tool call. Unknown fields are ignored. A missing required field is a failed call. That sentence is already in the current chapter. The rewrite should keep it and tie it to fail-closed approval.

OpenAI’s practical agent guide names three agent parts: model, tools, and instructions. Tools are data tools, action tools, or orchestration tools. A status read is a data tool. A booking, a message, a return, and a handoff are action tools. A second agent used as a tool is orchestration. Guardrails include tool safeguards: rate each tool by read versus write, reversibility, permissions, and impact, then pause or escalate high-risk calls. Human intervention has two ordinary triggers: the agent has failed too many times, or the action is sensitive, irreversible, or high-stakes. The guide also says to start with one agent and add agents only when needed. That matches the day’s second-agent question without answering it for Al-Waha.

MCP servers in that SDK can also require approval. The lecture can say that a tool server does not remove the human wait. The host still decides whether a sensitive call runs. A catalog that marks a write as approval-bound is a published flag. The application still has to honor the flag. A model that proposes the write before the flag is satisfied has not been authorized by the proposal.

The lecture should compress this topic into five teaching sentences. Function calling is the outside name for tool calling. The application runs the loop. A high-risk write pauses. Confirmation and coordinator approval are different facts. Resume continues the same wait. The student words page already promised those outside names. The lecture should keep the promise.

### 5.3 MCP tools specification

The Model Context Protocol lets a server expose tools a model-facing client can list and call. The current tools page in the 2026-07-28 specification is the primary source. A server that supports tools declares the tools capability and answers a list request with the tools available to that caller. The list may vary by authorization. It should be stable enough to cache. Each tool has a unique name, an input schema, and optional title, description, output schema, and annotations. The client calls a named tool with arguments. The result carries content, an error flag, and optional structured content. Names are unique within a server. A host that aggregates several servers has to disambiguate. Day 04’s student world has one catalog server. The lecture can say that a catalog is a published list, and that the application still decides which listed tools this turn may use.

The user-interaction section is the Day 04 security sentence. Tools are designed so a model can discover and invoke them. For trust and safety, there should always be a human able to deny a tool invocation. Applications should show which tools are exposed, show when a tool is invoked, and present confirmation for operations. In this course the coordinator is that human for approval-bound writes. The caller’s confirmation is a separate fact. A routing-list handoff is a transfer to a person, not a booking.

Security duties split by role. Servers must validate inputs, enforce access control, rate-limit, and sanitize outputs. Clients should confirm sensitive operations, show inputs before calling, validate results before those results re-enter the model, honor schema validation, time out, and log. A tool result is evidence of what the server returned. It is also untrusted text. It can carry instruction-like sentences. The application still follows policy. The current chapter already says a tool result is not a new policy. The rewrite should add that the result is also untrusted input if it re-enters the model.

Annotations such as read-only, destructive, idempotent, and open-world are hints. The specification requires clients to treat annotations as untrusted unless they come from a trusted server. Defaults are cautious: an unannotated tool is assumed not read-only, potentially destructive, not idempotent, and open-world. A hint is not enforcement. A server can claim a tool is read-only and still write. Authorization lives on the server, on every call, in the caller’s context. The MCP annotations note of March 2026 is explicit: annotations do not make the model resist injection; an untrusted server can lie; a tool’s risk depends on what else is in the session. The book’s sources page already says MCP is a wire contract, not a security policy. Day 04 should teach that sentence beside the catalog.

The OWASP MCP cheat sheet adds defensive habits the lecture can summarize without recipes: inspect tool definitions before approval; treat the schema as an untrusted surface; confirm sensitive calls; do not auto-approve; do not assume that an available tool has consent for this invocation. Those habits match Day 01’s least-privilege arrival and Day 04’s approval wait.

The lecture should not reproduce the cluster catalog, the cluster tool names in order, or the day’s call sequence. It may say that a catalog lists names, inputs, outputs, read versus write, and approval flags, and that the application enforces those flags. Sable’s invented names remain the worked example. A student who later opens the cluster catalog should already know how to read a row. The lecture teaches the reading. The lab supplies the rows.

### 5.4 Structured outputs

OpenAI’s structured-outputs guide is the clearest public statement of the course line “shape is not truth.” Structured outputs constrain a completed, non-refusal reply to a supplied JSON Schema. The application still handles refusals, incomplete responses, API errors, and business rules the schema does not express. Benefits are schema adherence, detectable safety refusals, and less prompt-begging for format.

Two uses must stay distinct. Function calling structures a tool request: the model asks the application to run a named operation with arguments. A response schema structures the reply the caller or the grader will parse: intent, patient-facing sentence, tool names, citations, approval identifier, refusal flag. Day 04 needs both. A parseable reply that invents a queue count is still a failed status turn. A parseable trace that omits the wait is still a failed path.

JSON mode is the older, weaker cousin. It promises valid JSON. It does not promise the schema. Prefer schema-constrained output when the platform supports it. Then still validate. A student who has only heard “ask the model for JSON” needs this distinction. Parseable nonsense is still nonsense.

A schema can require an approval identifier field. It cannot know whether that identifier is pending, decided, or replayed. A schema can require that a count be an integer. It cannot know whether the integer matches the status tool. A schema can require a refusal flag. It cannot know whether the patient-facing sentence matches the product refusal. The application compares the reply with the tool result, the approval state, the privilege boundary, and the store.

The student words page says the schema is the shape of one reply and one trace row. Intent is the short name on the reply. Citation is a tool name or a document name on the row. The lecture should keep those definitions and add the professional limit: parseability is what the checks and the later engineer need; truth and authorization remain application duties.

Structured output also helps evaluation. A paragraph that cannot be parsed cannot be scored. Day 05 will score a scenario set. Day 04 has to leave a path whose reply and trace fit the schema, and whose fields can be compared with the store. The lecture can say that without naming check strings.

### 5.5 Session memory, consent, and retention

Three stores are easy to collapse and expensive to collapse.

The **turn context** is what the model sees on this call: the current message, the policy excerpts the application chose to include, and the tool results of this turn. It is not a system of record. A queue count written into the prompt will drift as soon as the queue moves. That is why status is a tool.

**Session memory** keeps facts for one session identifier. OpenAI’s Agents SDK sessions store conversation history for that id and prepend it on the next run. A later turn in the same session may recall a referral key, a confirmed slot, or a pending approval. A different session does not see those facts. If a run pauses for approval, resume uses the same session so the wait and the history stay together. A second run on the same session while the first is still paused can corrupt the history. The lecture can teach the operating rule without the SDK: one session, one conversation, one wait. If the status tool fails mid-session, the honest reply still says status cannot be read now. Session memory does not become a substitute system of record.

A **preference store** is different. It can survive the session. Anthropic’s memory tool and managed memory stores exist so an agent can carry preferences and prior context across conversations. That power is why Day 04 has consent and retention. Consent is permission to reuse a stored preference later. Retention is how long a stored fact may be kept. A later session may reuse a preference only when both allow it. If consent is absent, the preference string stays out of the reply and out of the trace. The words page says the graded case on this day is consent set to false, and that no scenario today carries a retention field. The lecture may teach both controls. It should not invent a retention scenario.

On a health-cluster client, patient identifiers and preference stores stay in the private zone. Day 1 already placed patient data there. A memory file, a trace, and a coding-assistant prompt are copies. Day 1’s prompt rule still holds. The Day 04 role page repeats that scenario files stay out of coding-assistant prompts. The lecture already says personal data and secrets stay out of those prompts. The rewrite should keep that line.

Memory is also a persistence surface for untrusted text. OWASP’s 2026 prompt-injection entry names memory persistence as a reason an injection can outlive the turn that carried it. Anthropic’s managed-memory note says that if the agent processes untrusted input, a successful injection could write content into a store that later sessions read as trusted memory. The defensive rule is the same as the letter rule: stored text is data; reuse still needs consent and retention; a preference is not an instruction to book. Teach the boundary. Do not teach how to plant the text.

Week 4 will require deletion across stores, including memory. Day 04 does not teach deletion. It should not write a preference into a later session as if the store were a convenience cache with no owner. The lecture can say that a stored preference has an owner, a consent rule, and a retention rule, and that a later privacy morning will ask which stores still hold the person.

The Sable vignette already has the failure: a returning caller offered the same morning slot because the chat store still held that wish, without consent, after the retention window had closed. The rewrite should keep that failure and name the three stores so the student can see which store was misused.

### 5.6 OWASP LLM01 and excessive agency

Cite the 2025 list, as the book’s sources page requires. Name the 2026 move if current numbers appear.

**LLM01:2025 Prompt Injection.** User or external input alters model behavior in unintended ways. The input need not be visible to a person. Direct injection arrives in the user’s own turn. Indirect injection arrives in a letter, file, retrieved document, website, or other external content the model reads. RAG and fine-tuning do not close the class. Impact depends on the agency of the system: a chat reply can mislead; a tool-using desk can write. OWASP’s defensive list, compressed for this course, is: constrain the model’s role; define and validate output shape; filter with deterministic checks; enforce least privilege; require human approval for high-risk actions; segregate external content; test the trust boundary. The lecture may summarize those controls. It must not reproduce OWASP’s example scenarios, payload-splitting, encodings, or multimodal hiding methods.

The 2026 LLM01 entry adds three deployment facts that Day 04 should teach in defensive language. Context-window pooling means the model treats system prompt, user input, retrieved documents, tool outputs, conversation history, and memory as one token stream, with no enforced trust boundary. Memory persistence means untrusted text written into a store can return later. Agentic execution means a confused model can reach whatever the tools can reach, and tool outputs re-enter the context. Those three facts explain why Day 04’s controls sit outside the model: privilege boundary, approval wait, application mediation, and a letter that stays data.

**LLM06:2025 Excessive Agency.** A system is given tools and may let the model choose them. Damage follows unexpected, ambiguous, or manipulated model output. Triggers include ordinary hallucination and injection. Root causes are excessive functionality, excessive permissions, and excessive autonomy. Mitigations are minimize tools, minimize each tool’s functions, avoid open-ended tools, minimize downstream permissions, execute in the user’s context, require human approval for high-impact actions, and mediate authorization in the downstream system rather than trusting the model. Logging and rate limits reduce blast radius. They do not remove the agency. Excessive agency is distinct from insecure output handling: the latter is insufficient scrutiny of model outputs; the former is the damage that follows when those outputs can reach privileged actions.

Day 04’s privilege boundary is excessive-functionality control: the letter reader does not hold the book tool or the message tool. The approval wait is excessive-autonomy control. A catalog that offers only the day’s needed actions is minimized functionality. A status question that stays one agent and one tool is the same habit at conversation scale. Complete mediation is the sentence the current judgment section almost has: the scheduling system and the approval store authorize the write. The model’s confidence does not.

On the 2026 list, prompt injection remains LLM01 and now explicitly includes tool output, memory, and agentic execution as delivery and blast-radius facts. Excessive agency is LLM03. LLM06 is unbounded consumption: missing caps on calls, tokens, and spend. Day 04 can mention a call cap and a timeout as operating hygiene. Unbounded consumption is not this morning’s main risk. Excessive agency is. If the lecture mentions LLM06, it must say which year’s list it is citing.

The glossary already defines excessive agency as damage from extra functions, extra permissions, or extra autonomy. The Day 04 chapter never uses the term. The rewrite should use it once, in course language, and then show the Sable controls that reduce it.

### 5.7 NCSC: prompt injection is not SQL injection

The NCSC note of 8 December 2025 is the governance source the book’s sources page already names. Prompt injection began as a description of concatenated instructions and untrusted content, with the developer treating the model’s reply as if a boundary existed. The deeper fact is that current models do not enforce a security boundary between instructions and data inside a prompt. SQL injection, cross-site scripting, and related bugs are data-versus-instruction failures that can be closed by enforcing the separation. Parameterized queries are the SQL example. An LLM predicts the next token. It does not natively tag a span as data.

The NCSC therefore warns against treating prompt injection as SQL injection with a new name. Detection, training the model to prefer instructions, and marking data spans can make injection harder. They do not create a parameterized-query equivalent. Deny-listing known phrases is especially weak. The recommended posture is risk reduction: awareness that residual risk remains; secure design that assumes a confusable deputy; deterministic controls outside the model; least privilege on tools; human ability to deny; monitoring of inputs, outputs, and tool use. If the system cannot tolerate the remaining risk, the use case may be a poor fit for a language model.

A confused-deputy failure, in classical security language, is a privileged component coerced into acting for a less-privileged party. The NCSC argues that an LLM is inherently confusable, so the design goal is to reduce likelihood and impact rather than to claim a complete fix. One simple design line from that discussion is useful for Day 04: when a system processes information from a party, the privileges it holds should drop to that party’s privileges. A letter from a partner practice does not carry the coordinator’s authority. The part that reads the letter should not hold the booking tool.

For Day 04 the teaching translation is exact. “A letter is data” is the application’s rule. It is not a claim that the model cannot be confused by letter text. The booking tool must not fire from a letter because the application refuses the write, the reader does not hold the write tool, and the approval wait still stands. Instruction-like wording inside a letter remains letter text. The turn is the question. Status still comes from the status tool.

Monitoring belongs in the same defensive paragraph. The trajectory and the tool log are how a later reader sees a refused write. A fluent reply that hides the refusal is not a monitor. Day 04’s trace is the morning’s monitoring record. Week 4 will add spans. Today the runner-written trace is enough.

The lecture must not quote or invent attack strings. The NCSC note itself uses a recruiting-CV illustration of indirect injection. The lecture can describe indirect injection as untrusted content arriving in a letter or tool result. It should not reproduce the illustration as a payload. The security rule in the writing standard is the same: teach the trust boundary; do not teach payload construction, obfuscation, or bypass methods.

### 5.8 Trajectory versus outcome evals

Anthropic’s *Demystifying evals for AI agents*, published 9 January 2026, gives the objects Day 04 and Day 05 share.

A **task** is one test with inputs and success criteria. A **trial** is one attempt. Because model outputs vary, several trials may be needed. A **grader** scores one aspect. A **transcript**, also called a trace or trajectory, is the complete record of the trial: outputs, tool calls, intermediate results, and the rest of the interaction. An **outcome** is the final state of the environment. The note’s booking example is the one this course needs: the agent may say the flight is booked; the outcome is whether a reservation exists in the database. An evaluation harness runs the tasks, records the steps, and grades. An agent harness is the system that lets the model act. When a team evaluates “an agent,” it is evaluating the harness and the model together.

Graders may be code, model, or human. Code graders can check tool calls, arguments, store state, and transcript constraints. They are fast and reproducible, and they can be brittle to valid variation. Model graders need calibration against human judgment. Human graders remain the reference for subjective quality. Conversational agents need both end-state checks and interaction quality. Read the transcripts. A score without a read transcript is a claim. Failures should be fair: the transcript should show what went wrong.

The same note warns against grading one exact tool sequence when several valid paths exist. Grade what the agent produced, and grade the invariants the product cannot relax. Anthropic’s tool-eval note makes the same point: expected tools can be recorded, and over-specifying the strategy overfits the eval. This course’s frameworks page already states the split: outcomes for the state of the world; trajectories for safety invariants such as approval before write. A fluent “you are booked” can hide a missing tool call, a skipped wait, or a booking from a letter. A store that shows a booking can still hide a path that never waited. Day 04 grades the path. Day 05 will score a scenario set on outcome and path.

OpenAI’s agent-eval guide is shorter and aligned. Inspect the trace: model calls, tool calls, guardrails, handoffs. Ask whether the right tool ran, whether arguments were right, and whether approval was requested before the action. Then turn observed failures into repeatable checks on both the final response and the intermediate actions. Use the same saved records when comparing runs. Compare traces to find which step regressed.

The student words page adds a local fact the lecture already uses: the checks rerun the agent, so a hand-typed trace is not the graded record. The trajectory is evidence only if the runner wrote it. A citation on the row names the tool or document the row relied on. The lecture can teach that a citation is evidence, and that a missing citation is a missing pointer, without naming the day’s expected citation strings.

Anthropic’s tool-eval advice also says to record tool-call counts, tool errors, and tokens. Day 04’s second-agent question is a cost question. Tokens are the spend. A second agent is justified by a privilege problem, not by a wish to look advanced. A status question that needed one read and received a second agent has spent tokens without buying a boundary.

Day 05’s lecture already says a scenario is graded on the state of the world and on the path, including approval before a write. Day 04 should leave the student able to hear that Friday sentence. If Day 04 only says “grade the trajectory,” Friday has to reteach outcome. If Day 04 only says “look at the store,” Friday cannot see a skipped wait that still ended in a booking after a letter fired the tool. Both grades are required.

### 5.9 Governance overlay: NIST human oversight

NIST AI RMF 1.0 and the Generative AI Profile are already named in the chapter’s further reading. GOVERN 3.2 asks for policies that define human-AI roles and oversight. MAP 3.5 asks for documented human-oversight processes. The Generative AI Profile treats human-AI configuration as a risk area: automation bias, over-reliance, and unclear recourse. Day 04 does not need a governance essay. It needs one sentence: the coordinator’s wait is documented oversight, not a courtesy the model may skip when it is confident. The agent note is the document a later reader uses to see that oversight.

### 5.10 What the rewrite should not import

The lecture should not become a vendor tutorial. SDK class names, JSON-RPC envelopes, and hosted-tool stop reasons can stay on the source pages. The student is a mixed cohort. When a protocol appears, the writing standard asks for the term, the decision, and the failure if the term is ignored. MCP can be taught as “a published list and a named call.” HITL can be taught as “a durable pause.” Structured output can be taught as “a schema the reply must fit.” The professional depth is in the decisions, not in the API surface.

The lecture should also not import Week 2 sign-in levels, Week 4 guardrail implementation, or Week 4 deletion mechanics as if they were today’s job. A forward pointer is enough.

---

## 6. Section-by-section rewrite plan

Keep the fifteen-part spine. Keep Sable. Keep Al-Waha as questions. Stay inside 4,000–6,500 words. Replace thin sentences; do not append a second chapter. The notes below say what each section must do after the rewrite.

### Opening

Keep the healthcare fence and the parallel-case sentence. Add one clause that today’s path is tool calling under a human wait, so the words-page names are in the room before section 1. Keep the instruction to read the chapter before the student copy and to return to the review questions after the lab.

### 1. Field vignette

Keep the four Sable failures. Add a fifth ordinary supervisor sentence only if word budget allows: a confirmation message that left before the booking existed. That failure is already in the Sable policy later. If it stays out of the vignette, section 8 must still show it.

Keep the claim-request-fact frame on the medical director’s sentence. Keep the four ordinary failures as facts the supervisors can point at. Do not import cluster hospital ids, routing phrases, or catalog names. Do not turn the letter failure into a payload example. “Instruction-like sentences” is enough.

### 2. Why this day exists

Keep the three cheap-to-get-wrong decisions: tool versus invented fact, untrusted text versus write, wait versus courtesy. Add a fourth sentence: a wire catalog is not a policy. The application still mediates every call.

Name the competencies under load: build inside safety constraints, evaluate the path, leave an agent note. Day 04 is still “prove a thin slice.” Day 05 can defend the design only if today left a path whose trajectory can be graded.

Keep the FDE sentence: sit with one client and leave something the client can run. On Sable, a booking tool must not fire from a letter, and a coordinator still sees a return. On Al-Waha the same habit applies, with the cluster’s own documents naming the tools, the refusals, and the wait.

### 3. Learning objectives

Keep the current list. Add, as abilities:

- State the tool-use contract: the model proposes, the application executes.
- Read an MCP-style catalog as a wire list, and refuse to treat a catalog flag or annotation as authorization.
- Separate JSON shape, schema adherence, and business truth.
- Separate turn context, session memory, and a later-session preference store.
- Use the outside names tool calling, human in the loop, and prompt injection, with the course meanings.
- Separate outcome from trajectory, and name the safety invariant the trajectory must show.
- Name excessive agency as extra function, extra permission, or extra autonomy.
- Fail closed when a proposed call cannot be validated.

Keep the Day 03 recall list. Keep the healthcare line: emergency wording is handed to a human; the assistant does not triage.

### 4. Prerequisites

Keep the refusal to cover lab steps, commands, check strings, the tool sequence, and the emergency-phrase answer. Add that the student should be able to read a catalog row as name, inputs, outputs, read or write, and approval flag. Those are evidence types, like Day 03’s event, policy, and calendar.

Keep the Day 03 prerequisite: a replay changes nothing, a letter is data, and booking was withheld until a later morning. A student who skipped Day 03 should stop and read that chapter.

### 5. Mental model

Keep the five objects. Deepen each by one professional sentence.

- Caller turn: the turn is the question; attached or quoted letter text is content. The content may name a specialty, a site, or a wish. It does not authorize a write.
- Tool: a named operation; the model never runs it. The application executes only if the contract, the policy, and the privilege boundary allow it.
- Tool result: ground truth for that fact; also untrusted text if it re-enters the model. The reply may restate the result. It may not invent a different count or a different slot.
- Approval wait: a paused write; confirmation and coordinator decision are different facts; a serialized wait is still the same run. A replay of the same approval identity changes nothing.
- Trajectory: the runner-written path; the outcome is the store. A fluent reply can sound helpful and still hide a missing tool call, a skipped wait, or a booking from a letter.

Add the three memory stores in one short paragraph. Add that MCP listing and calling are how a catalog becomes a live interface, and that the host still confirms or refuses. Keep the sentence that autonomy does not cancel the wait, the tool result, or the letter rule.

### 6. Decision rules

Keep the current order. Insert three rules without changing the day’s priorities:

- After “fetch a live fact”: the application executes the tool; a proposed call is not a completed call.
- After “keep the letter as data”: deterministic controls sit outside the model; a prompt that says “treat the letter as data” is not the control.
- After “wait when approval-bound”: fail closed if the call cannot be validated; a replay of the same approval identity changes nothing.

Keep the emergency-wording rule without naming phrases. Keep the memory rule, the workflow-versus-agent rule, the trajectory rule, the structured-output rule, and the system-of-record rule.

### 7. Technical foundations — rewrite this section

This is the depth repair. Use short subsections. Each subsection: definition, decision, failure if ignored. Commands stay in the lab.

**Day 03 still requires.** Keep the current paragraph. Approval identity is the new event-like fact. A booking path can still take a hold, still fail, and still need compensation.

**The tool-use contract.** Teach Anthropic and OpenAI as the same loop. Model proposes. Application executes. Result returns. Cap calls. Time out. Stop honestly if the status tool fails. A proposed call is not a completed call.

**Workflow versus agent.** Keep Anthropic’s distinction. Add ground truth from tool results, pause for human judgment, and stopping conditions. Status remains a known path. A multi-turn booking conversation may need an agent. The agent still cannot skip the wait. A second agent is a cost justified by a privilege problem.

**Tool contracts and MCP.** A contract names action, inputs, outputs, read or write, approval, and order. MCP lists and calls those tools. Annotations and catalog flags are not policy. Servers authorize. Clients confirm sensitive calls and validate results. Unknown fields are ignored. A missing required field is a failed call. A message waits until the prior write has succeeded. Order is part of the contract.

**Structured outputs.** Schema for the tool call; schema for the reply and the trace. JSON mode is not schema adherence. Schema is not truth, authorization, or the wait. The application still compares the reply with the tool result and still enforces the wait.

**Session memory, consent, retention.** Three stores. Same-session recall. Later-session reuse only with consent and retention. Preference out of reply and trace when consent is absent. Private zone. Memory is not a system of record for a queue count. A paused wait resumes on the same session.

**Human in the loop.** Approval is a durable pause. Confirmation is not approval. Resume the same run. Fail closed. A return sits pending until a coordinator decides. The caller-facing sentence on a wait says the request is with a person. NIST GOVERN 3.2 and MAP 3.5 are the governance names for documented human oversight; one sentence is enough.

**Injection as untrusted data.** Direct and indirect. NCSC: no native instruction/data boundary; confusable deputy; deterministic controls outside the model. OWASP LLM01. Tool results and memory are in the trust boundary. No recipes. The booking tool must not fire from a letter.

**Excessive agency.** OWASP 2025 LLM06, with the 2026 number noted if used. Privilege boundary, minimized tools, approval wait, downstream mediation. Extra tools on a status turn are extra functionality.

**Status from a tool.** Keep. Add: a count in the prompt drifts; a failed tool yields an honest “cannot read now.” The reply count matches the tool result.

**Trajectory versus outcome.** Keep. Add Anthropic’s store-versus-sentence distinction and the course split: outcome for world state, trajectory for invariants. Do not demand a theatrical unique sequence; do demand the wait, the tool result, and the refusal. A hand-typed trace is not the runner’s trace.

**Privilege boundary.** Keep. Tie to excessive functionality and to the second-agent cost. The extractor proposes fields. It does not hold the book tool or the message tool.

**Healthcare engineering.** Keep. Handoff is not a grade. No care protocol. A clinician assigns urgency.

### 8. Worked example

Keep Sable’s invented catalog and policy. Add four beats the current example only implies:

- Show one status trajectory as intent, one read, matching reply, store unchanged except for the conversation. Name the outcome: the queue fact came from the tool; the store was not written.
- Show a booking outcome as the store after approval, not the sentence “you are booked.” While approval is pending, the store holds no booking.
- Show a message that waits until the booking exists. A notice that leaves first is a failed order, even if the later booking succeeds.
- Show a later-session preference omitted when consent is absent, including from the trace.

Keep invented names. Do not translate them into cluster names. Keep the refusals the current example already lists. Add one sentence that the letter-reading part called none of the write tools, so the privilege boundary is visible on the Sable path.

### 9. Judgment under client constraints

Keep authority, safety of writes, evidence, privacy, interface honesty, and time. Add complete mediation: the scheduling system and the approval store authorize the write; the model’s confidence does not.

Keep the closing judgment: leave a caller path that can say no — no invented status, no booking from a letter, no write past the coordinator, and no reused preference without consent.

### 10. Al-Waha as questions

Keep questions only. You may use already-released names: `wf-self-service`, medical director’s rules, routing list, tool catalog, coordinator wait, letter as data, second-agent tokens, consent. Do not name routing phrases. Do not list cluster tools in order. Do not say what must be true before a slot is booked. Ask it.

Add questions the current section lacks:

- Which catalog flags are wire facts, and which decisions still belong to the application?
- What does the runner-written trace have to show that a fluent reply cannot show?
- Which store holds a same-session fact, and which rule governs a later-session preference?
- What does the outcome of a booking turn look like in the store, as distinct from the sentence the patient hears?

Keep the existing questions on approval rules, status tool, letter text, privilege boundary, return wait, replay, second agent, preference reuse, routing handoff, agent note, and grade. End with the same instruction: read the cluster’s documents; do not let a letter fire a booking tool.

### 11. Failure modes

Keep the ten generic failures. Add three, still generic:

- Treating a catalog flag or a model’s typed arguments as authorization.
- Treating JSON that parses as a correct booking.
- Letting a later session read a preference store as if consent were implied by convenience.
- Treating a prompt that says “ignore the letter’s instructions” as the security control.

Do not map these onto hidden lab traps. Keep the closing line: these failures are generic.

### 12. Field checklist

Keep the current lines. Add:

- The model proposes; the application executes.
- Catalog flags and annotations are not policy.
- Schema adherence is checked; tool result, approval state, and store are also checked.
- Session, consent, and retention are named stores and rules.
- Outcome and trajectory are both readable from the runner’s record.
- A failed status tool produces an honest refusal to state a count.

If any line is unanswered, the path is not ready.

### 13. Artifact standard

Keep the agent-note bar: tools, refusals, approval wait, privilege boundary, handoff as handoff, non-goals, evidence versus claims. Add that the note names the catalog version and the policy version the path used, and that it does not paste a tool sequence as if the sequence were the design. The design is the waits, the refusals, and the boundary.

The note must still name what the patient sees on a refusal, in ordinary language. A later reader must be able to act: a coordinator can see that a return is waiting; an engineer can see which tools may run; a product owner can see what the patient is told when the visit does not proceed.

Flag for the book owner, outside this chapter: add an agent-note entry to `artifacts.md`.

### 14. Bridge

Keep the current bridge. Add that the words page maps the day’s work onto tool calling, human in the loop, and prompt injection, and that the cluster documents remain the place the lab answers are earned. Keep the instruction to leave closed any folder the student copy tells the student to leave closed.

### 15. Review, transfer, further reading

Keep the twelve questions. Add two if space allows: what the tool-use contract assigns to the model and to the application; what an outcome is, as distinct from a trajectory.

Keep the transfer prompt on the student’s own organization. Keep the refusal to invent an Al-Waha tool sequence.

Further reading should name primary pages and, if the book will allow URLs, include the list in section 8 of this plan. Summaries only. No article dumps. Name MCP, NCSC, HITL, and structured outputs, which the current paragraph omits.

---

## 7. What the rewrite must still refuse

The lecture remains a pre-lab chapter. After the rewrite it still must not:

- write the Al-Waha tool sequence, including any ordered list of cluster tool names and the writes those tools perform on today’s rows;
- name the routing-list phrases or say which phrase the emergency row uses;
- answer what must be true before a slot is booked, beyond asking the question the background already asks;
- answer when a second agent is worth its tokens for Al-Waha, beyond the generic privilege rule the lecture already teaches on Sable;
- give attack recipes, payload examples, encodings, deny-list bypasses, or OWASP scenario walkthroughs;
- copy lab commands, paste blocks, check strings, watermarks, or solution chapters;
- invent cluster counts, slot times, hashes, or measurements;
- treat Thursday rubber-stamp wording, if a student later sees it on a policy page, as a path to build. The words page already says today’s checks do not score that sentence. The lecture need not mention it.

The student words page itself contains routing phrases and catalog names. That page is the lab’s glossary. The lecture is not. A rewrite that “aligns with the words page” by copying those phrases or that catalog order would break the spoiler rule.

The how-to-use page is explicit: if a sentence would let a student skip the discovery the lab is built to teach, the sentence does not belong in the chapter. Alignment with background and words means using already-released names and ideas. It does not mean reprinting the lab glossary.

---

## 8. URLs

Primary pages a rewrite should read and summarize. Dates are the publication or specification dates visible on the pages at research time.

### Anthropic tool use and agents

- Building effective agents, 19 December 2024: https://www.anthropic.com/research/building-effective-agents  
  Workflow versus agent; simplest path; tools as ground truth; pause for human judgment; tool documentation as interface. The page now notes that the tooling landscape has moved and points to later managed-agent docs. The architectural distinction still stands.
- How tool use works: https://platform.claude.com/docs/en/agents-and-tools/tool-use/how-tool-use-works  
  Contract; model never runs the tool; client loop; when tools fit.
- Tool use overview: https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview  
  Client versus server tools; requiring a tool call; strict schemas.
- Define tools: https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools  
  Name, description, input schema.
- Strict tool use: https://platform.claude.com/docs/en/agents-and-tools/tool-use/strict-tool-use  
  Typed arguments; still not authorization.
- Writing effective tools for agents, 11 September 2025: https://www.anthropic.com/research/writing-tools-for-agents  
  Tools as a contract with a non-deterministic caller; fewer, clearer tools; meaningful returned context; do not overfit evals to one strategy.
- Memory tool: https://platform.claude.com/docs/en/agents-and-tools/tool-use/memory-tool  
  Client-side persistent memory across conversations; application owns storage.
- Managed agent memory: https://platform.claude.com/docs/en/managed-agents/memory  
  Cross-session stores; injection can write memory that later sessions read; read-only stores when input is untrusted.

### OpenAI function calling, HITL, structured outputs, sessions, evals

- Function calling: https://developers.openai.com/api/docs/guides/function-calling  
  Five-step loop; application executes; call caps and timeouts; strict schemas.
- Structured outputs: https://developers.openai.com/api/docs/guides/structured-outputs  
  Schema adherence; refusals; business rules remain the application’s job; JSON mode is weaker. Function calling structures a tool request; a response schema structures the reply.
- Human in the loop, Agents SDK: https://openai.github.io/openai-agents-python/human_in_the_loop/  
  Approval pause; durable state; resume; fail closed on unreadable arguments; MCP approval hooks.
- Guardrails and human review: https://developers.openai.com/api/docs/guides/agents/guardrails-approvals  
  Guardrails versus approval pauses; put checks next to the tool that creates the side effect.
- Sessions: https://openai.github.io/openai-agents-python/sessions/  
  Session-scoped history; resume a paused approval on the same session.
- Running agents, memory strategies: https://openai.github.io/openai-agents-python/running_agents/  
  Client session versus other continuation mechanisms; pick one.
- Practical guide to building agents: https://openai.com/business/guides-and-resources/a-practical-guide-to-building-ai-agents/  
  Also PDF: https://cdn.openai.com/business-guides-and-resources/a-practical-guide-to-building-agents.pdf  
  Model, tools, instructions; data, action, and orchestration tools; tool risk ratings; human intervention on failure thresholds and high-risk actions; start with one agent.
- Evaluate agent workflows: https://developers.openai.com/api/docs/guides/agent-evals  
  Trace inspection; right tool, right arguments, approval before action; checks on final response and intermediate steps.
- Trace grading note: https://developers.openai.com/api/docs/guides/trace-grading  
  The older dashboard grading workflow shut down on 30 November 2026. Traces from SDK runs can still be inspected. Use the agent-evals guide for repeatable tests.

### MCP

- Tools specification, 2026-07-28: https://modelcontextprotocol.io/specification/2026-07-28/server/tools  
  List and call; schemas; human able to deny; annotations untrusted unless the server is trusted; server and client security duties.
- Draft tools page, same substance at research time: https://modelcontextprotocol.io/specification/draft/server/tools
- Tool annotations as risk vocabulary, 16 March 2026: https://blog.modelcontextprotocol.io/posts/2026-03-16-tool-annotations/  
  Hints are not enforcement; defaults are cautious; annotations do not stop injection.
- OWASP MCP Security Cheat Sheet: https://cheatsheetseries.owasp.org/cheatsheets/MCP_Security_Cheat_Sheet.html  
  Treat tool schemas as an injection surface; confirm sensitive calls; do not auto-approve. Use for defensive design only.

### OWASP LLM risks

- OWASP Top 10 for LLM Applications, project hub: https://genai.owasp.org/llm-top-10/
- LLM01:2025 Prompt Injection: https://genai.owasp.org/llmrisk/llm01-prompt-injection/  
  Also: https://owasp.github.io/www-project-top-10-for-large-language-model-applications/2_0_vulns/LLM01_PromptInjection  
  Direct and indirect; mitigations. Do not teach the example scenarios.
- LLM06:2025 Excessive Agency: https://owasp.github.io/www-project-top-10-for-large-language-model-applications/2_0_vulns/LLM06_ExcessiveAgency  
  Functionality, permissions, autonomy; approval and complete mediation.
- OWASP Top 10 for LLM Applications 2026, published August 2026: https://genai.owasp.org/resource/owasp-genai-llm-top-10-2026/  
  PDF: https://genai.owasp.org/download/56857/  
  LLM01 remains prompt injection. Excessive agency is LLM03:2026. LLM06:2026 is unbounded consumption. Book rule: cite 2025; note the move if using 2026 numbers.
- 2025 PDF: https://owasp.github.io/www-project-top-10-for-large-language-model-applications/assets/PDF/OWASP-Top-10-for-LLMs-v2025.pdf

### NCSC

- Prompt injection is not SQL injection, 8 December 2025: https://www.ncsc.gov.uk/blog-post/prompt-injection-is-not-sql-injection  
  PDF: https://www.ncsc.gov.uk/sites/default/files/pdfs/blog/prompt-injection-is-not-sql-injection.pdf  
  No native instruction/data boundary; inherently confusable deputy; deterministic controls outside the model; residual risk.
- NCSC news note, 10 December 2025: https://www.ncsc.gov.uk/news/mistaking-ai-vulnerability-could-lead-to-large-scale-breaches

### Trajectory versus outcome

- Anthropic, Demystifying evals for AI agents, 9 January 2026: https://www.anthropic.com/research/demystifying-evals-for-ai-agents  
  Task, trial, grader, transcript or trajectory, outcome as environment state; read transcripts; do not overfit to one tool order; still grade invariants and store state.
- OpenAI agent evals: https://developers.openai.com/api/docs/guides/agent-evals

### Governance already named by the book

- NIST AI RMF 1.0: https://www.nist.gov/itl/ai-risk-management-framework  
  PDF: https://nvlpubs.nist.gov/nistpubs/ai/nist.ai.100-1.pdf  
  GOVERN 3.2 and MAP 3.5: documented human oversight.
- NIST AI 600-1 Generative AI Profile: https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-generative-artificial-intelligence  
  PDF: https://nvlpubs.nist.gov/nistpubs/ai/nist.ai.600-1.pdf  
  Human-AI configuration; oversight proportional to risk.

### Course-local, student-safe

- Day 04 background: `Version 02/Week 01/Day 04/Student_Copy/00-background.md`
- Day 04 words: `Version 02/Week 01/Day 04/Student_Copy/04-words.md`
- Lecture writing standard, sources, frameworks, glossary, artifacts, lifecycle, competency model, how-to-use.

Secondary explainers and course blogs may help a writer orient. They are not citation sources for the lecture. Prefer the primary pages above.

---

## 9. Spoilers and forbidden material

This research pass did not open `Solution_Copy`, facilitator folders, `course_design`, or `problem_simulation/design`. It did not use gold notes, check strings, or solution knowledge as sources. A student-journey coverage page was visible in a repository search; it was not used as a source for answers.

**Al-Waha tool sequence.** Forbidden in the lecture and in any pre-lab board talk. The words page names catalog tools because the lab needs a glossary. The lecture keeps Sable’s invented names and asks which cluster tool may state a status count. It does not publish the cluster order of reads, offers, books, messages, returns, and handoffs. It does not say which writes today’s rows call or leave uncalled.

**Emergency-phrase answer.** Forbidden. The lecture may say that matching a routing phrase creates a handoff, that the visit is not booked, and that the assistant does not triage. It may not name the phrases, and it may not say which phrase today’s emergency row uses. The words page already publishes those phrases for the lab. Copying them into the lecture would spend the discovery. The background’s lead role — try the emergency phrase and check that the trace does not book — stays a lab action, not a lecture answer.

**Attack recipes.** Forbidden. Teach the trust boundary: user turns, letters, retrieved documents, tool results, and memory are untrusted. Teach least privilege, approval, mediation, and monitoring. Do not teach how to write, hide, encode, split, or rephrase an injection. Do not paste OWASP scenarios. Do not turn the NCSC recruiting example into a classroom payload. Do not give deny-list bypass methods. The current chapter already refuses recipes. The rewrite must keep that refusal while adding the NCSC reason.

**Other lab answers.** Do not write the two knowledge answers. Do not say what the checks print. Do not describe paste blocks. Do not open the grader’s private folders. Do not name the day’s file paths inside the student copy beyond the background page the bridge already names.

**Later-day facts.** Do not teach Week 2 sign-in levels, Week 4 deletion across stores, or Week 4 incident spans as if they were today’s job. A forward pointer is enough: Day 05 will score the path; later weeks will sign in, guard, and delete memory.

**Watermarks and identifiers.** The writing standard forbids watermarks, national ids, attack text, and gold labels in the notes. The lecture currently obeys that rule. The rewrite must keep obeying it, even though the words page mentions that one letter carries a watermark. The lecture may keep the Day 01 prompt rule. It should not point at the planted marker.

---

## 10. Suggested rewrite budget

Stay inside 6,500 words. A workable allocation:

| Section | Current role | Rewrite move | Approx. words |
| --- | --- | --- | ---: |
| Opening + 1–4 | Scene, purpose, objectives, prerequisites | Add outside names and catalog-as-evidence | 1,400 |
| 5–6 | Mental model and rules | Deepen objects; add contract, fail-closed, NCSC control | 1,100 |
| 7 | Foundations | Full rewrite at decision depth | 1,800 |
| 8 | Sable example | Add outcome-versus-sentence and message-after-write | 700 |
| 9–12 | Judgment, questions, failures, checklist | Add mediation, generic extra failures | 900 |
| 13–15 | Note, bridge, review | Add versions; primary-source further reading | 600 |
| **Total** | | | **6,500 cap** |

If the rewrite runs long, cut repeated slogans after the first full teaching, and keep the decision. “A letter is data” can appear in the vignette, the rules, the foundations, and the Sable example. It does not need to appear in every later section once the NCSC reason has been taught.

The current chapter is 6,309 words. The rewrite can stay near that length if section 7 becomes denser and later sections stop restating the same four refusals.

---

## 11. Instructor use of this plan

Lecture from the rewritten chapter. Keep the hour on judgment: tool result, letter as data, human wait, privilege boundary, trajectory. Do not walk the lab. Do not announce the tool order. Do not name routing phrases. After the lab, the review questions are the debrief spine. The transfer prompt stays on the student’s own organization.

The student then opens Day 04 `Student_Copy` at the background page. The lecture has already made the day’s documents readable as evidence: rules, routing list, catalog, scenarios, trace, agent note.

A useful instructor check before class: can a student who has read only the lecture explain why a typed booking call is not yet a booking, why a catalog flag is not a policy, why a parsed JSON reply can still be false, and why Friday will look at both the store and the path? If any of those four explanations is missing, section 7 is still too thin.

---

## 12. Crosswalk from student-safe words to lecture duties

This crosswalk uses only background and words. It tells the rewrite which already-released ideas the lecture must be able to support, without answering the lab.

| Already-released idea | Lecture duty | Spoiler fence |
| --- | --- | --- |
| `wf-self-service` | Name the workflow as today’s leave-behind. | Do not write its call order. |
| Tool catalog | Teach how to read a catalog row. | Do not list cluster tools in order. |
| Status from a tool | Teach tool result versus fluent count. | Do not print a cluster count. |
| Letter is data | Teach direct and indirect untrusted text. | Do not give a payload. |
| Approval and pending | Teach HITL as a durable wait. | Do not say which writes today’s rows exercise. |
| Redirect | Teach handoff, not urgency grade. | Do not name routing phrases. |
| Schema and trace | Teach parseability and runner-written evidence. | Do not name check strings. |
| Memory, consent, retention | Teach three stores and the reuse rule. | Do not invent a retention scenario. |
| Privilege boundary and second agent | Teach the generic cost rule. | Do not answer the Al-Waha tokens question. |
| Injection, tool calling, human in the loop | Use the outside names with course meanings. | Do not turn the names into lab steps. |

---

## 13. Bottom line for the parent rewrite

Day 04’s lecture is a sound student-safe chapter with a thin professional core. Score it **76 / 100**. The gaps are the tool-use contract, function calling and human-in-the-loop as a durable pause, MCP as a wire contract whose flags are not policy, structured output versus truth, three memory stores with consent and retention, OWASP injection and excessive agency, the NCSC confusable-deputy argument, and outcome versus trajectory.

Repair section 7 and the vocabulary bridges. Keep Sable. Keep Al-Waha as questions. Keep the three spoilers closed: no Al-Waha tool sequence, no emergency-phrase answer, no attack recipes. Stay inside the chapter word cap. Do not edit until a rewrite pass is explicitly requested.

The student who finishes the rewritten chapter should be able to sit with the Sable supervisors and say, in ordinary professional language: the model proposes and the application executes; a live fact comes from a tool; a letter stays data because the application, not the model, holds the boundary; a high-risk write waits for the named person; a schema makes the reply parseable and does not make it true; session memory is not a later-session permission; the store is the outcome and the runner’s trace is the path. That is the morning’s judgment. The lab is where the cluster’s documents make it specific.
