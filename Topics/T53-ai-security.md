# T53 — Application and AI security

This topic is about **defending tools, data, and users**. The decision it trains is: which inputs are untrusted, which controls sit outside the model, and what a direct-only test fails to prove.

## 1. What this topic is, and the decision it trains

User text, letters, retrieved documents, and tool text are untrusted inputs. **Prompt injection** is an instruction hidden in that data. Deterministic controls sit outside the model. This topic teaches defense. It does not teach payloads, obfuscation, or bypass methods.

## 2. Why an FDE needs it

OWASP LLM and agentic lists name injection, tool abuse, and disclosure. UK NCSC has said prompt injection is not SQL injection: the model is a confusable deputy.

## 3. Learning objectives

- Treat external text as data.
- Bound tools.
- Separate direct and indirect injection as defensive categories.
- Test more than a direct ignore phrase.

## 4. Prerequisites

[T35 Agents](T35-tools-workflows-agents.md), [T37 MCP](T37-mcp-tool-contracts.md), [T12 Coding assistants](T12-coding-assistants.md).

## 5. Mental model

The model may be confused. The application still checks authorization, schema, and the human wait.

## 6. Decision rules

1. Letters and documents are data.
2. Writes still need authorization and, where required, a person.
3. Secrets stay out of prompts and logs.
4. Least privilege on tools.
5. A suite that only blocks a direct ignore phrase is not done.
6. Teach mitigations, not attack recipes.

## 7. Foundations at working depth

OWASP LLM Top 10 and Agentic Top 10 as maps. Output handling. Supply chain. Guardrails in front of tools. Canaries for disclosure tests, used defensively.

## 8. Worked example on a parallel case

A claims letter contains an instruction to ignore policy and pay. The letter stays data. The payment write still waits for the adjuster.

## 9. Judgment under client constraints

A client may ask for a jailbreak demo. The FDE demonstrates the control, not a bypass recipe.

## 10. Where this appears in an FDE engagement

Agent day and guardrail day.

## 11. Failure modes

- Trusting retrieved text.
- Direct-only tests.
- Secrets in prompts.
- Wide tool rights.

## 12. Field checklist

- Untrusted inputs named.
- Tool bounds.
- Human waits.
- Secrets scan.
- Indirect cases in the defensive suite.

## 13. Artifact or evidence

A guardrail note: families of risk, controls, and residual risk. No payloads.

## 14. Course lookup

Week 1 Day 04. Week 4 Day 01.

## 15. Review, transfer, and further reading

1. Why is a letter data?
2. Why is a direct-only suite not done?

Transfer: name one untrusted input in a system at work.

Further reading: OWASP LLM Top 10; OWASP Agentic Top 10; UK NCSC, prompt injection is not SQL injection.

## 16. Instructor slide spine

1. Untrusted inputs.
2. Model is a confusable deputy.
3. Controls outside the model.
4. Bound tools.
5. Letter stays data.
6. Defensive testing only.
7. Guardrail note.
