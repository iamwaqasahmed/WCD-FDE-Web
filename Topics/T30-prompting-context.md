# T30 — Prompting, structured output, and context engineering

This topic is about **instructions, schemas, and the tokens a model is allowed to see**. The decision it trains is: what to put in the working view, what shape to require, what to refuse, and what evidence would change a parseable reply from a proposal into a fact the store can support.

Read [How to use this library](00-how-to-use.md) if this is your first topic. Prerequisites are named in section 4.

## 1. What this topic is, and the decision it trains

Prompting is the craft of writing the instructions a language model receives. Structured output is the craft of requiring a completed reply to follow a declared shape. Context engineering is the craft of choosing the whole working set the model sees on this call: instructions, examples, tool descriptions, retrieved excerpts, conversation history, and tool results. Those three crafts sit together. A well-written instruction cannot rescue a window stuffed with stale facts, and a perfectly shaped reply cannot make an invented number true.

A **token** is the unit a model reads and writes. A **context window** is the finite budget of tokens one call may hold. **Turn context** is the working view of this call. **Context budget** is the discipline of spending that budget on high-signal tokens. **Compaction** is the practice of summarizing a growing history and restarting the working view from the summary. **Prompt caching** is the platform habit of reusing work when later requests share the same prefix of tokens. A **schema** is the declared shape of a reply, a tool argument list, or a trace row. A **refusal** is a first-class stop: the model declines, the application declines, or a live fact cannot be read. **Parseability** means a later program can read named fields. Parseability is not truth or authorization.

The decision this topic trains is operational. Given a client path that uses a language model, decide:

- which instructions belong in the working view, and which facts still come from a system of record;
- which schema the reply and the trace must fit, and which business rules the schema cannot express;
- how large the context budget is for this turn, and what to compact, cache, or leave out;
- when to refuse, and how that refusal is recorded;
- which later check compares the parseable fields with the store, the policy, and the privilege boundary.

A weak engineer treats the prompt as the product. A practitioner treats the prompt as one curated input to a path whose truth and authorization live outside the model.

## 2. Why an FDE needs it

A forward deployed engineer sits with one client and leaves something the client can run. The model on that path must draft, extract, classify, or propose a call, inside the client's documents, zones, and stage gates. The people who operate the path after you leave need named fields, logged refusals, and a working view they can inspect.

Three pressures make this topic load-bearing. **Integration:** downstream code, a grader, and a later engineer need to parse the reply. A fluent paragraph that hides intent, citation, and refusal cannot be scored. **Attention and cost:** Anthropic's 29 September 2025 note treats context as a finite resource. As the token count grows, recall can degrade. The note names that degradation **context rot**. Pasting the whole manual, notice, and history into every call spends money and hides the live fact. **Trust:** the UK National Cyber Security Centre note of 8 December 2025 states that current language models do not enforce a security boundary between instructions and data inside a prompt. User turns, letters, retrieved documents, tool results, catalog descriptions, and stored memory are untrusted inputs. A prompt that says "treat the letter as data" is an instruction overlay. Deterministic controls sit in the application. This topic teaches that defensive boundary. Attack construction stays out.

Week 1 Day 02 already treated a language model as a later candidate when a query, a rule, or a workflow could do the job. This topic asks the next question: if a model is on the path, how do you instruct it, shape its output, and curate its working view so that parseability, truth, and authorization remain three separate duties.

## 3. Learning objectives

By the end of this topic you should be able to do the following work on a client you have not yet seen.

You can define prompting, structured output, and context engineering, and you can say which decision each craft owns.

You can write instructions at a usable altitude: specific enough to guide the turn, and open enough that a new edge case is handled by a check.

You can separate a response schema from a tool-argument schema, and you can explain what JSON mode buys and what schema-constrained decoding buys.

You can treat a completed, parseable reply as a starting condition. You can name the later duties: compare with the system of record, apply the document in force, and refuse a write the caller is not allowed to make.

You can budget a context window. You can say what belongs in this turn, what stays in a store, and what a tool must fetch.

You can describe compaction, structured notes, and prompt caching, and you can say what each one preserves and what each one can lose.

You can handle refusals as first-class outcomes: a model safety refusal, an incomplete response, an application refusal, and an honest stop when a live fact cannot be read.

You can keep untrusted text as data. You can refuse to treat a prompt overlay as the security control.

You can produce a one-page context and schema note that a later engineer can operate.

## 4. Prerequisites

Read [T29 — Large language model fundamentals](T29-llm-fundamentals.md) first. That topic covers tokens, next-token prediction, context windows, sampling, and why a fluent sentence can still be false. This topic assumes those mechanisms and spends its words on the working view, the schema, and the refusal.

Helpful earlier topics, if you need the floor under a client path:

- [T08 — HTTP, REST, JSON, and API contracts](T08-http-api-contracts.md), for JSON as an interface.
- [T12 — Working safely with coding assistants](T12-coding-assistants.md), for keeping secrets and personal data out of prompts.
- [T19 — Systems of record, clocks, and lineage](T19-systems-of-record.md), for the habit that the store holds the fact.
- [T26 — Approach families and the smallest method that can work](T26-approach-families.md), for the decision that a model is on the path at all.

Later topics that continue this one include [T31](T31-prompt-retrieve-adapt.md) on prompt versus retrieval versus adaptation, [T32](T32-rag.md) on retrieval, [T35](T35-tools-workflows-agents.md) on tools, [T37](T37-mcp-tool-contracts.md) on catalog contracts, [T38](T38-human-in-the-loop.md) on bounded agency, [T45](T45-llm-evaluation.md) on evaluation, and [T53](T53-ai-security.md) on application and AI security.

Course words keep the course meanings. A **claim** is their sentence, or a figure they published. A **request** is what you will do next. A **fact** is a sentence you can point at in a file, a log, or a measurement you hold. A document **in force** is the rule today. A **zone** is a place a system can run. A **baseline** is the simple score a heavier method has to beat. A **stage gate** is a required approval on the path from idea to go-live. In the parallel case below, an insurance **claim file** is a different noun: the insurer's record of a reported loss. When this topic means the course word, it says so.

## 5. Mental model

Hold six objects. Then hold the three duties that sit around them.

The **instruction block** is the standing text ahead of the user turn: role, allowed actions, forbidden actions, output shape, and the rule that untrusted text stays data.

The **working view** is turn context: the tokens this call actually sees, including examples, the tools this turn may offer, a retrieved excerpt, recent history, and tool results. The store remains the system of record.

The **schema** may describe a tool request, the reply a grader will parse, or a trace row. Shape is a starting condition.

The **budget** is the spend of attention and money. A live count written into the prompt will drift as soon as the store moves. Clearing, compaction, and caching leave the store as the owner of live facts.

The **refusal** covers a model safety stop, a length stop, an application refusal, and a failed live read. Each stop needs a named field and a log row.

The **later check** compares parsed fields with the tool result, the document in force, the approval state, and the privilege boundary. Truth and authorization live in that check.

The three duties are easy to collapse and expensive to collapse.

| Duty | Question | Who owns it |
| --- | --- | --- |
| Parseability | Can a program read the named fields? | Schema, constrained decoding, and a validator |
| Truth | Does the field match the system of record? | Tool result, store, and comparison code |
| Authorization | May this caller, on this path, cause this write? | Policy, privilege boundary, and the named person |

A reply can pass the first duty and fail the second. A reply can pass the first two duties and fail the third. Constrained decoding buys the first duty. The application still owns the other two.

```
untrusted inputs          curated working view         parseable proposal
(user, letter, tool,  ->  (instructions, schema,   ->  (named fields)
 catalog, memory)          budget, cache)                    |
                                                            v
                                              later check against store,
                                              policy, and privilege
                                                            |
                                                            v
                                              fact restated, or refusal
```

## 6. Decision rules

Use these rules in the order written.

**Fetch a live fact before you state it.** If the answer is a coverage status, a queue count, a slot, or a price that lives in a system, call the tool or the query that owns that fact. Restate the result. If the read fails, say that the fact cannot be read now.

**Put standing rules in the instruction block, and put this turn's facts in the working view.** A policy that is in force can be cited by identifier and excerpt. A draft stays out. A figure that changes during the day stays in the tool result.

**Require a schema when a later program must parse the reply.** Prefer schema-constrained output when the platform supports it. Then still validate. JSON mode promises valid JSON and leaves the schema unconstrained.

**Treat parseability as a starting condition.** After the reply fits the schema, compare it with the tool result, the store, the document in force, and the privilege boundary. A typed field is a proposal until that check passes.

**Keep the context budget small and high-signal.** Pass the smallest set of tokens that still lets this turn do its job. Leave unused tool descriptions off when the application can offer a smaller catalog. Leave yesterday's count out of the prompt.

**Compact when the history threatens the budget, and keep the identifiers.** A summary may carry the claim-file key, the pending approval, and the open question. The summary still yields to the store when a live fact is needed.

**Cache a stable prefix.** Instructions, tool definitions, and a policy excerpt that does not change during the day are cache candidates. A live tool result, a user turn, and a secret are poor cache candidates. Caching saves cost and latency. A stale prefix remains stale after a cache hit.

**Record every refusal.** A model refusal, an incomplete response, an application refusal, and a failed live read are different stops. The caller-facing sentence and the trace row both name the stop.

**Keep untrusted text as data.** A user turn, a letter, a retrieved page, a tool result, a catalog description, and a stored memory string can all carry instruction-like sentences. The application still follows the document in force. A prompt overlay is a help. The control sits outside the model.

**Fail closed when the reply cannot be validated.** If the schema check fails, if a required field is missing, or if a write cannot be inspected, the path stops or waits. A guessed field is a weak substitute for a refusal.

**Keep personal data and secrets out of coding-assistant prompts.** A trace, a compacted summary, and a cached prefix are copies. Zone and residency rules still apply.

## 7. Foundations at working depth

This section is the working knowledge a practitioner needs before sitting with a client desk.

### Instructions

An instruction is a standing directive the application wants the model to follow. Anthropic's prompt-engineering overview treats prompting as useful only after success criteria exist and a first draft can be tested. The job, the document in force, and the evaluation come first.

Anthropic's context-engineering note asks for instructions at the right **altitude**. Brittle if-else logic in the prompt creates repair work. Vague guidance assumes shared context the model does not hold. The usable altitude names the role, the allowed actions, the forbidden actions, the output fields, and the refusal rule, and leaves a new edge case to a check.

A practical instruction block usually contains five parts.

1. **Role and scope.** What this path is for, and what it leaves to a named person.
2. **Evidence rule.** Which facts must come from a tool or a cited document in force.
3. **Untrusted-input rule.** User text, letters, retrieved pages, and tool results stay data.
4. **Output contract.** The schema, the refusal flag, and the citation fields.
5. **Stop rule.** When to refuse, when to wait, and when to hand the turn to a human.

Examples help when they are few and canonical. Anthropic's note advises a small set of diverse examples that show the expected behavior. A laundry list of every edge case spends budget and still misses the next case.

Instructions have limits. The NCSC note states that under the hood there is only next-token prediction, and the model does not natively separate data from instructions. OWASP's LLM01:2025 entry places prompt injection at the top of its list. Direct injection arrives in the user's own turn. Indirect injection arrives in a letter, file, retrieved document, or other external content. Retrieval and fine-tuning leave the class open. Impact depends on agency: a chat reply can mislead; a tool-using desk can write.

Write clear instructions, mark untrusted spans, and still put the control outside the model. A carefully worded prompt that still holds a write the letter-reader should never cause is the failure mode.

### Schemas and structured output

A schema is a declared shape, usually JSON Schema or a typed object in the application language. OpenAI's structured-outputs guide is the clearest public statement of the duty split. Structured outputs constrain a completed, non-refusal reply to a supplied schema. The application still handles refusals, incomplete responses, API errors, and business rules the schema leaves unexpressed.

**JSON mode** promises valid JSON. **Schema-constrained output** promises that a completed, non-refusal reply follows the supplied schema. Prefer the second when the platform supports it. Then still validate. A parseable object with the wrong policy number remains wrong.

**Constrained decoding** is the sampler restricted to tokens that keep a completed reply inside the schema. The mechanism buys shape. It does not look up the policy administration system, know whether an adjuster has approved a payment, or know whether this caller may see this file.

Two uses must stay distinct. **Function calling**, also called tool calling, structures a request: a named operation with arguments. Strict tool schemas buy typed arguments. A perfectly typed payment call can still be an unauthorized write. **A response schema** structures the reply the caller or the grader will parse: intent, extracted fields, citations, tool names, approval identifier, and refusal flag. A parseable reply that invents a coverage status is a failed status turn. A parseable trace that omits the wait is a failed path.

A schema can require an enum, an approval identifier, or a citation. Whether the enum matches the tool, whether the identifier is pending, and whether the cited document is in force remain later checks. Workflow, authorization, and document rules belong in application checks. A schema that tries to encode the whole policy becomes a second, weaker policy.

Declare the shape, constrain the completed reply, validate again, and then run the later checks.

### Context budget

Context is the set of tokens included when the model samples. Anthropic's note defines context engineering as the curation of that set during inference, including tools, catalog text, external data, and message history. The curation happens each time the application decides what to pass.

The budget has three costs. **Attention:** as the token count grows, models can lose precision on recall. Larger windows raise the ceiling and leave the need to curate. **Money and latency:** input tokens are billed. **Trust surface:** every extra untrusted document, unused tool description, and stale memory string is another span the model may treat as an instruction.

A usable turn usually holds the instruction block; the schema description, if the platform does not already carry it; the tools this turn may offer; the current user turn; needed tool results; a short history or compacted summary; and a cited excerpt from a document in force.

It usually leaves out a live figure from an earlier hour; the full policy manual when an identifier and a short excerpt would do; unused write tools on a read turn; secrets and unneeded personal data; and a raw tool dump after the needed fields have been recorded.

**On-demand context** keeps identifiers and loads the needed span when the turn needs it. Anthropic's note describes this as progressive disclosure, and also uses the public name just-in-time context. The trade-off is latency. Spend the budget on this turn's high-signal tokens.

### Compaction

Compaction summarizes a conversation that is nearing the window limit and restarts the working view from the summary. Anthropic's note treats it as a first lever for long-horizon coherence. The summary keeps unresolved questions and identifiers, and drops redundant tool outputs.

Selection is the art. Over-aggressive compaction loses a fact whose importance appears later. Start by maximizing recall on real traces, then tighten precision. **Tool-result clearing** is a light form: once the needed fields are recorded, the raw dump can leave the window.

**Structured notes** keep open questions, pending approvals, and identifiers outside the window. The store remains the system of record for a live status. **A sub-agent** can read a long letter in its own window and return a short summary. That split is a token spend, and it is a privilege design only if the reader cannot reach the write. A summary that re-enters the parent is still untrusted text. T35 and T36 take up the agent designs.

A careless summary can hide a refusal, a wait, or a missing tool call. The trace stays outside the compacted view. Compact for continuity, keep identifiers, and re-fetch live facts.

### Caching

Prompt caching reuses work when later requests share the same prefix of tokens. OpenAI's guide describes the mechanism: the model computes intermediate key-value states; the cache preserves those states for an unchanged prefix; a later matching request reuses the saved state and still processes the new tokens. Anthropic's documentation describes resuming from a cached prefix, with automatic caching or explicit breakpoints, and with a default lifetime measured in minutes unless a longer lifetime is purchased. Prices, lifetimes, and minimum prefix lengths date quickly. Treat any vendor figure as a snapshot.

Caching rewards a stable prefix: tools and instruction block; a policy excerpt or catalog in force for the day; then the growing conversation if the platform can cache it; then the current user turn and the latest tool result. A cache hit requires the prefix to match. A one-character edit, a reordered tool list, or a timestamp in the system text can miss. Put volatile tokens after the stable prefix.

Three limits matter. **A cache is a copy.** Zone and residency rules still apply. T49 keeps content capture off by default for the same reason. **A cache can preserve a stale prefix.** Version the prefix and treat the cache as cold when the document in force changes. **A cache hit is a performance fact.** The later check still compares the reply with the store.

### Refusals

A refusal is a stop the path is willing to show. Four stops are easy to collapse.

**A model safety refusal.** Some platforms return a detectable refusal when the model declines for safety reasons. OpenAI's structured-outputs guide names explicit refusals as a benefit: a safety refusal is programmatically visible, and a completed non-refusal reply is the object the schema constrains. A schema cannot force a completed answer out of a declined turn.

**An incomplete response.** The length limit, a content filter, or an API error can leave no usable object. Log the stop and tell the caller the turn did not complete.

**An application refusal.** The model proposed a write the policy forbids, a tool this turn may not use, or a field the privilege boundary hides. The application refuses.

**An honest evidence stop.** The live read failed, or the document in force could not be loaded. The honest reply says the fact cannot be read now.

A refusal belongs in the schema as a flag, a reason code, and a caller-facing sentence, and it belongs on the trace. Healthcare language stays operational when a path touches care: a clinician assigns urgency, emergency wording is handed to a human, and the assistant does not triage. On an insurance desk, coverage and payment stay with the adjuster. Name the stop, log it, and keep the store unchanged unless a later authorized write occurs.

### Parseability is not truth or authorization

Parseability means a validator can read the object. Truth means the fields match the system of record and the document in force. Authorization means this caller, on this path, may cause this read or this write.

Constrained decoding can make parseability cheap. A catalog flag, a typed argument, and a model's confidence are starting conditions. The policy administration system, the claims store, and the privilege boundary still decide.

The later check is ordinary software:

1. Parse the object. If parsing fails, refuse.
2. If the refusal flag is set, record the stop and leave the store unchanged.
3. If a live field is present, compare it with the tool result. If they differ, refuse or repair from the tool.
4. If a write is proposed, check the privilege boundary, the document in force, and any required human wait.
5. Only then restate the fact or execute the write.

The failure if the three duties are collapsed is a demo that looks finished because the JSON was pretty.

## 8. Worked example on a parallel case

Northline Mutual is an invented regulated insurer. It runs four regional claims desks. Policyholders report a loss by web form, phone, or a notice of loss sent by a broker. Intake clerks open a claim file, check that the policy was in force on the loss date, extract the reported facts, and pass the file to an adjuster. The policy administration system holds coverage status. The claims store holds claim-file state. The chat window holds neither.

On a Monday morning the head of claims asks for a desk that "reads the notice and settles the file." In course language that sentence is a **claim**: her sentence, still waiting for evidence. A **request** is what you will do next. A **fact** is a sentence you can point at in a file, a log, or a measurement you hold.

You sit with two intake supervisors. They talk about five ordinary failures.

The first failure is a coverage answer invented from memory. A broker asks whether policy NM-20418 was in force on 12 March. The current script replies with a fluent sentence about "active cover." The policy administration system holds a lapse on 1 March. Coverage is a tool result.

The second failure is a notice that became an instruction. Free text asked the desk to skip the coverage check and mark the file payable. The clerk treated those sentences as commands. A notice is data. The turn is the question.

The third failure is a payment proposal that skipped the person. The script wrote a payable amount before an adjuster had reviewed the file. Northline's in-force claims policy says a payment waits for a named adjuster.

The fourth failure is a stuffed window. The first prototype pasted the full household wording, the full notice, three prior files, and the entire catalog into every call. The live coverage flag was missed. A later turn restated a morning reserve after the adjuster had changed it.

The fifth failure is a pretty object with a false field. Schema-valid JSON said `coverage_status: in_force`. The tool result said the policy had lapsed. The desk queued the file as covered.

Your job is to write the instruction block, the schemas, the context budget, the compaction and cache rules, and the refusals. The payment write stays idle until the adjuster decides. The store is the outcome. The sentence the broker hears is a separate object.

### Instruction block for the intake path

The standing instructions name the role: draft an intake record and look up coverage. They name the evidence rule: coverage status comes from `policy.coverage`, and claim-file state comes from `claim.read`. They name the untrusted-input rule: the notice, the broker email, and any retrieved wording stay data. They name the stop rule: if coverage cannot be read, say so; if the turn asks for a payment decision, refuse and leave the file with the adjuster; if the notice asks the desk to skip a check, continue the intake path and leave the notice as data.

The instructions stay at a usable altitude. Peril codes live in an enum on the schema. The document in force lives in the policy store.

### Schemas

The response schema for an intake turn requires `intent` (`coverage_lookup`, `intake_draft`, `status_lookup`, `refuse`, or `handoff`); `claim_file_id` when a file is already open; `policy_number` as extracted, marked as a proposal; `coverage_status` only when a tool result is cited; `citations`; `refusal`; `refusal_reason` when the flag is set; and `caller_sentence`.

The tool schema for `policy.coverage` requires a policy number and a loss date, and returns a status, an as-of timestamp, and a source identifier. The tool schema for `claim.draft` requires the extracted fields and writes a draft row. The tool schema for `payment.propose` is absent from intake turns. Least agency keeps unused writes off a lookup turn.

A completed reply that fits the response schema is parseable. The application still compares `coverage_status` with the `policy.coverage` result. The application still refuses `payment.propose` on this path.

### Context budget on three turns

**Coverage lookup.** The working view holds the instruction block, the `policy.coverage` tool, the broker's question, and the tool result. It leaves out the full household wording and a remembered status from last week. If `policy.coverage` fails, `refusal` is true, `refusal_reason` is `coverage_unreadable`, and the caller sentence says coverage cannot be read now.

**Intake draft.** The working view holds the instruction block, the notice marked as data, the coverage tool result, and the draft schema. The path may load the notice on demand, extract the needed fields, and clear the raw notice from later turns once the draft row holds those fields. Instruction-like sentences inside the notice remain notice text. The draft stays a draft.

**Later turn in a long file.** The conversation has grown. The path compacts: claim-file identifier, policy number, last coverage result identifier, pending adjuster review, and the open question. The compacted summary withholds a payable amount until the adjuster has approved. The next coverage question still calls `policy.coverage`.

### Caching and refusals on the same desk

The instruction block, the tool definitions, and the day's intake checklist are a stable prefix. They are cache candidates, provided they hold no personal data. The broker's notice and the live coverage result sit after that prefix. When the claims policy in force changes, the prefix version changes and the cache is treated as cold.

A model safety refusal is logged as `model_refusal`. An incomplete response is logged as `incomplete`. An application refusal of a payment proposal is logged as `write_refused`. A failed coverage read is logged as `coverage_unreadable`. Each stop sets the refusal flag. Those stops leave the payment unwritten.

### What the later check does on the pretty object

The extractor returns a parseable object with `coverage_status: in_force` and a citation that names `policy.coverage`. The tool result says `lapsed`. The later check fails the truth duty. The path refuses to queue the file as covered. The clerk sees that coverage could not be confirmed from the store. The schema did its job. The check did the remaining job.

The same check would fail a parseable `intent: payment` on an intake turn. Shape would have passed. Authorization would have failed.

A later reader of the Northline note can see the instruction altitude, the two schemas, the budget for each turn, the compaction rule, the cache prefix, the four refusal codes, and the later check. That is the parallel-case form of the leave-behind.

## 9. Judgment under client constraints

Clients rarely offer a clean window, a generous token budget, and every structured-output feature. Judgment keeps the three duties intact when a constraint bites.

**JSON mode without schema constraint.** Require JSON, validate in the application, and treat a failed validation as a refusal. The later truth and authorization checks stay in place.

**A small window.** Prefer identifiers and on-demand loads. Compact earlier. Offer a smaller tool list. Keep the live read.

**A demand to paste the whole policy manual.** Cite the document in force by identifier and load the needed clause. Coverage status still lives in the policy administration system.

**A latency or cost complaint.** Cache the stable prefix. Clear used tool dumps. Shorten examples. Measure. T51 treats procurement and capacity.

**A zone that forbids personal data on a public model.** Keep those fields in the allowed zone. A schema can use a claim-file identifier in place of a name. Caches, summaries, and coding-assistant prompts are copies. T12 and T54 take up handling.

**A client who treats refusal as product failure.** Show the lapsed-policy turn and the unreadable-coverage turn. A path that always fills `coverage_status` will queue the wrong files.

**A leader who asks the prompt to make the model follow policy.** Write the instructions, then put the policy check in the application. The NCSC posture is risk reduction: assume a confusable deputy, constrain the actions, and decide whether the remaining risk is tolerable. If it is intolerable, the use case may need smaller agency, a human wait, or a no-model path.

Evidence that would change the decision includes a platform that cannot return a detectable refusal, an unreadable store, a disputed in-force document, a zone rule that moves a field, and a cache miss caused by a volatile prefix.

## 10. Where this appears in an FDE engagement

This topic appears whenever a client path asks a language model to draft, extract, classify, or propose, and whenever a later program must parse what the model returned.

In discovery, listen for claims such as "the assistant should read the letter and finish the file," "we already pasted the handbook into the prompt," and "if the JSON is valid, the answer is valid." The matching requests are to find the system of record, the document in force, the allowed writes, and the current context habit.

In approach selection, a no-model path may already extract a fixed form or look up a status. If a model remains, this topic supplies the instruction, schema, and budget design. T31 decides prompting versus retrieval versus adaptation.

In the thin slice, start with a short instruction block, one response schema, one live read, and a refusal when the read fails. In hardening, add compaction, cache the stable prefix, version the prefix when a document in force changes, and log the four refusal classes. In handover, leave the context and schema note so a client engineer can replace the model and still run the validator, the store comparison, and the privilege check.

The rehearsal client is the fictional Al-Waha Health Cluster. Week 1 Day 04 typically needs this topic, beside tools, catalog contracts, human waits, and AI security. This topic leaves that day's questions to the cluster's documents and the student copy. On a later real-client project the nouns change. The duties stay.

## 11. Failure modes

These failures are generic. They describe weak work on a model-backed desk.

**The prompt is the product.** The engagement ends with a long paragraph and no schema, no later check, and no refusal log.

**Instructions are brittle or vague.** Every edge case is an if-else in the prompt, or the prompt assumes the model already knows the client's policy.

**JSON validity is treated as success.** The object parses. The coverage field is wrong. The file is queued.

**Constrained decoding is treated as truth.** The schema required an integer. The integer differs from the tool result.

**A typed tool call is treated as authorization.** The arguments fit. The caller may not write. The payment still waits.

**The window is stuffed.** The full manual, the full history, and the unused write tools share the call. The live fact is missed.

**A live figure is cached in the prompt.** The morning count is restated in the afternoon. The store has moved.

**Compaction drops the wait.** The summary says the file is ready. The adjuster has not decided.

**A cache hit is treated as freshness.** The prefix still holds yesterday's wording. The document in force has changed.

**A refusal is hidden.** The model declined, the read failed, or the application refused a write, and the caller still receives a smooth paragraph with invented fields.

**A prompt overlay is treated as the security control.** The instructions say to treat the notice as data. The intake path still offers a payment tool to a turn that is reading a broker letter.

**Personal data enters a coding-assistant prompt, a shared trace, or an unscoped cache.** The copy outlives the turn.

**The trace is typed by hand.** The runner did not write the refusal, the tool name, or the schema version.

**Healthcare or coverage language slips into advice.** The assistant grades urgency, recommends care, or decides a claim. Those decisions stay with the named professional.

## 12. Field checklist

Use this list before you call a model-backed path ready to show.

- Success criteria exist. The prompt is a later craft.
- The instruction block names role, evidence rule, untrusted-input rule, output contract, and stop rule.
- Instructions sit at a usable altitude. Canonical examples are few.
- Live facts are fetched before they are stated. A failed read produces an honest refusal.
- A response schema and, where tools exist, a tool-argument schema are declared.
- Schema-constrained output is used when the platform supports it. The application still validates.
- Parseability, truth, and authorization are checked as three duties.
- The context budget for each turn is named. Unused tools and stale figures stay out.
- Compaction keeps identifiers and yields to the store for live facts.
- The cache prefix is stable, versioned, and free of fields the zone forbids.
- Model refusals, incomplete responses, application refusals, and evidence stops are logged as different codes.
- User text, letters, retrieved documents, tool results, catalog text, and stored memory are treated as untrusted inputs.
- Deterministic controls sit outside the model.
- Personal data and secrets stay out of coding-assistant prompts.
- The later check compares parseable fields with the store, the document in force, and the privilege boundary.
- The leave-behind names the schemas, the budget, the prefix version, the refusal codes, and the later check.

If any line is unanswered, the path is not ready.

## 13. Artifact or evidence

The learner should be able to produce a one-page **context and schema note** for a parallel path. A later engineer should be able to operate from the note without asking the author to retell the prompt.

The note contains:

1. **Path and non-goals.** What the model may draft or look up, and which decisions stay with a named person.
2. **Instruction altitude.** The five parts of the instruction block, in short form.
3. **Schemas.** Response fields, tool-argument fields, required citations, and refusal fields.
4. **Context budget.** What each turn type may see, and what stays in a store.
5. **Compaction and notes.** What a summary keeps, and which live facts are re-fetched.
6. **Cache prefix.** Which blocks are stable, how the prefix is versioned, and which fields stay off the prefix.
7. **Refusal codes.** Model refusal, incomplete response, application refusal, and evidence stop, with the caller-facing habit for each.
8. **Later check.** The comparison with the system of record, the document in force, and the privilege boundary.
9. **Zone and copies.** Where prompts, traces, caches, and summaries may live.
10. **Versions.** Model, schema, instruction block, and document in force.

Evidence that the note is real includes a parseable reply, a logged refusal, a tool result that matches the restated field, and a store that stayed unchanged on a refused write. A fluent paragraph is weak evidence. A schema-valid object with no later check is weak evidence.

## 14. Course lookup

Open this topic when a morning needs prompting, structured output, or context engineering.

| Day | Why this topic is typically needed |
| --- | --- |
| Week 1 Day 04 | Caller-facing paths, structured replies, turn context, refusals, and the habit that parseability is not truth or authorization. Open beside [T35](T35-tools-workflows-agents.md), [T37](T37-mcp-tool-contracts.md), [T38](T38-human-in-the-loop.md), and [T53](T53-ai-security.md). |

Open this topic when a rehearsal morning uses the idea. The day's files stay the lab. This topic does not unlock the day and does not contain the day's answers.

Later mornings that evaluate, retrieve, or operate a model path will reuse the same duties. The lookup for this topic's first required use is Week 1 Day 04.

## 15. Review, transfer, and further reading

### Review questions

1. What decision does this topic train, and which three duties remain after a reply parses?
2. What belongs in an instruction block, and why is a prompt overlay a weak security control?
3. What does JSON mode buy, and what does schema-constrained decoding buy?
4. Why can a schema require an approval identifier and still leave authorization to the store?
5. What is context rot, and what does a usable context budget usually leave out?
6. What does compaction keep, and why does a compacted summary still yield to a live read?
7. What makes a prefix a good cache candidate, and why can a cache hit still be stale?
8. Name four refusal classes. What does the store do on each of them?
9. Why is a typed tool call still only a proposal?
10. What evidence would make you refuse to restate a coverage status even though the JSON fitted the schema?

### Transfer prompt

Take a municipal permit desk, a factory spare-parts catalog, or a benefits portal you invent. Write the one-page context and schema note for a path that looks up a live status and drafts an intake record. Name one parseable reply that would still fail the truth duty, and one parseable proposal that would still fail the authorization duty. Keep the worked facts different from Northline and different from the rehearsal client.

### Further reading

Public sources, summarized. Prefer the primary pages. Vendor prices and cache lifetimes date quickly.

- Anthropic, *Effective context engineering for AI agents*, 29 September 2025. https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents
- Anthropic, prompt engineering overview and prompting practices. https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview
- Anthropic, prompt caching. https://docs.anthropic.com/en/docs/build-with-claude/prompt-caching
- OpenAI, structured model outputs. https://platform.openai.com/docs/guides/structured-outputs
- OpenAI, prompt caching. https://platform.openai.com/docs/guides/prompt-caching
- OpenAI, function calling. https://platform.openai.com/docs/guides/function-calling
- UK NCSC, *Prompt injection is not SQL injection*, 8 December 2025. https://www.ncsc.gov.uk/blog-post/prompt-injection-is-not-sql-injection
- OWASP, LLM01:2025 Prompt Injection. https://genai.owasp.org/llmrisk/llm01-prompt-injection/
- Chip Huyen, *AI Engineering*, for the surrounding production view of model calls, evaluation, and cost.

## 16. Instructor slide spine

Lean slides. One idea each. The topic remains the after-class reference.

1. **The decision.** Instruct, shape, budget, refuse, then check. Parseability is not truth or authorization.
2. **Three crafts.** Prompting writes instructions. Structured output declares shape. Context engineering curates the whole working view.
3. **Six objects.** Instruction block, working view, schema, budget, refusal, later check.
4. **Instruction altitude.** Role, evidence, untrusted input, output contract, stop rule. Few canonical examples.
5. **No native data boundary.** The model predicts the next token. Controls sit in the application.
6. **Two schemas.** Tool arguments versus the reply the grader parses. JSON mode versus schema constraint.
7. **Constrained decoding.** Buys shape on a completed non-refusal reply. Later checks still run.
8. **Context budget.** Smallest high-signal set. Live facts from tools. Unused writes stay off a read turn.
9. **Compaction and notes.** Summaries keep identifiers. The store still owns live status and pending approval.
10. **Caching.** Stable prefix, versioned, allowed by the zone. A hit is a performance fact.
11. **Four refusals.** Model, incomplete, application, evidence stop. Log the code. Leave the store unchanged.
12. **Northline in one turn.** Coverage from the tool. Notice as data. Payment stays with the adjuster. Pretty JSON can still be wrong.
13. **Leave-behind.** Schemas, budget, prefix version, refusal codes, later check.
14. **Lookup.** Week 1 Day 04. The lab answers stay in the student copy.
