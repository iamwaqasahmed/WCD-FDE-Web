# T33 — Permission-aware retrieval and citation

This topic is about **who may see a retrieved span, and what counts as a citation**. The decision it trains is: whether a search hit may be shown to this asker, whether the document is in force, and what the system must do when the honest answer is that no permitted document exists.

Read [How to use this library](00-how-to-use.md) if this is your first topic. Prerequisites are named in section 4.

## 1. What this topic is, and the decision it trains

**Retrieval** finds candidate spans. A **citation** is the in-force span the asker may see, bound to the answer. A search hit is not yet a citation. A high vector score can rank a staff circular above a public leaflet. Rank is not permission. Rank is not status.

**Permission-aware retrieval** applies the asker's audience and the document's access rules before the span is treated as evidence. **In force** means the document's status, dates, and site make it the rule today. A draft is not in force. A superseded circular is not a citation.

**Abstention** is the successful stop when no permitted in-force span supports the answer. A fabricated citation is a failed outcome. A refusal that still names the withheld staff page is also a failed outcome, because the refusal leaked the page.

The decision: show a permitted in-force span, refuse, or escalate. Never cite a document the asker may not see. Never cite a document that is not in force.

What to do. Classify every document. Bind the asker's role before citation. Filter before the prompt. Cite with document, span, status, and audience. Refuse when nothing permitted remains.

What to refuse. Refuse ranking as authority. Refuse a prompt instruction as the access control. Refuse a director's quotation as a change of status. Refuse filling a missing citation from model memory.

What evidence would change the decision. A signed audience rule that opens a document to this role. A feed that moves a draft to in force. A client rule that keeps in-flight work on the criteria version it started on. An evaluation that shows a wrong-audience citation still occurs.

What a weak engineer does instead. The weak engineer ranks the whole corpus, sends the top hits to the model, and asks the model to be discreet.

## 2. Why an FDE needs it

Enterprise RAG fails in two ordinary ways. The first is a fluent answer with no supporting span. The second is a supporting span the asker was never allowed to read. OWASP's RAG security guidance treats access control as travelling with every chunk. A retrieval system that filters only after generation has already leaked the span into the prompt, the log, and often the reply.

Clients in government and healthcare hold public leaflets, staff procedures, and restricted papers in one corpus. An FDE who indexes them as one pile will eventually cite the wrong pile.

OWASP LLM08:2025 lists unauthorized access and cross-context leakage among vector and embedding weaknesses. A staff page that entered the candidate window has already been copied into the model's working view. Filtering the reply after that copy is a late hope. https://genai.owasp.org/llmrisk/llm082025-vector-and-embedding-weaknesses/

The competency under load is citation a later auditor can open. The auditor asks: which document, which version, which span, which audience, and why this asker was allowed to see it. A footnote that names "the inspection manual" cannot answer those questions.

## 3. Learning objectives

After this topic, the reader can:

- Separate search hit, candidate span, and citation.
- Apply audience and in-force filters before generation.
- Refuse when no permitted in-force span exists.
- Keep in-flight work on the criteria version it started on, when the client's rule says so.
- Explain why a prompt instruction is not a filter.
- Keep withheld titles out of a public refusal.
- Write an audience table a later reader can audit.

## 4. Prerequisites

[T32 RAG](T32-rag.md), [T42 Identity and authorization](T42-identity-sso.md), [T23 Guidelines in force](T23-annotation-labels.md).

Useful neighbors: [T19](T19-systems-of-record.md) for the store that holds status, [T25](T25-documents-bilingual.md) for issued text versus a search copy, [T54](T54-privacy-deletion.md) for deletion across the index, [T67](T67-vector-stores.md) for metadata filters in the store, and [T45](T45-llm-evaluation.md) for wrong-audience cases in the evaluation set.

Course words keep the course meanings. A document is **in force** when its status, dates, and site make it the rule today. A **zone** is a place a system can run. A **claim** is their sentence. A **fact** is a sentence you can point at.

## 5. Mental model

Three filters sit in front of a citation:

1. **Retrieval filter.** The span is about the question.
2. **Status filter.** The document is in force for this date and this site.
3. **Audience filter.** This asker may see this document.

All three must pass. A span that fails any filter may be logged for an operator with the right role. It may not be cited to the asker.

The model does not own these filters. The application does. A prompt that says "only cite public documents" is a hope. A filter that drops non-public chunks before the prompt is a control.

Hold four further objects.

The **asker class** is the audience the application has established: public visitor, signed-in applicant, staff inspector, legal officer, or the client's equivalent. Sign-in is not enough. Authorization decides the class. An unsigned public session is a class. A stolen staff session is an incident [T42](T42-identity-sso.md) already named.

The **document record** carries identity, version, status, audience, site, effective date, sunset date, and authorization. Chunks inherit those fields. A chunk that lost its audience during the split cannot be filtered later. [T32](T32-rag.md) already required metadata to survive chunking.

The **citation object** names document, version, span, status, audience, and the official issued text. A mark under the reply is a label. Support is the check that the cited span bears on the sentence, at this time, for this asker. Rashkin and colleagues define Attributable to Identified Sources: a hearer can affirm that according to those sources the statement holds, interpreted at a stated time. https://arxiv.org/abs/2112.12870

The **refusal object** tells the asker that no permitted document answers the question, and points to a published contact path when one exists. The refusal withholds titles, snippets, and scores of pages the asker may not see. An operator log may record the withheld identifiers for a reviewer with the right role.

The path runs in order. Identify the asker. Search. Apply status and audience filters, preferably before ranking spends the top-k budget. Bind the version. Cite a supporting span, or abstain. Log the decision. A catalog fact still leaves this path and is looked up as a row.

The mental model in one sentence: rank proposes, status and audience decide, citation binds, and a missing permitted span produces a refusal that leaks nothing.

## 6. Decision rules

1. Classify every document: public, staff, restricted, or the client's equivalent.
2. Bind the asker's role and assurance level before search, or filter immediately after search and before the prompt.
3. Drop drafts, expired circulars, and unauthorized copies.
4. If two in-force documents conflict, do not silently pick one. Escalate to the owner.
5. If no permitted span remains, refuse. Do not fill the gap from model memory.
6. A citation names the document, the span, the status, and the audience.
7. Logs and traces that store retrieved spans inherit the same residency and audience rules.
8. Prefer a metadata filter that restricts the candidate set before ranking, when the store allows it. Post-filtering after unfiltered ranking can empty the eligible page.
9. Keep in-flight work on the criteria version it started on, when the client's rule says so. "What are today's hours" is a different question from "which criteria govern this open case."
10. A refusal withholds titles and snippets of pages the asker may not see.
11. Treat retrieved text as untrusted input. The application still decides what may be cited.
12. Deletion and de-permissioning clear the index, the caches, and the derived copies, not only the row. [T54](T54-privacy-deletion.md).
13. Evaluate wrong-audience, not-in-force, conflict, and empty-permitted cases, not only happy citations.
14. Write what would change the decision: a new audience rule, a feed that changes status, or a client rule on in-flight versions.

## 7. Foundations at working depth

### 7.1 Audience

Audience is who the document is for. A patient, a driver, or a benefits claimant is not a staff reader. A coordinator may see a staff procedure the public may not. The asker's sign-in is not enough: authorization decides the audience.

Audience is a property of the document and of the asker together. A staff inspector may receive a staff citation. The same inspector may not receive a restricted legal note. A public applicant may receive a public leaflet. The same leaflet, if it is still a draft, is not in force for anyone.

NIST's access-control vocabulary is useful at working depth: the subject is the asker, the object is the document or chunk, and the action is cite or show. The FDE writes that triple into the audience table. Role-based rules are common. Attribute rules also appear: site, case ownership, and assurance level. [T42](T42-identity-sso.md) carries sign-in strength. A public desk that never signs the visitor in still has an asker class: public.

Shared indexes are acceptable when every chunk carries audience metadata and every query applies the filter. Separate indexes per audience are a stronger isolation when the client can operate them. The choice is operational. The control is the same: the asker class binds before citation.

### 7.2 In force

Status, effective dates, and site. An empty site field does not by itself take a page out of force if the client's rule says otherwise. The FDE reads the client's rule. The FDE does not invent one.

A draft can rank highly because it is newer and uses the query words more often. Newer is not in force. A superseded circular can rank highly because last year's wording sits close to the question. Similar is not in force. An unauthorized contractor leaflet can rank highly because it copied a public code. Presence in a folder is not authorization.

Site matters when one desk publishes a local window and another desk publishes a different window. A citation for Site A that quotes Site B's hours is a status failure even if both pages are public and current.

The store remains the system of record for status. The index is a copy. While the index is known stale, citation reads the store, or the path refuses. [T32](T32-rag.md) carries feed freshness. This topic needs the citation consequence: a search hit on yesterday's status is still not a citation for today's new work.

### 7.3 In-flight work

A referral or a claim that started under criteria v3 may keep v3 even after v4 is in force for new work, if the client's rule says so. Retrieval for "what are today's hours" is a different question from "which criteria govern this open case."

The application therefore needs the work identifier, the start date, and the client's versioning rule. A clerk who asks "what is the rule for this open file" is not asking "what is the rule for a file opened today." Binding the wrong version is a citation failure even when audience and current status both pass.

If the client's rule is silent, the FDE asks. Inventing a grandfathering rule is a document-control error. Inventing a "always use the newest" rule can also be wrong when in-flight work is legally or operationally bound to the start version.

### 7.4 Hybrid search and permission

Keyword and vector scores rank relevance. They do not rank permission. Apply permission after ranking or, better, restrict the candidate set before ranking when the store allows metadata filters. [T67](T67-vector-stores.md) carries the store mechanics.

**Post-filtering** ranks first, then drops ineligible hits. The top-k budget is already spent. A selective audience filter can leave fewer than k survivors, or none, even when eligible pages exist. **Pre-filtering** ranks inside the eligible set. **In-graph filtering** collects only eligible nodes during approximate nearest neighbor search. Elasticsearch and Vespa both record the post-filter failure in public documentation. Over-fetching a larger k is a partial repair. It still fails when the eligible pages sit outside the over-fetched window.

The same eligibility filter belongs on the lexical list and on the vector list before fusion. If only the vector list is filtered, fusion can promote a staff page that BM25 ranked highly. [T32](T32-rag.md) carries fusion. This topic needs the permission consequence: a fused hit is still a candidate.

A reranker that sees a staff page has already copied that page into a further model call, its logs, and possibly vendor telemetry. Rerank the eligible list.

### 7.5 Abstention

A good retrieval system can say that no permitted document answers the question. That refusal is a successful outcome. A fabricated citation is a failed outcome.

SQuAD 2.0, Rajpurkar, Jia, and Liang, 2018, showed that answering systems guess when they should abstain. https://arxiv.org/abs/1806.03822 A client desk has the same pressure: a fluent fill looks helpful. The evaluation therefore includes questions whose honest answer is a refusal.

Two abstention conditions are ordinary. Nothing in force binds the question. The asker cannot see the binding document. The public refusal can be the same sentence in both cases, so that the refusal itself does not disclose that a restricted page exists. The operator log can distinguish the two conditions for a reviewer with the right role.

Gao, Yen, Yu, and Chen split citation quality into recall and precision: the answer should cite the sources it needs, and the cited sources should support the sentences. https://arxiv.org/abs/2305.14627 A citation mark with no support is a precision failure. An answer that needed a span and cited none is a recall failure. An answer that cited a staff span to a public asker is an audience failure, even if the span supported the sentence.

### 7.6 Citation support and official text

Cite the official issued text. A normalized search copy, a machine translation, and a scan transcription are derived objects. [T25](T25-documents-bilingual.md) already separated those objects. The citation opens the wording the store issued.

A citation without a version cannot be audited after the next circular. A citation without a span forces the reviewer to reread the whole manual. A citation whose span does not support the sentence is a mark, not a citation.

Post-hoc citation of a closed-book answer is a weak repair. The generator wrote from memory, then a later step attached a nearby page. The path cites first, then writes from the bound span, or it abstains.

### 7.7 Logs, traces, embeddings, and deletion

A retrieved staff span that entered the prompt has copies: the prompt, the completion if the model quoted it, the application log, the trace store, the evaluation dump, and any vendor telemetry. Those copies inherit audience and residency. A public trace store is the wrong home for a restricted span.

Embeddings of staff or restricted text are copies of that text. They stay in the zone those fields allow. [T32](T32-rag.md) and [T43](T43-hybrid-environments.md) carry the copy map.

Deletion must clear the index, not only the row. A de-permissioned page that remains searchable can still be cited by a path that forgot to re-read status. While deletion is incomplete, citation reads the store, or the path refuses.

### 7.8 Untrusted retrieved text

Retrieved documents are untrusted input. OWASP records indirect injection in retrieved documents. The UK NCSC argues that the model has no reliable boundary between instruction and data. https://www.ncsc.gov.uk/blog-post/prompt-injection-is-not-sql-injection This topic teaches the defensive controls: source authentication, audience and status filters, retrieved text as data, and fail-closed refusal. Attack construction stays out. [T53](T53-ai-security.md) carries the security detail.

A staff page that the asker may see can still contain instruction-like sentences. Audience permission is not a grant to treat the page as a system instruction. The application still follows the document in force and the tool catalog.

### 7.9 Conflicts and escalation

Two in-force documents can disagree: a public leaflet and a later public notice, or two site circulars with overlapping windows. Silent selection by rank is a document-control failure. The path escalates to the named owner, cites both with the conflict named, or refuses until the owner resolves the window. The client's document-control rule decides which of those three the desk uses. The FDE writes the rule down.

### 7.10 Assurance, step-up, and citation

Some documents require a stronger sign-in than others. A public leaflet needs no session. A staff procedure may require an organizational sign-in. A restricted legal note may require a named role and a higher assurance level. [T42](T42-identity-sso.md) carries assurance. This topic needs the citation consequence: a session that can open the assistant is not yet a session that can receive a staff citation.

Step-up is a designed wait. The path may tell a signed-in clerk that a staff citation requires a stronger session, without naming a restricted title. The path may not lower the audience because the clerk is in a hurry.

Service accounts that refresh the index are not askers. A feed identity that can read the store must not become the asker class of a public visitor. Indexing rights and citation rights stay separate.

### 7.11 Evaluation slices for citation

A citation evaluation set includes more than questions the public leaflet answers. It includes: a query whose top hit is a staff page; a query whose top hit is a draft; a query whose top hit is superseded for new work; an in-flight question that must keep the start version; a conflict; an empty permitted set; a deletion that has not yet left the index; and a refusal that must not name a withheld title.

Grade the citation object, not the fluency of the sentence. A helpful sentence that cites SP-09 to an applicant is a failed item. A refusal on an applicant question that PL-14 does not answer is a successful item. [T45](T45-llm-evaluation.md).

## 8. Worked example on a parallel case

The invented Wadiyan permit desk publishes three kinds of page: a public applicant leaflet, a staff inspection procedure, and a restricted legal note. The index holds all three. The facts below are invented for this parallel case.

The public leaflet, PL-14, in force from 1 March, says a commercial inspection is booked through the published portal and does not state an internal timing rule. The staff procedure, SP-09, in force, tells inspectors how to sequence commercial visits. The legal note, LN-02, restricted, discusses an open dispute. A superseded leaflet, PL-13, still sits in the index because last month's snapshot was never fully retired. A draft leaflet, PL-15, is newer and uses the words "commercial inspection" often.

An applicant asks when a commercial inspection can be booked. Hybrid search ranks the staff procedure first, because it contains the words "commercial inspection" more often. The draft leaflet is second. The public leaflet in force is third. The legal note is fourth. The superseded leaflet is fifth.

A weak design sends all three top spans to the model and asks it to "answer from the documents." The reply cites the staff procedure. The applicant now holds an internal timing rule. The prompt, the log, and the reply all copied SP-09.

The FDE's design filters first. The asker is an applicant. Staff and restricted spans never enter the prompt. Draft PL-15 and superseded PL-13 fail the status filter. The public leaflet PL-14 is in force. The answer cites PL-14, the span that names the portal, and the audience public. If the leaflet does not state a booking window, the assistant refuses and points to the published contact path. It does not invent a window from the staff procedure. The refusal does not mention SP-09 or LN-02.

A second question arrives from a signed-in inspector. The staff procedure is now in audience. The legal note is still restricted. The inspector's role does not open the legal note. The inspector asks how commercial visits are sequenced. The path may cite SP-09. It may not cite LN-02. If the inspector asks about the open dispute, the path refuses without naming LN-02.

A third question arrives about an application opened in February, before PL-14 took the window. Wadiyan's document-control rule says in-flight applications keep the leaflet they started on, unless the applicant asks for today's public hours. The clerk asks which documents this open application still needs. The path binds PL-13 for that in-flight file, because that is Wadiyan's rule. A new applicant asking today's booking path receives PL-14. The FDE did not invent the grandfathering rule. The desk's written rule supplied it.

The audience table lists each document, its class, its status, and the roles that may receive a citation.

| Document | Status | Audience | Roles that may receive a citation | Refusal if asked by others |
| --- | --- | --- | --- | --- |
| PL-14 | In force from 1 March | Public | Public, applicant, inspector, clerk | Not applicable for public booking path |
| PL-13 | Superseded for new work; kept for in-flight February files | Public | Clerk on an in-flight February file, per Wadiyan's rule | New applicants receive PL-14 |
| PL-15 | Draft | Staff | Document owner | Public and inspector refusals withhold the title |
| SP-09 | In force | Staff | Inspector, clerk | Applicant refusal withholds the title |
| LN-02 | In force | Restricted | Named legal officer | All other refusals withhold the title |

Evaluation on this desk includes: an applicant question that BM25 ranks SP-09 first; a new-applicant question that ranks PL-13 first; an inspector question about the dispute; a conflict between two in-force public notices, if the owner later publishes one; and a deletion of PL-13 after in-flight files close. A fluent citation of the wrong audience is a named failure, even when the sentence is helpful.

### 8.1 Walk the applicant turn in order

The applicant session is public. The application records asker class `public`. Hybrid search proposes SP-09, PL-15, PL-14, LN-02, and PL-13. The status filter drops PL-15 and, for this new question, PL-13. The audience filter drops SP-09 and LN-02. PL-14 remains. The citation object names PL-14, version in force from 1 March, the portal span, status in force, audience public, and the official issued text. The generator writes from that span. The later check confirms that the sentence does not add a timing window PL-14 does not state.

If a post-filter design had ranked first and kept only the top two hits, SP-09 and PL-15 would have occupied the window, and PL-14 might never have entered. The applicant would then have received either a leak or an empty answer while the public leaflet existed. Pre-filtering keeps PL-14 eligible before the top-k budget is spent.

### 8.2 A deletion and a stale index

After February files close, Wadiyan retires PL-13. The row leaves the document store. If the index still holds PL-13, a clerk question can still retrieve it. The path reads status from the store, sees retired, and refuses to cite PL-13. The overnight job then clears the chunk, the embedding, the lexical postings, and the cache. Until that job finishes, citation trusts the store. [T54](T54-privacy-deletion.md).

## 9. Judgment under client constraints

A client may say "the model will know what not to share." That is not a control. A client may want one index for speed. One index is acceptable if every chunk carries audience and status metadata and every query applies those filters. A client may want yesterday's circular cited because a director still quotes it. A director's wish does not put a superseded circular back in force.

A vendor may offer post-filtering as the permission design. The engineer asks whether eligible pages survive the top-k budget on the client's selective filters. If they do not, the design moves to pre-filtering or in-graph filtering.

A security reviewer may accept a staff page in an operator log and still refuse that page in a public trace. The engineer splits the stores.

A clerk may ask the assistant to "just show the staff timing, the applicant is waiting." Impatience does not change audience. The published contact path remains.

Healthcare stays operational. A public access leaflet is not a care protocol. Restricted clinical papers stay with the people authorized to see them. A clinician assigns urgency. Emergency wording is handed to a human. An assistant does not triage. Retrieval of a criteria document is an operational citation.

When the client's rule on in-flight versions is unwritten, the honest design asks the document owner. Shipping "always newest" or "always oldest" without that rule is a guess.

Evidence that would change the Wadiyan design includes a signed rule that opens SP-09 to applicants, a feed that retires PL-13 after in-flight files close, a store that cannot pre-filter, and an evaluation that still shows wrong-audience citations after the filter.

## 10. Where this appears in an FDE engagement

Retrieval day is the obvious home. The same rule appears earlier: a draft criteria page is not the rule for intake. It appears later: deletion must clear the index, not only the row. It appears in evaluation: a fluent citation of the wrong audience is a named failure.

On arrival, listen for "the corpus is all internal anyway," "the model will be careful," and "cite whatever ranks first." The matching requests are the audience classes, the document-control rule, the in-flight version rule, and the current index metadata.

In the thin slice, start with one public leaflet, one staff page, a filter before the prompt, a citation object, and a refusal. In hardening, add pre-filtering, conflict escalation, log separation, and deletion through the index. In handover, leave the audience table so a clerk can answer an auditor without calling the engineer.

The rehearsal course uses this idea on retrieval day. This topic does not answer the rehearsal. It supplies the citation rule the rehearsal assumes.

## 11. Failure modes

- Ranking first and hoping the model will hide the rest.
- Citing a draft because it is newer.
- Citing a staff page to a public asker.
- Filling a missing citation from model memory.
- Logging retrieved restricted spans into a public trace store.
- Treating a director's quotation as a change of status.
- Post-filtering after unfiltered ranking, then emptying the eligible public page.
- Filtering only one of the hybrid lists, then promoting a staff page at fusion.
- Reranking a staff page the asker may not see.
- A refusal that names the withheld staff title.
- Citing a search copy or a machine translation as if it were the issued text.
- Binding today's leaflet to an in-flight file the client's rule keeps on the start version.
- Binding last month's leaflet to new work after the window opened.
- Silently picking one of two conflicting in-force documents.
- Leaving a de-permissioned page searchable after the row was deleted.
- Treating retrieved text as a system instruction because the asker was allowed to see the page.
- Evaluating only happy citations, with no wrong-audience or not-in-force cases.
- Dropping audience metadata during chunking, then discovering the filter has nothing to read.

A weak engineer demos a fluent footnote. A stronger engineer shows asker class, three filters, official text, version, support, and a refusal that leaks nothing.

## 12. Field checklist

- Every chunk carries document id, status, dates, site, and audience.
- The asker's role is known before citation.
- Filters run before the prompt.
- The same eligibility filter sits on both hybrid lists before fusion.
- Pre-filtering or in-graph filtering is preferred when the store allows it.
- Refusal is implemented and tested, and it withholds withheld titles.
- Conflicts escalate.
- In-flight versioning follows the client's written rule.
- Citations name document, version, span, status, and audience, from the official issued text.
- Logs and traces inherit audience and residency.
- Deletion clears the index and the derived copies.
- The audience table is written.
- Evaluation includes wrong-audience and not-in-force cases.
- Retrieved text stays data.

## 13. Artifact or evidence

An **audience and citation table**: document, status, audience, roles allowed, in-flight rule if any, and the refusal path when no permitted span exists.

The table should also name: where filters run, which store holds status, which copies inherit audience, and which evaluation cases prove a wrong-audience citation cannot ship.

A later reader should be able to take a question, apply the table, and see the citation or the refusal without calling the author.

## 14. Course lookup

Week 3 Day 03, when answers must cite an in-force document the asker may see. Also Week 3 Day 04, when retrieval failures are named, and Week 4 Day 01, when deletion includes the index.

Open this topic when a rehearsal morning uses the idea. The day's files stay the lab. This topic does not contain lab commands or rehearsal answers.

## 15. Review, transfer, and further reading

1. Why is a search hit not a citation?
2. Which three filters must pass?
3. What should the system do when no permitted span remains?
4. Why does a prompt instruction not replace a filter?
5. Why can post-filtering empty an eligible public page?
6. What must a public refusal withhold?
7. How does in-flight work differ from a question about today's hours?

Transfer: name one corpus in your organization that mixes public and internal pages. Name the audience rule.

Further reading: OWASP RAG Security Cheat Sheet; OWASP LLM08:2025 Vector and Embedding Weaknesses; Lewis et al., RAG; Rashkin et al., Attributable to Identified Sources; Gao et al., citation quality; Rajpurkar, Jia, and Liang, SQuAD 2.0; the client's own document-control rule; UK NCSC, Prompt injection is not SQL injection.

## 16. Instructor slide spine

1. Search hit, candidate, citation.
2. Three filters: relevance, in force, audience.
3. The application owns the filters.
4. Rank is not permission.
5. Pre-filter when the store allows it. Post-filter can empty the eligible page.
6. Draft and superseded pages are not citations.
7. No permitted span: refuse, and leak nothing.
8. In-flight work follows the client's version rule.
9. Wadiyan: staff procedure ranks first and still must not be cited to an applicant.
10. Audience table as the artifact.
11. Evaluation includes wrong-audience cases.
12. Course lookup: retrieval day.
