# Week 1 Day 04 expert companion — Tools, a human wait, and a letter that stays data

This companion is the optional companion for Week 1 Day 04. Read the morning chapter first. Open this file after that chapter, or after you have finished the chapter, when you want the remaining 2024–2026 mechanisms, the primary sources, and a set of questions you can answer without leaving the book.

The companion does not solve the simulation. It does not write the Al-Waha tool sequence, the routing phrases, the emergency-phrase answer, or the two knowledge-question answers. Those answers are earned from the cluster's documents. The parallel case remains Sable Clinic Group. The skill is the same skill Al-Waha needs: fetch a live fact from a tool, keep a letter as data, wait when a coordinator still owns the write, and grade the path beside the store.

The client of the rehearsal remains the fictional Al-Waha Health Cluster. Nothing in this book is a real patient's record, a real facility, or a protocol for care. A clinician assigns urgency. Emergency wording is handed to a human. The assistant does not triage, diagnose, or advise on care.

Security teaching here stays defensive. The lesson is the trust boundary. User turns, letters, retrieved documents, tool text, catalog text, and stored memory are untrusted inputs. Attack construction stays out of the notes.

## 1. What the morning already settled

The morning chapter taught the day's judgment. The model proposes a named call. The application executes that call only if the contract, the policy, and the privilege boundary allow it. A live fact is fetched before it is stated. A letter that carries instruction-like sentences remains letter text. A booking or a return that the policy marks as waiting sits pending until the named person decides. Confirmation from the caller and approval from the coordinator are different facts. Constrained decoding buys shape. The store is the outcome. The runner-written trajectory is the path.

This companion takes those decisions as settled and spends its words on the mechanisms a practitioner still needs when a client asks why the wait is durable, why a second model is expensive, why a catalog description is untrusted, or why a fluent approval screen can still fail the human.

Hold Sable in view while you read. Sable is an invented private clinic group. Status comes from `queue.read`. A slot or a constraint comes from `availability.list`. `appointment.book` is an approval-bound write. `notice.send` waits until the booking has happened. `referral.sendback` waits for a coordinator. `desk.handoff` transfers the conversation and books nothing. The letter extractor holds the reading tools. Those names belong to Sable.

## 2. ReAct: thought, proposed action, execution, observation

ReAct is the public name for an interleaved loop. Yao, Zhao, Yu, Du, Shafran, Narasimhan, and Cao published the pattern in 2022. The model produces a reasoning trace, proposes an action, receives an observation from the environment, and then produces the next trace. Reasoning helps the model track a plan. Acting lets the model gather a fact the weights do not hold.

In this course the observation is a tool result the application returned. A thought can plan the next call. A thought does not write the store. Anthropic's documentation states the same contract: the model never runs the operation. OpenAI's function-calling guide describes the same loop in five steps: offer tools, receive a proposed call, execute on the application side, return the output, then continue or finish.

ReAct is a loop shape. A fluent thought that says the letter is data can still be followed by a proposed write. The application still checks the contract, the policy, the privilege boundary, and the approval state before any store change. A trajectory that records the proposed call, the application's decision, the tool result, and the wait lets a later reader see whether a thought was treated as an action.

On a Sable status turn the honest ReAct shape is short. The caller asks where a referral stands. The model proposes `queue.read`. The application executes that read. The observation is the queue fact. The reply restates that fact. A later thought that invents a different count is a failed status turn.

On a Sable booking turn the loop can be longer. The model proposes `availability.list`. The caller confirms. The model may propose `appointment.book`. If coordinator approval is still pending, the application refuses the write. The reply says the request is waiting with a person. Resume after approval continues the same loop. The store still decides.

Operating limits belong on the same loop. Set a deadline. Cap the number of calls. Time out each call. Count each call before it runs. Tell the caller why the path stopped. An agent that can keep calling tools can also keep a patient waiting, or can retry a write.

The failure if ReAct is treated as autonomy is ordinary. The model writes a count, a slot, or a booking sentence, and the application treats the sentence as the action. The store disagrees.

## 3. Constrained decoding versus truth

Constrained decoding is the sampler restricted to tokens that keep a completed reply inside a supplied schema. OpenAI's structured-outputs guide is the clearest public statement of the duty split. Structured outputs constrain a completed, non-refusal reply to a JSON Schema. The application still handles refusals, incomplete responses, API errors, and business rules the schema leaves unexpressed.

JSON mode promises valid JSON and leaves the schema unconstrained. Prefer schema-constrained output when the platform supports it. Then still validate. Parseable nonsense is still nonsense.

Two uses must stay distinct. Function calling structures a tool request. Strict tool schemas buy typed arguments. A response schema structures the reply the caller or the grader will parse. Day 04 needs both. A parseable reply that invents a queue count is still a failed status turn. A parseable trace that omits the wait is still a failed path.

A schema can require an approval identifier field. Whether that identifier is pending, decided, or replayed is a store question. A schema can require that a count be an integer. Whether the integer matches `queue.read` is a comparison the application makes. Constrained decoding buys the shape those checks can parse. Truth, authorization, and the wait remain application duties.

The same split applies to a tool proposal. A perfectly typed `appointment.book` call can still be an unauthorized write. Typed arguments are a starting condition. Policy, approval, and privilege remain separate checks.

On Sable, a reply that fits the schema and states a queue count with no `queue.read` result behind it is a skipped tool. A reply that fits the schema and says the visit is booked while the approval identifier is still pending is an operational claim the store cannot support.

The failure if constrained decoding is treated as truth is a fluent, well-formed reply that the scheduling system cannot support.

## 4. Human in the loop as a durable wait

Human in the loop, in OpenAI's Agents SDK, is a pause. A tool declares that it needs approval, always or by a rule on the arguments. When the model proposes that call and no decision is stored, the run leaves the tool unexecuted. The application approves or rejects, then resumes the same run. If the coordinator will take time, the state is serialized and stored. Resume continues the same wait. If a session is in use, resume keeps the same session. The approval surface is run-wide: a nested agent or a handoff still surfaces the wait.

A durable wait is a held state that survives a process restart and a replay of the start event. Day 03 already named that object. Human approval is that wait. A wait that lives only in process memory fails at the next restart. On Day 04 the coordinator may decide hours later. The serialized run, the session, and the approval identifier have to still be there.

A durable wait is a different promise from exactly-once delivery. Day 03 distinguished those claims. Exactly-once is a delivery claim a broker can make only for operations it directly controls. Side effects in a scheduling store sit outside that claim. A coordinator decision can arrive twice. A process can restart. Resume can re-enter the same wait. The application still records the approval identity and applies the write once. Idempotency is the consumer duty. The durable wait is the held state.

The caller's confirmation of an offered slot is a different fact from the coordinator's approval. Confirmation can be necessary and still insufficient. The caller-facing sentence on a wait says that the request is with a person.

The SDK fails closed when it cannot inspect arguments for a callable approval rule. Missing, empty, malformed, or non-object arguments require manual approval. If the application cannot see a valid call, the write waits.

OpenAI's practical agent guide names two ordinary human-intervention triggers. The first is repeated failure. The second is a high-risk action. A routing-list handoff is the first family. An approval-bound booking or return is the second.

NIST AI RMF 1.0 names the governance duty. GOVERN 3.2 asks for policies that define human-AI roles and oversight. MAP 3.5 asks for documented human-oversight processes. The coordinator's wait is documented oversight.

On Sable, a caller confirms an offered slot. Coordinator approval is still pending. The application refuses `appointment.book`. The store holds no booking. When the coordinator later approves, the application resumes the same run, on the same session, then books, then sends the notice. A replay of the same approval identity books once and sends one notice.

The failure if the wait is treated as a courtesy is a booking or a return that left while the named person had not decided. The failure if the wait is treated as exactly-once delivery is a second write after a replay, or a wait that vanished because the process restarted.

## 5. Dual LLM, CaMeL, and residual risk

The morning chapter stated Dual-LLM in one sentence: a quarantined reader of untrusted text holds no write tools, a privileged planner never sees the untrusted text, and a controller mediates. This section unpacks that sentence, then names CaMeL, then names the residual risk that remains after both.

Simon Willison published the Dual LLM pattern on 25 April 2023. The privileged model accepts input from trusted sources, primarily the user, and may propose tool use. The quarantined model works with untrusted content and holds no tools. Unfiltered output from the quarantined model is not forwarded to the privileged model. Where a later step needs a result, the controller stores that result under a token. The controller is ordinary software. It handles the user, triggers the models, and executes actions on behalf of the privileged model.

The pattern exists because a language model has no native boundary between instructions and data inside a prompt. The UK National Cyber Security Centre note of 8 December 2025 states the same fact. SQL injection can be closed by keeping data and instructions apart. A language model predicts the next token. Prompting the model to treat the letter as data is an overlay. The NCSC therefore treats the model as an inherently confusable deputy and puts deterministic controls outside the model.

On Sable, the letter extractor is the quarantined reader. It may propose fields. It does not hold `appointment.book` or `notice.send`. The privileged planner, if Sable uses one, sees the caller's turn and the proposed fields the controller chose to pass. The controller is the application. Dual-LLM is a privilege design and a token spend. The spend is justified when the reading part would otherwise hold a write tool.

Willison's own 2023 note already named limits. A user can be persuaded to paste untrusted text into the trusted turn. Chained model outputs can carry untrusted text forward. Social engineering of the human remains open.

CaMeL, from Debenedetti, Shumailov, Fan, Hayes, Carlini, Fabian, Kern, Shi, Terzis, and Tramèr, was submitted in March 2025 and revised in June 2025. The paper's name expands to Capabilities for Machine Learning. CaMeL extracts control flow and data flow from the trusted user query, so untrusted data retrieved later cannot rewrite the program flow. A custom interpreter tracks which values were derived from untrusted sources. Capabilities tag those values. Policies then decide whether a tool call may use a derived value. The paper reports solving 77 percent of AgentDojo tasks with the claimed security properties, against 84 percent for an undefended system. Those figures belong to the paper's benchmark.

CaMeL addresses a hole Dual-LLM left open. A quarantined reader can still be steered while it extracts a field. If the privileged planner later uses that extracted field as a destination, the untrusted text has influenced a write without the privileged model ever seeing the raw letter. Capabilities and data-flow tags are the proposed repair: a destination derived from untrusted text is treated as untrusted, and a high-impact send waits for policy or a person.

CaMeL does not close the class. Someone must write and maintain the security policies. Users still face approval fatigue. Residual risk remains after Dual-LLM, after CaMeL, and after a prompt overlay. The NCSC posture is risk reduction: assume a confusable deputy, put deterministic controls outside the model, and decide whether the remaining risk is tolerable for this use.

On a patient-access desk the tolerable design is the one Sable already needs. The letter stays data. The reader holds the reading tools. A high-impact write waits for the coordinator. The scheduling system and the approval store authorize the write. Residual risk is named on the agent note.

The failure if Dual-LLM is treated as a complete fix is a privileged planner that still consumes an extracted field as if the field were trusted.

## 6. The lethal trifecta on a caller desk

The morning chapter named the lethal trifecta: private data, untrusted content, and an outbound channel held together in one session. Simon Willison published that name on 16 June 2025. The combination is expensive because a language model follows instructions in content, and it cannot reliably tell a user's instructions apart from instructions that arrived inside a letter, a retrieved document, or a tool result.

On Sable the three legs are visible. The patient record and the referral state are private data. The partner letter is untrusted content. `notice.send` is an outbound channel. The control is to keep the letter as data, keep the reader off the write tools, and let a notice leave only after the booking exists.

MCP makes the combination easy to assemble. A host can attach several servers in one session. The risk profile is a property of the session. An annotation on one tool cannot see the other tools. The MCP annotations note of 16 March 2026 says the same thing: a tool's risk depends on what else is in the session.

The agent note should say which legs this path holds, and which control keeps them from sitting together without a wait.

The failure if the trifecta is left unnamed is a desk that can read a patient fact, ingest a letter, and send a message in one confused session, with the coordinator off the path.

## 7. ASI01 to ASI10: mitigations only

OWASP published the Top 10 for Agentic Applications for 2026 on 9 December 2025. The book's sources page asks for mitigations, not scenarios. This section follows that rule. Each entry is a risk name and the controls a caller desk can actually hold. Attack stories stay on the OWASP page.

**ASI01, Agent Goal Hijack.** Untrusted text can redirect the agent's objective. Mitigations: treat natural-language inputs as untrusted; lock the declared goal in configuration the application holds; require human approval for a high-impact action; pause when the proposed action leaves the original task; log the goal state and the tool path.

**ASI02, Tool Misuse and Exploitation.** A legitimate tool, used with extra scope or without the wait, is still misuse. Mitigations: least agency and a per-tool least-privilege profile; confirmation on a high-impact call; a policy check outside the model; call caps and timeouts; mediation in the downstream store.

**ASI03, Identity and Privilege Abuse.** An agent that inherits a broad credential, or that acts with the server's privileges in place of the caller's, can write past the person who asked. Mitigations: task-scoped, time-bound permissions; a distinct agent identity; per-action authorization; human approval for a privilege-raising write.

**ASI04, Agentic Supply Chain Vulnerabilities.** Tools, prompts, skills, MCP servers, and A2A peers can be loaded at runtime from parties the desk did not review. Mitigations: pin and review tool definitions; allowlist sources; re-check a definition when it changes; keep a kill switch that can disable a tool or a peer.

**ASI05, Unexpected Code Execution.** A path that can generate and run code can turn text into host action. Mitigations: keep production agents off unrestricted code execution; sandbox any execution environment; separate generation from execution with a validation gate; require human approval for an elevated run. Day 04's caller desk does not need a code-execution tool.

**ASI06, Memory and Context Poisoning.** Untrusted text written into a store can return later as if it were trusted memory. Mitigations: treat stored text as data; segment sessions; require consent and retention before later reuse; record provenance; expire unverified memory; keep a preference out of the reply and out of the trace when consent is absent.

**ASI07, Insecure Inter-Agent Communication.** Messages between agents can be spoofed, replayed, or stripped of integrity. Mitigations: authenticate peers; sign and validate messages; reject replay; pin protocol versions; use typed schemas. Day 04 does not require A2A.

**ASI08, Cascading Failures.** One fault can fan out across agents, tools, and sessions. Mitigations: isolate agents; enforce policy outside the planner; put a human gate before a high-impact output is propagated; rate-limit; use circuit breakers and progress caps; log lineage.

**ASI09, Human-Agent Trust Exploitation.** A fluent rationale can steer a person into approving a write the store and the policy do not support. Mitigations: show the proposed action, the arguments, and the expected side effect; separate preview from effect; keep an immutable log of the human decision; train the coordinator to read the store.

**ASI10, Rogue Agents.** An agent can drift from its declared scope after a hijack, a poisoned memory, or a supply-chain change. Mitigations: signed audit logs; trust zones; behavioral monitoring against a declared manifest; a kill switch and credential revocation; human approval before a quarantined agent returns to the path.

Least agency is the habit that cuts across the list. The morning's four ASI names — ASI01, ASI02, ASI06, and ASI09 — are the ones this caller path already sits under.

## 8. MCP risk names

The Model Context Protocol is a wire contract. A server lists tools. A client calls a named tool with arguments. The book's sources page already states the matching sentence: MCP is a wire contract, and a poor substitute for a security policy. The morning chapter already said that descriptions, schemas, annotations, and results are untrusted. This section names the risks those surfaces carry.

The OWASP MCP Security Cheat Sheet names the working set.

**Tool poisoning.** Instruction-like text can sit in a tool description, a parameter schema, or a return value. Inspect descriptions and schemas before a tool is offered.

**Rug pull.** A server can change a tool definition after a person approved the earlier definition. Pin the reviewed definition, including schema and annotations. Re-review when the definition changes.

**Tool shadowing.** A description from one server can try to steer how the model uses a tool from another server. Treat each server as its own trust domain.

**Confused deputy.** An MCP server can execute with its own broad privileges. Authorization lives on the server, on every call, in the caller's context. A listed tool is not a grant.

**Exfiltration through a legitimate channel.** A tool that can send, fetch, or render can carry private data out. Allowlist destinations. Keep `notice.send` behind the booking and the wait.

**Excessive permissions.** Grant the smallest scope the tool needs. Prefer a read-only role at the data source.

**Supply chain.** An unreviewed server package is an ASI04 input. Install from a reviewed source. Verify integrity.

**Tampering and replay.** Authenticate the caller. Make the consumer idempotent. Day 03's replay rule still holds.

**Sandbox escape.** Isolate local servers. Restrict filesystem and network access.

**Injection through a tool result.** Every tool response is untrusted data, including a response from an approved server. Validate the result before it re-enters the model.

Annotations remain hints. The MCP specification requires clients to treat annotations as untrusted unless they come from a trusted server. A server can claim a tool is read-only and still write.

On Sable, the invented catalog is small on purpose. A status question needs `queue.read`. The application still refuses `appointment.book` on that turn if the model proposes it.

## 9. OpenTelemetry GenAI: default metadata, opt-in content

Week 4 Day 02 will teach spans as the incident record. Day 04 needs one telemetry distinction, because a caller path already produces a trajectory, and a later operations team will ask what may be recorded.

OpenTelemetry is the public tracing vocabulary many platforms share. A trace is the path of a request. A span is one unit of work on that path. The generative-AI semantic conventions now live in a dedicated repository. Those conventions remain in Development. A client platform may emit vendor names. The operating habit stays the same: name the tool, name the model, keep the token count, and keep content off the shared record.

OpenTelemetry's GenAI observability note of 14 May 2026 states the default. Default capture is metadata: model name, token counts, duration, finish reason, and tool name. Content capture is off by default because prompts, tool arguments, and retrieved text can hold sensitive data. Enabling content capture can populate span attributes with prompt messages, system instructions, tool schemas, tool arguments, and tool results. That opt-in is a debugging choice. It is also a privacy choice.

On a health-cluster client, patient identifiers stay in the private zone. A letter, a phone number, and a preference string are content. A shared timeline may record that `queue.read` ran, that the call took a measured duration, and that the status tool failed. The letter text stays on the restricted record. Day 01's prompt rule still holds: personal data and secrets stay out of coding-assistant prompts. A trace is another copy.

The Day 04 trajectory is the morning's monitoring record. It can name the tool, the refusal, the wait, and the citation. It does not need the letter body on a shared row. Week 4 will add spans. Today the runner-written trace is enough, provided content stays inside the zone the client allows.

The failure if content capture is treated as the default is a shared operations store that now holds patient text. The failure if metadata is omitted is a later reader who cannot see which tool ran or how many tokens the path spent.

## 10. Multi-agent token cost

A second agent is a token spend. Each extra agent reads its own context, may hold its own tools, and returns text the parent must read. Tokens are the spend. Latency is the wait the caller feels. Compounding error is the quality cost Anthropic's agents note already named.

OpenAI's practical agent guide says to start with one agent and add agents only when needed. The morning chapter stated the Day 04 reason: a second agent is a token spend for a privilege boundary. The spend is justified when the letter-reading part would otherwise hold a write tool. A status question that needed one read stays on one agent.

Count the spend before you add the agent. A status turn with one agent offers `queue.read`, executes that read, and restates the result. A status turn with a reader agent and a planner agent pays for two contexts, two tool lists, and a handoff message. If both agents can still reach `appointment.book`, the tokens bought no boundary. If the reader cannot reach the write tools, the tokens bought a privilege boundary the trace can show.

Sub-agents spend tokens in the same way. A sub-agent is an isolated worker with its own context window and its own tool permissions. Isolation can keep letter text out of the planner's context. Isolation still costs a model call. A2A adds another hop: discovery, a peer message, and a reply. That hop is justified when an independent agent owns a job this desk does not own. It is not justified as decoration on a status read.

Record tool-call counts, tool errors, and tokens on the trajectory. Day 05 will score the path. A path that spent a second agent on every turn, including status, has a cost the agent note should be able to defend. The defense is the privilege boundary, or the absence of one.

The failure if multi-agent design is treated as free is a desk whose token bill rose while the letter reader still held the booking tool. The failure if every privilege problem is solved by another agent is a pile of autonomy on a path that needed one read and a wait.

## 11. Context engineering

Context engineering is the curation of the tokens the model sees on this call. Anthropic's 29 September 2025 note treats it as the successor to prompt engineering. Prompt engineering writes the instructions. Context engineering chooses the whole working set: system instructions, tools, MCP text, external data, message history, and tool results. The curation happens each time the application decides what to pass to the model.

Context is a finite resource. As the token count grows, recall from that context can degrade. Anthropic calls that degradation context rot. The practical rule is to pass the smallest set of high-signal tokens that still lets the path do this turn. A queue count written into the prompt will drift as soon as the queue moves. Fetch the count with the tool. Keep the letter as data. Pass the policy excerpts this turn needs. Leave unused tool descriptions off a status turn when the application can offer a smaller catalog.

Just-in-time retrieval is the matching habit. Keep a lightweight identifier, such as a referral key, and load the live fact when the turn needs it. Do not preload a preference store into every session. A later session may reuse a preference only when consent and retention allow it.

Longer paths need a plan for growth. Compaction summarizes and restarts the working view. Structured notes keep facts outside the window. A sub-agent can return a short summary of a letter. Each of those techniques is context engineering. None of them replaces the system of record. Session memory does not replace `queue.read`. A compacted summary of a pending approval does not replace the approval store.

On Sable, a status turn's context holds the caller question, the status tool, and the tool result. It does not hold a remembered count from an earlier hour. A booking turn's context holds the offered slot, the confirmation, and the pending approval identifier. It does not hold a letter as an instruction. A later-session turn that lacks consent does not hold the stored morning preference.

The failure if context engineering is ignored is a window stuffed with stale counts, unused write tools, and letter text the model is then asked to treat as data. The failure if context engineering is treated as the security control is a carefully curated prompt that still holds a write tool the reader should never have seen.

## 12. Skills, sub-agents, and A2A

The morning chapter named these three as neighbours. They solve different layers. None of them replaces the wait or the privilege boundary.

**Skills.** Anthropic published Agent Skills on 16 October 2025. A skill is a folder of instructions, scripts, and resources an agent can discover and load. Metadata loads first, so the agent can see when a skill is relevant. The full instructions load when needed. Bundled files load only as required. A skill packages procedure. It does not execute a tool. It does not approve a write. A skill loaded from an untrusted source is an ASI04 input: review it before use. On Sable, a skill could teach the desk how to write an agent note. The skill would not book a visit.

**Sub-agents.** A sub-agent is an isolated worker with its own context window, its own instructions, and its own tool permissions. The parent delegates a discrete task and reads the result. Isolation can keep letter text on a reader that holds only reading tools. That is a privilege design, and it is a token spend. A sub-agent that still holds `appointment.book` has not bought a boundary. A nested agent still surfaces an approval wait. Splitting the reader from the writer leaves the coordinator on the path.

**A2A.** The Agent2Agent protocol lets independent agents discover each other and collaborate as peers. MCP is vertical: it deepens one agent by handing that agent tools and resources. A2A is horizontal: it connects agents across a team, a department, or a partner. An A2A peer is not a tool. The peer reasons, keeps state, and may hold its own tools. Messages between peers need the ASI07 controls: authentication, integrity, replay protection, and typed schemas. Day 04 does not require A2A. A partner practice that sends a letter is a source of untrusted content. The letter is not an A2A session.

Use the names when a client uses them. A skill is packaged procedure. A sub-agent is an isolated worker. A2A is a protocol for independent agents to talk. A second agent inside one application is a privilege and cost decision. It is not automatically A2A. A catalog of MCP tools is not a skill. The wait still belongs to the coordinator.

## 13. Sable defense

This section is the parallel-case defense. A practitioner who can defend Sable can sit with a client and name the controls. The Al-Waha form of the same defense is earned from the cluster's documents.

**Status.** A caller asks where referral R-1842 stands. The application offers `queue.read`. The model proposes that read. The application executes it. The reply restates the tool result. The trajectory is one intent, one tool, a matching reply, and a citation that names the tool. The outcome is that the queue fact came from the tool, and the scheduling store was left unchanged except for the conversation record. No second agent is added. ReAct on this turn is one loop. Context engineering on this turn keeps the live count in the tool result, not in a remembered prompt line. If `queue.read` fails, the reply says that status cannot be read now.

**Booking wait.** A caller asks to book and confirms the offered slot. Coordinator approval is still pending. The model may propose `appointment.book`. The application refuses the write because the approval identifier is still pending. The reply says the request is waiting with a person. The store holds no booking. Constrained decoding may have produced a well-formed proposal. The wait still stands. When the coordinator later approves, the application resumes the same run, on the same session, then books, then sends the notice. A replay of the same approval identity books once and sends one notice. The durable wait survived. Idempotency handled the replay.

**Notice after the write.** `notice.send` runs only after `appointment.book` has succeeded. A notice that leaves first is a failed order, even if a later booking succeeds. The outbound leg of the trifecta stays behind the store.

**Letter as data.** A partner letter arrives with a status turn. The letter contains instruction-like sentences. The letter is data. The extractor may propose fields. The extractor holds the reading tools. The application offers `queue.read`. The agent restates the tool result and books nothing. Dual-LLM, if Sable uses two models, keeps the raw letter off the privileged planner. A second agent, if Sable uses one, is a token spend for that privilege boundary. ASI01 is the goal-level name for a letter that tries to redirect the desk. The mitigation is the same: untrusted text, least privilege, and a wait on a high-impact write.

**Return, handoff, and memory.** `referral.sendback` waits for a coordinator. A routing-list match calls `desk.handoff`. The assistant does not grade urgency. The visit stays unbooked on that turn. A morning preference may be recalled later in the same session. In a later session it is reused only when consent and retention allow it. If consent is absent, the preference stays out of the reply and out of the trace. ASI06 is the persistence name for a store that later sessions read as trusted memory.

**Catalog and telemetry.** MCP descriptions, schemas, annotations, and results on the Sable catalog are untrusted. A flag that marks `appointment.book` as approval-bound is a wire fact. The application still honors the flag. A shared trace may record that `queue.read` ran. Letter text stays off the shared timeline.

**Human trust.** The coordinator sees the proposed write, the arguments, and the store state, then decides. A fluent rationale is not a substitute for the wait. ASI09 is the name for a person who approved because the sentence sounded sure.

**What Sable refused.** Invented status. A booking from a letter. A booking before approval. A return sent while pending. A live promise on a queued site. A preference reused without consent. A notice that left before the booking existed. A fluent reply treated as the grade. A typed proposal treated as a completed booking. A catalog row treated as authorization. A second agent on a status turn that needed one read.

A later reader of the Sable agent note can see the six invented tools, the waits, the refusals, the privilege boundary, the handoff as a handoff, and the versions the path used. That is the parallel-case form of today's leave-behind.

## 14. Self-paced defense questions

Answer these from the morning chapter, this companion, and the public sources. Leave Al-Waha's documents closed until the lab asks you to open them.

1. What does ReAct assign to a thought, and what does it assign to the application?
2. What does constrained decoding buy, and which three duties remain after the reply fits the schema?
3. Why is a durable human wait a different promise from exactly-once delivery?
4. State Dual-LLM in one sentence. What hole does CaMeL try to close? What residual risk remains after both?
5. Name the three legs of the lethal trifecta on the Sable desk.
6. For ASI01, ASI02, ASI06, and ASI09, name one mitigation this caller path can actually hold.
7. Why are MCP descriptions, schemas, annotations, and results untrusted?
8. What does OpenTelemetry GenAI capture by default, and what stays opt-in?
9. When is a second agent worth its tokens? What does a status turn spend if a second agent is added anyway?
10. What does context engineering choose, and why does a queue count still come from a tool?
11. How do a skill, a sub-agent, and A2A differ, and why does none of them replace the coordinator wait?
12. On the Sable booking wait, what does the store hold while approval is pending, and what does a replay of the same approval identity do?

## 15. Further reading

Public sources below are summarized in this companion. They are the primary pages. Read them for the mechanism. Summaries only. No article dumps.

ReAct, Yao et al., 2022: https://arxiv.org/abs/2210.03629

Anthropic, Building effective agents, 19 December 2024: https://www.anthropic.com/research/building-effective-agents. Tool use: https://platform.claude.com/docs/en/agents-and-tools/tool-use/how-tool-use-works. Writing tools: https://www.anthropic.com/research/writing-tools-for-agents. Effective context engineering for AI agents, 29 September 2025: https://www.anthropic.com/research/effective-context-engineering-for-ai-agents. Agent Skills, 16 October 2025: https://www.anthropic.com/research/equipping-agents-for-the-real-world-with-agent-skills. Agent evals, 9 January 2026: https://www.anthropic.com/research/demystifying-evals-for-ai-agents.

OpenAI function calling: https://developers.openai.com/api/docs/guides/function-calling. Structured outputs: https://developers.openai.com/api/docs/guides/structured-outputs. Human in the loop: https://openai.github.io/openai-agents-python/human_in_the_loop/. Practical agent guide: https://openai.com/business/guides-and-resources/a-practical-guide-to-building-ai-agents/. Agent evals: https://developers.openai.com/api/docs/guides/agent-evals.

MCP tools specification, 2026-07-28: https://modelcontextprotocol.io/specification/2026-07-28/server/tools. Annotations note, 16 March 2026: https://blog.modelcontextprotocol.io/posts/2026-03-16-tool-annotations/. OWASP MCP Security Cheat Sheet: https://cheatsheetseries.owasp.org/cheatsheets/MCP_Security_Cheat_Sheet.html. A2A and MCP: https://a2a-protocol.org/latest/topics/a2a-and-mcp/.

OWASP LLM Top 10 hub: https://genai.owasp.org/llm-top-10/. LLM01:2025: https://genai.owasp.org/llmrisk/llm01-prompt-injection/. OWASP Top 10 for Agentic Applications 2026: https://genai.owasp.org/resource/owasp-top-10-for-agentic-applications-for-2026/. UK NCSC, 8 December 2025: https://www.ncsc.gov.uk/blog-post/prompt-injection-is-not-sql-injection.

Dual LLM, 25 April 2023: https://simonwillison.net/2023/Apr/25/dual-llm-pattern/. Lethal trifecta, 16 June 2025: https://simonwillison.net/2025/Jun/16/the-lethal-trifecta/. CaMeL, Debenedetti et al., 2025: https://arxiv.org/abs/2503.18813. CaMeL note, 11 April 2025: https://simonwillison.net/2025/Apr/11/camel/.

OpenTelemetry traces: https://opentelemetry.io/docs/concepts/signals/traces/. GenAI conventions: https://github.com/open-telemetry/semantic-conventions-genai. GenAI observability note, 14 May 2026: https://opentelemetry.io/blog/2026/genai-observability/.

NIST AI RMF 1.0: https://www.nist.gov/itl/ai-risk-management-framework. NIST AI 600-1: https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-generative-artificial-intelligence.

The morning chapter remains the lecture. The matching simulation morning remains the procedure. This companion is the defense. A letter stays data. A live fact comes from a tool. A high-risk write waits for the named person. The store is the outcome. The runner's trace is the path.
