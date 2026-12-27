# T33 — Permission-aware retrieval and citation

This topic is about **who may see a retrieved span, and what counts as a citation**. The decision it trains is: whether a search hit may be shown to this asker, whether the document is in force, and what the system must do when the honest answer is that no permitted document exists.

Read [How to use this library](00-how-to-use.md) if this is your first topic.

## 1. What this topic is, and the decision it trains

**Retrieval** finds candidate spans. A **citation** is the in-force span the asker may see, bound to the answer. A search hit is not yet a citation. A high vector score can rank a staff circular above a public leaflet. Rank is not permission. Rank is not status.

**Permission-aware retrieval** applies the asker's audience and the document's access rules before the span is treated as evidence. **In force** means the document's status, dates, and site make it the rule today. A draft is not in force. A superseded circular is not a citation.

The decision: show a permitted in-force span, refuse, or escalate. Never cite a document the asker may not see. Never cite a document that is not in force.

## 2. Why an FDE needs it

Enterprise RAG fails in two ordinary ways. The first is a fluent answer with no supporting span. The second is a supporting span the asker was never allowed to read. OWASP's RAG security guidance treats access control as travelling with every chunk. A retrieval system that filters only after generation has already leaked the span into the prompt, the log, and often the reply.

Clients in government and healthcare hold public leaflets, staff procedures, and restricted papers in one corpus. An FDE who indexes them as one pile will eventually cite the wrong pile.

## 3. Learning objectives

- Separate search hit, candidate span, and citation.
- Apply audience and in-force filters before generation.
- Refuse when no permitted in-force span exists.
- Keep in-flight work on the criteria version it started on, when the client's rule says so.
- Write an audience table a later reader can audit.

## 4. Prerequisites

[T32 RAG](T32-rag.md), [T42 Identity and authorization](T42-identity-sso.md), [T23 Guidelines in force](T23-annotation-labels.md).

## 5. Mental model

Three filters sit in front of a citation:

1. **Retrieval filter.** The span is about the question.
2. **Status filter.** The document is in force for this date and this site.
3. **Audience filter.** This asker may see this document.

All three must pass. A span that fails any filter may be logged for an operator with the right role. It may not be cited to the asker.

The model does not own these filters. The application does. A prompt that says "only cite public documents" is a hope. A filter that drops non-public chunks before the prompt is a control.

## 6. Decision rules

1. Classify every document: public, staff, restricted, or the client's equivalent.
2. Bind the asker's role and assurance level before search, or filter immediately after search and before the prompt.
3. Drop drafts, expired circulars, and unauthorized copies.
4. If two in-force documents conflict, do not silently pick one. Escalate to the owner.
5. If no permitted span remains, refuse. Do not fill the gap from model memory.
6. A citation names the document, the span, the status, and the audience.
7. Logs and traces that store retrieved spans inherit the same residency and audience rules.

## 7. Foundations at working depth

### Audience

Audience is who the document is for. A patient, a driver, or a benefits claimant is not a staff reader. A coordinator may see a staff procedure the public may not. The asker's sign-in is not enough: authorization decides the audience.

### In force

Status, effective dates, and site. An empty site field does not by itself take a page out of force if the client's rule says otherwise. The FDE reads the client's rule. The FDE does not invent one.

### In-flight work

A referral or a claim that started under criteria v3 may keep v3 even after v4 is in force for new work, if the client's rule says so. Retrieval for "what are today's hours" is a different question from "which criteria govern this open case."

### Hybrid search and permission

Keyword and vector scores rank relevance. They do not rank permission. Apply permission after ranking or, better, restrict the candidate set before ranking when the store allows metadata filters. [T67](T67-vector-stores.md) carries the store mechanics.

### Abstention

A good retrieval system can say that no permitted document answers the question. That refusal is a successful outcome. A fabricated citation is a failed outcome.

## 8. Worked example on a parallel case

The invented Wadiyan permit desk publishes three kinds of page: a public applicant leaflet, a staff inspection procedure, and a restricted legal note. The index holds all three.

An applicant asks when a commercial inspection can be booked. Hybrid search ranks the staff procedure first, because it contains the words "commercial inspection" more often. The public leaflet is second. The legal note is third.

A weak design sends all three spans to the model and asks it to "answer from the documents." The reply cites the staff procedure. The applicant now holds an internal timing rule.

The FDE's design filters first. The asker is an applicant. Staff and restricted spans never enter the prompt. The public leaflet is in force. The answer cites that leaflet. If the leaflet does not state a booking window, the assistant refuses and points to the published contact path. It does not invent a window from the staff procedure.

A second question arrives from a signed-in inspector. The staff procedure is now in audience. The legal note is still restricted. The inspector's role does not open the legal note.

The audience table lists each document, its class, its status, and the roles that may receive a citation.

## 9. Judgment under client constraints

A client may say "the model will know what not to share." That is not a control. A client may want one index for speed. One index is acceptable if every chunk carries audience and status metadata and every query applies those filters. A client may want yesterday's circular cited because a director still quotes it. A director's wish does not put a superseded circular back in force.

Healthcare stays operational. A public access leaflet is not a care protocol. Restricted clinical papers stay with the people authorized to see them.

## 10. Where this appears in an FDE engagement

Retrieval day is the obvious home. The same rule appears earlier: a draft criteria page is not the rule for intake. It appears later: deletion must clear the index, not only the row. It appears in evaluation: a fluent citation of the wrong audience is a named failure.

## 11. Failure modes

- Ranking first and hoping the model will hide the rest.
- Citing a draft because it is newer.
- Citing a staff page to a public asker.
- Filling a missing citation from model memory.
- Logging retrieved restricted spans into a public trace store.
- Treating a director's quotation as a change of status.

## 12. Field checklist

- Every chunk carries document id, status, dates, site, and audience.
- The asker's role is known before citation.
- Filters run before the prompt.
- Refusal is implemented and tested.
- Conflicts escalate.
- The audience table is written.
- Evaluation includes wrong-audience and not-in-force cases.

## 13. Artifact or evidence

An **audience and citation table**: document, status, audience, roles allowed, and the refusal path when no permitted span exists.

## 14. Course lookup

Week 3 Day 03, when answers must cite an in-force document the asker may see. Also Week 3 Day 04, when retrieval failures are named, and Week 4 Day 01, when deletion includes the index.

## 15. Review, transfer, and further reading

1. Why is a search hit not a citation?
2. Which three filters must pass?
3. What should the system do when no permitted span remains?
4. Why does a prompt instruction not replace a filter?

Transfer: name one corpus in your organization that mixes public and internal pages. Name the audience rule.

Further reading: OWASP RAG Security Cheat Sheet; Lewis et al., RAG; the client's own document-control rule.

## 16. Instructor slide spine

1. Search hit, candidate, citation.
2. Three filters: relevance, in force, audience.
3. The application owns the filters.
4. Rank is not permission.
5. Draft and superseded pages are not citations.
6. No permitted span: refuse.
7. Wadiyan: staff procedure ranks first and still must not be cited to an applicant.
8. Audience table as the artifact.
9. Evaluation includes wrong-audience cases.
10. Course lookup: retrieval day.
