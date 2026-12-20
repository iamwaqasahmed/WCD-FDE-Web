# DAY PLAN — Lecture Notes / Week 03 / Day 03

**Chapter under review:** `Lecture Notes/Week 03/Day 03.md`  
**Title:** Cite the document in force  
**Action taken:** research and planning only. No files were edited.  
**Spoiler rule applied:** this plan does not print Al-Waha document identities, clause identifiers, citation spans, leaflet titles, leaflet body text, snapshot rows, feed rows, check strings, watermarks, or gold answers.

---

## 1. Score

**Composite: 71 / 100.**

The chapter already does the job the writing standard asks of a student-safe pre-lab lecture. It follows the fifteen-part spine. It uses a disguised parallel case. It teaches a decision: search proposes, the filter disposes, and the citation or the refusal is what the client sees. It keeps Al-Waha at the knowledge level of that morning and asks questions rather than answering them. Word count is **6,412**, inside the 4,000–6,500 band.

The same chapter is thin against the research brief. The ten named topics appear as classroom vocabulary. They do not yet sit on primary sources, production failure modes, or the professional distinctions an FDE needs when a client already owns Elasticsearch, a vector store, a document-management system, and an access-control list. Further reading names Lewis, BM25, DPR, NIST, OWASP, FHIR, OpenAPI, Chip Huyen, and Google SRE in one line each. Reciprocal rank fusion is mentioned once. Anthropic contextual retrieval, ALCE, SQuAD 2.0, AIS, BEIR, OWASP LLM08, the OWASP RAG Security Cheat Sheet, embedding inversion, pre-filter versus post-filter, citation recall and precision, and snapshot-plus-feed change capture are absent.

| Dimension | Score | Judgment |
| --- | --- | --- |
| Spine and voice | 9 / 10 | Fifteen sections present. Professional textbook English. Terms defined. |
| Decision teaching | 8 / 10 | In force, audience, bind, abstain, and sync are decisions, with evidence that would change them. |
| Parallel case | 8 / 10 | Cedar Quay is invented, fully worked, and not Al-Waha. The Thursday failure is operational. |
| Spoiler safety | 9 / 10 | No document identities, spans, or leaflet text. Al-Waha appears as already-released facts and questions. |
| Course consistency | 8 / 10 | Hours stay on retrieval. `local-embed` is a token vector. Clinical urgency stays with a clinician. |
| Length versus standard | 8 / 10 | 6,412 words. Near the ceiling. A rewrite must replace thin prose rather than append. |
| Technical foundations depth | 5 / 10 | Classroom forms are clear. Production RAG, hybrid fusion, ACL inheritance, citation quality, and feed mechanics are sketched. |
| Primary-source grounding | 4 / 10 | Further reading is a name list. The body does not carry the sources the brief named. |
| Requested-topic coverage | 4 / 10 | All ten topics are named. None is taught at working professional depth. |
| Artifact standard | 8 / 10 | Refusal note and audience table have purpose, must-contain, must-not-claim, and traceability. |

**Course-contract score: 82 / 100.** A student can read this chapter, enter the lab, and still discover the day’s constraints.  
**Professional-depth score: 58 / 100.** A practitioner who already knows “RAG” will not yet see why a citation path is an authorization, versioning, provenance, and derived-data problem.

The rewrite target is **6,000 to 6,500 words**, still inside the writing-standard band. The extra research in this plan is instructor depth. The chapter should absorb the decisions and the named sources, and leave the paper-level detail on the further-reading list.

---

## 2. Gaps

### 2.1 RAG, Lewis and colleagues

The chapter treats retrieval as the course family for a document that can change. That family word is correct. The professional origin is missing.

Lewis, Perez, Piktus, Petroni, Karpukhin, Goyal, Küttler, Lewis, Yih, Rocktäschel, Riedel, and Kiela, *Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks*, NeurIPS 2020, named two open problems that this morning still owns. First, providing provenance for a model’s decisions. Second, updating world knowledge without retraining. Their system combined a parametric seq2seq generator with a non-parametric dense Wikipedia index accessed by a neural retriever. They compared RAG-Sequence, which conditions the whole output on one retrieved passage, with RAG-Token, which may use a different passage per token. They reported more specific and more factual generation than a parametric-only baseline, and they treated the retrieved document as a latent variable.

What the chapter must take from that paper, and what it must refuse:

- RAG is a generation recipe. Provenance and updatable knowledge were the stated reasons. A fluent paragraph that cannot name its source has missed the paper’s own problem statement.
- The non-parametric memory is a store the operator can replace. That is why hours and criteria stay off the weights.
- Lewis RAG retrieved Wikipedia passages for open-domain QA. A municipal or clinical policy desk has a harder job: the passage must be in force, visible to this asker, and bound to this piece of work. The paper does not solve audience, status, or in-flight versioning. The chapter should say that plainly.
- RAG-Sequence is closer to a citation path that rests one answer on one bound document. RAG-Token is closer to a synthesis that stitches several passages. Policy answers that mix last year’s circular with this year’s circular are the operational form of uncontrolled multi-passage generation.
- The paper’s retriever ranked by dense nearness. Nearness is a proposal. Citation is a later control.

The current further-reading line, “A retrieved passage still has to be in force and visible to the asker,” is the right course sentence. The body should earn it.

### 2.2 Chunking

The chapter teaches the classroom cut: one clause, blank line as the boundary, clause identifier kept, body remaining in the store. That is the right unit for this engagement, because a citation has to land on a rule a reviewer can open.

Professional chunking is a design choice with measured consequences. Anthropic’s contextual-retrieval note states the failure directly: traditional RAG splits documents into chunks, usually no more than a few hundred tokens, and the split often destroys the context that made the chunk retrievable and usable. Their example is a revenue sentence that no longer names the company or the quarter. Azure’s RAG chunking guidance treats document structure as the first design input: structured and semi-structured documents should be cut on their own boundaries; unstructured prose may fall back to sentence or fixed-size cuts with overlap. LangChain’s chunking guidance records the same trade: small chunks match precisely and can starve the generator of context; large chunks blur topics; overlap of about 10 to 20 percent is a starting point for unstructured text, and structure-aware cuts may need little overlap.

The chapter should add four professional distinctions without changing the classroom unit:

1. **The chunk is the citation unit.** A whole circular is too coarse for audit. A sliding token window can begin mid-condition and end mid-exception.
2. **Structure beats a default splitter when the client’s documents already have clauses, articles, or numbered rules.** Policy text is structured. Cutting on the client’s clause boundary preserves the identifier a later citation needs.
3. **Context loss is a retrieval failure, and it is also a generation failure.** A clause that says “the previous window still applies” is useless unless the chunk, or the metadata on the chunk, still names the document, version, specialty, site, and audience.
4. **Metadata must survive the split.** OWASP’s RAG Security Cheat Sheet treats stripping access-control metadata during chunking as a common compliance failure. Audience, status, version, site, specialty, effective date, and sunset date belong on every chunk.

What the chapter must not do: prescribe LangChain defaults, paste Al-Waha clause text, or name Al-Waha clause identifiers. The parallel case can show a heating circular cut at blank lines, with invented program codes kept intact.

### 2.3 Embeddings

The chapter defines an embedding as a numeric representation used for nearness, describes the classroom token vector, and states that nearness cannot decide status, audience, or authorization. That is the decision. The professional stack underneath is thin.

A working FDE needs five embedding facts.

**Sparse versus dense.** A token or bag-of-words map is sparse: most coordinates are zero, and a shared rare token is a strong signal. A dense embedding from a trained model is a short real-valued vector in which paraphrase can sit near paraphrase even when the words differ. Karpukhin and colleagues, *Dense Passage Retrieval for Open-Domain Question Answering*, EMNLP 2020, showed that a dual-encoder dense retriever could beat a strong Lucene BM25 system on several open-domain QA sets, using inner product or cosine on precomputed passage vectors. Reimers and Gurevych, *Sentence-BERT*, EMNLP 2019, made sentence embeddings comparable by cosine similarity cheap enough for search. Those papers explain why production RAG reaches for dense vectors. They do not retire lexical search.

**Cosine is a ranking, and it is not a probability of truth.** Shared direction pulls two maps together. An empty side scores zero in the classroom form. A high cosine score on a superseded circular is a successful ranking of similar wording and a failed citation.

**The classroom token vector is a deliberate simplification of the same idea.** Yesterday’s register named `local-embed`. Today that name is a token vector: split text, keep a hyphenated code as one token, weight each token by its share of the text, compare by cosine. It is strong on distinctive words and codes. It is weak on paraphrase. The chapter already says this. It should add that a dense model inverts the weakness: stronger on paraphrase, weaker on rare codes unless the pipeline keeps those codes as lexical features. That inversion is one reason hybrid search exists.

**Embeddings inherit the classification of the source text.** OWASP LLM08:2025, *Vector and Embedding Weaknesses*, lists unauthorized access, cross-context leakage, embedding inversion, and poisoning. The RAG Security Cheat Sheet states that embeddings are not anonymized data: inversion, similarity probing, and membership inference can recover source content. Restricted text yields a restricted vector. An index built from staff or restricted pages, or from any text that carries patient identifiers, stays in the zone those fields allow. Logs, traces, backups, and vendor telemetry are copies.

**No embedding model dominates every task.** Muennighoff, Tazi, Magne, and Reimers, *MTEB*, EACL 2023, evaluated embeddings across retrieval, reranking, clustering, and other tasks, and found that no single method led every task. A client who bought “the best embedding model” still needs a retrieval evaluation on the client’s own documents, codes, and asker classes. Day 4 will measure. Day 3 should already refuse a model-leaderboard argument as a substitute for a citation path.

The chapter should keep the classroom token vector as the engagement’s method. It should not send students to train SBERT, stand up FAISS, or call a public embedding API with staff text.

### 2.4 Hybrid search: BM25, vectors, and reciprocal rank fusion

The chapter names vector search, lexical search, BM25, hybrid search, a classroom code boost, a hard in-force keep, and a one-sentence mention of reciprocal rank fusion. That mention is the gap.

**BM25.** Robertson and Zaragoza, *The Probabilistic Relevance Framework: BM25 and Beyond*, 2009, present BM25 as a term-weighting and document-scoring function from the probabilistic relevance framework. Term frequency saturates. Rare terms weigh more. Document length is normalized. Anthropic’s contextual-retrieval note uses the operational picture an FDE can say to a client: a query for an error code such as `TS-999` can miss under embeddings and hit under BM25, because BM25 looks for the string.

**Dense retrieval is not a universal replacement.** Thakur and colleagues, *BEIR*, NeurIPS 2021, evaluated lexical, sparse, dense, late-interaction, and reranking systems across eighteen datasets. BM25 remained a strong zero-shot baseline. Dense retrievers that looked strong in-domain often fell behind BM25 under domain shift. Policy circulars, program codes, and last year’s near-duplicate wording are a domain-shift setting. A client demo that “the vector index found the paragraph” has not shown that the paragraph is the rule.

**Score scales do not add.** BM25 scores are unbounded and query-dependent. Cosine or inner-product scores live on another scale. Elastic’s hybrid-search documentation states the production consequence: combining by rank, or by normalizing first, is more robust than adding raw scores. Reciprocal rank fusion is the usual starting fusion because it needs no score calibration.

**RRF.** Cormack, Clarke, and Büttcher, *Reciprocal Rank Fusion outperforms Condorcet and individual Rank Learning Methods*, SIGIR 2009, score a document as the sum, over rankings, of `1 / (k + rank)`, with `k = 60` fixed after a pilot. Rank, not raw score, is the input. A document that sits high on either list is rewarded. A document that sits high on both lists is rewarded more. Elastic implements the same formula, with a default rank constant of 60, and combines a lexical retriever with a kNN retriever. Anthropic’s standard hybrid sketch is the same pipeline: BM25 list, embedding list, rank fusion, then top-k into the prompt.

**The classroom form is a hybrid, and it is not production RRF.** On this engagement, hybrid means vector similarity, plus a boost when a hyphenated code matches, and a hard keep of documents whose status is in force. The code boost is the lexical half. The in-force keep is a constraint. A rewrite must keep that classroom definition, because the lab implements that form. It must also teach production RRF as the professional method a client will already have, so the student can write the fusion down on a real site.

**Hard constraints sit outside the fusion.** Status, audience, date window, site, specialty, and in-flight version are not ranking features. A draft that wins RRF is still a draft. A staff page that wins RRF is still invisible to a patient. Fusion ranks candidates. Citation accepts or refuses.

**Reranking is a later, costed step.** Anthropic reported that contextual embeddings plus contextual BM25 cut top-20 retrieval failure from 5.7 percent to 2.9 percent, a 49 percent reduction, and that adding a reranker over the top 150 candidates, keeping 20, cut failure to 1.9 percent, a 67 percent reduction. Those figures belong to Anthropic’s evaluation, on their domains, with their models. They are evidence that hybrid plus rerank can help retrieval. They are not a ship criterion for a policy desk, and they do not authorize a citation.

### 2.5 Anthropic contextual retrieval

This topic is absent from the chapter. It belongs in technical foundations, with a clear classroom boundary.

Anthropic, *Introducing Contextual Retrieval*, 19 September 2024, starts from a context-loss diagnosis. A chunk that says revenue grew 3 percent may omit the company and the quarter. Contextual Retrieval prepends a short chunk-specific context, typically 50 to 100 tokens, before embedding and before BM25 indexing. They call the two halves Contextual Embeddings and Contextual BM25. They generate the context with a model that sees the whole document and the chunk. They also note that a knowledge base smaller than about 200,000 tokens can sometimes be placed in the prompt, with caching, and that larger stores need retrieval.

Reported results, which the chapter may summarize and must not paste:

- Contextual Embeddings reduced top-20 retrieval failure by 35 percent, from 5.7 percent to 3.7 percent.
- Contextual Embeddings plus Contextual BM25 reduced that failure by 49 percent, from 5.7 percent to 2.9 percent.
- Adding reranking reduced it by 67 percent, from 5.7 percent to 1.9 percent.
- Embeddings plus BM25 beat embeddings alone. Chunk boundary, embedding model, and top-k remain evaluation choices.

What an FDE should take:

- A chunk that has lost its document identity, version, and audience is a broken citation unit, even if a contextual prefix later repairs retrieval.
- Context can be restored from metadata the store already holds: title, version, status, audience, site, specialty, effective window. A generated prefix is one production option. A deterministic metadata prefix is often the safer option on a regulated desk, because a model-written context can invent a company, a date, or a status.
- Contextual retrieval improves finding. It does not decide citability.
- Prompt-stuffing a small corpus is a real alternative for a tiny public FAQ. A document store with drafts, staff pages, restricted pages, and changing windows is not that FAQ. Stuffing also copies every audience into the prompt.

Classroom boundary: this engagement cuts clauses and keeps identifiers. It does not ask students to generate contextual prefixes. The lecture may name the production technique and the failure it repairs.

### 2.6 OWASP RAG access control

The chapter already has the right allow table: patient sees public; staff sees public and staff; records sees public, staff, and restricted. It already says the filter runs before retrieval returns text to the answer, that sign-in is not audience, and that a high similarity score does not lift a page across the line. That is the course control. The professional control surface is larger.

**OWASP Top 10 for LLM Applications, 2025, LLM08 Vector and Embedding Weaknesses.** Inadequate access control can retrieve and disclose personal or proprietary content. Shared vector stores leak across user classes. Embeddings can be inverted. Knowledge bases can be poisoned. Mitigations include permission-aware stores, partitioning by user class, source authentication, classification tags, and retrieval logs. The sources page already warns that a 2026 list exists and that 2025 numbers are not eternal. The chapter should cite 2025, as the book does.

**OWASP RAG Security Cheat Sheet, Section 4, Access Control Inheritance.** When documents are chunked and embedded, access controls must travel with every chunk. Checking permissions at ingestion and skipping them at retrieval ignores later permission changes. The model must not be asked to enforce access control. Access control is enforced before content reaches the model.

**Section 6, Chunk Isolation.** Pre-retrieval filtering is more secure than retrieve-all-then-filter, because post-filtering still lets restricted documents occupy the candidate window and can leak through scores, logs, and traces. Query-time filters enforce the asker’s boundary before similarity results are returned.

**Section 2, Embedding Privacy.** Treat embeddings as sensitive data under the same controls as the source documents.

**Section 5, Source Attribution.** A regulated answer returns which documents and chunks were used. An unattributed answer cannot be audited.

**Section 11, Caching.** A cached answer must be scoped to the asker’s rights, and it must die when the source document, its permissions, or its status change. Week 4 Day 2 will take up hours-cache invalidation. Day 3 should already say that a cache is a derived copy.

**Section 14, Fail-Closed.** If retrieval fails, do not answer from model memory. If the access-control check fails, return nothing. If attribution cannot be generated, block the response.

**LLM01:2025 Prompt Injection.** Indirect injection arrives in retrieved documents. RAG redistributes that risk. The UK NCSC, 8 December 2025, argues that prompt injection is not SQL injection: the model has no reliable boundary between instruction and data. Deterministic controls sit outside the model. Greshake and colleagues, 2023, showed that retrieved content can steer an application. The chapter already says retrieved text is untrusted. It should add that the application still decides what may be cited and shown, and that a circular can contain model-directed wording.

**Audience versus identity.** Week 2 Day 1 signed the asker in. Sign-in answers who is asking. Audience answers what that asker may see. A signed-in patient is still a patient. Least privilege applies to the candidate set, because the prompt, the logs, the traces, the embeddings, and vendor telemetry are copies.

The rewrite should keep the three-by-three allow table. It should add per-chunk metadata, retrieval-time enforcement, pre-filter rather than post-filter, fail-closed behavior, and the statement that the model is not the access-control list.

### 2.7 Citations and ALCE

The chapter defines a citation as the in-force span the asker may see, carrying document identity, version, status, audience, and span. It separates search from citation. It refuses a title without a version. It keeps Al-Waha identities, spans, and leaflet text out of the notes. That last sentence is a spoiler control and should stay.

Professional citation quality has a literature the chapter does not yet use.

**AIS.** Rashkin and colleagues, *Measuring Attribution in Natural Language Generation Models*, Computational Linguistics 2023, define Attributable to Identified Sources. A statement is AIS when the system provides parts of an underlying corpus, and a generic hearer can affirm “According to P, s,” interpreted at a stated time. Time is in the definition. A citation that ignores the case date, or the start day of in-flight work, fails that test even if the sentence is fluent.

**ALCE.** Gao, Yen, Yu, and Chen, *Enabling Large Language Models to Generate Text with Citations*, EMNLP 2023, introduce Automatic LLMs’ Citation Evaluation. The system retrieves passages, generates an answer, and cites supporting passages. Evaluation has three dimensions: fluency, correctness, and citation quality. Citation quality splits into citation recall, whether the output is supported by the cited passages, and citation precision, whether cited passages are relevant. They use an NLI model in the spirit of AIS. On ELI5, even strong systems lacked complete citation support about half the time. Closed-book generation can look correct and still fail citation, because it cites nothing. Post-hoc citation of a closed-book answer is a weak repair.

What the chapter should teach from ALCE, without turning Day 3 into Day 4’s evaluation lab:

- A citation is a claim that the cited span supports the sentence. Fluency is a separate property.
- Citation recall asks whether the answer is supported. Citation precision asks whether the cited span actually bears on the sentence. A reply that cites a nearby circular “for completeness” can fail precision.
- An NLI or judge score is a measurement aid. Day 4 will say an uncalibrated judge can mark a fluent wrong citation as correct. Day 3 can already say that a reviewer opens the store.
- ALCE’s 100-word passages are an evaluation convenience. This engagement’s citation unit is the client’s clause, with version.

**NIST AI 600-1**, July 2024, suggests reviewing sources and citations in generative outputs, and verifying that retrieval-augmented data is grounded. A citation path is a testable control under Measure.

The rewrite should keep “a search hit is not a citation.” It should add AIS’s “according to these sources, at this time,” and ALCE’s split between a supported answer and a relevant citation. It should still refuse to print Al-Waha spans.

### 2.8 In-force versioning

The chapter already has the course statuses: in force, draft, superseded, unauthorized. It has the half-open window from effective date up to, and not including, sunset. It has site, specialty, notice scope, and in-flight bind. That is the day’s decision core, and it is the strongest technical section in the current draft.

The professional analogues are underused, and they help a mixed cohort.

**FHIR DocumentReference, R5.** Status is `current`, `superseded`, or `entered-in-error`. A separate `version` element is a business version of the document content, distinct from the server’s resource version identifier. That split matters: a storage revision is not the rule generation a referral started under. `entered-in-error` is the public analogue of a page that must not be treated as valid.

**FHIR Composition, R5.** Status moves through preliminary, final, amended, deprecated, and entered-in-error. Many workflows expose only final compositions. A preliminary document is searchable in some stores and is not the released rule. Deprecated means withdrawn or superseded and no longer for use.

**OpenAPI.** The specification requires `info.version` and distinguishes that document version from the OpenAPI Specification version. Clients and reviewers need a named version. A citation that omits version cannot survive the next circular, just as a client that omits API version cannot survive the next breaking change. Deprecation and sunset are published events, not guesses from a newer title.

**Course law stays fictional.** FHIR and OpenAPI are public practice for naming status and version. They are not Al-Waha’s document-management schema, and they are not legal advice.

**Two clocks.** Event time is when the rule applied to the work. Processing time is when the feed recorded the change. A referral that started under the previous generation keeps that generation, unless the client’s own rule says otherwise. Today’s status does not rewrite the start day. Bind chooses the version. Search can find both versions. Citation cites the bound document, or refuses.

**Notice scope.** A generation that is in force for named specialties is in force for those specialties. Other specialties keep the generation that still covers them. Applying a named change to the whole catalog is a bind error.

**Site.** A cluster-wide document matches a cluster case. A facility document matches that facility. Using the cluster window for a facility that published its own window is a bind error, even when both documents are in force.

**Unauthorized.** An unauthorized circular can appear on a change feed without appearing as a legitimate snapshot page. Search may see similar text. Citation refuses it. Source authentication, in OWASP LLM08, is the professional form of the same rule: the store’s authorized pages are the citation universe.

The rewrite should keep every course status rule. It should add FHIR and OpenAPI as public practice for status and named version, and it should keep the two-clock distinction between start day and feed day.

### 2.9 Abstention and SQuAD 2.0

The chapter treats abstention as a successful outcome, with two triggers: nothing in force binds the question, or the asker cannot see the document that would bind it. The refusal must not leak the withheld page. That is the course behavior.

SQuAD 2.0 is the public demonstration that answering systems guess when they should abstain. Rajpurkar, Jia, and Liang, *Know What You Don’t Know: Unanswerable Questions for SQuAD*, ACL 2018, added more than 50,000 unanswerable questions written to look like answerable ones. The questions were relevant to the paragraph, and the paragraph contained a plausible answer of the right type. A system that scored 86 percent F1 on SQuAD 1.1 scored 66 percent F1 on SQuAD 2.0. Humans scored 89.5 percent F1. The paper’s demand is the demand this morning makes of a policy desk: answer when the source supports the answer, and abstain when it does not.

The transfer to this engagement needs three extra controls that SQuAD 2.0 does not contain:

1. **The supporting span must be citable.** A staff clause can support a staff question and still be invisible to a patient. Abstention then fires because of audience, not because the store is empty.
2. **A plausible nearby document is the trap.** Last year’s circular, a neighboring specialty, a leaflet, a catalog row, and a photo transcription can all look like answers. SQuAD 2.0’s plausible-answer design is the same shape: the wrong span is attractive.
3. **The refusal has two wordings.** One says that no document the desk may use binds the answer. The other says that the desk cannot answer from a document the asker may see. Neither wording summarizes the withheld page.

OWASP’s fail-closed rule belongs here. If retrieval is unavailable, the path does not fill the gap from training memory. A clause that is not on file cannot be cited into existence.

The rewrite should keep the two refusal conditions. It should add SQuAD 2.0 as the public evidence that models guess on unanswerable questions, and it should keep the leak-free refusal.

### 2.10 Change feed

The chapter defines a snapshot as the store before the feed, and a change feed as the update. Sync applies the feed, updates status and window, and touches changed identifiers so the index does not keep yesterday’s vectors and yesterday’s status. That is the classroom mechanic. The professional mechanic is derived-data maintenance.

**The store is the system of record. The index is derived.** Google SRE treats derived pipelines as work that must be reprocessed safely. An index that ignores invalidation serves yesterday’s world. Week 4 Day 2 will extend the same habit to caches. Day 3 owns the index.

**Snapshot plus stream.** Debezium’s documentation describes the standard capture pattern: take a consistent snapshot, then stream changes from the point the snapshot began, so that no committed change is missed. Azure Cosmos DB’s change feed is a persistent ordered record of changes that consumers read incrementally from a checkpoint. The classroom snapshot and overnight feed are that pattern in teaching form.

**What sync must update.** Clause text is one field. Status, version, effective date, sunset date, audience, site, specialty, and authorization are the fields that decide citation. A sync that only adds text will keep citing a draft, or keep citing a superseded page for new work. An unauthorized page that arrives on the feed must become uncitable even if search can still see similar wording.

**Idempotent apply.** Replaying the same change must leave the same index. A feed consumer that appends on every replay duplicates chunks. A consumer that ignores deletes or supersession leaves orphans. OWASP’s cheat sheet requires cascading removal: a deleted, de-permissioned, or expired source document must leave the vector store, the caches, and the derived indexes.

**Lag is visible.** Between the store change and the index update, search can still rank the old status. Citation should read status from the store as the feed left it, or the path should refuse while the index is known stale. A silent lag is a silent rollback to the snapshot.

**Unauthorized and unofficial pages.** A feed can introduce a page the snapshot never held. Presence on the feed is not authorization. Citation still requires an authorized, in-force, visible document.

**In-flight work survives supersession.** After sync marks the older generation superseded, new work follows the new window where the notice applies. Work that already started keeps the version it started on. Sync updates the store picture. Bind still uses the start day.

The rewrite should keep snapshot, feed, status update, and identifier touch. It should add derived-data language, idempotent apply, cascading status and permission updates, and the rule that an unauthorized feed row is still not a citation.

### 2.11 Neighboring gaps that the brief implies

**Lost in the middle.** Liu and colleagues, 2023, showed that models use information at the start or end of a long context more reliably than information in the middle. Stuffing last year’s and this year’s circulars into one prompt asks the model to choose the rule, and the relevant clause may sit where the model is weakest. Bind and cite exist so the prompt receives the bound span.

**Hours, catalog, photo, and leaflet are neighboring sources.** A clinic-preparation fact that lives in a catalog row is a catalog lookup. A photo transcription is a photo read. A leaflet is a document. The chapter already says these sources are not interchangeable. The rewrite should keep that sentence and still refuse to paste leaflet text.

**Day 4 measurement.** The chapter already bridges to hidden tests. It should not import Day 4’s failure-family names as today’s lab. It may say that a citation path that cannot later be scored is still a demo.

---

## 3. Sections

Keep the writing-standard spine. Rewrite for depth inside the same fifteen headings. Target 6,000 to 6,500 words. Cedar Quay remains the parallel case. Al-Waha remains questions.

### Opening

Keep the one-paragraph placement: yesterday’s adapter, hours on retrieval, today’s citation path. Add one sentence that retrieval-augmented generation, in the Lewis sense, is the professional name for answering from a store the weights do not hold, and that this morning’s job is the control around that retrieval.

### 1. Field vignette

Keep Cedar Quay, the October application, last year’s circular, the staff note, the superseded January change, and the vendor’s prompt-and-index blame. Add one operational beat: the index had been rebuilt from a snapshot and had not consumed the overnight feed, so search still ranked a page the store no longer treated as the rule for new work. Keep the closing skill list, and add hybrid fusion, citation support, and fail-closed abstention to that list in course language.

### 2. Why this day exists

Keep the engagement history and the sentence that retrieval is an authorization and versioning problem that happens to use search. Add Lewis’s two open problems, provenance and updatable knowledge, as the research reason the family exists. Add that Week 3 Day 2 left hours on retrieval because hours change, and that criteria join that family for the same reason. Keep the competency: building inside identity, data, safety, and residency constraints.

### 3. Learning objectives

Keep the ten current objectives. Add four that the research now requires, still as abilities:

- Distinguish the classroom hybrid, vector nearness plus a code boost plus an in-force keep, from production hybrid search that fuses a BM25 list with a vector list by reciprocal rank fusion.
- Explain why access-control metadata must survive chunking and must be enforced before retrieved text reaches the answer path.
- Explain citation support: the cited span must support the sentence, at the relevant time, for this asker.
- Explain snapshot-plus-feed sync as derived-data maintenance, including status, window, audience, and unauthorized pages.

### 4. Prerequisites

Keep the current prerequisites and the statement that the chapter does not cover lab steps. Add that Week 2 Day 1 sign-in identifies the asker, and that audience is a separate allow rule. Keep the clinical-urgency constraint.

### 5. Mental model

Keep store, index, filter, and citation, and keep the locked-reading-room picture. Add two sentences. The store’s change feed is how the derived index stays honest. The generator may paraphrase a cited clause. It may not choose the rule, lift an audience, or fill a refusal from memory.

A compact path the lecture can draw:

`store snapshot → chunk with metadata → embed → index`  
`asker identity → audience and status filter → hybrid rank → bind version → cite or abstain`  
`change feed → sync status, window, text, and identifiers → citation reads the store as the feed left it`

### 6. Decision rules

Keep every current rule. Add these, in the same imperative voice:

- Write the fusion down. Name the lexical signal, the vector signal, and the hard constraints that sit outside ranking.
- Carry audience, status, version, site, specialty, and window on every chunk.
- Enforce the allow rule before candidates reach the answer path. Do not ask the model to be discreet.
- Cite a span that supports the sentence, with version, at the time that governs the work.
- Abstain rather than answer from memory when retrieval, authorization, or attribution fails.
- Apply the feed idempotently. Update status and window, not only text.
- Treat embeddings as copies of the source text for residency.

Keep the “what would change the decision” paragraph.

### 7. Technical foundations

This is the section that must grow, and the growth must be paid for by tightening later sections.

**Chunks.** Keep the classroom clause cut and the identifier. Add structure-aware chunking as the professional default for policy text. Add Anthropic’s context-loss diagnosis. Add the metadata-survival rule. Keep the warning that a fixed token cut can split a condition from its exception.

**Embeddings.** Keep the classroom token vector, cosine, code tokens, and the paraphrase weakness. Add sparse versus dense, DPR and Sentence-BERT as the dense lineage, MTEB as evidence that no model wins every task, and OWASP LLM08 on inversion and residency.

**Hybrid search.** Keep vector, lexical, BM25, classroom code boost, and in-force keep. Add BEIR’s BM25 baseline, score-scale incompatibility, the RRF formula in words, Cormack’s `k = 60`, Elastic’s production retriever, and Anthropic’s embeddings-plus-BM25 result. State that fusion ranks and constraints decide citability. Mention reranking as a costed production step, not as today’s lab.

**Contextual retrieval.** Add a short subsection: chunks lose document context; a prefix can restore company, date, version, and audience; a metadata prefix is often safer than a generated prefix on a regulated desk; finding still is not citing.

**Audience filters.** Keep the allow table. Add per-chunk ACL inheritance, retrieval-time enforcement, pre-filter rather than post-filter, fail-closed checks, and “the model is not the ACL.”

**Citations.** Keep identity, version, status, audience, and span as the audit handle, without printing Al-Waha values. Add AIS and ALCE: supported, relevant, timed, and openable in the store.

**In force.** Keep the four statuses and the half-open window. Add FHIR DocumentReference status and business version, Composition final versus preliminary, and OpenAPI named version as public practice.

**In-flight bind.** Keep start-day selection. Add the two-clock distinction.

**Abstention.** Keep the two triggers and the leak-free refusal. Add SQuAD 2.0 and fail-closed memory.

**Change feed.** Keep snapshot, feed, status, and identifier touch. Add derived data, snapshot-plus-stream, idempotent apply, cascading permission and status updates, and unauthorized feed rows.

**Untrusted retrieved text.** Keep the current rule. Add LLM01 indirect injection and the NCSC confused-deputy point, at defensive depth only.

**Neighboring families.** Keep catalog, photo, and booking as neighboring jobs.

### 8. Worked example on the parallel case

Keep Cedar Quay’s four page kinds, two heating generations, named-program notice, October in-flight application, and the order index, filter, cite, sync. Deepen four beats:

- Indexing records audience and status on every clause, including drafts, so internal search can find them and citation can refuse them.
- Filter runs before ranking for the resident. The staff note never enters the resident’s candidate set.
- Hybrid ranking uses wording plus the program code. Citation still checks public audience, the 2025 window for this start day, the household program, and the municipal site.
- Sync moves the new generation to in force for the named programs only, marks the older generation superseded for new work, records the unauthorized notice as unauthorized, and leaves the October application on the generation it started on.

Keep the refusal note and audience table as the artifacts the night shift can apply. Keep all facts municipal and invented. Do not import Al-Waha specialties, versions, or leaflet wording into Cedar Quay.

### 9. Judgment under client constraints

Keep the current pressures: prompt stuffing, leader announcements, urgency, newest-as-default, unofficial notices, search hits, prompt filters, unsynced feeds, restricted vectors, and abstention. Add four client sentences an FDE will hear, and the reply:

- “The embedding model is state of the art.” Nearness still does not encode status or audience.
- “We retrieve everything and the model will only use what the user may see.” The prompt is a copy. Filter first.
- “Cite the newest circular.” Newest is the default for new work after the window opens. In-flight work keeps its start version.
- “The feed added a page residents already quote.” Feed presence is not authorization.

Keep the sentence that a second model may check leftover citation failures the deterministic rules cannot express. Deterministic status, audience, window, site, specialty, and bind come first.

### 10. How this appears in Al-Waha

Keep the current already-released facts and the current questions. Do not add document identities, spans, leaflet text, case-file rows, or answers. The questions already cover notice scope, in-flight start day, citable status, asker class, abstention, snapshot versus feed, search hit versus citation, catalog versus leaflet, and index zone. A rewrite may add one question: after the feed moves, which fields besides clause text must the index hold before a citation can be trusted? That question does not answer the lab.

### 11. Failure modes

Keep the current generic failures. Add:

- Score addition of BM25 and cosine as if the scales matched.
- Post-filter after the model has already read a staff page.
- Generated contextual prefixes that invent a status or a version.
- Citation of a fluent unsupported sentence.
- Sync that updates text and leaves status stale.
- Fallback to model memory when retrieval fails.

Keep the close: a weak engineer demos a fluent citation. A stronger engineer shows the filter, the version, the abstention, and the feed.

### 12. Field checklist

Keep the fifteen current checks. Add:

- Write the hybrid fusion and the hard constraints as separate lines.
- Confirm that chunk metadata still carries audience, status, version, and window.
- Confirm that embeddings sit in the zone the source text requires.
- Confirm that a failed retrieval or a failed allow check abstains.

### 13. Artifact standard

Keep the refusal note and the audience table, with the current must-contain and must-not-claim lists. Add to the refusal note: the path abstains when retrieval cannot produce a citable span, and the refusal does not fill from memory. Add to the audience table: the allow rule is enforced before retrieved text reaches the answer, and sign-in does not reclassify a document. Keep the ban on clause text, leaflet text, and invented document identities.

### 14. Bridge into the Student_Copy

Keep the current bridge. Do not name lab files beyond what the current chapter already names. Do not add commands, paste blocks, or check strings. Repeat: leave clause text, document identities, and spans in the files that hold them.

### 15. Review, transfer, further reading

Keep the ten review questions. Add two:

- Why does reciprocal rank fusion use ranks rather than raw BM25 and cosine scores?
- Why must a citation be attributable to an identified source at a stated time?

Keep the transfer prompt, and add: name the change feed or the overnight rebuild, and say what happens to in-flight work when last year’s rule is superseded.

Replace the thin further-reading list with the summarized sources in section 4 of this plan.

### Length budget for the rewrite

| Section | Current role | Rewrite move |
| --- | --- | --- |
| 1–4 | Strong | Add Lewis provenance in section 2. Keep length nearly flat. |
| 5–6 | Strong | Add the path diagram in prose. Add four decision rules. |
| 7 | Thin on research topics | Main expansion. About 1,800 to 2,200 words. |
| 8 | Strong | Deepen four beats. Keep Cedar Quay facts. |
| 9–14 | Adequate | Add client sentences and checklist lines. Keep spoiler posture. |
| 15 | Thin sources | Expand further reading. Keep questions unanswered. |

If section 7 grows, compress repeated sentences in sections 2, 9, and 11. The chapter is already 6,412 words. The ceiling is 6,500.

---

## 4. URLs

Primary pages the rewrite should summarize. Public sources are summarized, never pasted.

### RAG and retrieval foundations

- Lewis et al., RAG, NeurIPS 2020: https://arxiv.org/abs/2005.11401  
- NeurIPS proceedings page: https://proceedings.neurips.cc/paper_files/paper/2020/hash/6b493230205f780e1bc26945df7481e5-Abstract.html  
- Karpukhin et al., Dense Passage Retrieval, EMNLP 2020: https://arxiv.org/abs/2004.04906  
- Reimers and Gurevych, Sentence-BERT, EMNLP 2019: https://arxiv.org/abs/1908.10084  
- Muennighoff et al., MTEB, EACL 2023: https://arxiv.org/abs/2210.07316  
- Thakur et al., BEIR, NeurIPS 2021: https://arxiv.org/abs/2104.08663  
- Robertson and Zaragoza, BM25 and Beyond, 2009: https://www.staff.city.ac.uk/~sbrp622/papers/foundations_bm25_review.pdf  
- DOI: https://doi.org/10.1561/1500000019  

### Hybrid fusion

- Cormack, Clarke, and Büttcher, Reciprocal Rank Fusion, SIGIR 2009: https://cormack.uwaterloo.ca/cormacksigir09-rrf.pdf  
- ACM DOI: https://doi.org/10.1145/1571941.1572114  
- Elasticsearch RRF: https://www.elastic.co/docs/reference/elasticsearch/rest-apis/reciprocal-rank-fusion  
- Elasticsearch RRF retriever: https://www.elastic.co/docs/reference/elasticsearch/rest-apis/retrievers/rrf-retriever  

### Chunking and contextual retrieval

- Anthropic, Introducing Contextual Retrieval, 19 September 2024: https://www.anthropic.com/research/contextual-retrieval  
- Anthropic contextual retrieval cookbook: https://platform.claude.com/cookbook/capabilities-contextual-embeddings-guide  
- Azure RAG chunking phase: https://learn.microsoft.com/en-us/azure/architecture/ai-ml/guide/rag/rag-chunking-phase  
- Liu et al., Lost in the Middle: https://arxiv.org/abs/2307.03172  
- Chip Huyen, generative AI platform note on RAG and chunking: https://huyenchip.com/2024/07/25/genai-platform.html  
- O’Reilly, *AI Engineering*, chapter 6: https://www.oreilly.com/library/view/ai-engineering/9781098166298/ch06.html  

### Access control, embeddings, and untrusted retrieved text

- OWASP Top 10 for LLM Applications 2025 PDF: https://owasp.github.io/www-project-top-10-for-large-language-model-applications/assets/PDF/OWASP-Top-10-for-LLMs-v2025.pdf  
- OWASP LLM08:2025 Vector and Embedding Weaknesses: https://genai.owasp.org/llmrisk/llm082025-vector-and-embedding-weaknesses/  
- OWASP LLM01:2025 Prompt Injection: https://genai.owasp.org/llmrisk/llm01-prompt-injection/  
- OWASP RAG Security Cheat Sheet: https://cheatsheetseries.owasp.org/cheatsheets/RAG_Security_Cheat_Sheet.html  
- OWASP LLM Prompt Injection Prevention Cheat Sheet: https://cheatsheetseries.owasp.org/cheatsheets/LLM_Prompt_Injection_Prevention_Cheat_Sheet.html  
- UK NCSC, Prompt injection is not SQL injection, 8 December 2025: https://www.ncsc.gov.uk/blog-post/prompt-injection-is-not-sql-injection  
- Greshake et al., indirect prompt injection: https://arxiv.org/abs/2302.12173  
- Azure secure multitenant RAG: https://learn.microsoft.com/en-us/azure/architecture/ai-ml/guide/secure-multitenant-rag  

### Citations and abstention

- Gao et al., ALCE, EMNLP 2023: https://arxiv.org/abs/2305.14627  
- ACL Anthology: https://aclanthology.org/2023.emnlp-main.398/  
- ALCE code: https://github.com/princeton-nlp/ALCE/  
- Rashkin et al., AIS: https://arxiv.org/abs/2112.12870  
- Computational Linguistics version: https://aclanthology.org/2023.cl-4.2/  
- Rajpurkar, Jia, and Liang, SQuAD 2.0, ACL 2018: https://arxiv.org/abs/1806.03822  
- SQuAD explorer: https://rajpurkar.github.io/SQuAD-explorer/  
- NIST AI 600-1, Generative AI Profile: https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-generative-artificial-intelligence  
- NIST AI 600-1 PDF: https://nvlpubs.nist.gov/nistpubs/AI/NIST.AI.600-1.pdf  
- NIST AI RMF: https://www.nist.gov/itl/ai-risk-management-framework  

### In-force versioning

- FHIR R5 DocumentReference: https://www.hl7.org/fhir/documentreference.html  
- FHIR DocumentReference status value set: https://www.hl7.org/fhir/valueset-document-reference-status.html  
- FHIR R5 Composition: https://hl7.org/fhir/composition.html  
- FHIR Composition status: https://www.hl7.org/fhir/codesystem-composition-status.html  
- OpenAPI Specification: https://spec.openapis.org/oas/latest.html  
- OpenAPI 3.2.1: https://spec.openapis.org/oas/v3.2.1.html  

### Change feed and derived data

- Azure Cosmos DB change feed: https://learn.microsoft.com/en-us/azure/cosmos-db/change-feed  
- Azure Cosmos DB change feed modes: https://learn.microsoft.com/en-us/azure/cosmos-db/change-feed-modes  
- Debezium features, snapshot plus stream: https://debezium.io/documentation/reference/stable/features.html  
- Debezium PostgreSQL connector: https://debezium.io/documentation/reference/stable/connectors/postgresql.html  
- Google SRE Workbook, data processing pipelines: https://sre.google/workbook/data-processing/  
- Google SRE Book, data integrity: https://sre.google/sre-book/data-integrity/  

### Course anchors already in the book

- Writing standard: `Lecture Notes/00-writing-standard.md`  
- Sources: `Lecture Notes/sources.md`  
- Frameworks, including “in-force document beats a wish”: `Lecture Notes/frameworks.md`  
- Glossary retrieval rows: `Lecture Notes/glossary.md`  
- Week 3 Day 2 chapter, hours on retrieval: `Lecture Notes/Week 03/Day 02.md`  
- Week 3 Day 4 chapter, measurement the next morning: `Lecture Notes/Week 03/Day 04.md`  

---

## 5. Spoilers

The rewritten chapter stays student-safe. The following stay out of the lecture notes, out of slides, and out of any instructor aside that students can hear before the lab.

### 5.1 Hard bans named by the brief

- **No document identities.** Do not print Al-Waha document identifiers, filenames, titles, or store keys. The notes may say “the criteria document,” “the unauthorized circular,” “a staff page,” and “a leaflet,” because those words are already public. They may not name the store’s identities.
- **No spans.** Do not print clause identifiers, citation spans, or any handle a check would treat as the gold span. The notes may say that a citation carries a span, and that the span is the clause identifier that survived chunking. They may not print the identifier.
- **No leaflet text.** Do not paste leaflet titles, leaflet clauses, the sentence that distinguishes two leaflets, photo transcriptions, or catalog preparation text. The notes may say that a leaflet, a catalog row, and a photo transcription are neighboring sources. They may not quote those sources.

### 5.2 Other lab material that stays closed

- Snapshot rows, change-feed rows, and development-slice rows.
- Check strings, miss messages, pass lines, and watermark text.
- Lab commands, paste blocks, replacement filenames as instructions, and solution chapters.
- Gold refusal wording, gold audience-table cells, and gold knowledge answers.
- Hidden-test questions and any later-day fact that this morning has not released.
- Invented Al-Waha counts, hashes, wait figures, prices, F1 scores, or measurements.

### 5.3 Already-released Al-Waha facts the chapter may keep

These sentences are already public in the current chapter and in that morning’s background. They may remain, as facts or as questions, without becoming answers:

- Hours questions stayed on retrieval. This index is that retrieval.
- Yesterday’s local embedding row is the name of today’s token vector. It is not a training loop.
- Criteria v4 is in force for endocrinology, ophthalmology, and cardiology.
- An in-flight referral keeps the version it started on.
- Week 1 Day 3 used the criteria document in force when the referral started. For endocrinology that document was v3. v4 was still a draft then.
- Today’s feed moves v4 to in force only for those three specialties.
- A referral that started before that window still cites v3, even after the feed marks v3 superseded.
- Neurology is not on the notice, so neurology stays on v3.
- The unauthorized circular is not a citation.
- A patient does not see a staff document.

The chapter may ask which specialty stays on the earlier generation, which version an in-flight referral keeps, who may see a staff document, and what the path does when nothing binds. It may not write those answers.

### 5.4 Parallel-case rule

Cedar Quay may be worked in full, with invented program names, invented generations, and invented refusals. Cedar Quay facts must not be Al-Waha facts in disguise that reuse Al-Waha identifiers, leaflet wording, or store rows.

### 5.5 Security-rule remainder

The rewrite may teach that retrieved text is untrusted, that indirect injection arrives in documents, and that deterministic citation and audience controls sit outside the model. It may not teach payload construction, obfuscation, or bypass methods.

---

## 6. Research notes the rewrite author can use without pasting papers

### 6.1 One-sentence professional definitions

- **RAG.** A generator that conditions on passages retrieved from a non-parametric store, so that knowledge can be updated and provenance can be offered. Lewis and colleagues, 2020.
- **Chunk.** The stored retrieval unit and the unit a citation can point at. On this engagement, one clause, with its identifier and its access metadata.
- **Embedding.** A numeric map used to rank nearness. Dense production vectors and the classroom token vector are two forms of that map. Nearness does not authorize.
- **BM25.** A lexical ranking function that rewards rare terms, saturates term frequency, and normalizes length. Robertson and Zaragoza, 2009.
- **RRF.** A fusion that scores a candidate by the sum of reciprocal ranks across lists, classically with constant 60. Cormack, Clarke, and Büttcher, 2009.
- **Contextual retrieval.** A preprocessing step that restores document context onto a chunk before embedding and lexical indexing. Anthropic, 2024.
- **ACL on RAG.** The allow rule, stored on every chunk and enforced at retrieval time, before text reaches the model. OWASP LLM08 and the RAG Security Cheat Sheet.
- **Citation.** An identified source, with version, that supports the sentence at the relevant time, and that this asker may see. AIS and ALCE supply the support test. The course supplies status, audience, and bind.
- **In force.** Status, dates, and site agree that this document is the rule for this work. FHIR’s current versus superseded, and OpenAPI’s named version, are public analogues.
- **Abstention.** A successful refusal when the available sources do not support a citable answer. SQuAD 2.0 is the public reading-comprehension form.
- **Change feed.** The ordered update after a snapshot. Sync makes the derived index follow the store.

### 6.2 Classroom versus production, kept explicit

| Concern | Classroom form this morning | Production form the lecture may name |
| --- | --- | --- |
| Embedding | Token vector, hyphenated codes kept, cosine | Dense dual-encoder or sentence embedding, still evaluated on the client corpus |
| Lexical signal | Code boost on a hyphenated token | BM25 over an inverted index |
| Fusion | Vector similarity plus code boost | Reciprocal rank fusion of BM25 and vector lists |
| Constraint | Hard keep of in-force status at search, then citation filter | Metadata filters for audience, status, window, site, specialty, then citation |
| Chunk | Clause cut at a blank line, identifier kept | Structure-aware cuts; optional contextual prefix |
| Store sync | Snapshot plus overnight change feed | Snapshot plus change stream or CDC, idempotent consumers |
| Citation | In-force span the asker may see | Same control, plus citation-support review |

The lecture must not tell students to implement production RRF, contextual generation, or a vector database. The concept index already says this folder keeps the maps in the files already opened.

### 6.3 Numbers that may be summarized, with attribution

- Lewis RAG: provenance and knowledge updating named as open problems; RAG-Sequence versus RAG-Token.
- DPR: dense retrieval reported ahead of a Lucene-BM25 system by 9 to 19 percent absolute top-20 accuracy on the paper’s open-domain QA sets. In-domain QA is not a policy desk.
- BEIR: BM25 remained a strong zero-shot baseline across heterogeneous retrieval sets.
- Anthropic, 19 September 2024: contextual embeddings, 35 percent reduction in top-20 retrieval failure; plus contextual BM25, 49 percent; plus reranking, 67 percent. Their metric was 1 minus recall@20. Their baseline failure rate was 5.7 percent.
- SQuAD 2.0: more than 50,000 unanswerable questions; a strong system fell from 86 percent F1 on SQuAD 1.1 to 66 percent F1 on SQuAD 2.0; humans 89.5 percent F1.
- ALCE: citation recall and citation precision as separate qualities; on ELI5, even strong systems lacked complete citation support about 50 percent of the time.
- RRF: `k = 60` in the SIGIR 2009 paper; Elastic’s default rank constant is 60.
- Cormack and Elastic both treat rank fusion as usable without score calibration.

These figures stay attributed. They are not Al-Waha measurements.

### 6.4 Sentences the rewrite should be able to defend

- A search hit is a candidate. A citation is an in-force span, with version, that the asker may see, and that supports the sentence.
- The index may hold drafts, superseded pages, and staff pages. Presence in the index is not permission to cite.
- Filter before retrieved text reaches the answer path. The prompt is a copy.
- In-flight work keeps the criteria version it started on, unless the client’s own rule says otherwise.
- A named notice applies where the notice says it applies.
- Abstention is a successful outcome. A fluent paragraph with no supporting document is a failed outcome.
- A snapshot without the feed is yesterday’s store.
- Retrieved text is untrusted input. The application decides what may be cited and shown.
- Embeddings follow residency.
- Hours and criteria stay on retrieval.

---

## 7. Rewrite sequence

1. Freeze spoilers. List every Al-Waha identity, span, leaflet sentence, and check string that must not enter the chapter. Keep that list off the lecture page.
2. Keep Cedar Quay. Deepen the four worked-example beats. Do not import Al-Waha store facts into the municipality.
3. Expand section 7 from the research in this plan, in course vocabulary.
4. Update further reading to the URL list, summarized.
5. Re-count words. Stay inside 4,000 to 6,500. Prefer 6,000 to 6,500.
6. Read the chapter against the spoiler list. If a sentence would let a student skip the lab’s discovery, cut it.
7. Leave `Student_Copy`, `Solution_Copy`, and facilitator folders closed while writing the lecture.

---

## 8. What “done” means for the rewrite

The rewritten chapter is done when a practitioner can explain, without opening the lab, why a policy desk cites an in-force document the asker may see; how chunks, embeddings, and hybrid search propose candidates; why audience and status are constraints; how a citation is supported and versioned; when the path abstains; and how a change feed keeps the index honest. The same practitioner still cannot name Al-Waha document identities, spans, or leaflet text from the lecture notes. Day 4 can then measure the path.

The current chapter already protects that spoiler boundary and already teaches the course decision. The rewrite’s job is to put that decision on the professional sources named in the brief, without spending the lab.
