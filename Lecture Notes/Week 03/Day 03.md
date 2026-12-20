# Week 3, Day 03 — Cite the document in force

Read this chapter before you open the day's `Student_Copy`. It teaches the idea of the morning. It does not do the lab.

Yesterday a registered adapter was served inside the ruling, and hours questions stayed on retrieval. Today the same family has to become a citation path: an in-force document the asker is allowed to see. Retrieval-augmented generation, in the sense Lewis and colleagues named in 2020, is the professional name for answering from a store the weights do not hold. This morning's job is the control around that retrieval: which span may speak, to whom, at which version, and when the path must refuse.

## 1. Field vignette

The Cedar Quay municipal policy desk answers from the city's own documents, and says which document the answer came from. Residents, caseworkers, and records officers all call. Cedar Quay is invented.

Last Thursday a resident asked whether a household that started an application in October still qualified under the winter heating circular. The assistant named last year's circular and quoted a staff operations note about site-visit flags. The resident had no right to see that note. The circular had been superseded in January. The application had started in October, while last year's circular was still the rule for work already underway. One reply carried the wrong version, the wrong audience, and a citation that ignored the start of the work.

The vendor blamed the prompt, then the size of the index. A closer reading of the night shift found a quieter cause. The index had been rebuilt from a snapshot and had not consumed the overnight feed, so search still ranked a page the store no longer treated as the rule for new work. Last year's circular was still well written and close to the resident's wording. Similarity rewarded that closeness. The staff note used the same words the resident had typed. Similarity rewarded that overlap as well.

A policy desk cites a document that is in force for this asker, on this date, for this piece of work, and it refuses when no such document supports the answer. The municipality already held a snapshot, an overnight change feed, and an audience label on every page. Search had been a similarity contest. The Thursday reply was fluent. A desk lead could still open the store and see that the cited circular was the wrong generation, that the staff note sat outside the resident's audience, and that the October start day had never entered the bind.

That is the day's work. The parallel case is a policy desk that cited last year's circular to the wrong audience, after an index that had missed the feed. The skill is the same skill Al-Waha needs this morning: chunks, embeddings, hybrid search, audience filters before retrieved text reaches the answer, citations with version and support, in force versus draft, in-flight work that keeps its criteria version, abstention when no document supports the answer, fail-closed refusal when retrieval or authorization fails, and change-feed sync that updates status as well as text.

## 2. Why this day exists in an FDE engagement

A forward deployed engineer leaves a system the client can run. On a document-heavy client, the assistant will be asked questions whose answers live in circulars, criteria, leaflets, and site policies. Those documents change. Some are drafts. Some are superseded. Some are written for staff. Some were never authorized. Week 3 Day 2 already placed hours-like knowledge on retrieval, because hours change. Today criteria questions join that family for the same reason.

The engagement has already earned access, measured the leaders' numbers, proved a thin workflow, connected the feeds, deployed on the private cloud, separated people from rows, and served a registered adapter. None of that work answers a question whose fact lives in a document that can change. If the assistant invents the rule, the client cannot audit the reply. If it cites a draft, a wish has been treated as a rule. If it cites a staff page to a patient, an audience has leaked. If it restarts in-flight work on a new criteria version, the rule has changed under a case that already began.

Lewis and colleagues named two open problems that this morning still owns. Their NeurIPS 2020 paper, *Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks*, treated provenance for a model's decisions, and updating world knowledge without retraining, as unfinished work. Their system combined a parametric sequence-to-sequence generator with a non-parametric dense Wikipedia index. A fluent paragraph that cannot name its source has missed the paper's own problem statement. A circular baked into weights has missed the second problem. The paper retrieved Wikipedia passages for open-domain question answering. A municipal or clinical policy desk has a harder job: the passage must be in force, visible to this asker, and bound to this piece of work. Audience, status, and in-flight versioning sit outside that paper. They sit inside this engagement.

This day exists because retrieval is an authorization and versioning problem that uses search as its proposal mechanism. Search ranks candidates. The decision is which document may speak. A vector index is a ranking. A citation with version, audience, status, and a supporting span is a rule the client can check.

The competency under load is building inside identity, data, safety, and residency constraints. Sign-in already told the assistant who is asking. Classification already told the assistant which fields may leave the private zone. The document store adds who may see which page, and which page is the rule today. Week 1 already named the family: if the answer is a document that can change, retrieve and cite.

## 3. Learning objectives

By the end of this chapter you should be able to do the following.

1. Explain why a search hit is a ranked candidate, and why a citation is an in-force span, with version, that the asker may see and that supports the sentence.
2. Describe chunks as the unit of citation, and explain why a clause identifier and the chunk's access metadata have to survive the split.
3. Describe an embedding as a vector used for nearness, including the classroom token vector this engagement uses, and state what nearness can rank and what it leaves for a later control.
4. Distinguish the classroom hybrid, vector nearness plus a code boost plus an in-force keep, from production hybrid search that fuses a BM25 list with a vector list by reciprocal rank fusion.
5. Place the audience filter before retrieved text reaches the answer path, explain why access-control metadata must survive chunking, and state what each asker class may see.
6. Distinguish in force, draft, superseded, and unauthorized, and apply the window from the effective date up to the sunset date.
7. Keep in-flight work on the criteria version it started on, even after a later feed marks the older document superseded.
8. Abstain when no document binds the answer, or when the asker cannot see the document that would bind it, and keep the refusal free of the withheld page.
9. Apply a change feed to a snapshot so the derived index follows the store, including status, window, audience, and a document that must stay outside the citation set.
10. Write a refusal note and an audience table that a later reader can apply without the author in the room.
11. Explain citation support: the cited span must support the sentence, at the relevant time, for this asker.
12. Explain snapshot-plus-feed sync as derived-data maintenance, including idempotent apply and unauthorized pages that arrive on the feed.

## 4. Prerequisites, and what this chapter does not cover

You should already be able to separate a claim from a fact, name a system of record, and treat a document as in force only when its status, dates, and site make it the rule today. A draft stays outside the citation set. Following a leader's wish against a rule in force is a failed design. Patient identifiers stay in the private zone. Week 2 Day 1 sign-in identifies the asker. Audience is a separate allow rule: a signed-in patient remains a patient. Week 3 Day 2 left hours questions on retrieval. The embedding name on yesterday's register is a token vector. Training stays closed.

This chapter does not cover the lab steps. It does not tell you which files to replace, which commands to run, or which sentences the checks will print. Those instructions live in the day's `Student_Copy`. Read this chapter for the decision. Do the lab for the implementation.

Clinical urgency stays with a clinician. The assistant hands a red-flag phrase to a human. Retrieval leaves that constraint in place. A criteria answer is an operational citation. Care decisions stay with the clinician who owns them.

## 5. Mental model

Hold four objects in mind, and keep them separate.

The **store** is the client's document system. It holds bodies, versions, statuses, audiences, sites, specialties, effective dates, and sunset dates. A snapshot is the store at a moment. A change feed is what happened after that moment. The store is the system of record for the rule. The index is a derived copy. The store's change feed is how that derived copy stays honest.

The **index** is the set of chunks the searcher can score. A chunk is one citable piece of a document body, with the identifiers that let a later citation point back to it. An embedding is a vector attached to that chunk so nearness can be computed. The index may contain drafts, superseded pages, and staff pages, because search and operations sometimes need to find them. Presence in the index leaves citation as a later control.

The **filter** is the allow rule that runs before retrieved text reaches the answer path. It uses the asker's class, the document's audience, status, the case date, the site, the specialty, and, when the question is about work already underway, the version that work started on. A document that fails the filter stays out of the citation set, however close its wording sits to the question.

The **citation** is what the answer is allowed to rest on. It names the document, the version, and the span. A search hit is a ranked candidate. A citation is a claim the client can open in the store and check. When the filter leaves no candidate that supports the answer, the path **abstains**. Abstention is a successful outcome. A fluent paragraph with no supporting document is a failed outcome.

The generator may paraphrase a cited clause. Choosing the rule, lifting an audience, and filling a refusal from memory stay with the application path. The mental model in one sentence: search proposes, the filter disposes, and the citation or the refusal is what the client sees.

A compact path the lecture can draw in prose:

The store snapshot is cut into chunks that keep metadata. Those chunks are embedded and written to the index. The asker's identity selects an audience and status filter. Hybrid ranking proposes remaining candidates. Bind chooses the version the work may use. Citation cites a supporting span, or the path abstains. The change feed then updates status, window, text, and identifiers. Citation reads the store as the feed left it.

A locked reading room is a useful picture. The index is the catalogue. The filter checks the reader's card before a volume is fetched. The citation names the volume, the edition, and the page. Handing the reader a nearby book because the wording felt similar is how last year's circular reached the wrong audience.

## 6. Decision rules and heuristics

Use these rules when a client asks the assistant to answer from the client's documents.

**In-force document beats a wish.** A document is in force when its status, dates, and site make it the rule today. A draft is searchable and stays outside the citation set. A superseded circular covers new work only while its own window still holds. An unauthorized circular stays outside the citation set.

**Audience is an allow rule.** Decide who is asking before retrieved text reaches the answer. A patient sees public documents. Staff see public and staff documents. Records see public, staff, and restricted documents. A high similarity score leaves that line in place.

**Filter before retrieved text reaches the answer.** Apply audience, status, date window, site, and specialty before the answer path treats a hit as usable. Filtering after the model has already read a staff page arrives too late. The prompt is a copy. Logs, traces, embeddings, and vendor telemetry are copies as well.

**Carry access metadata on every chunk.** Audience, status, version, site, specialty, effective date, and sunset date belong on the chunk. A later filter can enforce only the fields the split preserved.

**Cite with version.** A citation that names a title and omits the version cannot be audited after the next circular. Version, status, and span travel together. The cited clause has to bear on the claim, at the time that governs the work, for this asker.

**In-flight work keeps its criteria version.** A piece of work that already started keeps the criteria version it started on, unless the client's own rule says otherwise. A feed that later marks the older document superseded leaves that start-day selection in place.

**A new version applies only where the notice says it applies.** A criteria generation that is in force for named specialties is in force for those specialties. Other specialties keep the generation that still covers them.

**Site matters.** A cluster-wide document matches a cluster case. A facility document matches that facility. Using the cluster window for a facility that published its own window is a bind error, even when both documents are in force.

**Abstain when no document supports the answer.** If nothing in force binds the question, or the asker cannot see the document that would bind it, refuse. The path leaves model memory, last year's circular, and a nearby specialty unused.

**Abstain when retrieval, authorization, or attribution fails.** A failed retrieval leaves the path closed. A failed allow check returns nothing. An answer that cannot name its source stays blocked.

**A search hit is a candidate.** Ranking can surface a draft, a staff page, or an unauthorized circular. The citation step accepts or refuses.

**Write the fusion down.** Name the lexical signal, the vector signal, and the hard constraints that sit outside ranking. On this engagement the classroom fusion is vector nearness, a code boost, and an in-force keep.

**Sync the change feed.** A snapshot without the feed is yesterday's store. Apply document-changed events, update status and window, touch the changed identifiers, and keep unauthorized pages out of the citation set even when the feed is how they entered the conversation. Apply the same change twice and leave the same index.

**Hours and criteria stay on retrieval.** A fact that lives in a document that can change is looked up. Weights are the wrong store for a circular.

**Retrieved text is untrusted input.** A circular can contain instructions aimed at the model. Treat retrieved documents as data. The application still decides what may be cited and what may be shown.

**Embeddings follow residency.** An index built from staff or restricted documents, or from any text that carries patient identifiers, stays in the zone those fields allow. Treat the vector as a copy of the source text.

What would change the decision: a notice that names a different specialty set; a client rule that restarts in-flight work on a new version; a reclassification of a document's audience; a feed that moves a draft to in force; a site that publishes its own window. Until that evidence arrives, the rules above hold.

## 7. Technical foundations

The classroom forms stay explicit. Production names appear so that a client site can be read. Today's lab uses the classroom forms. The maps stay in the files already opened.

### Retrieval-augmented generation

Retrieval-augmented generation, usually shortened to RAG, is a generation recipe in which a model conditions on passages retrieved from an external store. Lewis and colleagues, 2020, combined a parametric generator with a non-parametric Wikipedia index accessed by a neural retriever. They compared RAG-Sequence, which conditions the whole output on one retrieved passage, with RAG-Token, which may use a different passage per token. They reported more specific and more factual generation than a parametric-only baseline, treated the retrieved document as a latent variable, and showed that the non-parametric memory could be replaced to update knowledge as the world changed.

RAG-Sequence is closer to a citation path that rests one answer on one bound document. RAG-Token is closer to a synthesis that stitches several passages. A policy answer that mixes last year's circular with this year's circular is uncontrolled multi-passage generation. Bind and cite exist so that one piece of work rests on one generation. The paper's retriever ranked by dense nearness. Nearness is a proposal. Citation is a later control. Provenance and updatable knowledge were the stated reasons for the recipe.

Primary pages: https://arxiv.org/abs/2005.11401 and https://proceedings.neurips.cc/paper_files/paper/2020/hash/6b493230205f780e1bc26945df7481e5-Abstract.html

Chip Huyen's public notes keep the same operational split: retrieve facts that change. See https://huyenchip.com/2024/07/25/genai-platform.html and https://www.oreilly.com/library/view/ai-engineering/9781098166298/ch06.html

### Chunks

A **chunk** is the unit the index stores and the unit a citation can point at. A whole circular is too coarse: a reviewer cannot see which clause supported the sentence. A sliding window of arbitrary length is too ragged: the citation can begin mid-rule and end mid-exception. Policy retrieval cuts on the document's own structure.

On this engagement a chunk is one clause, cut from a document body, and a blank line starts the next clause. The clause identifier stays on the piece, so the citation can name the span without pasting the clause into every log line. The identifier is the handle. The body stays in the store. Cutting on a fixed token count can split a condition from its exception. Dropping the identifier makes the citation unverifiable. Merging two audiences into one chunk leaves the filter unable to withhold half a page.

Anthropic's contextual-retrieval note states the professional failure: traditional RAG splits documents into chunks, usually of a few hundred tokens, and the split often removes the context that made the chunk retrievable and usable. Their example is a revenue sentence that no longer names the company or the quarter. Azure's RAG chunking guidance treats document structure as the first design input: structured and semi-structured documents should be cut on their own boundaries; unstructured prose may fall back to sentence or fixed-size cuts with overlap. Policy text is structured. Cutting on the client's clause boundary preserves the identifier a later citation needs.

Context loss is a retrieval failure and a generation failure: a clause that says the previous window still applies is usable only when the chunk, or its metadata, still names the document, version, specialty, site, and audience. Metadata must survive the split. OWASP's RAG Security Cheat Sheet treats stripping access-control metadata during chunking as a common compliance failure. Audience, status, version, site, specialty, effective date, and sunset date belong on every chunk.

Azure's chunking page is at https://learn.microsoft.com/en-us/azure/architecture/ai-ml/guide/rag/rag-chunking-phase. Anthropic's note is at https://www.anthropic.com/research/contextual-retrieval. The cookbook is at https://platform.claude.com/cookbook/capabilities-contextual-embeddings-guide. Production splitters and overlap percentages are evaluation choices on a client corpus. Today's engagement keeps the client's own clause boundary.

### Embeddings

An **embedding** is a numeric representation of text, arranged so that texts treated as similar sit near each other. Nearness is a retrieval signal. Status, audience, and authorization remain later controls.

A working FDE needs five embedding facts.

**Sparse versus dense.** A token or bag-of-words map is sparse: most coordinates are zero, and a shared rare token is a strong signal. A dense embedding from a trained model is a short real-valued vector in which paraphrase can sit near paraphrase even when the words differ. Karpukhin and colleagues, *Dense Passage Retrieval for Open-Domain Question Answering*, EMNLP 2020, showed that a dual-encoder dense retriever could beat a strong Lucene BM25 system on several open-domain QA sets, reporting 9 to 19 percent absolute top-20 accuracy ahead of that baseline. In-domain question answering is a different task from a policy desk. Reimers and Gurevych, *Sentence-BERT*, EMNLP 2019, made sentence embeddings comparable by cosine similarity cheap enough for search. Those papers explain why production RAG reaches for dense vectors. Lexical search remains in the stack.

Primary pages: https://arxiv.org/abs/2004.04906 and https://arxiv.org/abs/1908.10084

**Cosine is a ranking.** Shared direction pulls two maps together. An empty side scores zero in the classroom form. A high cosine score on a superseded circular is a successful ranking of similar wording. Citation still has to refuse that circular for new work when a later generation holds the window.

**The classroom token vector is a deliberate simplification of the same idea.** Yesterday's register named `local-embed`. Today that name is a token vector: split text, keep a hyphenated code as one token, weight each token by its share of the text, compare by cosine. It is strong on distinctive words and codes. It is weak on paraphrase. A dense model inverts the weakness: stronger on paraphrase, weaker on rare codes unless the pipeline keeps those codes as lexical features. That inversion is one reason hybrid search exists. The token vector is the engagement's method. Training Sentence-BERT, standing up a separate vector store, and calling a public embedding API with staff text sit outside today's work. Other systems keep maps like these in a vector database. This folder keeps the maps in the files already opened.

**Embeddings inherit the classification of the source text.** OWASP LLM08:2025 lists unauthorized access, cross-context leakage, embedding inversion, and poisoning. The RAG Security Cheat Sheet states that embeddings are sensitive data under the same controls as the source documents. Restricted text yields a restricted vector. An index built from staff or restricted pages, or from any text that carries patient identifiers, stays in the zone those fields allow. Logs, traces, backups, and vendor telemetry are copies. The book cites the 2025 OWASP list. Rankings move.

Primary pages: https://genai.owasp.org/llmrisk/llm082025-vector-and-embedding-weaknesses/ and https://owasp.github.io/www-project-top-10-for-large-language-model-applications/assets/PDF/OWASP-Top-10-for-LLMs-v2025.pdf

**No embedding model dominates every task.** Muennighoff, Tazi, Magne, and Reimers, *MTEB*, EACL 2023, found that no single method led every task. A client who bought a leaderboard winner still needs a retrieval evaluation on the client's own documents, codes, and asker classes. Day 4 will measure. See https://arxiv.org/abs/2210.07316

### Vector search, lexical search, and hybrid search

**Vector search** ranks chunks by nearness of embeddings. It finds paraphrases. It also ranks a well-written superseded circular highly, because last year's wording is often close to this year's question.

**Lexical search** ranks by exact or near-exact terms. Robertson and Zaragoza, *The Probabilistic Relevance Framework: BM25 and Beyond*, 2009, present BM25 as a term-weighting and document-scoring function. Term frequency saturates. Rare terms weigh more. Document length is normalized. Anthropic's contextual-retrieval note uses the operational picture an FDE can say to a client: a query for an error code such as `TS-999` can miss under embeddings and hit under BM25, because BM25 looks for the string. Lexical search misses a paraphrase that shares few terms.

Primary pages: https://www.staff.city.ac.uk/~sbrp622/papers/foundations_bm25_review.pdf and https://doi.org/10.1561/1500000019

**Dense retrieval leaves a lexical baseline in place.** Thakur and colleagues, *BEIR*, NeurIPS 2021, evaluated lexical, sparse, dense, late-interaction, and reranking systems across eighteen datasets. BM25 remained a strong zero-shot baseline. Dense retrievers that looked strong in-domain often fell behind BM25 under domain shift. Policy circulars and program codes are a domain-shift setting. See https://arxiv.org/abs/2104.08663

**Hybrid search** combines the two signals. On this engagement the classroom form is vector similarity, plus a boost when a hyphenated code matches, and a hard keep of documents whose status is in force. The code boost is the lexical half. The in-force keep is a constraint. A document that sits outside in-force status can still be found during an internal search. It leaves the candidate set that feeds a citation.

**Score scales do not add.** BM25 scores are unbounded and query-dependent. Cosine or inner-product scores live on another scale. Elastic's hybrid-search documentation states the production consequence: combining by rank, or by normalizing first, is more robust than adding raw scores. Reciprocal rank fusion is the usual starting fusion because it needs no score calibration.

**Reciprocal rank fusion.** Cormack, Clarke, and Büttcher, SIGIR 2009, score a document as the sum, over rankings, of one divided by `k` plus rank, with `k = 60` fixed after a pilot. Rank is the input. A document that sits high on either list is rewarded. A document that sits high on both lists is rewarded more. Elastic implements the same formula, with a default rank constant of 60, and combines a lexical retriever with a nearest-neighbor retriever. Anthropic's standard hybrid sketch is the same pipeline: a BM25 list, an embedding list, rank fusion, then top-k into the prompt.

Primary pages: https://cormack.uwaterloo.ca/cormacksigir09-rrf.pdf, https://doi.org/10.1145/1571941.1572114, https://www.elastic.co/docs/reference/elasticsearch/rest-apis/reciprocal-rank-fusion, and https://www.elastic.co/docs/reference/elasticsearch/rest-apis/retrievers/rrf-retriever

Production RRF is the professional method a client will already have, so the student can write the fusion down on a real site. Today's engagement keeps vector nearness, the code boost, and the in-force keep. Standing up production RRF sits outside the lab.

**Hard constraints sit outside the fusion.** Status, audience, date window, site, specialty, and in-flight version are constraints. A draft that wins a fused ranking remains a draft. A staff page that wins a fused ranking remains invisible to a patient. Fusion ranks candidates. Citation accepts or refuses.

**Reranking is a later, costed step.** Anthropic reported that adding a reranker over the top 150 candidates, keeping 20, cut top-20 retrieval failure to 1.9 percent on their evaluation. Those figures belong to Anthropic's domains and models. They are a retrieval metric. Citation still needs status, audience, version, and support. A code match on a draft may surface for a records officer reconstructing history, and must still fail the citation filter for a patient asking what the rule is today. Write the fusion down. Name the lexical signal, the vector signal, and the hard constraints as separate lines.

| Concern | Classroom form this morning | Production form the lecture may name |
| --- | --- | --- |
| Embedding | Token vector, hyphenated codes kept, cosine | Dense dual-encoder or sentence embedding, still evaluated on the client corpus |
| Lexical signal | Code boost on a hyphenated token | BM25 over an inverted index |
| Fusion | Vector similarity plus code boost | Reciprocal rank fusion of BM25 and vector lists |
| Constraint | Hard keep of in-force status at search, then citation filter | Metadata filters for audience, status, window, site, specialty, then citation |
| Chunk | Clause cut at a blank line, identifier kept | Structure-aware cuts; optional contextual prefix |
| Store sync | Snapshot plus overnight change feed | Snapshot plus change stream, idempotent consumers |
| Citation | In-force span the asker may see | Same control, plus citation-support review |

### Contextual retrieval

Anthropic, *Introducing Contextual Retrieval*, 19 September 2024, starts from a context-loss diagnosis. Contextual Retrieval prepends a short chunk-specific context, typically 50 to 100 tokens, before embedding and before BM25 indexing. They call the two halves Contextual Embeddings and Contextual BM25. They generate the context with a model that sees the whole document and the chunk. They also note that a knowledge base smaller than about 200,000 tokens can sometimes be placed in the prompt, with caching, and that larger stores need retrieval.

Reported results, summarized here: Contextual Embeddings reduced top-20 retrieval failure by 35 percent, from 5.7 percent to 3.7 percent. Contextual Embeddings plus Contextual BM25 reduced that failure by 49 percent, from 5.7 percent to 2.9 percent. Adding reranking reduced it by 67 percent, from 5.7 percent to 1.9 percent. Embeddings plus BM25 beat embeddings alone. Their metric was one minus recall at 20.

A chunk that has lost its document identity, version, and audience is a broken citation unit, even if a contextual prefix later repairs retrieval. Context can be restored from metadata the store already holds: title, version, status, audience, site, specialty, effective window. A generated prefix is one production option. A deterministic metadata prefix is often the safer option on a regulated desk, because a model-written context can invent a company, a date, or a status. Contextual retrieval improves finding. Citability remains a later control.

Prompt-stuffing a small corpus is a real alternative for a tiny public FAQ. A document store with drafts, staff pages, restricted pages, and changing windows is a different object. Stuffing also copies every audience into the prompt. Liu and colleagues, *Lost in the Middle*, 2023, showed that models use information at the start or end of a long context more reliably than information in the middle. Bind and cite exist so the prompt receives the bound span. See https://arxiv.org/abs/2307.03172

Classroom boundary: this engagement cuts clauses and keeps identifiers. Generating contextual prefixes sits outside today's lab. The lecture names the production technique and the failure it repairs.

### Audience filters before retrieval

An **audience** is who a document is written for. On this engagement the audiences are public, staff, and restricted. An **asker** is who is asking. The asker classes are patient, staff, and records.

| Asker | May see |
| --- | --- |
| Patient | Public |
| Staff | Public and staff |
| Records | Public, staff, and restricted |

The table is the allow rule. The filter belongs before retrieved text reaches the answer. Once a staff clause is in the prompt, the model can paraphrase it into a patient reply. Logs and traces copy what the path retrieved, so least privilege applies to the candidate set. If a patient asks a staff question, the correct behavior is a refusal. Sign-in tells you who the asker is. Audience tells you what that asker may see. A signed-in patient remains a patient.

OWASP LLM08:2025 asks for permission-aware stores, partitioning by user class, source authentication, classification tags, and retrieval logs. The RAG Security Cheat Sheet requires access-control metadata on every chunk and retrieval-time enforcement. The model generates text. Access control is enforced before content reaches the model. Pre-retrieval filtering keeps restricted documents out of the candidate window. Retrieve-all-then-filter still lets those documents occupy scores, logs, and traces. A regulated answer returns which documents and chunks were used. A cached answer must be scoped to the asker's rights and must die when the source document, its permissions, or its status change. Week 4 Day 2 will take up hours-cache invalidation. Day 3 already treats a cache as a derived copy. Fail-closed means: if retrieval fails, leave model memory unused; if the allow check fails, return nothing; if attribution cannot be generated, block the response. The cheat sheet is at https://cheatsheetseries.owasp.org/cheatsheets/RAG_Security_Cheat_Sheet.html. Azure's secure multitenant RAG note is at https://learn.microsoft.com/en-us/azure/architecture/ai-ml/guide/secure-multitenant-rag.

### Citations with version and support

A **citation** names the in-force span the asker may see. It carries enough identity for a reviewer to open the store and land on the same clause: document identity, version, status, audience, and span. The span is the clause identifier that survived chunking. This chapter leaves Al-Waha document identities, spans, and clause text in the files that hold them. A reply that says the criteria support the answer, and omits the version, cannot survive the next feed.

Citation is a separate step from search. Search returns ranked hits. Citation checks that the chosen hit is in force for this date, this site, this specialty, and this asker, and that the span supports the answer. If the top hit fails, the path cites a hit that passes, or it abstains. Leaflets, hours pages, catalog rows, and photo transcriptions are neighboring sources. Cite the source that binds, with version, or refuse. This chapter leaves leaflet text in the files that hold it.

Professional citation quality has a literature.

**AIS.** Rashkin and colleagues, Computational Linguistics 2023, define Attributable to Identified Sources. A statement is AIS when the system provides parts of an underlying corpus, and a generic hearer can affirm that according to those sources the statement holds, interpreted at a stated time. Time is in the definition. A citation that ignores the case date, or the start day of in-flight work, fails that test even when the sentence is fluent. Primary pages: https://arxiv.org/abs/2112.12870 and https://aclanthology.org/2023.cl-4.2/

**ALCE.** Gao, Yen, Yu, and Chen, EMNLP 2023, introduce Automatic LLMs' Citation Evaluation. Evaluation has three dimensions: fluency, correctness, and citation quality. Citation quality splits into citation recall, whether the output is supported by the cited passages, and citation precision, whether cited passages are relevant. On ELI5, even strong systems lacked complete citation support about half the time. Closed-book generation can look correct and still fail citation. Post-hoc citation of a closed-book answer is a weak repair. Primary pages: https://arxiv.org/abs/2305.14627, https://aclanthology.org/2023.emnlp-main.398/, and https://github.com/princeton-nlp/ALCE/

A citation is a claim that the cited span supports the sentence. Fluency is a separate property. An inference score or a judge score is a measurement aid. Day 4 will say an uncalibrated judge can mark a fluent wrong citation as correct. Day 3 already says that a reviewer opens the store. ALCE's 100-word passages are an evaluation convenience. This engagement's citation unit is the client's clause, with version.

**NIST AI 600-1**, July 2024, suggests reviewing sources and citations in generative outputs, and verifying that retrieval-augmented data is grounded. A citation path is a testable control under Measure. See https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-generative-artificial-intelligence, https://nvlpubs.nist.gov/nistpubs/AI/NIST.AI.600-1.pdf, and https://www.nist.gov/itl/ai-risk-management-framework

A search hit remains a candidate. A citation is attributable to an identified source, with version, at a stated time, visible to this asker, and supporting the sentence.

### In force, draft, superseded, unauthorized

**In force** means the document may be cited. Status, dates, and site all have to agree. The window runs from the effective date up to, and not including, the sunset date. A case date before the effective date sits outside the window. A case date on or after the sunset date sits outside the window.

**Draft** means the page can be searched and stays outside the citation set. A draft is how a client prepares the next rule. Treating a draft as the rule is how a wish becomes a citation.

**Superseded** means a later generation has taken the window for new work. A superseded document can still cover a start day inside its own window. That is why in-flight work needs the start day, and today's status alone is incomplete.

**Unauthorized** means the page stays outside the citation set, whatever its wording. An unauthorized circular can appear on a change feed and still sit outside the legitimate snapshot pages. Search may still see similar text. Citation refuses it.

Two documents that disagree stay as two accounts until someone with authority settles them. The retrieval path applies status, window, site, specialty, and the in-flight rule. The newer title is a ranking temptation. Status and window decide.

Public practice helps a mixed cohort name the same ideas.

**FHIR DocumentReference, R5.** Status is `current`, `superseded`, or `entered-in-error`. A separate `version` element is a business version of the document content, distinct from the server's resource version identifier. A storage revision and the rule generation a referral started under are different objects. `entered-in-error` is the public analogue of a page that must stay outside the valid set. See https://www.hl7.org/fhir/documentreference.html and https://www.hl7.org/fhir/valueset-document-reference-status.html

**FHIR Composition, R5.** Status moves through preliminary, final, amended, deprecated, and entered-in-error. Many workflows expose only final compositions. A preliminary document stays outside the released rule. See https://hl7.org/fhir/composition.html and https://www.hl7.org/fhir/codesystem-composition-status.html

**OpenAPI.** The specification requires `info.version` and distinguishes that document version from the OpenAPI Specification version. Clients and reviewers need a named version. A citation that omits version cannot survive the next circular. Deprecation and sunset are published events. See https://spec.openapis.org/oas/latest.html and https://spec.openapis.org/oas/v3.2.1.html

Course law stays fictional. FHIR and OpenAPI are public practice for naming status and version. Al-Waha's document-management schema remains the cluster's own store, and none of this is legal advice.

### In-flight work and the criteria version

A referral, an application, or any other piece of work that has already started is **in-flight**. In-flight work keeps the criteria version it started on, unless the client's own rule says otherwise. The start day selects the version. Today's date leaves that selection in place.

Criteria are promises to people already in a path. A household that applied in October is assessed against the circular that covered October, even if January published a new circular for new applications. The bind step chooses the criteria document covering the start day. Search can find both versions. Citation then cites that bound document, or refuses.

**Two clocks.** Event time is when the rule applied to the work. Processing time is when the feed recorded the change. A referral that started under the previous generation keeps that generation, unless the client's own rule says otherwise. Today's status leaves the start day in place.

**Notice scope.** A generation that is in force for named specialties is in force for those specialties. Other specialties keep the generation that still covers them. Applying a named change to the whole catalog is a bind error.

**Site.** A cluster-wide document matches a cluster case. A facility document matches that facility. Using the cluster window for a facility that published its own window is a bind error, even when both documents are in force.

### Abstention

**Abstention** is the refusal to answer from documents when no document supports the answer. Two conditions trigger it. Nothing in force binds the question. Or the document that would bind it sits outside the asker's audience.

A professional refusal says which of those two conditions occurred, in language the asker can use, and keeps the withheld page out of the reply. Abstention is also the correct response when the question needs a fact the store does not hold. The model's training memory is a different store from the document system. A clause that is absent from the file stays uncited.

SQuAD 2.0 is the public demonstration that answering systems guess when they should abstain. Rajpurkar, Jia, and Liang, ACL 2018, added more than 50,000 unanswerable questions written to look like answerable ones. A system that scored 86 percent F1 on SQuAD 1.1 scored 66 percent F1 on SQuAD 2.0. Humans scored 89.5 percent F1. The paper's demand is the demand this morning makes of a policy desk: answer when the source supports the answer, and abstain when the source leaves the answer unsupported. See https://arxiv.org/abs/1806.03822 and https://rajpurkar.github.io/SQuAD-explorer/

The transfer to this engagement needs three extra controls. The supporting span must be citable: a staff clause can support a staff question and still sit outside a patient's audience. A plausible nearby document is the attractive wrong span: last year's circular, a neighboring specialty, a leaflet, a catalog row, and a photo transcription can all look like answers. The refusal has two wordings. One says that no document the desk may use binds the answer. The other says that the desk cannot answer from a document the asker may see. Both wordings keep the withheld page out of the reply. If retrieval is unavailable, the path leaves model memory unused.

### Change-feed sync

A **snapshot** is the store before the feed. A **change feed** is the update. Sync applies the feed to the snapshot, updates status and window, and touches the changed identifiers so the index follows the store. Sync has to handle a draft becoming in force, an older generation becoming superseded, a new page appearing, and a page marked unauthorized. After sync, a citation uses the store as the feed left it.

The store is the system of record. The index is derived. Google SRE treats derived pipelines as work that must be reprocessed safely. An index that ignores invalidation serves yesterday's world. Week 4 Day 2 will extend the same habit to caches. Day 3 owns the index. See https://sre.google/workbook/data-processing/ and https://sre.google/sre-book/data-integrity/

Debezium's documentation describes the standard capture pattern: take a consistent snapshot, then stream changes from the point the snapshot began. Azure Cosmos DB's change feed is a persistent ordered record of changes that consumers read incrementally from a checkpoint. The classroom snapshot and overnight feed are that pattern in teaching form. See https://debezium.io/documentation/reference/stable/features.html, https://debezium.io/documentation/reference/stable/connectors/postgresql.html, https://learn.microsoft.com/en-us/azure/cosmos-db/change-feed, and https://learn.microsoft.com/en-us/azure/cosmos-db/change-feed-modes

Clause text is one field. Status, version, effective date, sunset date, audience, site, specialty, and authorization are the fields that decide citation. Replaying the same change must leave the same index. A feed consumer that appends on every replay duplicates chunks. A consumer that ignores deletes or supersession leaves orphans. OWASP's cheat sheet requires cascading removal: a deleted, de-permissioned, or expired source document must leave the vector store, the caches, and the derived indexes.

Between the store change and the index update, search can still rank the old status. Citation should read status from the store as the feed left it, or the path should refuse while the index is known stale. A silent lag is a silent return to the snapshot. A feed can introduce a page the snapshot never held. Presence on the feed leaves authorization as a separate fact. Citation still requires an authorized, in-force, visible document. After sync marks the older generation superseded, new work follows the new window where the notice applies. Work that already started keeps the version it started on. Sync updates the store picture. Bind still uses the start day.

### Untrusted retrieved text

Retrieved documents are untrusted input. OWASP LLM01:2025 records that indirect injection arrives in retrieved documents. The UK NCSC, 8 December 2025, argues that the model has no reliable boundary between instruction and data. Deterministic controls sit outside the model. Greshake and colleagues, 2023, showed that retrieved content can steer an application. The application still decides what may be cited and shown. A circular can contain model-directed wording. The citation path treats that wording as data.

Primary pages: https://genai.owasp.org/llmrisk/llm01-prompt-injection/, https://www.ncsc.gov.uk/blog-post/prompt-injection-is-not-sql-injection, https://arxiv.org/abs/2302.12173, and https://cheatsheetseries.owasp.org/cheatsheets/LLM_Prompt_Injection_Prevention_Cheat_Sheet.html

This chapter teaches the trust boundary. Payload construction, obfuscation, and bypass methods stay outside the notes.

### Neighboring families

Retrieval is the family for a document that can change. A catalog lookup, a photo read, and a booking conflict are neighboring jobs. A clinic-preparation fact that lives in a catalog row is a catalog lookup. A photo transcription is a photo read. A leaflet is a document. Those sources stay distinct. A retrieval path that answers every question from circulars will cite a leaflet for a fact that lives in a catalog, or will invent a slot that lives in a scheduler. This chapter leaves leaflet text, catalog preparation text, and photo transcriptions in the files that hold them.

Day 4 will measure the path. A citation path that cannot later be scored is still a demo.

## 8. Worked example on the parallel case

Return to the Cedar Quay policy desk. The facts below are invented municipal facts.

The store holds four kinds of page. Public circulars describe heating support for residents. Staff notes tell caseworkers how to book a site visit. Restricted pages hold complaint reconstructions. An unauthorized neighborhood notice, never issued by the municipality, uses similar wording and a similar program code.

The winter heating program has two generations. Generation 2025 was in force through 31 December. Generation 2026 was a draft in the snapshot. The overnight feed moved generation 2026 to in force for two named programs: household heating support, and community clinic-adjacent grants. A third program, small-business boiler grants, sat outside the notice, so that program stays on generation 2025. A household application that started in October is in-flight. It keeps generation 2025, even after the feed marks generation 2025 superseded.

The desk builds the path in the order the work actually depends on.

**Index first.** Each circular is cut into clauses at blank lines. Each clause keeps its identifier. Each clause is embedded with the municipality's local token vector, with program codes kept as single tokens. The index stores the clause, the vector, the document identity, the version, the status, the audience, the site, the program, the effective date, and the sunset date. Drafts are indexed, with draft status on every clause, so internal search can find them and citation can refuse them. Staff notes and restricted pages are indexed with their audiences on every clause. The unauthorized notice, once the feed reveals it, is indexed as unauthorized so that an internal search can see that it exists. Indexing records what the store holds. Citation remains a later step.

A heating circular cut at blank lines keeps invented program codes intact. The desk keeps the clause as the citation unit because a reviewer has to open one rule.

**Filter second.** A resident asks whether an October application still qualifies. The asker class is resident, which maps to public. The filter drops staff notes and restricted pages before any candidate reaches the answer. The staff note never enters the resident's candidate set. The filter also drops the unauthorized notice. For this in-flight application it keeps generation 2025, because the start day sits inside that generation's window. Generation 2026 may be in force today for new household applications. The start day still selects generation 2025.

**Cite third.** Hybrid ranking uses wording plus the program code. A clause from generation 2025 that shares the program code receives the code boost. The in-force keep has already limited the citation candidate set for new work; bind has already limited this October application to generation 2025. The top hit is checked: public audience, the 2025 window for this start day, household heating program, municipal site. The citation names the document, generation 2025, and the clause identifier. The cited clause supports the qualification sentence. The reply may paraphrase the clause. The citation is what the desk lead can open.

A production desk that already ran BM25 beside a dense index would fuse those two lists by rank. Cedar Quay's classroom path writes the same idea in the engagement's form: nearness, a code boost, and a hard keep. Either way, fusion proposes. Citation still checks audience, window, program, site, and support.

A second question arrives from the same resident: what flags do caseworkers use before a site visit? Unfiltered search would rank the staff operations note highly, because the resident used the words "site visit." The audience filter has already removed that note. No remaining public document binds the question. The path abstains. The refusal says the desk cannot answer from a document the resident may see. The staff note stays out of the refusal.

A third question arrives from a caseworker: what does generation 2026 say for new household applications? The asker class is staff. The filter allows public and staff pages. The citation names generation 2026. The same caseworker then asks about small-business boiler grants. The notice left that program unnamed. The citation stays on generation 2025.

A fourth question arrives from a records officer reconstructing a complaint. Restricted pages are now visible to the filter. A citation may name a restricted span. The same span, asked by a resident, still abstains.

**Sync fourth.** Overnight the feed arrives. Generation 2026 moves from draft to in force for the two named programs. Generation 2025 is marked superseded for new work. The unauthorized neighborhood notice appears on the feed with unauthorized status. Sync updates the index: status, window, audience, and the changed identifiers, as well as any changed clause text. Replaying the same feed leaves the same index. A new household application dated after the window change cites generation 2026. The October application still cites generation 2025. A resident question whose nearest wording sits on the neighborhood notice still abstains.

The Thursday failure is now readable in operational language. The index had been rebuilt from the snapshot and had skipped the overnight feed. The assistant cited last year's circular to a resident, and it showed a staff note the resident was outside the audience for. The repair is a path: index, filter, cite, sync. Similarity remains useful. The filter, the bind, and the citation decide who may speak.

The municipality also writes two short artifacts. The refusal note states what the desk says when nothing binds, and what it says when the asker cannot see the document. It states that the path abstains when retrieval cannot produce a citable span, and that the refusal leaves model memory unused. The audience table states who may see public, staff, and restricted pages, and that the allow rule is enforced before retrieved text reaches the answer. Those artifacts are how the night shift applies the rule after the engineer leaves.

## 9. Judgment under client constraints

Clients will press on retrieval in predictable ways.

A prompt stuffed with last year's and this year's pages asks the model to choose the rule. The client needs a bind and a citation. Lost-in-the-middle evidence says the model uses the middle of a long context less reliably. The bound span belongs in the prompt.

A leader's announcement leaves a draft in draft until the store moves the status.

Worry leaves audience in place. Clinical urgency stays with a clinician. A patient who is worried remains a patient for document audience.

Newest is the right default for new work after the window opens. In-flight work keeps its start version. "Cite the newest circular" is a sentence an FDE will hear. The reply names the start day.

An unofficial notice that residents already quote stays outside the citation set. "The feed added a page residents already quote" is another sentence an FDE will hear. Feed presence leaves authorization as a separate check.

A search hit is a candidate. Citation still has to pass status, window, site, specialty, audience, version, and support.

A prompt filter fails open when the model paraphrases. "We retrieve everything and the model will only use what the user may see" is a third client sentence. The prompt is a copy. Filter first.

A change feed that is skipped is a silent return to the snapshot.

Restricted vectors stay in the zone the text requires. "The embedding model is state of the art" is a fourth client sentence. Nearness still leaves status and audience for later controls. MTEB already showed that no embedding method leads every task. The client's own documents, codes, and asker classes still need a citation path.

Abstention is a desk that knows its documents. Filling a refusal from memory makes the demo look complete and leaves the client with an unauditable paragraph.

Hybrid search is cheap compared with a wrong citation. An extra filter is cheap compared with a leaked staff page. Use a second model to check citations only for leftover failures the deterministic rules cannot express. Deterministic status, audience, window, site, specialty, and bind come first.

A client who already operates Elasticsearch, a vector store, a document-management system, and an access-control list does not need a lecture that replaces those systems. The FDE writes the fusion down, names the hard constraints, and shows that citation still reads the store. Production RRF may already be running. The classroom lab still uses the token vector, the code boost, and the in-force keep.

## 10. How this appears in Al-Waha

Use only facts already released by this morning. Answer none of the lab questions here. The questions are the work.

Week 3 Day 2 left a registered adapter, and it left hours questions on retrieval. Today's background says that hours questions stayed on retrieval, and that this index is that retrieval. Yesterday's `local-embed` row is the name of today's token vector. Training stays closed.

Today's background also says that criteria v4 is in force for endocrinology, ophthalmology, and cardiology. It says that an in-flight referral keeps the version it started on. It says that the unauthorized circular is not a citation. It says that a patient does not see a staff document. Week 1 Day 3 used the criteria document that was in force when the referral started. For endocrinology that document was v3. v4 was still a draft then, so the intake workflow left v4 unused. Today's feed is what moves v4 to in force, and only for those three specialties. A referral that started before that window still cites v3, even after the feed marks v3 superseded. Neurology sat outside the notice, so neurology stays on v3.

Those sentences are already public. They leave the filter, the citation, the refusal, and the audience table for the lab.

Ask yourself, and then do the lab:

- Which specialties does today's notice actually name, and which specialty stays on the earlier generation?
- What start day does an in-flight referral carry, and which criteria version does that start day keep after the feed moves?
- What status may be cited, and what status may be searched and still stay outside the citation set?
- Who is asking on each development row, and which audiences may that asker see?
- What does the path do when nothing in force binds the answer?
- What does the path do when the binding document sits outside the asker's audience?
- How does the snapshot differ from the change feed, and what must sync update besides the clause text?
- After the feed moves, which fields besides clause text must the index hold before a citation can be trusted?
- Why is a search hit still a candidate after hybrid ranking?
- Where do clinic-preparation facts live when the source is a catalog row, and where do they live when the source is a leaflet?
- Which zone holds the index if a retrieved page is staff or restricted?

Leave clause text in the files that hold it. Leave document identities and spans in those files as well. Treat a leaflet as a citation only after the lab path has bound, filtered, and cited it. The unauthorized circular is not a citation. You still have to implement the filter and the citation that make that sentence true in the running system.

Clinical urgency stays with a clinician. A retrieval answer about criteria is an operational citation. Triage stays with the clinician.

## 11. Failure modes of weak FDE work

These failures are generic. They are the habits that produce indefensible document answers on any client.

**Similarity as authority.** Vector search is shipped, a near match is demoed, and the top hit is treated as the rule.

**Score addition of unmatched scales.** BM25 and cosine are added as if the numbers lived on one scale. Rank fusion exists because those scales differ.

**Prompt-only grounding.** Pages are pasted into the prompt. Versions and audiences blur. The next feed makes the paste stale. The model is asked to choose among generations, including from the middle of a long context.

**Filter after generation.** Everything is retrieved, and the model is asked to be discreet. Restricted text occupied the candidate window. Scores, logs, and traces can leak what the reply later omitted.

**Generated contextual prefixes that invent a status or a version.** A model-written context can name a company, a date, or a status the store never held. A metadata prefix taken from the store is the safer regulated option.

**Citation without version, or always-today bind.** The reply names a title, or it cites whatever is in force today, including for work that started under the previous window.

**Citation of a fluent unsupported sentence.** The paragraph reads well. The cited span fails to support the claim, or the reply cites a nearby circular for completeness.

**Notice applied too widely, draft cited, unofficial page cited.** A named-program change is applied to the whole catalog. A draft is treated as an announcement. An unofficial notice is cited because residents already quote it.

**Index without sync, abstention treated as failure.** The snapshot is embedded once. Sync updates text and leaves status stale. Refusals are filled with model memory so the demo looks complete.

**Fallback to model memory when retrieval fails.** The knowledge base is unavailable. The generator still produces a paragraph. Fail-closed design refuses that paragraph.

**Identity dropped, codes broken, residency forgotten.** Clause identifiers are lost. Hyphenated codes are split. Restricted text is embedded in a public service.

**Retrieved text treated as trusted instruction, artifacts as slogans.** Model-directed wording in a circular is followed as policy. The refusal note says to be careful, and the audience table is missing.

A weak engineer demos a fluent citation. A stronger engineer shows the filter, the version, the abstention, and the feed.

## 12. Field checklist

Use this list on a client site before you call retrieval done.

1. Name the store as the system of record for the rule. Name the index as a derived copy.
2. Cut chunks on the client's clause structure, and keep the clause identifier on every chunk.
3. Confirm that chunk metadata still carries audience, status, version, site, specialty, and window.
4. Embed with a method whose residency matches the source text. Keep codes intact if the documents use them.
5. Confirm that embeddings sit in the zone the source text requires.
6. Run hybrid search when policy text mixes paraphrase and codes. Write the hybrid fusion and the hard constraints as separate lines.
7. Identify the asker before retrieval. Apply the audience allow rule before candidates reach the answer path.
8. Keep in force, draft, superseded, and unauthorized as separate statuses. Cite only in force, and only inside the date window, site, and specialty.
9. Bind in-flight work to the criteria version it started on.
10. Apply a generation change only to the programs or specialties the notice names.
11. Cite with document identity, version, and span. Treat a search hit as a candidate. Confirm that the cited span supports the sentence at the time that governs the work.
12. Abstain when nothing binds, or when the asker cannot see the binding document. Keep the withheld page out of the refusal.
13. Confirm that a failed retrieval or a failed allow check abstains, and that the path leaves model memory unused.
14. Consume the change feed. Update status, window, audience, and changed identifiers. Keep unauthorized pages outside the citation set. Apply the feed so that a replay leaves the same index.
15. Keep hours-like and criteria-like facts on retrieval.
16. Treat retrieved text as untrusted input.
17. Write the refusal note and the audience table so a later reader can apply them.
18. Leave clinical urgency with a clinician. Retrieval stays on operational citation.

## 13. Artifact standard

Today produces two written pieces: a **refusal note** and an **audience table**. Reviewers look for five habits. Evidence stays separate from claims. The decision names what was refused. Non-goals are real exclusions. A later reader can act without the author. Every rule points at a source.

### Refusal note

**Purpose.** Tell the desk, the night shift, and the assistant path what to say when the citation cannot be made.

**Must contain.** The two refusal conditions: no document in force binds the answer, or the asker cannot see the document that would bind it. The wording the asker receives, in language that keeps a withheld page out of the reply. The statement that a search hit is a candidate. The statement that a draft, a superseded page for new work, and an unauthorized circular stay outside the citation set. The statement that the path abstains when retrieval cannot produce a citable span, and that the refusal leaves model memory unused. The owner of the note.

**Must not claim.** That the model will know when to refuse without a path. That a staff page may be summarized for a patient if the summary is vague. That abstention is an error. Leave clause text and leaflet text in the files that hold them. Invent no document identity the store lacks.

**Traceability.** A reviewer can take a refused question, apply the note, and see which condition fired.

### Audience table

**Purpose.** State who may see which audience, so the filter and the people around it use the same allow rule.

**Must contain.** The asker classes the client actually uses. The audiences the store actually labels. The allow cells: what each asker may see, and what each asker is outside the audience for. The statement that sign-in identifies the asker, and that audience is a separate allow rule. The statement that the allow rule is enforced before retrieved text reaches the answer. The statement that sign-in leaves a document's audience unchanged.

**Must not claim.** That a high similarity score can override audience. That staff may see restricted pages because they are staff. That a patient may see a staff page when the question is urgent. Urgency is a clinical decision, and a document's audience stays as the store labeled it.

**Traceability.** The table matches the filter the system runs. A mismatch between the table and the path is a defect.

A later reader should be able to answer two questions from these artifacts alone: what makes a document in force, and who may see a staff document. This chapter leaves those Al-Waha answers for the lab pages.

## 14. Bridge into the Student_Copy

Open `Version 02/Week 03/Day 03/Student_Copy` after this chapter. Start with `00-background.md`. That page says what the earlier days finished and what today leaves: an index that cites an in-force document the asker is allowed to see. An in-flight referral keeps the version it started on. The unauthorized circular is not a citation.

The student copy is the lesson for the lab. The lecture chapter is the supportive idea. Follow the numbered chapters in order. Chapters 00 through 04 are reading and one demo. The first file you replace is named in the student copy. Run a check only when the finish chapter says to run it.

Keep this chapter's questions with you while you work. Implement the audience filter and the citation. Limit v4 to the specialties the notice names. Keep an in-flight referral on the version it started on. Refuse the unauthorized circular as a citation. Write the refusal and the audience table. Leave clause text, document identities, and spans in the files that hold them. Leave `Solution_Copy` closed until the finish chapter says the day is done.

## 15. Chapter review, transfer prompt, and further reading

### Review

1. Why is a search hit still a candidate, and what does a citation add?
2. What does a chunk have to keep if a later reviewer is to check the answer, including the metadata a filter will need?
3. What can an embedding rank, and which decisions remain for status, audience, and authorization?
4. Why does hybrid search add a code signal to vector nearness, and why is in-force status a hard keep beside a boost?
5. Why does reciprocal rank fusion use ranks, and why do BM25 scores and cosine scores sit on different scales?
6. Why does the audience filter run before retrieved text reaches the answer path?
7. How do in force, draft, superseded, and unauthorized differ in what citation may do?
8. Why does in-flight work keep the criteria version it started on after a feed marks that version superseded?
9. When must the path abstain, and what must the refusal keep out of the reply?
10. Why must a citation be attributable to an identified source at a stated time, and what do citation recall and citation precision each ask?
11. What does change-feed sync have to update besides clause text, and what does an unauthorized feed row still require before citation?
12. What must a refusal note and an audience table contain if a night shift is to apply them without the author?

### Transfer prompt

Think of a document store in your own organization: policies, circulars, runbooks, or customer leaflets. Who are the asker classes? Which pages are public, staff, or restricted? What makes a page in force today? Name the change feed or the overnight rebuild, and say what happens to work that started under last year's rule when that rule is superseded. Where would a similarity-only search cite the wrong version or the wrong audience? Write a refusal note and an audience table for that store. Use your own organization's documents. Leave confidential clause text in the store that holds it.

### Further reading

Public sources are summarized here. Read the primary pages when you need the detail. A retrieved passage still has to be in force and visible to the asker.

- Lewis and colleagues, RAG, NeurIPS 2020. Provenance and updatable knowledge. https://arxiv.org/abs/2005.11401 and https://proceedings.neurips.cc/paper_files/paper/2020/hash/6b493230205f780e1bc26945df7481e5-Abstract.html
- Karpukhin and colleagues, DPR, EMNLP 2020. https://arxiv.org/abs/2004.04906
- Reimers and Gurevych, Sentence-BERT, EMNLP 2019. https://arxiv.org/abs/1908.10084
- Muennighoff and colleagues, MTEB, EACL 2023. https://arxiv.org/abs/2210.07316
- Thakur and colleagues, BEIR, NeurIPS 2021. https://arxiv.org/abs/2104.08663
- Robertson and Zaragoza, BM25 and Beyond, 2009. https://www.staff.city.ac.uk/~sbrp622/papers/foundations_bm25_review.pdf and https://doi.org/10.1561/1500000019
- Cormack, Clarke, and Büttcher, RRF, SIGIR 2009. https://cormack.uwaterloo.ca/cormacksigir09-rrf.pdf and https://doi.org/10.1145/1571941.1572114
- Elasticsearch RRF. https://www.elastic.co/docs/reference/elasticsearch/rest-apis/reciprocal-rank-fusion and https://www.elastic.co/docs/reference/elasticsearch/rest-apis/retrievers/rrf-retriever
- Anthropic, Contextual Retrieval, 19 September 2024. https://www.anthropic.com/research/contextual-retrieval and https://platform.claude.com/cookbook/capabilities-contextual-embeddings-guide
- Azure RAG chunking. https://learn.microsoft.com/en-us/azure/architecture/ai-ml/guide/rag/rag-chunking-phase
- Liu and colleagues, Lost in the Middle. https://arxiv.org/abs/2307.03172
- Chip Huyen, generative platform note and *AI Engineering*, chapter 6. https://huyenchip.com/2024/07/25/genai-platform.html and https://www.oreilly.com/library/view/ai-engineering/9781098166298/ch06.html
- OWASP LLM Top 10 2025, LLM08, LLM01. https://owasp.github.io/www-project-top-10-for-large-language-model-applications/assets/PDF/OWASP-Top-10-for-LLMs-v2025.pdf, https://genai.owasp.org/llmrisk/llm082025-vector-and-embedding-weaknesses/, and https://genai.owasp.org/llmrisk/llm01-prompt-injection/
- OWASP RAG Security Cheat Sheet. https://cheatsheetseries.owasp.org/cheatsheets/RAG_Security_Cheat_Sheet.html
- OWASP prompt-injection prevention. https://cheatsheetseries.owasp.org/cheatsheets/LLM_Prompt_Injection_Prevention_Cheat_Sheet.html
- UK NCSC, prompt injection, 8 December 2025. https://www.ncsc.gov.uk/blog-post/prompt-injection-is-not-sql-injection
- Greshake and colleagues, indirect prompt injection. https://arxiv.org/abs/2302.12173
- Azure secure multitenant RAG. https://learn.microsoft.com/en-us/azure/architecture/ai-ml/guide/secure-multitenant-rag
- Rashkin and colleagues, AIS. https://arxiv.org/abs/2112.12870 and https://aclanthology.org/2023.cl-4.2/
- Gao and colleagues, ALCE. https://arxiv.org/abs/2305.14627, https://aclanthology.org/2023.emnlp-main.398/, and https://github.com/princeton-nlp/ALCE/
- Rajpurkar, Jia, and Liang, SQuAD 2.0. https://arxiv.org/abs/1806.03822 and https://rajpurkar.github.io/SQuAD-explorer/
- NIST AI RMF and NIST AI 600-1. https://www.nist.gov/itl/ai-risk-management-framework, https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-generative-artificial-intelligence, and https://nvlpubs.nist.gov/nistpubs/AI/NIST.AI.600-1.pdf
- FHIR R5 DocumentReference and Composition. https://www.hl7.org/fhir/documentreference.html, https://www.hl7.org/fhir/valueset-document-reference-status.html, https://hl7.org/fhir/composition.html, and https://www.hl7.org/fhir/codesystem-composition-status.html
- OpenAPI Specification. https://spec.openapis.org/oas/latest.html and https://spec.openapis.org/oas/v3.2.1.html
- Cosmos DB change feed and Debezium snapshot plus stream. https://learn.microsoft.com/en-us/azure/cosmos-db/change-feed, https://learn.microsoft.com/en-us/azure/cosmos-db/change-feed-modes, https://debezium.io/documentation/reference/stable/features.html, and https://debezium.io/documentation/reference/stable/connectors/postgresql.html
- Google SRE derived data and data integrity. https://sre.google/workbook/data-processing/ and https://sre.google/sre-book/data-integrity/
- Course anchors: writing standard, sources, frameworks, glossary retrieval rows, Week 3 Day 2, Week 3 Day 4.

The next morning opens the hidden-test protocol. A citation path that cannot be scored, sliced, and failed in named ways is still a demo. Day 4 is that measurement.
