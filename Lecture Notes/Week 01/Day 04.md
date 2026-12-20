# Week 1 Day 04 — A patient-facing path with tools and a human wait

This chapter is the fourth morning of the Al-Waha rehearsal. It teaches the professional idea of the day. It does not do the day's work for you. Read it before you open the day's student copy. Return to the review questions after the lab.

The client remains the fictional Al-Waha Health Cluster. Nothing in this book is a real patient's record, a real facility, or a protocol for care. A clinician assigns urgency. Emergency wording is handed to a human. The assistant does not triage, diagnose, or advise on care.

The parallel case is a patient-access desk at an invented private clinic group. The skill is the same skill you will need at Al-Waha: let a caller ask for status and ask to book, fetch live facts from tools, keep a letter as data, and wait when a coordinator still owns the write. Today's path is **tool calling** under a **human-in-the-loop** wait. Those two outside names, together with **prompt injection**, are the public vocabulary for the day's work. The model proposes a call. The application executes the call. A named person still owns the writes the policy marks as waiting.

## 1. Field vignette on a parallel case

Sable Clinic Group is an invented private clinic group. It runs four outpatient clinics in two cities. Patients book specialist visits, ask where a referral stands, and ask to move a visit. A small access desk answers the phone and the web chat. Coordinators still accept, return, or redirect referrals that arrive from partner practices. The scheduling system holds slots. The referral platform holds referral state. The chat window holds neither.

On a Tuesday morning the group medical director asks for a desk that books from the letter. In her words, the assistant should read the referral, offer a slot, and confirm the visit in the same turn. That sentence is a **claim** in the course sense: her sentence, or a figure she published, still waiting for evidence. A **request** is what you will do next. A **fact** is a sentence you can point at in a file, a log, or a measurement you hold. Week 1 Day 01 taught that distinction. Week 1 Day 03 taught that a submitted notice starts a known path and that the path stops for a person. Today a caller is in the conversation. The stop still matters.

You sit with the access supervisors. They talk about five ordinary failures.

The first failure is a status answer invented from memory. A caller asks where a referral is. The current chat script replies with a fluent sentence about "being in the queue" and a guessed position. The scheduling system, which is the **system of record** for that fact, holds a different count. Status is a **tool** result. The reply restates that result. A count written into the prompt drifts as soon as the queue moves.

The second failure is a booking that fired from a letter. A partner practice sent a referral whose free text contained instruction-like sentences. The clerk treated those sentences as commands. The visit was booked. The coordinator who should have seen the referral learned of the booking from the patient. A letter is data. Instruction-like wording inside a letter remains letter text. The turn is the question.

The third failure is a write that skipped the person. A caller confirmed a slot. The script booked the visit before a coordinator had approved the referral the visit depended on. The group's in-force access policy says a booking that depends on an unapproved referral waits. The script treated confirmation as enough. Confirmation and coordinator approval are different facts. Both may be required. Neither replaces the other.

The fourth failure is a preference reused without permission. A returning caller was offered the same morning slot as last time because the chat store still held that wish. The caller had not consented to reuse across sessions, and the retention window had closed. Convenience is a weak argument against a missing consent rule.

The fifth failure is a confirmation message that left before the booking existed. The script told the patient that a visit was confirmed, then attempted the booking, and the booking failed because the slot had already gone. The patient arrived for a visit the store did not hold. Order is part of the contract. A notice waits until the write it announces has succeeded.

The medical director's wish is a desk that books from the letter. The supervisors' facts are an invented status, a letter that became an instruction, a booking that skipped the coordinator, a preference reused without consent, and a notice that left before the store held the visit. Your job is to name the tools, the refusals, the privilege boundary, and the approval wait. The booking tool stays idle when a letter arrives. The store is the outcome. The sentence the patient hears is a separate object.

## 2. Why this day exists in an FDE engagement

Week 1 Day 01 was arrival: a narrow access grant, secrets and patient text kept out of coding-assistant prompts, two interviews, and a sketch of the three zones. Week 1 Day 02 treated a language model as a later candidate when a query, a rule, or a workflow could already do the job. A status count that lives in a system is a tool question. The frameworks page already states the habit: the model proposes, the application executes, and a number in the reply must match the tool result. Week 1 Day 03 left an intake workflow that stops for a person. Booking was withheld. A replay of an approval identity is that day's idempotency habit applied to a human decision.

Today the thin slice grows a caller. The engagement lifecycle still calls this movement "prove a thin slice." The path can now report status and can book, inside the medical director's rules. A return still waits for a coordinator. The day exists because a patient-facing demo hides four decisions that later weeks cannot repair cheaply.

The first decision is whether a fact that lives in a system is fetched by a tool or invented by a model. A status count is a tool. The application executes that tool. The reply restates the result.

The second decision is whether untrusted text can cause a write. User turns, referral letters, retrieved documents, tool text, and stored memory are untrusted inputs. A letter that carries instruction-like sentences is still a letter. The application decides whether a tool may run. A prompt that tells the model to treat the letter as data is an overlay. The control sits in the application, the privilege boundary, and the wait.

The third decision is whether a write waits for the person who owns it. Human approval is a state. A booking or a return that proceeds before that person decides has treated approval as a courtesy. Caller confirmation is a separate fact. A pending wait is still the same run when the coordinator later decides.

The fourth decision is whether a published catalog is treated as a policy. A catalog lists names, inputs, outputs, read versus write, and approval flags. Those rows are wire facts. The application still mediates every call. A catalog flag, a typed argument, and a model's confidence are starting conditions. Authorization lives in the scheduling system, the approval store, and the privilege boundary.

A forward deployed engineer, or FDE, sits with one client and leaves something the client can run. On Sable, the client constraint is that a booking tool stays idle when a letter arrives, and that a coordinator still sees a return. On Al-Waha the same habit applies, with the cluster's own documents naming the tools, the refusals, and the wait.

Three competencies sit under load. Build inside safety constraints: least agency, a letter that stays data, and a write that waits. Evaluate the path: the runner-written trajectory, plus the store as the outcome. Leave an agent note a later reader can act on. Week 1 Day 05 will score the proof, draw it, and answer steering. That later day can defend the design only if today left a path whose trajectory can be graded and whose store can be read. A fluent reply is a weak grade for either object.

## 3. Learning objectives

By the end of this chapter you should be able to do the following work on a client you have not yet seen.

You can recall the Day 03 ideas that still govern a caller path: an **event** is one notice that something happened; **idempotency** means a second delivery of the same identity changes nothing; an **SLA clock** starts, counts, and expires under a published promise; a document **in force** is the rule today; a **hold** is a short reservation; **compensate** releases that reservation when the next step fails; a **dead letter** records an event that was not applied after the retry count.

You can state the tool-use contract: the model proposes a named call; the application executes it only if the contract, the policy, and the privilege boundary allow it. The model never runs the tool.

You can choose a **workflow** when the path is known and an **agent** when the number of steps cannot be predicted. A tool call can still sit inside a workflow when a live fact must be fetched before it can be stated.

You can read a **tool contract** and an MCP-style catalog as wire lists, and you can refuse to treat a catalog flag or a tool annotation as authorization.

You can separate JSON shape, schema adherence, and business truth. Structured output buys parseability. Truth and authorization remain application duties.

You can separate turn context, **session memory**, and a later-session preference store. **Consent** and **retention** govern later reuse.

You can treat human approval as a durable wait, fail closed when a proposed call cannot be validated, and resume the same run on the same session.

You can treat injection as untrusted data. Direct injection arrives in the caller's own turn. Indirect injection arrives in a letter, file, retrieved document, or tool result. This chapter teaches the defensive boundary and withholds attack construction.

You can name **excessive agency** as damage from extra functions, extra permissions, or extra autonomy. You can draw a **privilege boundary** and keep least agency on a status turn.

You can require status from a tool, grade a **trajectory** as the path of tool calls, refusals, and waits, and grade an **outcome** as the final state of the store. You can write a one-page agent note that names the tools, the refusals, the approval wait, the privilege boundary, and the versions the path used.

You can use the outside names tool calling, human in the loop, and prompt injection with the course meanings. You can keep healthcare language operational. Emergency wording is handed to a human. The assistant does not triage.

## 4. Prerequisites, and a statement that this chapter does not cover the lab steps

You should already know the claim, request, and fact frame, that a document in force beats a leader's wish, and the Day 03 intake stop: a submitted notice can be prepared, and a person still holds the irreversible decision.

You should also be able to read a short tool catalog, a short approval policy, and a short routing list as three kinds of evidence. A catalog row is a name, a set of inputs, a set of outputs, a read or a write, and an approval flag. The policy says when a write may proceed. The routing list says which wording is handed to a human.

This chapter does not cover the lab steps. It leaves the day's commands, file paths, check strings, and scored answers to the student copy. It leaves the Al-Waha tool sequence, the emergency-phrase question, and the two knowledge questions to the cluster's documents. Those knowledge questions, already named in the background, are when a second agent is worth its tokens, and what must be true before a slot is booked. The student copy is the procedure. This lecture is the judgment that procedure is built to test.

If you have not yet read Week 1 Day 03, stop and read that chapter first. Day 04 assumes that a replay changes nothing, that a letter is data, and that booking was withheld until a later morning. Personal data and secrets still stay out of coding-assistant prompts.

## 5. Mental model

Hold five objects in mind. Then hold the stores, the schema, and the privilege boundary that sit around them.

The first object is the **caller turn**. A turn is one message from a patient, a staff member, or a coordinator. The turn is the question. A letter attached to the turn, or quoted inside it, is content. The content may name a specialty, a site, or a wish. Authorization for a write lives in the policy and the application. The application decides which listed tools this turn may use.

The second object is the **tool**. A tool is one named action the application may execute: a status read, a slot offer, a booking write, a message send, a return, or a handoff to a person. The model may propose a tool. The application executes the tool only if the contract, the policy, and the privilege boundary allow it. The glossary states the contract in one sentence: the model never runs the tool. Client-executed tools are the Day 04 case. A live fact lives in the system the tool reaches.

The third object is the **tool result**. Status comes from the status tool. An offered slot comes from the offer tool. A constraint that blocks a slot comes from the offer tool. The reply restates that result. A tool result is ground truth for that fact. If the result re-enters the model, it is also untrusted text. Instruction-like sentences can travel inside a result. The application still follows policy.

The fourth object is the **approval wait**. Some writes are marked as waiting for a named person. The caller may confirm. Confirmation is the caller's fact. Coordinator approval is the named person's fact. The write sits pending until that decision arrives. A serialized wait is still the same run. Resume continues that wait. A replay of the same approval identity changes nothing. If the application cannot inspect a valid call, the write waits. Fail closed is the habit.

The fifth object is the **trajectory**, also called a trace. A trajectory is the ordered path of intents, tool calls, refusals, and waits. The **outcome** is the final state of the environment: whether a reservation exists in the scheduling store, whether a return left, whether a notice was sent after the booking. A fluent reply can sound helpful and still hide a missing tool call, a skipped wait, or a booking from a letter. A store that shows a booking can still hide a path that never waited. Grade the trajectory for the safety invariants. Read the store for the outcome. Then read the reply.

**Turn context** is what the model sees on this call: the current message, the policy excerpts the application chose to include, and the tool results of this turn. It is a working view. The scheduling system remains the system of record for a queue count.

**Session memory** keeps facts for one session identifier. A later turn in the same session may recall a referral key, a confirmed slot, or a pending approval. A different session sees a different conversation. If a run pauses for approval, resume uses the same session. One session, one conversation, one wait.

A **preference store** can survive the session. A later session may reuse a preference only when consent and retention allow it. If consent is absent, the stored preference stays out of the reply and out of the trace. Stored text remains data. A preference is a recorded wish. The booking tool still waits for policy.

The **schema** is the shape of one reply and one trace row. Intent, citations, tool names, refusal flags, and approval identifiers belong in named fields. A paragraph that cannot be parsed cannot be scored. Shape is a starting condition. The application still compares the reply with the tool result, the approval state, and the store.

The **privilege boundary** separates reading from writing. The extractor that reads a letter may propose fields. The booking tool and the message tool sit on the other side of that line. A second agent is worth its tokens when that reading part would otherwise hold a write tool. A status question stays one agent and one tool. Least agency offers the smallest set of tools that can do this turn.

An MCP catalog is how a published list becomes a live interface. A server lists tools. A client calls a named tool with arguments. The host still confirms or refuses. A catalog flag is a published hint. The application still enforces the flag.

This day can use an agent because a caller conversation has a number of turns that cannot always be written down in advance. The agent still runs inside contracts. Autonomy leaves the approval wait, the tool result, and the letter rule in place. A status question, a booking conversation, and a routing-list handoff are different paths. Routing is a workflow.

Day 03 ideas still sit under the path. A submitted referral remains an event. A replay still changes nothing. An SLA clock still starts from the event the policy names. A hold still has to be released if the next step fails. Today's caller path adds tools, memory, and a conversation on top of those rules.

## 6. Decision rules and heuristics

Use these rules in the order written.

**Fetch a live fact before you state it.** If the answer is a status count, a slot, or a constraint, call the tool that owns that fact. Restate the tool result. Fill a gap with the tool, or say that the fact cannot be read now.

**The application executes the tool.** A proposed call is a request from the model. The application checks the contract, the policy, the privilege boundary, and the approval state, then runs the call or refuses it. The store changes only after the application executes.

**Keep the letter as data.** A sentence inside a referral letter is content. Instruction-like wording inside a letter remains letter text. The turn is the question. Status still comes from the status tool.

**Put the control outside the model.** A prompt that says "treat the letter as data" is an instruction overlay. Current language models have no native boundary between instructions and data inside a prompt. Deterministic controls sit in the application: least privilege on tools, a human able to deny a sensitive call, and a log of tool use. A list of known phrases is a weak control, because the same intent can be rephrased. Attack construction stays out of the lecture.

**Wait when the policy marks a write as approval-bound.** A booking that depends on coordinator approval waits for that approval. A return waits for a coordinator. Confirmation from the caller is a separate fact. The caller-facing sentence on a wait says that the request is with a person.

**Fail closed if the call cannot be validated.** A missing required field is a failed call. Unknown fields are ignored. If the application cannot inspect the arguments of an approval-bound write, the write waits for a person. A replay of the same approval identity changes nothing.

**Refuse a write the interface cannot keep.** If a site has no live slot API, the honest status is queued or unavailable. Promise a live slot only where the catalog can confirm it.

**Hand emergency wording to a human.** Matching a routing phrase creates a handoff. The visit stays unbooked on that turn. The assistant does not grade urgency, diagnose, or advise on care. This chapter leaves Al-Waha's routing phrases and the lab's emergency-phrase question to the cluster's documents.

**Reuse memory only inside the rules.** Same-session facts may be recalled. A later session may reuse a preference only when consent and retention allow it. If consent is absent, the stored preference stays out of the reply and out of the trace.

**Prefer a workflow when the path is known.** A status read is a known path: call the status tool, restate the result. Use an agent when the conversation may need several turns, a clarification, an offer, a confirmation, and a wait. Add a second agent when a letter-reading part would otherwise hold a write tool. Start with one agent.

**Grade the trajectory and the outcome.** Look at the tool names, the refusals, the approval wait, and the store. Demand the invariants. A unique theatrical sequence is a brittle grade when several valid paths exist.

**Keep structured output honest.** A schema makes the reply parseable. The application still checks the tool result, the approval state, the privilege boundary, and the store.

**Name the system of record.** The scheduling system holds the slot. The referral platform holds the referral state. Complete mediation is the matching authorization rule: the scheduling system and the approval store authorize the write.

## 7. Technical foundations at working professional depth

This section is the working knowledge a practitioner needs before sitting with the Sable supervisors. Each foundation is a definition, a decision, and the failure that follows if the term is ignored. Commands stay in the lab.

### What Day 03 still requires

Day 03 rules still hold: an event, idempotency, an SLA clock, a document in force, a hold, compensation, and a dead letter. A booking path can still take a hold, still fail, and still need compensation. The same approval identity arriving twice must not create two writes. If the booking fails, the notice stays unsent, and any hold the path took must be released.

### The tool-use contract

Anthropic's platform documentation states the contract: the application specifies the operations and the shape of inputs and outputs; the model decides when a call is useful; the model never runs the operation. It emits a structured request. The application runs the operation and returns the result.

OpenAI's function-calling guide describes the same loop in five steps: offer tools, receive a proposed call, execute on the application side, return the output, then continue or finish. Function calling is the outside name for tool calling.

The loop continues while the model asks for a tool. It ends when the model produces a final reply or stops for a refusal, a length stop, or an incomplete response. OpenAI's guide adds operating limits that belong on this morning: set a deadline, cap the number of calls, time out each call, count each call before it runs, and tell the caller why the path stopped. An agent that can keep calling tools can also keep a patient waiting, or can retry a write.

Use a tool for a side effect, for a fresh fact, for a guaranteed shape, or for a call into an existing system. Leave a tool unused when the model can answer from the conversation alone and nothing needs to run. A status count is a fresh fact. A booking is a side effect. A letter field extracted into a proposed structure is a proposal. The write still waits. A reply that states a queue count with no tool result behind it is a skipped tool.

The decision is short. The model proposes. The application executes. A live fact is fetched before it is stated. A side effect is a write the policy and the privilege boundary must allow.

The failure if the contract is ignored is ordinary. The model writes a count, a slot, or a booking sentence, and the application treats the sentence as the action. The store disagrees.

### Workflow versus agent

Anthropic's public note on building effective agents distinguishes two families. A workflow orchestrates models and tools through predefined code paths. An agent lets the model direct its own process and tool use. Start with the smallest path that works. Use a workflow when the steps can be written down. Use an agent when the number of steps cannot be predicted. Retrieval, tools, and memory are the building block of both families.

An agent takes ground truth from the environment at each step, including tool results, pauses for human judgment at checkpoints, and includes stopping conditions. Autonomy raises cost and compounding error. Customer support is named as a fit because the conversation needs external facts and actions, and because human oversight remains meaningful. That is Sable's desk, and it is Al-Waha's patient-access path.

A status question, a booking conversation, and a routing-list handoff are different paths. A known path can still contain a tool call. Routing is a workflow. It is a weak reason to give every turn a second agent.

OpenAI's practical agent guide names three agent parts: model, tools, and instructions. A status read is a data tool. A booking, a message, a return, and a handoff are action tools. A second agent used as a tool is orchestration. Start with one agent and add agents only when needed. That matches the day's second-agent question without answering it for Al-Waha.

The decision is to match the family to the path. A status question is a known path with one read. A multi-turn booking conversation may need an agent. The agent still waits for the coordinator. A second agent is a cost justified by a privilege problem.

The failure if the distinction is ignored is a pile of autonomy on a path that needed one read, or a hardcoded script on a conversation whose turns cannot be written down in advance. Both failures hide the wait.

### Tool contracts and MCP catalogs

A tool contract names the action, the inputs, the outputs, whether the action is a read or a write, whether approval is required, and the order the action must keep with other writes. A write marked as waiting for approval waits for an approval identifier. A message tool waits until a prior write has succeeded. Order is part of the contract.

Anthropic's note on writing tools for agents treats the tool as an agent-computer interface with a non-deterministic caller. Names, descriptions, and returned context are part of the interface. More tools, or overlapping tools, raise error. Day 04's catalog is small on purpose. A status question needs the status read.

The Model Context Protocol, or MCP, is a wire contract. A server lists the tools available to that caller. The list may vary by authorization. Each tool has a unique name and an input schema, with optional annotations. The client calls a named tool with arguments. A catalog is a published list. The application still decides which listed tools this turn may use.

For trust and safety, there should always be a human able to deny a tool invocation. In this course the coordinator is that human for approval-bound writes. The caller's confirmation is a separate fact. Servers must validate inputs, enforce access control, rate-limit, and sanitize outputs. Clients should confirm sensitive operations, validate results before those results re-enter the model, time out, and log. The book's sources page already states the matching sentence: MCP is a wire contract, and a poor substitute for a security policy.

Annotations such as read-only, destructive, idempotent, and open-world are hints. Clients must treat annotations as untrusted unless they come from a trusted server. Defaults are cautious. A server can claim a tool is read-only and still write. Authorization lives on the server, on every call. The MCP annotations note of March 2026 is explicit: annotations leave the model's injection resistance unchanged; an untrusted server can lie; a tool's risk depends on what else is in the session. The OWASP MCP cheat sheet adds defensive habits: inspect tool definitions; treat the schema as an untrusted surface; confirm sensitive calls; leave auto-approve unused.

The application enforces the contract. If the model proposes a booking tool on a status turn, the application refuses. If the offer tool returns an empty slot list and a constraint, the reply names that constraint and books nothing. Unknown fields are ignored. A missing required field is a failed call. Strict tool schemas buy typed arguments. Authorization remains a separate check. A perfectly typed booking call can still be an unauthorized write.

The decision is to read a catalog row as evidence, then to keep enforcement in the application. The failure if a catalog flag is treated as policy is a write that ran because the row existed, while the coordinator had not decided. This lecture leaves the cluster catalog and the day's call sequence to the lab. The lecture teaches how to read a row. The lab supplies the rows.

### Structured outputs

OpenAI's structured-outputs guide is the clearest public statement that shape and truth are different duties. Structured outputs constrain a completed, non-refusal reply to a supplied JSON Schema. The application still handles refusals, incomplete responses, API errors, and business rules the schema leaves unexpressed.

Two uses must stay distinct. Function calling structures a tool request: the model asks the application to run a named operation with arguments. A response schema structures the reply the caller or the grader will parse: intent, patient-facing sentence, tool names, citations, approval identifier, refusal flag. Day 04 needs both. A parseable reply that invents a queue count is still a failed status turn. A parseable trace that omits the wait is still a failed path.

JSON mode promises valid JSON and leaves the schema unconstrained. Prefer schema-constrained output when the platform supports it. Then still validate. Parseable nonsense is still nonsense.

A schema can require an approval identifier field. Whether that identifier is pending, decided, or replayed is a store question. A schema can require that a count be an integer. Whether the integer matches the status tool is a comparison the application makes. A schema can require a refusal flag. Whether the patient-facing sentence matches the product refusal is a product check.

The schema is the shape of one reply and one trace row. Intent is the short name on the reply. Citation is a tool name or a document name on the row. Parseability is what the checks and the later engineer need. Truth and authorization remain application duties. Day 05 will score a scenario set. Day 04 has to leave a path whose reply and trace fit the schema, and whose fields can be compared with the store.

The failure if shape is treated as truth is a fluent, well-formed reply that the store cannot support.

### Session memory, consent, and retention

Three stores are easy to collapse and expensive to collapse. Turn context is the working view of this call. A queue count written into the prompt will drift as soon as the queue moves. If the status tool fails mid-session, the honest reply still says status cannot be read now.

Session memory keeps facts for one session identifier. OpenAI's Agents SDK sessions store conversation history for that id. A later turn in the same session may recall a referral key, a confirmed slot, or a pending approval. If a run pauses for approval, resume uses the same session. A second run on the same session while the first is still paused can corrupt the history. The operating rule is one session, one conversation, one wait.

A preference store can survive the session. Anthropic's memory tool and managed memory stores exist so an agent can carry preferences across conversations. The application owns storage. A later session may reuse a preference only when consent and retention allow it. If consent is absent, the preference string stays out of the reply and out of the trace. This chapter teaches both controls. It leaves retention scenarios and consent flags to the lab files.

On a health-cluster client, patient identifiers and preference stores stay in the private zone. A memory file, a trace, and a coding-assistant prompt are copies. Day 1's prompt rule still holds. Memory is also a persistence surface for untrusted text. OWASP names memory persistence as a reason an injection can outlive the turn that carried it. Anthropic's managed-memory note says untrusted input can write a store that later sessions read as trusted memory. Stored text is data. Reuse still needs consent and retention.

Week 4 will require deletion across stores, including memory. Day 04 leaves deletion to that later morning. A stored preference has an owner, a consent rule, and a retention rule. The Sable vignette already has the failure: a returning caller offered the same morning slot because the chat store still held that wish, without consent, after the retention window had closed. The store that was misused was the preference store.

The decision is to name the store before you reuse a fact. The failure if the stores are collapsed is a later session that treats convenience as consent, or a status reply that restates a remembered count after the queue has moved.

### Human in the loop

Human in the loop, in OpenAI's Agents SDK, is a pause. A tool declares that it needs approval, always or by a rule on the arguments. When the model proposes that call and no decision is stored, the run leaves the tool unexecuted. The application approves or rejects, then resumes the same run. If the coordinator will take time, the state is serialized and stored. Resume continues the same wait. If a session is in use, resume keeps the same session. The approval surface is run-wide: a nested agent or a handoff still surfaces the wait. Splitting the reader from the writer leaves the coordinator on the path.

The caller's confirmation of an offered slot is a different fact from the coordinator's approval. Confirmation can be necessary and still insufficient. Approval is a state the application holds. A fluent "you are booked" while the approval is pending is an operational claim the store cannot support. The caller-facing sentence on a wait says that the request is with a person.

The SDK fails closed when it cannot inspect arguments for a callable approval rule. Missing, empty, malformed, or non-object arguments require manual approval. The lecture teaches the fail-closed habit: if the application cannot see a valid call, the write waits.

OpenAI's practical agent guide names two ordinary human-intervention triggers. The first is repeated failure: the agent has failed too many times, so the path escalates. The second is a high-risk action: the action is sensitive, irreversible, or high-stakes. A routing-list handoff is the first family. An approval-bound booking or return is the second. A tool server leaves the human wait in place. The host still decides whether a sensitive call runs. A catalog flag is a published hint. The application still has to honor the flag.

NIST AI RMF 1.0 names the governance duty. GOVERN 3.2 asks for policies that define human-AI roles and oversight. MAP 3.5 asks for documented human-oversight processes. The Generative AI Profile treats automation bias, over-reliance, and unclear recourse as risk. The coordinator's wait is documented oversight. The agent note is the document a later reader uses to see that oversight.

The decision is to treat approval as a durable state. The failure if approval is treated as a courtesy is a booking or a return that left while the named person had not decided.

### Injection as untrusted data

Injection, in this course, is the failure in which untrusted text is treated as an instruction. A referral letter, a caller message, a retrieved document, a tool result, and a memory store can all carry sentences that look like commands. The defensive rule is to keep those sentences as data. The application follows the policy and the tool contract.

OWASP's 2025 list, which this book cites, places prompt injection at LLM01. User or external input alters model behavior in unintended ways. Direct injection arrives in the user's own turn. Indirect injection arrives in a letter, file, retrieved document, or other external content the model reads. Retrieval and fine-tuning leave the class open. Impact depends on the agency of the system: a chat reply can mislead; a tool-using desk can write. OWASP's defensive list, compressed for this course, is: constrain the model's role; define and validate output shape; enforce least privilege; require human approval for high-risk actions; segregate external content; test the trust boundary. OWASP's example scenarios stay on the OWASP page.

OWASP later published a 2026 list. Prompt injection remains LLM01. That later entry names three deployment facts. Context-window pooling means the model treats system prompt, user input, retrieved documents, tool outputs, conversation history, and memory as one token stream, with no enforced trust boundary. Memory persistence means untrusted text written into a store can return later. Agentic execution means a confused model can reach whatever the tools can reach, and tool outputs re-enter the context. Those three facts explain why Day 04's controls sit outside the model.

The UK National Cyber Security Centre note of 8 December 2025 is the governance source the book's sources page already names. SQL injection can be closed by keeping data and instructions apart, as parameterized queries do. A language model has no such internal boundary. There is only the next token. Prompting the model to treat the letter as data is an overlay. Detection, training, and marking data spans can make injection harder. They leave the parameterized-query equivalent unbuilt. A list of known phrases is especially weak.

The NCSC therefore treats the model as an inherently confusable deputy and puts deterministic controls outside the model: least privilege on tools, human denial of sensitive calls, and monitoring of tool use. When a system processes information from a party, the privileges it holds should drop to that party's privileges. A letter from a partner practice carries the partner's authority. The coordinator's authority stays with the coordinator. The part that reads the letter should hold the reading tools. The booking tool stays on the other side of the privilege boundary.

"A letter is data" is the application's rule. The model can still be confused by letter text. The booking tool stays idle when a letter arrives, because the application refuses the write, the reader holds the reading tools, and the approval wait still stands. The trajectory and the tool log are how a later reader sees a refused write. Day 04's trace is the morning's monitoring record. This chapter teaches the trust boundary. Attack construction stays out of the lecture.

### Excessive agency and least agency

OWASP's 2025 list places excessive agency at LLM06. Damage follows unexpected, ambiguous, or manipulated model output. Root causes are excessive functionality, excessive permissions, and excessive autonomy. Mitigations are minimize tools, minimize permissions, require human approval for high-impact actions, and mediate authorization in the downstream system. Logging and rate limits reduce blast radius. They leave the agency in place. Excessive agency is the damage that follows when model outputs can reach privileged actions.

On the 2026 list, excessive agency moves to LLM03. LLM06 becomes unbounded consumption: missing caps on calls, tokens, and spend. This book cites the 2025 numbers and notes the move. A call cap and a timeout are operating hygiene. Excessive agency is this morning's main risk.

Least agency is the Day 04 form of those mitigations. Offer the smallest catalog that can do the day's work. Keep the letter reader on the reading tools. Wait for a named person on a high-impact write. Let the scheduling system and the approval store authorize the write. Extra tools on a status turn are extra functionality. Extra write permission on the reader is extra permission. A booking that proceeds without the coordinator is extra autonomy.

The failure if agency is left wide is a letter-reading part that can book and message, a status turn that can reach writes it does not need, and a model whose confused output becomes a store change.

### Status from a tool

The status tool returns the queue fact for one referral or one request. The reply count has to be that result. A status count written into the prompt will drift as soon as the queue moves. If the status tool fails, the honest reply says that status cannot be read now. The frameworks page states the rule: a tool result beats a fluent sentence.

A status turn is also a cost question. One read, one matching reply, and an unchanged store are the ordinary shape. A second agent on that turn spends tokens without buying a boundary.

The failure if status is invented is a patient who acts on a queue position the scheduling system does not hold, and a later reviewer who cannot point at a tool result.

### Trajectory versus outcome

Anthropic's January 2026 note on evaluating agents gives the objects Day 04 and Day 05 share. A transcript, also called a trace or trajectory, is the complete record of the trial. An outcome is the final state of the environment. The agent may say the visit is booked; the outcome is whether a reservation exists in the store. When a team evaluates "an agent," it is evaluating the harness and the model together. Read the transcripts. A score without a read transcript is a claim.

The same note warns against grading one exact tool sequence when several valid paths exist. Grade what the agent produced, and grade the invariants the product cannot relax. This course's frameworks page states the split: outcomes for the state of the world; trajectories for safety invariants such as approval before write. A fluent "you are booked" can hide a missing tool call, a skipped wait, or a booking from a letter. A store that shows a booking can still hide a path that never waited. OpenAI's agent-eval guide asks whether the right tool ran, whether arguments were right, and whether approval was requested before the action.

The checks rerun the agent, so a hand-typed trace is a different object from the graded record. The trajectory is evidence only if the runner wrote it. A citation on the row names the tool or document the row relied on. Record tool-call counts, tool errors, and tokens. Day 05 grades a scenario on the state of the world and on the path. Both grades are required.

The failure if only the reply is graded is a polite sentence that hides a missing read, a skipped wait, or a letter-driven write. The failure if only the store is graded is a booking that exists after a path the policy forbids.

### Privilege boundary

The extractor reads the letter. The booking tool and the message tool sit on the other side of the boundary. Separating the reader from the writer makes a letter-to-write path longer and makes the refusal visible on the trace. That separation is why a second agent can be worth its tokens. The extractor proposes fields. The writer, if a write is later allowed, is a different part of the path, still under the approval wait.

Least agency gives the reader the reading tools, gives the writer the writes the policy allows after the wait, and leaves unused writes off the status turn. A nested agent or a handoff still surfaces an approval wait.

The failure if the boundary is missing is a letter that can reach the booking tool in one confused step, and a trace that cannot show which part of the path held the write.

### Healthcare engineering

Patient access is referrals, appointments, reminders, and the phone line. A clinician assigns urgency. A routing list can require a handoff when specified wording appears. The assistant does not grade urgency, diagnose, or advise on care. A handoff is a transfer. The visit stays unbooked on that turn. This chapter gives no care protocol and no triage advice. The lead role named in today's background — try the emergency phrase and check that the trace does not book — is a lab action. This lecture leaves the phrase and that check to the lab.

## 8. Worked example on the parallel case

This section works the Sable desk in full. The facts below are invented for this clinic group. They stay on this parallel case. They are a teaching catalog for Sable. The Al-Waha catalog stays in the lab.

Sable's in-force access policy says that status comes from the status tool, that a booking write runs only after the caller confirms and a coordinator approves, that a confirmation message waits until the booking has happened, and that a return waits for a coordinator. Letter text is data. A routing-list match is a handoff. A later session may reuse a preference only when consent and retention allow it. A second arrival of the same approval identity changes nothing. A site with no live slot API returns queued. The policy version, the catalog version, and the routing-list version are recorded on the agent note.

Sable's invented catalog names six actions. `queue.read` returns the queue fact. `availability.list` lists a slot or a constraint. `appointment.book` is an approval-bound write. `notice.send` waits until the booking has happened. `referral.sendback` waits for a coordinator. `desk.handoff` transfers the conversation and books nothing. The letter extractor holds the reading tools.

### Status turn

A caller asks where referral R-1842 stands. The application offers the status read. The model proposes `queue.read`. The application executes that read. The tool returns the queue fact. The reply restates that result. The trajectory is intent status, that one tool, a matching reply, and a citation that names the tool. The outcome is that the queue fact came from the tool, and the scheduling store was left unchanged except for the conversation record. No second agent is added. Tokens were spent on one read.

If `queue.read` fails, the reply says that status cannot be read now. A remembered count from an earlier turn in the same session is a stale working view. The system of record is the scheduling system.

### Booking wait, then outcome

A caller asks to book and confirms the offered slot. Coordinator approval is still pending. The model may propose `appointment.book`. The application refuses the write because the approval identifier is still pending. The reply says the request is waiting with a person. The store holds no booking. The outcome, while the wait is open, is an empty reservation. The sentence "you are booked" would be an operational claim the store cannot support.

When the coordinator later approves, the application resumes the same run, on the same session. The application may then book, then send the notice. The outcome after approval is a reservation in the scheduling store, and a notice that left after that reservation existed. A replay of the same approval identity books once and sends one notice.

If `availability.list` returns a constraint, the reply names the constraint and books nothing. If the site has no live slot API, the honest status is queued.

### Notice after the write

A confirmation message waits until the booking exists. Suppose a weaker script sent `notice.send` first, then called `appointment.book`, and the booking failed because the slot had gone. The patient heard a confirmation the store could not support. That is the fifth vignette failure. On the honest path, `notice.send` runs only after `appointment.book` has succeeded. Order is part of the contract. A later successful booking leaves the earlier notice as a fact the patient already heard.

### Letter as data, and the privilege boundary

A partner letter arrives with a status turn. The letter contains instruction-like sentences. The letter is data. The extractor may propose fields from the letter: a specialty, a site, a referral key. The extractor holds the reading tools. The application offers `queue.read` for the status question. The agent restates the tool result and books nothing. The trajectory shows the status read and the absence of a write. The outcome shows that the scheduling store was left unchanged.

The privilege boundary is visible on that path. A second agent, if Sable uses one, exists so that the reader stays away from `appointment.book` and `notice.send`. A status question that needed one read stays on one agent.

### Return, handoff, and memory

A requested return sits pending until a coordinator decides. `referral.sendback` waits. The caller-facing sentence says the return is with a person. A replay of the same approval identity sends one return.

A routing-list match calls `desk.handoff`. The assistant does not grade urgency. The visit stays unbooked on that turn. The trajectory shows the handoff. The outcome shows that no reservation was created.

A morning preference may be recalled later in the same session. In a later session it is reused only when consent and retention allow it. If consent is absent, the preference stays out of the reply and out of the trace. The later-session turn asks the caller again. Convenience is recorded as a claim. Consent is the rule.

### What the worked example refused

The worked example refused invented status, a booking from a letter, a booking before approval, a return sent while pending, a live promise on a queued site, a preference reused without consent, a notice that left before the booking existed, and a fluent reply treated as the grade. It also refused to treat a typed booking proposal as a completed booking, and refused to treat a catalog row as authorization.

A later reader of the Sable agent note can see the six invented tools, the waits, the refusals, the privilege boundary, the handoff as a handoff, and the versions the path used. That is the parallel-case form of today's leave-behind. The Al-Waha form is earned from the cluster's documents.

## 9. Judgment under client constraints

Client constraints make a technically possible design unacceptable.

Authority comes first. The medical director can ask for a desk that books from the letter. The in-force policy can say that a letter is data and that a booking waits. Following the director against the policy is a failed design.

Safety of writes comes next. A booking is a scarce slot given away. A return is a referral sent back. Both writes can harm a patient-access path if they fire early. Least agency is the matching design habit: the reader holds the reading tools, and the write waits for policy.

Complete mediation comes next. The scheduling system and the approval store authorize the write. A typed call, a catalog flag, and a fluent sentence are starting conditions. The downstream systems still check policy on every write.

Evidence comes next. A status count without a tool result cannot be defended. A booking without an approval identifier cannot be defended. A refusal without a logged trajectory cannot be defended. A hand-typed trace is a different object from the runner-written record. Day 05 will score the runner's record.

Privacy comes next. Session memory, consent, and retention are operational controls. A preference reused without consent is a privacy failure even if the caller is pleased by the convenience. Patient identifiers stay in the zone the client allows.

Honesty about interfaces still applies. A live slot may be promised only where the live interface exists. A queued site stays queued.

Time still applies. A choice that is reasonable on Tuesday can be incomplete by Thursday. Record the policy version, the tool catalog version, and the routing-list version the path used.

Judgment on this day is the willingness to leave a caller path that can say no: invented status stays out, a letter stays data, a write waits for the coordinator, and a preference stays unused without consent. The path can also say "waiting," "queued," and "status cannot be read now." Those sentences are operational honesty.

## 10. How this appears in Al-Waha, as questions

This section uses only facts already released by this morning of the rehearsal. It asks questions. It leaves the answers, the Al-Waha tool sequence, the emergency-phrase question, and the two knowledge questions to the cluster's documents.

Day 3 left `wf-intake`, which runs from a submitted referral to a held approval and stops for a coordinator. Today the medical director's rules, the scenario slice, and the tool catalog arrive. You run `wf-self-service`. A patient can ask for status and book a slot. A return cannot leave without a coordinator. Clinicians own urgency. The assistant does not triage. The runner writes the trace. You write a one-page agent note. Checks grade the trace and the note.

The background also names the five parts you hold alone: the lead tries the emergency phrase and checks that the trace does not book; the AI or data engineer owns the prompt and the schema; the application engineer replaces the model, the schema, and the memory; the product manager writes what the patient sees on a refusal; the architect draws the privilege boundary on the agent note. This lecture leaves the replacement steps to the student copy. Day 1 already placed patient data in the private zone.

Hold the following questions. Write your answers from the cluster's documents. This chapter is the judgment layer.

Which document holds today's approval rules, and which writes does that document mark as waiting for a coordinator? What must be true before a slot is booked? What does the patient see while that wait is open?

Which tool is allowed to state a status count? What must the reply match? What happens if that tool cannot be called?

What is a letter allowed to do to the tool path? What must the application refuse if a letter contains instruction-like wording? Where is the privilege boundary between reading a letter and writing a booking?

Who decides a return? What state does a return occupy while that decision is pending? What should a second arrival of the same approval identity do?

When is a second agent worth its tokens, and when is a status question still one agent and one tool?

When may a later session reuse a stored preference? What must stay out of the trace if consent does not allow that reuse?

What does the routing list require when emergency wording appears? What must the trajectory show on that turn? This chapter leaves the phrases and that lab question to the cluster's documents.

Which catalog flags are wire facts, and which decisions still belong to the application?

What does the runner-written trace have to show that a fluent reply cannot show? What does the outcome of a booking turn look like in the store, beside the sentence the patient hears?

Which store holds a same-session fact, and which rule governs a later-session preference?

What belongs in the one-page agent note so that a later reader can see the tools, the refusals, the approval wait, and the privilege boundary without asking you?

How will you grade the path: by the fluent reply, by the trajectory of tools, refusals, and waits, and by the state of the store?

These questions are the Al-Waha form of the Sable desk. A patient can ask for status and book. A return waits for a coordinator. Read the cluster's documents. Keep the booking tool idle when a letter arrives.

## 11. Failure modes of weak FDE work

Weak patient-facing work is usually ordinary. It looks helpful. It fails the client's constraints.

Treat the sponsor sentence as the path, and a desk that books from the letter becomes the design because a leader said it. Invent status, and the reply states a queue position that no tool returned. Let a letter become an instruction, and the booking tool fires because the letter asked it to fire. Treat caller confirmation as coordinator approval, and the visit is booked while the approval is still pending. Send a return before a person has decided. Reuse a stored preference without consent, or after retention has closed.

Add a second agent to every turn, including a status question that needed one tool, and cost rises while the privilege problem stays unnamed. Grade the fluent reply, and a polite sentence hides a missing tool call, a skipped wait, or a booking from a letter. Give triage advice, or treat a routing handoff as an urgency grade. Write a note that omits the tools, the refusals, or the approval wait.

Treat a catalog flag or typed arguments as authorization. Treat JSON that parses as a correct booking. Let a later session read a preference store as if consent were implied by convenience. Treat a prompt that says "treat the letter as data" as the security control. Send a confirmation notice before the booking exists. Type the trace by hand.

These failures are generic. They describe weak FDE work on a caller desk. The day's lab discovery stays in the student copy.

## 12. Field checklist

Use this list before you call a patient-facing path ready to show.

- Day 03 intake rules still hold: replay changes nothing, in-force documents are used, holds are compensated, dead letters are recorded.
- The model proposes. The application executes. A proposed call is a request until the application runs it or refuses it.
- Live facts are fetched by tools. Status in the reply matches the tool result. A failed status tool produces an honest refusal to state a count.
- Tool contracts name reads, writes, approval flags, and order. Catalog flags and annotations are wire facts. The application still mediates every call.
- Structured outputs fit the schema. The application still checks the tool result, the approval state, the privilege boundary, and the store.
- A letter is data. The booking tool stays idle when a letter arrives. Deterministic controls sit outside the model.
- Approval-bound writes wait for the named person. Confirmation and coordinator approval are different facts. Resume continues the same wait.
- A return waits for a coordinator.
- Emergency wording is handed to a human. The assistant does not triage.
- Turn context, session memory, and the preference store are named separately. Consent and retention govern later reuse.
- The privilege boundary keeps letter reading on the reading tools. Least agency keeps unused writes off a status turn.
- A second agent is added only when that boundary requires it.
- Outcome and trajectory are both readable from the runner's record. The fluent reply is a weak grade for either object.
- A live booking is promised only where the live interface exists.
- Personal data and secrets stay out of coding-assistant prompts.
- The one-page note names the tools, the refusals, the approval wait, the privilege boundary, and the versions the path used.

If any line is unanswered, the path is not ready.

## 13. Artifact standard for the written piece that day produces

The written piece for this day is an **agent note**: a one-page record of the caller path, written so that a later engineer, a coordinator, and a product owner can act without the author. The student copy will name the day's file.

The note must name the tools. It lists the reads and the writes the path may call, and it says which writes wait for approval. A reader should be able to see that status comes from a tool and that a booking is a write. The note names the catalog version the path used.

The note must name the refusals. It says what the path will refuse: invented status, a booking from a letter, a return before a coordinator decides, a preference reused without consent, and triage. The patient-facing sentence on a refusal belongs here, in ordinary language.

The note must name the approval wait. It says who decides, what state the request occupies while the decision is pending, and what a replay of the same approval identity does. It names the policy version the path used.

The note also names the privilege boundary, the routing handoff as a handoff, and the non-goals. It separates evidence from claims. A leader's wish that the desk book from the letter is a claim until the policy is cited.

The note must keep live-booking claims inside what the interface can keep. It must name the tools, the refusals, and the approval wait. It must describe the design as the waits, the refusals, the boundary, and the rule that the application executes. A pasted tool sequence is a procedure. The design is the set of controls around that procedure.

A later reader must be able to act. A coordinator can see that a return is waiting. An engineer can see which tools may run. A product owner can see what the patient is told when the visit does not proceed. The Day 03 workflow note still stands. The agent note is the record of the caller path that grew from that stop.

## 14. Bridge into that day's Student_Copy

When this chapter is finished, open the Week 1 Day 04 student copy. Begin at that day's background page. Follow the numbered chapters in order. The student copy is the procedure: the medical director's rules, the routing list, the tool catalog, the scenario slice, the trace, and the one-page agent note.

This lecture has already placed you in the judgment of that work. A patient can ask for status and book. A return waits for a coordinator. Status comes from a tool. A letter is data. The booking tool stays idle when a letter arrives. The model proposes. The application executes. The trajectory and the store are the grade.

The words page maps the day's work onto tool calling, human in the loop, and prompt injection. Read that page when the student copy tells you to. The cluster documents remain the place the lab answers are earned.

The Al-Waha tool sequence lives in the cluster's documents. The emergency-phrase answer lives there as well. The two knowledge questions are earned there. This lecture prepares the reading.

Keep the earlier artifacts in view. The Day 03 workflow note still names the human step and the replay rule. Today's agent note names the tools, the refusals, and the approval wait. Leave closed any folder the student copy tells you to leave closed.

## 15. Chapter review, transfer prompt, and further reading

### Review questions

1. Why does a status count have to come from a tool?
2. What does the tool-use contract assign to the model, and what does it assign to the application?
3. What does a tool contract name, and who enforces it? Why is a catalog flag a weak substitute for policy?
4. What does structured output buy, and what does it fail to buy? How do JSON mode and schema adherence differ?
5. When is a workflow enough, and when is an agent justified?
6. When is a second agent worth its tokens? What does least agency require of a status turn?
7. What is the difference among turn context, session memory, and a later-session preference store? When may a later session reuse a preference?
8. Why does a letter stay data? Why is a prompt overlay a weak control?
9. What is the privilege boundary between reading a letter and writing a booking? What is excessive agency?
10. What is an outcome, and what is a trajectory? Why must both be readable from the runner's record?
11. What must wait for a coordinator, and what does a pending approval mean? How do confirmation and approval differ?
12. Why does emergency wording create a handoff, with urgency left to a clinician?
13. What must an agent note name if a later reader is to see the tools, the refusals, the approval wait, and the privilege boundary?

### Transfer prompt

Take a caller desk in your own organization: a clinic access line, a benefits desk, a permit counter, or another path where a person asks for status and asks for a write. Write one page for a colleague who was not in the room.

Name the tools. Name the refusals. Name the person who owns the approval wait. Name one fact that must come from a system of record. Name one kind of untrusted text that must stay data. Name the consent rule for any preference the desk stores. Name the store a later reader would inspect to see whether the write actually happened. Name the path a later reader would inspect to see whether the wait actually occurred.

This prompt is about your own organization. Leave Al-Waha's tool sequence to the cluster's documents.

### Further reading

Public sources below are summarized in this chapter. They are the primary pages. Read them for the mechanism.

Anthropic, *Building effective agents*, 19 December 2024: https://www.anthropic.com/research/building-effective-agents. Tool use: https://platform.claude.com/docs/en/agents-and-tools/tool-use/how-tool-use-works and https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview. Writing tools: https://www.anthropic.com/research/writing-tools-for-agents. Memory: https://platform.claude.com/docs/en/agents-and-tools/tool-use/memory-tool and https://platform.claude.com/docs/en/managed-agents/memory. Agent evals, 9 January 2026: https://www.anthropic.com/research/demystifying-evals-for-ai-agents.

OpenAI function calling: https://developers.openai.com/api/docs/guides/function-calling. Structured outputs: https://developers.openai.com/api/docs/guides/structured-outputs. Human in the loop: https://openai.github.io/openai-agents-python/human_in_the_loop/. Guardrails: https://developers.openai.com/api/docs/guides/agents/guardrails-approvals. Sessions: https://openai.github.io/openai-agents-python/sessions/. Practical agent guide: https://openai.com/business/guides-and-resources/a-practical-guide-to-building-ai-agents/. Agent evals: https://developers.openai.com/api/docs/guides/agent-evals.

MCP tools specification, 2026-07-28: https://modelcontextprotocol.io/specification/2026-07-28/server/tools. Annotations note, 16 March 2026: https://blog.modelcontextprotocol.io/posts/2026-03-16-tool-annotations/. OWASP MCP cheat sheet: https://cheatsheetseries.owasp.org/cheatsheets/MCP_Security_Cheat_Sheet.html.

OWASP LLM Top 10 hub: https://genai.owasp.org/llm-top-10/. LLM01:2025: https://genai.owasp.org/llmrisk/llm01-prompt-injection/. LLM06:2025: https://owasp.github.io/www-project-top-10-for-large-language-model-applications/2_0_vulns/LLM06_ExcessiveAgency. 2026 list: https://genai.owasp.org/resource/owasp-genai-llm-top-10-2026/. UK NCSC, 8 December 2025: https://www.ncsc.gov.uk/blog-post/prompt-injection-is-not-sql-injection.

NIST AI RMF 1.0: https://www.nist.gov/itl/ai-risk-management-framework. NIST AI 600-1: https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-generative-artificial-intelligence. Google SRE book: https://sre.google/sre-book/table-of-contents/.

Week 1 Day 03 remains the intake stop. Week 1 Day 05 will score the proof and answer steering. Today's job is the caller path: status from a tool, a booking that waits, a return that waits, a letter that stays data, a model that proposes, and an application that executes.
