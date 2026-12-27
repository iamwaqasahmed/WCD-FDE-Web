# Week 3, Day 03 — Cite the document in force

Read this chapter before you open the day's `Student_Copy`. It teaches the idea of the morning. It does not do the lab.

Yesterday a registered adapter was served inside the ruling, and hours questions stayed on retrieval. Today the same family has to become a citation path: an in-force document the asker is allowed to see. Retrieval-augmented generation, in the sense Lewis and colleagues named in 2020, is the professional name for answering from a store the weights do not hold. This morning's job is the control around that retrieval: which span may speak, to whom, at which version, and when the path must refuse.

## 1. Field vignette

The Cedar Quay municipal policy desk answers from the city's own documents, and says which document the answer came from. Residents, caseworkers, and records officers all call. Cedar Quay is invented. The city publishes heating circulars in Arabic and in English, and it keeps a program catalog whose rows name which programs are open.

Last Thursday a resident asked, in Arabic, whether a household that started an application in October still qualified under the winter heating circular. The assistant named last year's circular and quoted a staff operations note about site-visit flags. The resident had no right to see that note. The circular had been superseded in January. The application had started in October, while last year's circular was still the rule for work already underway. One reply carried the wrong version, the wrong audience, and a citation that ignored the start of the work. A second resident asked whether a named program was still listed as open on the catalog. The assistant cited a leaflet paragraph that sat near the question. The catalog row was the system of record for that fact.

The vendor blamed the prompt, then the size of the index. The night shift found quieter causes. The index had been rebuilt from a snapshot and had not consumed the overnight feed, so search still ranked a page the store no longer treated as the rule for new work. Last year's circular sat close to the resident's wording. The staff note used the same words the resident had typed. Search had ranked the whole index, then dropped staff pages after the top hits were chosen, so a resident page could empty even when a public circular existed. The Arabic question had been matched against issued text with diacritics still in place, so a circular the resident could have opened never entered the candidate list. The reply that did go out carried a footnote that named a circular. The cited span failed to support the qualification sentence.

A policy desk cites a document that is in force for this asker, on this date, for this piece of work, and it refuses when no such document supports the answer. The municipality already held a snapshot, an overnight change feed, an audience label on every page, an official issued text, and a catalog. Search had been a similarity contest. A desk lead could still open the store and see the wrong generation, the staff note outside the resident's audience, the October start day that never entered the bind, and the catalog question answered from a document.

That is the day's work. The skill is the same skill Al-Waha needs this morning: chunks, including late chunking as a finding method; hybrid search with the same eligibility filter on the lexical list and the vector list before fusion; Arabic and bilingual retrieval that searches a normalized copy and cites the official text; audience filters before retrieved text reaches the answer; citations with version and support; the rule that a citation mark is not support; SQL for catalog facts; in-flight work that keeps its criteria version; abstention; fail-closed refusal; and change-feed sync that updates status as well as text.

## 2. Why this day exists in an FDE engagement

A forward deployed engineer leaves a system the client can run. On a document-heavy client, the assistant will be asked questions whose answers live in circulars, criteria, leaflets, and site policies. Those documents change. Some are drafts. Some are superseded. Some are written for staff. Some were never authorized. Week 3 Day 2 already placed hours-like knowledge on retrieval, because hours change. Today criteria questions join that family. Catalog facts stay on a lookup of the catalog row. A photo remains a photo read.

The engagement has already earned access, measured the leaders' numbers, proved a thin workflow, connected the feeds, deployed on the private cloud, separated people from rows, and served a registered adapter. None of that work answers a question whose fact lives in a document that can change. If the assistant invents the rule, the client cannot audit the reply. If it cites a draft, a wish has been treated as a rule. If it cites a staff page to a patient, an audience has leaked. If it restarts in-flight work on a new criteria version, the rule has changed under a case that already began. If it answers a catalog fact from a nearby leaflet, the family decision has been skipped.

Lewis and colleagues named two open problems that this morning still owns. Their NeurIPS 2020 paper treated provenance for a model's decisions, and updating world knowledge without retraining, as unfinished work. A fluent paragraph that cannot name its source has missed the first problem. A circular baked into weights has missed the second. The paper retrieved Wikipedia passages for open-domain question answering. A municipal or clinical policy desk has a harder job: the passage must be in force, visible to this asker, and bound to this piece of work. Audience, status, and in-flight versioning sit outside that paper. They sit inside this engagement.

This day exists because retrieval is an authorization and versioning problem that uses search as its proposal mechanism. Search ranks candidates. The decision is which document may speak. A citation with version, audience, status, and a supporting span is a rule the client can check. A footnote or a title under the reply is a mark. Support is a later check against the store.

The competency under load is building inside identity, data, safety, and residency constraints. Sign-in already told the assistant who is asking. Classification already told the assistant which fields may leave the private zone. The document store adds who may see which page, and which page is the rule today. Week 1 already named the family: if the answer is a document that can change, retrieve and cite. If the answer is a row in a catalog, look the row up.

## 3. Learning objectives

By the end of this chapter you should be able to do the following.

1. Explain why a search hit is a ranked candidate, and why a citation is an in-force span, with version, that the asker may see and that supports the sentence.
2. Describe chunks as the unit of citation, explain why a clause identifier and the chunk's access metadata have to survive the split, and describe late chunking as embed-then-pool finding that still leaves citation as a later control.
3. Describe an embedding as a vector used for nearness, including the classroom token vector this engagement uses, and state what nearness can rank and what it leaves for a later control.
4. Distinguish the classroom hybrid, vector nearness plus a code boost plus an in-force keep, from production hybrid search that fuses a BM25 list with a vector list by reciprocal rank fusion, and apply the same eligibility filter to both lists before fusion.
5. Place the audience filter before retrieved text reaches the answer path, explain why access-control metadata must survive chunking, and state what each asker class may see.
6. Distinguish in force, draft, superseded, and unauthorized, and apply the window from the effective date up to the sunset date.
7. Keep in-flight work on the criteria version it started on, even after a later feed marks the older document superseded.
8. Abstain when no document binds the answer, or when the asker cannot see the document that would bind it, and keep the refusal free of the withheld page.
9. Apply a change feed to a snapshot so the derived index follows the store, including status, window, audience, and a document that must stay outside the citation set.
10. Write a refusal note and an audience table that a later reader can apply without the author in the room.
11. Explain citation support: the cited span must support the sentence, at the relevant time, for this asker. A citation mark is not that support.
12. Explain snapshot-plus-feed sync as derived-data maintenance, including idempotent apply and unauthorized pages that arrive on the feed.
13. Keep a normalized search copy for Arabic and bilingual retrieval, and cite the official issued text.
14. Place a catalog fact on a SQL lookup of the catalog row, and keep a document that can change on retrieval.

## 4. Prerequisites, and what this chapter does not cover

You should already be able to separate a claim from a fact, name a system of record, and treat a document as in force only when its status, dates, and site make it the rule today. A draft stays outside the citation set. Following a leader's wish against a rule in force is a failed design. Patient identifiers stay in the private zone. Week 2 Day 1 sign-in identifies the asker. Audience is a separate allow rule: a signed-in patient remains a patient. Week 3 Day 2 left hours questions on retrieval. The embedding name on yesterday's register is a token vector. Training stays closed. Week 1 already treated a table fact as a query when the system of record is a row.

This chapter does not cover the lab steps. It does not tell you which files to replace, which commands to run, or which sentences the checks will print. Those instructions live in the day's `Student_Copy`. Read this chapter for the decision. Do the lab for the implementation.

Clinical urgency stays with a clinician. The assistant hands a red-flag phrase to a human. Retrieval leaves that constraint in place. A criteria answer is an operational citation. Care decisions stay with the clinician who owns them.

## 5. Mental model

Hold five objects in mind, and keep them separate.

The **store** is the client's document system. It holds bodies, versions, statuses, audiences, sites, specialties, effective dates, and sunset dates. A snapshot is the store at a moment. A change feed is what happened after that moment. The store is the system of record for the rule. The index is a derived copy. Beside the store sits the **catalog**: rows whose facts are looked up.

The **index** is the set of chunks the searcher can score. A chunk is one citable piece of a document body, with the identifiers that let a later citation point back to it. An embedding is a vector attached to that chunk so nearness can be computed. The index may contain drafts, superseded pages, and staff pages. Presence in the index leaves citation as a later control. For Arabic and bilingual pages the index also holds a **normalized search copy**. The official issued text stays the citation text.

The **filter** is the allow rule that runs before retrieved text reaches the answer path. It uses the asker's class, the document's audience, status, the case date, the site, the specialty, and, when the question is about work already underway, the version that work started on. The same eligibility filter is applied to the lexical list and to the vector list before those lists are fused.

The **citation** is what the answer is allowed to rest on. It names the document, the version, and the span, and it points at the official issued text. A search hit is a ranked candidate. A citation mark under the reply is a label. Support is the check that the cited span bears on the sentence. When the filter leaves no candidate that supports the answer, the path **abstains**.

The generator may paraphrase a cited clause. Choosing the rule, lifting an audience, filling a refusal from memory, and answering a catalog fact from a nearby document stay with the application path. Search proposes, the filter disposes, and the citation or the refusal is what the client sees. A catalog fact is a row lookup.

The store snapshot is cut into chunks that keep metadata. Those chunks are embedded and written to the index, with a normalized search copy where the issued text needs one. The asker's identity selects an audience and status filter. That same eligibility filter is applied to the lexical list and to the vector list. Hybrid ranking then proposes remaining candidates. Bind chooses the version the work may use. Citation cites a supporting span from the official text, or the path abstains. A catalog question leaves this path and reads the catalog row. The change feed then updates status, window, text, and identifiers.

A locked reading room is a useful picture. The index is the catalogue. The filter checks the reader's card on both shelves the searcher consults. The citation names the volume, the edition, and the page, in the wording the library issued.

## 6. Decision rules and heuristics

Use these rules when a client asks the assistant to answer from the client's documents.

**In-force document beats a wish.** A document is in force when its status, dates, and site make it the rule today. A draft stays outside the citation set. An unauthorized circular stays outside the citation set.

**Audience is an allow rule.** A patient sees public documents. Staff see public and staff documents. Records see public, staff, and restricted documents. A high similarity score leaves that line in place.

**Filter before retrieved text reaches the answer.** Apply audience, status, date window, site, and specialty before the answer path treats a hit as usable. Apply that same eligibility filter to the lexical list and to the vector list before fusion. Filtering after approximate nearest-neighbor search has already spent its top-k can empty a patient page even when an eligible public circular exists. Filtering after the model has already read a staff page arrives too late. The prompt, the logs, the traces, and vendor telemetry are copies.

**Carry access metadata on every chunk.** Audience, status, version, site, specialty, effective date, and sunset date belong on the chunk. A later filter can enforce only the fields the split preserved.

**Cite with version, from the official text.** A citation that names a title and omits the version cannot be audited after the next circular. Search may use a normalized copy. Citation uses the official issued text. The cited clause has to bear on the claim, at the time that governs the work, for this asker.

**A citation mark is not support.** A footnote, a bracketed number, or a title under the reply is a label. A reviewer still opens the store.

**In-flight work keeps its criteria version.** A piece of work that already started keeps the criteria version it started on, unless the client's own rule says otherwise. A feed that later marks the older document superseded leaves that start-day selection in place.

**A new version applies only where the notice says it applies.** A criteria generation that is in force for named specialties is in force for those specialties. Other specialties keep the generation that still covers them.

**Site matters.** A cluster-wide document matches a cluster case. A facility document matches that facility. Using the cluster window for a facility that published its own window is a bind error, even when both documents are in force.

**Abstain when no document supports the answer.** If nothing in force binds the question, or the asker cannot see the document that would bind it, refuse. The path leaves model memory, last year's circular, and a nearby specialty unused.

**Abstain when retrieval, authorization, or attribution fails.** A failed retrieval leaves the path closed. A failed allow check returns nothing. An answer that cannot name its source stays blocked.

**A search hit is a candidate.** Ranking can surface a draft, a staff page, or an unauthorized circular. The citation step accepts or refuses.

**Write the fusion down.** Name the lexical signal, the vector signal, the eligibility filter that ran on both lists, and the hard constraints that sit outside ranking. On this engagement the classroom fusion is vector nearness, a code boost, and an in-force keep.

**Sync the change feed.** A snapshot without the feed is yesterday's store. Apply document-changed events, update status and window, touch the changed identifiers, and keep unauthorized pages out of the citation set even when the feed is how they entered the conversation. Apply the same change twice and leave the same index.

**Hours and criteria stay on retrieval. Catalog facts stay on a lookup.** A fact that lives in a document that can change is retrieved and cited. A fact that lives in a catalog row is a SQL lookup of that row.

**Retrieved text is untrusted input.** A circular can contain instructions aimed at the model. Treat retrieved documents as data. The application still decides what may be cited and what may be shown.

**Embeddings follow residency.** An index built from staff or restricted documents, or from any text that carries patient identifiers, stays in the zone those fields allow. Treat the vector as a copy of the source text. Treat the normalized search copy as a copy as well.

What would change the decision: a notice that names a different specialty set; a client rule that restarts in-flight work on a new version; a reclassification of a document's audience; a feed that moves a draft to in force; a site that publishes its own window; a catalog whose system of record moves. Until that evidence arrives, the rules above hold.

## 7. Technical foundations

The classroom forms stay explicit. Production names appear so that a client site can be read. Today's lab uses the classroom forms. The maps stay in the files already opened.

### Retrieval-augmented generation

Retrieval-augmented generation, usually shortened to RAG, is a generation recipe in which a model conditions on passages retrieved from an external store. Lewis and colleagues, 2020, combined a parametric generator with a non-parametric Wikipedia index. They compared RAG-Sequence, which conditions the whole output on one retrieved passage, with RAG-Token, which may use a different passage per token. RAG-Sequence is closer to a citation path that rests one answer on one bound document. A policy answer that mixes last year's circular with this year's circular is uncontrolled multi-passage generation. Bind and cite exist so that one piece of work rests on one generation. The paper's retriever ranked by dense nearness. Nearness is a proposal. Citation is a later control.

Primary pages: https://arxiv.org/abs/2005.11401 and https://proceedings.neurips.cc/paper_files/paper/2020/hash/6b493230205f780e1bc26945df7481e5-Abstract.html. Chip Huyen's public notes keep the same operational split: retrieve facts that change. https://huyenchip.com/2024/07/25/genai-platform.html

### Chunks, and late chunking

A **chunk** is the unit the index stores and the unit a citation can point at. A whole circular is too coarse: a reviewer cannot see which clause supported the sentence. A sliding window of arbitrary length is too ragged: the citation can begin mid-rule and end mid-exception. Policy retrieval cuts on the document's own structure.

On this engagement a chunk is one clause, cut from a document body, and a blank line starts the next clause. The clause identifier stays on the piece, so the citation can name the span without pasting the clause into every log line. The identifier is the handle. The body stays in the store. Cutting on a fixed token count can split a condition from its exception. Dropping the identifier makes the citation unverifiable. Merging two audiences into one chunk leaves the filter unable to withhold half a page.

Anthropic's contextual-retrieval note states the professional failure: traditional RAG splits documents into chunks, usually of a few hundred tokens, and the split often removes the context that made the chunk retrievable. Azure's RAG chunking guidance treats document structure as the first design input. Policy text is structured. Cutting on the client's clause boundary preserves the identifier a later citation needs.

**Late chunking** is a finding method that repairs a related loss. Günther, Mohr, Williams, Wang, and Xiao, 2024, describe the naive pipeline as split first, then embed each chunk on its own. A later sentence that says "the city" can lose the earlier mention of the city name. Late chunking reverses the order. A long-context embedding model first encodes the long text, producing a token vector for each token. Chunk boundaries are applied after that encoding. Each chunk embedding is then pooled from the token vectors that fall inside the chunk. The citation unit is unchanged. The chunk vector has been allowed to see the document around it.

Late chunking still needs boundary cues, used after the token vectors exist. It improves finding. A chunk that late pooling made easier to retrieve still has to be in force, visible to this asker, bound to this work, and supportive of the sentence. Finding is not citing. Today's lab still cuts clauses and keeps identifiers. Primary pages: https://arxiv.org/abs/2409.04701 and https://jina.ai/news/late-chunking-in-long-context-embedding-models/

Context loss is also a generation failure: a clause that says the previous window still applies is usable only when the chunk, or its metadata, still names the document, version, specialty, site, and audience. OWASP's RAG Security Cheat Sheet treats stripping access-control metadata during chunking as a common compliance failure. Audience, status, version, site, specialty, effective date, and sunset date belong on every chunk. Azure: https://learn.microsoft.com/en-us/azure/architecture/ai-ml/guide/rag/rag-chunking-phase. Anthropic: https://www.anthropic.com/research/contextual-retrieval

### Embeddings

An **embedding** is a numeric representation of text, arranged so that texts treated as similar sit near each other. Nearness is a retrieval signal. Status, audience, and authorization remain later controls.

A working FDE needs five embedding facts.

**Sparse versus dense.** A token map is sparse: most coordinates are zero, and a shared rare token is a strong signal. A dense embedding is a short real-valued vector in which paraphrase can sit near paraphrase even when the words differ. Karpukhin and colleagues, DPR, EMNLP 2020, showed a dual-encoder dense retriever ahead of Lucene BM25 on several open-domain QA sets. Reimers and Gurevych, Sentence-BERT, EMNLP 2019, made sentence embeddings comparable by cosine. Lexical search remains in the stack. https://arxiv.org/abs/2004.04906 and https://arxiv.org/abs/1908.10084

**Cosine is a ranking.** A high cosine score on a superseded circular is a successful ranking of similar wording. Citation still has to refuse that circular for new work when a later generation holds the window.

**The classroom token vector is a deliberate simplification.** Yesterday's register named `local-embed`. Today that name is a token vector: split text, keep a hyphenated code as one token, weight each token by its share of the text, compare by cosine. It is strong on distinctive words and codes, and weak on paraphrase. A dense model inverts the weakness. That inversion is one reason hybrid search exists. This folder keeps the maps in the files already opened.

**Embeddings inherit the classification of the source text.** OWASP LLM08:2025 lists unauthorized access, cross-context leakage, embedding inversion, and poisoning. Restricted text yields a restricted vector. An index built from staff or restricted pages, or from any text that carries patient identifiers, stays in the zone those fields allow. https://genai.owasp.org/llmrisk/llm082025-vector-and-embedding-weaknesses/

**No embedding model dominates every task.** Muennighoff, Tazi, Magne, and Reimers, *MTEB*, EACL 2023, found that no single method led every task. A leaderboard winner still needs a retrieval evaluation on the client's own documents, codes, and asker classes. Day 4 will measure. https://arxiv.org/abs/2210.07316

### Vector search, lexical search, hybrid search, and filtered ANN

**Vector search** ranks chunks by nearness of embeddings. It finds paraphrases. It also ranks a well-written superseded circular highly. Production vector search is usually **approximate nearest neighbor** search, shortened to ANN: the index returns near vectors without scoring every stored vector. Approximation is a latency choice. Eligibility remains a separate control.

**Lexical search** ranks by exact or near-exact terms. Robertson and Zaragoza, 2009, present BM25 as a term-weighting function: term frequency saturates, rare terms weigh more, and length is normalized. A query for an error code such as `TS-999` can miss under embeddings and hit under BM25. Lexical search misses a paraphrase that shares few terms. https://doi.org/10.1561/1500000019

**Dense retrieval leaves a lexical baseline in place.** Thakur and colleagues, *BEIR*, NeurIPS 2021, found BM25 still a strong zero-shot baseline, and dense retrievers that looked strong in-domain often fell behind BM25 under domain shift. Policy circulars and program codes are a domain-shift setting. https://arxiv.org/abs/2104.08663

**Hybrid search** combines the two signals. On this engagement the classroom form is vector similarity, plus a boost when a hyphenated code matches, and a hard keep of documents whose status is in force. The code boost is the lexical half. The in-force keep is a constraint.

**Score scales do not add.** BM25 scores are unbounded and query-dependent. Cosine scores live on another scale. Reciprocal rank fusion uses ranks, so it needs no score calibration. Cormack, Clarke, and Büttcher, SIGIR 2009, score a document as the sum, over rankings, of one divided by `k` plus rank, with `k = 60`. Elastic uses the same default. https://cormack.uwaterloo.ca/cormacksigir09-rrf.pdf and https://www.elastic.co/docs/reference/elasticsearch/rest-apis/reciprocal-rank-fusion

**Filtered ANN** is the production name for ranking only among eligible vectors. A vector index is organized by nearness. Audience, status, window, site, and specialty are metadata. **Post-filtering** ranks first, then drops hits that fail the eligibility rule. The top-k budget is already spent. A selective filter, such as "public pages only," can leave fewer than k survivors, or none, even when eligible pages exist. **Pre-filtering** builds the eligible set first, then ranks inside it. **In-graph filtering** walks an ANN graph and collects only eligible nodes. Vespa and Elasticsearch both record the post-filter failure. Elasticsearch applies a pre-filter when the filter sits inside the kNN clause. A sibling filter outside that clause is a post-filter.

The hybrid consequence is the day's rule. Apply the **same eligibility filter** to the lexical list and to the vector list **before fusion**. If the vector list is filtered and the lexical list is not, fusion can promote a staff page that BM25 ranked highly. If both lists are ranked first and filtered after fusion, the fused patient page can empty. Over-fetching a larger k is a partial repair. Today's lab keeps the classroom forms. The decision is the same: eligibility before the lists are treated as candidates for this asker. https://blog.vespa.ai/constrained-approximate-nearest-neighbor-search/ and https://www.elastic.co/docs/solutions/search/vector/knn/filtered-knn-search

**Hard constraints sit outside the fusion.** A draft that wins a fused ranking remains a draft. A staff page that wins a fused ranking remains invisible to a patient. Fusion ranks candidates. Citation accepts or refuses. Reranking is a later, costed retrieval step. It does not authorize a citation. Write the fusion down: lexical signal, vector signal, eligibility filter, hard constraints.

| Concern | Classroom form this morning | Production form the lecture may name |
| --- | --- | --- |
| Embedding | Token vector, hyphenated codes kept, cosine | Dense dual-encoder or sentence embedding, still evaluated on the client corpus |
| Lexical signal | Code boost on a hyphenated token | BM25 over an inverted index |
| Fusion | Vector similarity plus code boost | Reciprocal rank fusion of BM25 and vector lists |
| Eligibility | Same keep and allow rule on both candidate lists before a hit is usable | Filtered ANN and a filtered lexical query, same eligibility filter, then fusion |
| Constraint | Hard keep of in-force status at search, then citation filter | Metadata filters for audience, status, window, site, specialty, then citation |
| Chunk | Clause cut at a blank line, identifier kept | Structure-aware cuts; optional late chunking or contextual prefix |
| Arabic / bilingual | Search copy where issued text needs one; cite official text | Same split, plus a named normalization policy |
| Catalog fact | Lookup of the catalog row | SQL, or the catalog API, against the system of record |
| Store sync | Snapshot plus overnight change feed | Snapshot plus change stream, idempotent consumers |
| Citation | In-force span the asker may see, supporting the sentence | Same control, plus citation-support review |

### Arabic and bilingual retrieval

A policy desk in this region will be asked in Arabic, in English, and in mixed sentences. Issued Arabic may carry diacritics, tatweel, several alef forms, alef maqsura beside yeh, ta marbuta, and Arabic-Indic digits. A resident who types a bare spelling will miss a circular whose issued spelling carries those marks. Folding every variant can also merge words the issued text kept apart. The professional split is two copies of the same clause.

The **normalized search copy** is the form the index uses to find. A named policy decides what is folded: diacritics removed, tatweel removed, alef variants unified, digits unified. The query is normalized with the same policy. Offsets, when the engine keeps them, map a hit back onto the issued text.

The **official citation text** is the wording the store issued. A reviewer opens that wording. The normalized search copy is a finding aid. Citing the search copy would hand the asker a spelling the store never issued.

Bilingual retrieval adds a second split. A question in one language may need a circular issued in the other. Cross-lingual nearness can propose a candidate. A shared program code can still hit on the lexical list. Citation still names the official document, the version, and the span, in the language the store issued, unless the client's own rule names a translation as a separate issued document. A machine translation is a derived copy.

Digital Government Authority bilingual-service pages are public background. They are not legal advice. This chapter leaves Al-Waha clause text in the files that hold it.

### Contextual retrieval

Anthropic, *Introducing Contextual Retrieval*, 19 September 2024, prepends a short chunk-specific context before embedding and before BM25 indexing. They reported that Contextual Embeddings plus Contextual BM25, then reranking, cut top-20 retrieval failure on their evaluation. Those figures belong to their domains. A generated prefix can invent a company, a date, or a status. A deterministic metadata prefix taken from the store is often the safer regulated option. Contextual retrieval improves finding. Late chunking is a different finding repair. Citability remains a later control for both.

Prompt-stuffing a small public FAQ is a real alternative. A store with drafts, staff pages, and changing windows is a different object. Stuffing also copies every audience into the prompt. Liu and colleagues, *Lost in the Middle*, 2023, showed that models use the middle of a long context less reliably. Bind and cite exist so the prompt receives the bound span. https://arxiv.org/abs/2307.03172

Classroom boundary: this engagement cuts clauses and keeps identifiers. Generating contextual prefixes, and running late chunking, sit outside today's lab.

### Audience filters before retrieval

An **audience** is who a document is written for. On this engagement the audiences are public, staff, and restricted. An **asker** is who is asking. The asker classes are patient, staff, and records.

| Asker | May see |
| --- | --- |
| Patient | Public |
| Staff | Public and staff |
| Records | Public, staff, and restricted |

The table is the allow rule. The filter belongs before retrieved text reaches the answer. Once a staff clause is in the prompt, the model can paraphrase it into a patient reply. Sign-in tells you who the asker is. Audience tells you what that asker may see. A signed-in patient remains a patient.

The same allow rule is the eligibility filter on both search lists. Fusion of two unfiltered lists then asks citation to repair a candidate set that already leaked.

OWASP LLM08:2025 asks for permission-aware stores, partitioning by user class, source authentication, classification tags, and retrieval logs. The RAG Security Cheat Sheet requires access-control metadata on every chunk and retrieval-time enforcement. Pre-retrieval filtering keeps restricted documents out of the candidate window. Retrieve-all-then-filter still lets those documents occupy scores, logs, and traces. A cached answer must be scoped to the asker's rights and must die when the source document, its permissions, or its status change. Fail-closed means: if retrieval fails, leave model memory unused; if the allow check fails, return nothing; if attribution cannot be generated, block the response. https://cheatsheetseries.owasp.org/cheatsheets/RAG_Security_Cheat_Sheet.html

### Citations with version and support

A **citation** names the in-force span the asker may see. It carries document identity, version, status, audience, and span. The span is the clause identifier that survived chunking. The text a reviewer opens is the official issued text. This chapter leaves Al-Waha document identities, spans, and clause text in the files that hold them.

Citation is a separate step from search. Citation checks that the chosen hit is in force for this date, this site, this specialty, and this asker, and that the span supports the answer. If the top hit fails, the path cites a hit that passes, or it abstains. Leaflets, hours pages, catalog rows, and photo transcriptions are neighboring sources. Cite the source that binds, with version, or refuse.

**A citation mark is not support.** A mark is any label the reply attaches to look sourced: a footnote, a bracketed number, a document title, or a model-written source line. A mark that never named an openable span leaves a reviewer with nothing to open. A mark that names a real circular can still fail support, because the named span may fail to bear on the sentence. Fluency of the mark is a property of the reply. Support is a property of the span, the sentence, the time, and the asker. The course frameworks page records the same rule: a citation mark is not support. The store and the in-force document decide.

**AIS.** Rashkin and colleagues, Computational Linguistics 2023, define Attributable to Identified Sources. A statement is AIS when a generic hearer can affirm that according to those sources the statement holds, interpreted at a stated time. A citation that ignores the case date, or the start day of in-flight work, fails that test. https://arxiv.org/abs/2112.12870

**ALCE.** Gao, Yen, Yu, and Chen, EMNLP 2023, split citation quality into citation recall, whether the output is supported by the cited passages, and citation precision, whether cited passages are relevant. On ELI5, even strong systems lacked complete citation support about half the time. Post-hoc citation of a closed-book answer is a weak repair. A post-hoc mark is the same weak repair with less identity. https://arxiv.org/abs/2305.14627

Day 4 will say an uncalibrated judge can mark a fluent wrong citation as correct. Day 3 already says that a reviewer opens the store. NIST AI 600-1 asks organizations to review sources and citations in generative outputs. https://nvlpubs.nist.gov/nistpubs/AI/NIST.AI.600-1.pdf

### In force, draft, superseded, unauthorized

**In force** means the document may be cited. Status, dates, and site all have to agree. The window runs from the effective date up to, and not including, the sunset date. A case date before the effective date sits outside the window. A case date on or after the sunset date sits outside the window.

**Draft** means the page can be searched and stays outside the citation set. A draft is how a client prepares the next rule. Treating a draft as the rule is how a wish becomes a citation.

**Superseded** means a later generation has taken the window for new work. A superseded document can still cover a start day inside its own window. That is why in-flight work needs the start day, and today's status alone is incomplete.

**Unauthorized** means the page stays outside the citation set, whatever its wording. An unauthorized circular can appear on a change feed and still sit outside the legitimate snapshot pages. Search may still see similar text. Citation refuses it.

Two documents that disagree stay as two accounts until someone with authority settles them. The retrieval path applies status, window, site, specialty, and the in-flight rule. The newer title is a ranking temptation. Status and window decide.

FHIR DocumentReference R5 uses `current`, `superseded`, or `entered-in-error`, and a business `version` distinct from the server's resource version. FHIR Composition keeps preliminary documents outside the released rule. OpenAPI requires `info.version`. Course law stays fictional. These are public practice for naming status and version, and none of this is legal advice. https://www.hl7.org/fhir/documentreference.html and https://spec.openapis.org/oas/latest.html

### In-flight work and the criteria version

A referral, an application, or any other piece of work that has already started is **in-flight**. In-flight work keeps the criteria version it started on, unless the client's own rule says otherwise. The start day selects the version. Search can find both versions. Citation then cites that bound document, or refuses.

**Two clocks.** Event time is when the rule applied to the work. Processing time is when the feed recorded the change. Today's status leaves the start day in place.

**Notice scope.** A generation that is in force for named specialties is in force for those specialties. Other specialties keep the generation that still covers them.

**Site.** A cluster-wide document matches a cluster case. A facility document matches that facility. Using the cluster window for a facility that published its own window is a bind error.

### Abstention

**Abstention** is the refusal to answer from documents when no document supports the answer. Two conditions trigger it. Nothing in force binds the question. Or the document that would bind it sits outside the asker's audience. A professional refusal says which condition occurred, and keeps the withheld page out of the reply.

SQuAD 2.0 is the public demonstration that answering systems guess when they should abstain. Rajpurkar, Jia, and Liang, ACL 2018, added more than 50,000 unanswerable questions. A system that scored 86 percent F1 on SQuAD 1.1 scored 66 percent F1 on SQuAD 2.0. https://arxiv.org/abs/1806.03822

This engagement needs three extra controls. The supporting span must be citable. A plausible nearby document is the attractive wrong span: last year's circular, a neighboring specialty, a leaflet, a catalog row, or a photo transcription. The refusal has two wordings, and both keep the withheld page out of the reply. If retrieval is unavailable, the path leaves model memory unused.

### Change-feed sync

A **snapshot** is the store before the feed. A **change feed** is the update. Sync applies the feed, updates status and window, and touches the changed identifiers so the index follows the store. After sync, a citation uses the store as the feed left it.

The store is the system of record. The index is derived. Google SRE treats derived pipelines as work that must be reprocessed safely. Debezium's pattern is a consistent snapshot, then a stream of later changes. The classroom snapshot and overnight feed are that pattern in teaching form. https://sre.google/workbook/data-processing/ and https://debezium.io/documentation/reference/stable/features.html

Clause text is one field. Status, version, effective date, sunset date, audience, site, specialty, and authorization decide citation. The official issued text and the normalized search copy both have to follow a text change. Replaying the same change must leave the same index. OWASP's cheat sheet requires cascading removal: a deleted, de-permissioned, or expired source document must leave the vector store, the caches, and the derived indexes.

Between the store change and the index update, search can still rank the old status. Citation should read status from the store as the feed left it, or the path should refuse while the index is known stale. A feed can introduce a page the snapshot never held. Presence on the feed leaves authorization as a separate fact. After sync marks the older generation superseded, new work follows the new window where the notice applies. Work that already started keeps the version it started on.

### Untrusted retrieved text

Retrieved documents are untrusted input. OWASP LLM01:2025 records that indirect injection arrives in retrieved documents. The UK NCSC, 8 December 2025, argues that the model has no reliable boundary between instruction and data. Deterministic controls sit outside the model. The application still decides what may be cited and shown. https://www.ncsc.gov.uk/blog-post/prompt-injection-is-not-sql-injection

This chapter teaches the trust boundary. Payload construction, obfuscation, and bypass methods stay outside the notes.

### Neighboring families: SQL for catalog facts, RAG for documents

Retrieval is the family for a document that can change. A catalog lookup, a photo read, and a booking conflict are neighboring jobs.

**SQL versus RAG.** A catalog fact lives in a catalog row: a program code, an open-or-closed flag, a site list, a preparation field the catalog owns. The system of record is the catalog. The honest path is a lookup: SQL against that table, or the catalog API the client already runs. Week 1 already treated a table fact as a query. Retrieval over circulars can find a leaflet whose wording sits near the question. Nearness does not move the fact into a document. Citing a leaflet for a catalog fact is a family error. Answering a criteria question from a catalog row is the opposite family error.

A photo transcription is a photo read. A leaflet is a document. This chapter leaves leaflet text, catalog preparation text, and photo transcriptions in the files that hold them.

Day 4 will measure the path. A citation path that cannot later be scored is still a demo.

## 8. Worked example on the parallel case

Return to the Cedar Quay policy desk. The facts below are invented municipal facts.

The store holds four kinds of page. Public circulars describe heating support for residents, issued in Arabic and in English. Staff notes tell caseworkers how to book a site visit. Restricted pages hold complaint reconstructions. An unauthorized neighborhood notice, never issued by the municipality, uses similar wording and a similar program code. Beside the store, a program catalog holds rows: program code, open or closed, and the sites that run the program. Those rows are looked up. They are not retrieved from a circular.

The winter heating program has two generations. Generation 2025 was in force through 31 December. Generation 2026 was a draft in the snapshot. The overnight feed moved generation 2026 to in force for two named programs: household heating support, and community clinic-adjacent grants. A third program, small-business boiler grants, sat outside the notice, so that program stays on generation 2025. A household application that started in October is in-flight. It keeps generation 2025, even after the feed marks generation 2025 superseded.

The desk builds the path in the order the work actually depends on.

**Index first.** Each circular is cut into clauses at blank lines. Each clause keeps its identifier and is embedded with the municipality's local token vector, with program codes kept as single tokens. For Arabic clauses the desk also writes a normalized search copy under a named policy. The official issued texts stay the citation texts. The index stores the clause handle, the vector, the search copy, and the metadata a later filter will need. Drafts, staff notes, restricted pages, and, once the feed reveals it, the unauthorized notice are indexed with their statuses and audiences. Indexing records what the store holds. A production desk might also run late chunking so a later clause still carries the program named in the opening. Cedar Quay's classroom path keeps the clause cut.

**Filter second, on both lists.** A resident asks, in Arabic with a bare spelling, whether an October application still qualifies. The asker class maps to public. The same eligibility filter drops staff notes, restricted pages, and the unauthorized notice from the lexical list and from the vector list. A post-filter after unfiltered top-k could have spent the resident's candidate budget on the staff note and returned an empty public page. For this in-flight application the bind keeps generation 2025. The start day still selects generation 2025.

**Cite third, from the official text.** Hybrid ranking uses the normalized search copy plus the program code. Bind has already limited this October application to generation 2025. The top hit is checked: public audience, the 2025 window for this start day, household heating program, municipal site. The citation names the document, generation 2025, and the clause identifier, and it points at the official issued Arabic clause. The cited clause supports the qualification sentence. A footnote that names the circular, without that supporting span, would be a mark.

A production desk would fuse BM25 and dense lists by rank, after the same eligibility filter on both lists. Cedar Quay's classroom path uses nearness, a code boost, and a hard keep. Fusion proposes. Citation still checks audience, window, program, site, and support.

A second question asks what flags caseworkers use before a site visit. The audience filter has already removed the staff note from both lists. No remaining public document binds the question. The path abstains, and the staff note stays out of the refusal.

A caseworker asks what generation 2026 says for new household applications. The citation names generation 2026. The same caseworker then asks about small-business boiler grants. The notice left that program unnamed, so the citation stays on generation 2025.

A records officer reconstructing a complaint may cite a restricted span. The same span, asked by a resident, still abstains.

A resident asks whether household heating support is still listed as open. That fact lives in a catalog row. The desk looks the row up. A leaflet whose wording sits near "open" is left unused. The circular still explains who qualifies.

**Sync fourth.** The feed moves generation 2026 to in force for the two named programs, marks generation 2025 superseded for new work, and records the unauthorized notice as unauthorized. Sync updates status, window, audience, changed identifiers, clause text, and the search copy. Replaying the same feed leaves the same index. A new household application cites generation 2026. The October application still cites generation 2025. A resident question whose nearest wording sits on the neighborhood notice still abstains.

The Thursday failure is now readable: a skipped feed, a staff note shown to a resident, ranking without an eligibility filter on both lists, an Arabic miss because search used the issued spelling, a catalog question answered from a nearby document, and a mark that did not support the sentence. The repair is a path: index, filter both lists, cite the official supporting span, look up catalog rows, sync.

The municipality also writes a refusal note and an audience table. Those artifacts are how the night shift applies the rule after the engineer leaves.

## 9. Judgment under client constraints

Clients will press on retrieval in predictable ways.

A prompt stuffed with last year's and this year's pages asks the model to choose the rule. The bound span belongs in the prompt. A leader's announcement leaves a draft in draft until the store moves the status. Worry leaves audience in place. A patient who is worried remains a patient for document audience.

"Cite the newest circular" is a sentence an FDE will hear. Newest is the default for new work after the window opens. In-flight work keeps its start version. "The feed added a page residents already quote" is another. Feed presence leaves authorization as a separate check. A search hit is a candidate. A mark under the reply leaves support unchecked.

"We retrieve everything and the model will only use what the user may see" fails open when the model paraphrases. Filter first, on both lists. "We post-filter after the vector search" can empty a patient page. "Search the official Arabic text as issued" misses a bare spelling. Search the normalized copy. Cite the official text. "The circular mentions the program, so retrieve it" is the wrong family when the catalog lists whether the program is open.

"The embedding model is state of the art" leaves status and audience for later controls. Restricted vectors stay in the zone the text requires. Abstention is a desk that knows its documents. Filling a refusal from memory leaves an unauditable paragraph. A skipped change feed is a silent return to the snapshot.

A client who already operates Elasticsearch, a vector store, and an access-control list does not need those systems replaced. The FDE writes the fusion down, names the hard constraints, shows that both lists were filtered with the same eligibility rule, and shows that citation still reads the store.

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
- Which eligibility filter has to run on the lexical list and on the vector list before those lists are fused?
- Where do clinic-preparation facts live when the source is a catalog row, and where do they live when the source is a leaflet?
- If a question is asked in Arabic, which copy does search use, and which text does the citation open?
- What does a citation mark fail to prove, even when the reply looks sourced?
- Which zone holds the index if a retrieved page is staff or restricted?

Leave clause text in the files that hold it. Leave document identities and spans in those files as well. Leave catalog preparation text in the files that hold it. Treat a leaflet as a citation only after the lab path has bound, filtered, and cited it. The unauthorized circular is not a citation. You still have to implement the filter and the citation that make that sentence true in the running system.

Clinical urgency stays with a clinician. A retrieval answer about criteria is an operational citation. Triage stays with the clinician.

## 11. Failure modes of weak FDE work

These failures are generic. They are the habits that produce indefensible document answers on any client.

**Similarity as authority.** A near match is demoed, and the top hit is treated as the rule.

**Score addition of unmatched scales.** BM25 and cosine are added as if the numbers lived on one scale.

**Post-filter after unfiltered ANN.** Both lists are ranked on the whole index. A selective audience filter then drops hits. The patient page empties.

**Issued Arabic searched as if it were already a search form.** A matching circular never enters the candidate list. Or the desk cites the normalized search copy.

**Catalog fact answered from a nearby document.** A row lookup is replaced by retrieval. The system of record was the catalog.

**Prompt-only grounding.** Pages are pasted into the prompt. Versions and audiences blur.

**Filter after generation.** Everything is retrieved, and the model is asked to be discreet. Restricted text occupied the candidate window.

**Generated prefixes that invent a status, or late chunking treated as citation.** Finding repairs do not decide the rule.

**Citation without version, always-today bind, or a mark treated as support.** The reply names a title, cites today's window for work that started earlier, or carries a footnote whose span fails to support the sentence.

**Notice applied too widely, draft cited, unofficial page cited.** A named-program change is applied to the whole catalog. A draft is treated as an announcement.

**Index without sync, abstention treated as failure, memory used when retrieval fails.** The snapshot is embedded once. Refusals are filled from model memory.

**Identity dropped, codes broken, residency forgotten, retrieved text treated as instruction.** Clause identifiers are lost. Restricted text is embedded in a public service. Model-directed wording in a circular is followed as policy.

A weak engineer demos a fluent citation. A stronger engineer shows the filter on both lists, the official text, the version, the abstention, the catalog lookup, and the feed.

## 12. Field checklist

Use this list on a client site before you call retrieval done.

1. Name the store as the system of record for the rule. Name the index as a derived copy. Name the catalog as the system of record for catalog facts.
2. Cut chunks on the client's clause structure, and keep the clause identifier on every chunk. If late chunking is used, keep the same citation unit.
3. Confirm that chunk metadata still carries audience, status, version, site, specialty, and window.
4. Embed with a method whose residency matches the source text. Keep codes intact if the documents use them.
5. Confirm that embeddings sit in the zone the source text requires.
6. Run hybrid search when policy text mixes paraphrase and codes. Write the hybrid fusion and the hard constraints as separate lines. Apply the same eligibility filter to the lexical list and the vector list before fusion.
7. For Arabic and bilingual pages, search a normalized copy under a named policy, and cite the official issued text.
8. Identify the asker before retrieval. Apply the audience allow rule before candidates reach the answer path.
9. Keep in force, draft, superseded, and unauthorized as separate statuses. Cite only in force, and only inside the date window, site, and specialty.
10. Bind in-flight work to the criteria version it started on.
11. Apply a generation change only to the programs or specialties the notice names.
12. Cite with document identity, version, and span. Treat a search hit as a candidate. Treat a citation mark as a label. Confirm that the cited span supports the sentence at the time that governs the work.
13. Abstain when nothing binds, or when the asker cannot see the binding document. Keep the withheld page out of the refusal.
14. Confirm that a failed retrieval or a failed allow check abstains, and that the path leaves model memory unused.
15. Consume the change feed. Update status, window, audience, changed identifiers, official text, and the search copy. Keep unauthorized pages outside the citation set. Apply the feed so that a replay leaves the same index.
16. Keep hours-like and criteria-like facts on retrieval. Look catalog facts up as rows.
17. Treat retrieved text as untrusted input.
18. Write the refusal note and the audience table so a later reader can apply them.
19. Leave clinical urgency with a clinician. Retrieval stays on operational citation.

## 13. Artifact standard

Today produces two written pieces: a **refusal note** and an **audience table**. Reviewers look for five habits. Evidence stays separate from claims. The decision names what was refused. Non-goals are real exclusions. A later reader can act without the author. Every rule points at a source.

### Refusal note

**Purpose.** Tell the desk, the night shift, and the assistant path what to say when the citation cannot be made.

**Must contain.** The two refusal conditions: no document in force binds the answer, or the asker cannot see the document that would bind it. The wording the asker receives, in language that keeps a withheld page out of the reply. The statement that a search hit is a candidate. The statement that a citation mark is not support. The statement that a draft, a superseded page for new work, and an unauthorized circular stay outside the citation set. The statement that the path abstains when retrieval cannot produce a citable span, and that the refusal leaves model memory unused. The owner of the note.

**Must not claim.** That the model will know when to refuse without a path. That a staff page may be summarized for a patient if the summary is vague. That abstention is an error. That a footnote is a citation. Leave clause text and leaflet text in the files that hold them. Invent no document identity the store lacks.

**Traceability.** A reviewer can take a refused question, apply the note, and see which condition fired.

### Audience table

**Purpose.** State who may see which audience, so the filter and the people around it use the same allow rule.

**Must contain.** The asker classes the client actually uses. The audiences the store actually labels. The allow cells: what each asker may see, and what each asker is outside the audience for. The statement that sign-in identifies the asker, and that audience is a separate allow rule. The statement that the allow rule is enforced before retrieved text reaches the answer, on the lexical list and on the vector list. The statement that sign-in leaves a document's audience unchanged.

**Must not claim.** That a high similarity score can override audience. That staff may see restricted pages because they are staff. That a patient may see a staff page when the question is urgent. Urgency is a clinical decision, and a document's audience stays as the store labeled it.

**Traceability.** The table matches the filter the system runs. A mismatch between the table and the path is a defect.

A later reader should be able to answer two questions from these artifacts alone: what makes a document in force, and who may see a staff document. This chapter leaves those Al-Waha answers for the lab pages.

## 14. Bridge into the Student_Copy

Open `Version 02/Week 03/Day 03/Student_Copy` after this chapter. Start with `00-background.md`. That page says what the earlier days finished and what today leaves: an index that cites an in-force document the asker is allowed to see. An in-flight referral keeps the version it started on. The unauthorized circular is not a citation.

The student copy is the lesson for the lab. The lecture chapter is the supportive idea. Follow the numbered chapters in order. Chapters 00 through 04 are reading and one demo. The first file you replace is named in the student copy. Run a check only when the finish chapter says to run it.

Keep this chapter's questions with you while you work. Implement the audience filter and the citation. Limit v4 to the specialties the notice names. Keep an in-flight referral on the version it started on. Refuse the unauthorized circular as a citation. Write the refusal and the audience table. Leave clause text, document identities, spans, leaflet text, and catalog preparation text in the files that hold them. Leave `Solution_Copy` closed until the finish chapter says the day is done.

After the morning chapter, or after the lab, the day's expert companion holds remaining mechanisms: vector-database search, rerankers, embedding choice, GraphRAG, photo retrieval, Day 4 evaluation neighbours, and records-management background. The companion does not do the lab.

## 15. Chapter review, transfer prompt, and further reading

### Review

1. Why is a search hit still a candidate, and what does a citation add?
2. What does a chunk have to keep if a later reviewer is to check the answer, including the metadata a filter will need?
3. What does late chunking change about finding, and why does finding still leave citation as a later control?
4. What can an embedding rank, and which decisions remain for status, audience, and authorization?
5. Why does hybrid search add a code signal to vector nearness, and why is in-force status a hard keep beside a boost?
6. Why must the same eligibility filter run on the lexical list and the vector list before fusion, and what can a post-filter do to a patient page?
7. Why does reciprocal rank fusion use ranks, and why do BM25 scores and cosine scores sit on different scales?
8. Why does the audience filter run before retrieved text reaches the answer path?
9. For an Arabic question, which copy does search use, and which text does the citation open?
10. How do in force, draft, superseded, and unauthorized differ in what citation may do?
11. Why does in-flight work keep the criteria version it started on after a feed marks that version superseded?
12. When must the path abstain, and what must the refusal keep out of the reply?
13. Why is a citation mark not support, and why must a citation be attributable to an identified source at a stated time?
14. When is a catalog fact a SQL lookup, and when is a criteria question still retrieval?
15. What does change-feed sync have to update besides clause text, and what does an unauthorized feed row still require before citation?
16. What must a refusal note and an audience table contain if a night shift is to apply them without the author?

### Transfer prompt

Think of a document store in your own organization: policies, circulars, runbooks, or customer leaflets. Who are the asker classes? Which pages are public, staff, or restricted? What makes a page in force today? Name the change feed or the overnight rebuild, and say what happens to work that started under last year's rule when that rule is superseded. Where would a similarity-only search cite the wrong version or the wrong audience? Where would a post-filter empty a page the asker was allowed to see? If the store holds Arabic or bilingual pages, which copy would you search, and which text would you cite? Which facts live in a catalog row and should be looked up? Write a refusal note and an audience table for that store. Use your own organization's documents. Leave confidential clause text in the store that holds it.

### Further reading

Public sources are summarized here. Read the primary pages when you need the detail. A retrieved passage still has to be in force and visible to the asker.

- Lewis and colleagues, RAG, NeurIPS 2020. https://arxiv.org/abs/2005.11401
- Karpukhin and colleagues, DPR. https://arxiv.org/abs/2004.04906
- Reimers and Gurevych, Sentence-BERT. https://arxiv.org/abs/1908.10084
- Muennighoff and colleagues, MTEB. https://arxiv.org/abs/2210.07316
- Thakur and colleagues, BEIR. https://arxiv.org/abs/2104.08663
- Robertson and Zaragoza, BM25. https://doi.org/10.1561/1500000019
- Cormack, Clarke, and Büttcher, RRF. https://cormack.uwaterloo.ca/cormacksigir09-rrf.pdf
- Elasticsearch RRF and filtered kNN. https://www.elastic.co/docs/reference/elasticsearch/rest-apis/reciprocal-rank-fusion and https://www.elastic.co/docs/solutions/search/vector/knn/filtered-knn-search
- Vespa constrained ANN. https://blog.vespa.ai/constrained-approximate-nearest-neighbor-search/
- Günther and colleagues, late chunking. https://arxiv.org/abs/2409.04701
- Anthropic, Contextual Retrieval. https://www.anthropic.com/research/contextual-retrieval
- Azure RAG chunking. https://learn.microsoft.com/en-us/azure/architecture/ai-ml/guide/rag/rag-chunking-phase
- Liu and colleagues, Lost in the Middle. https://arxiv.org/abs/2307.03172
- OWASP LLM08:2025 and RAG Security Cheat Sheet. https://genai.owasp.org/llmrisk/llm082025-vector-and-embedding-weaknesses/ and https://cheatsheetseries.owasp.org/cheatsheets/RAG_Security_Cheat_Sheet.html
- UK NCSC, prompt injection. https://www.ncsc.gov.uk/blog-post/prompt-injection-is-not-sql-injection
- Rashkin and colleagues, AIS. https://arxiv.org/abs/2112.12870
- Gao and colleagues, ALCE. https://arxiv.org/abs/2305.14627
- Rajpurkar, Jia, and Liang, SQuAD 2.0. https://arxiv.org/abs/1806.03822
- NIST AI 600-1. https://nvlpubs.nist.gov/nistpubs/AI/NIST.AI.600-1.pdf
- FHIR DocumentReference and OpenAPI versioning. https://www.hl7.org/fhir/documentreference.html and https://spec.openapis.org/oas/latest.html
- Debezium snapshot plus stream, and Google SRE derived data. https://debezium.io/documentation/reference/stable/features.html and https://sre.google/workbook/data-processing/
- Digital Government Authority bilingual service, public background. https://dga.gov.sa/sites/default/files/2024-03/Digital%20Government%20Policies%20-%20V2.0.pdf
- Course anchors: writing standard, sources, frameworks, glossary retrieval rows, Week 3 Day 2, Week 3 Day 4.

The next morning opens the hidden-test protocol. A citation path that cannot be scored, sliced, and failed in named ways is still a demo. Day 4 is that measurement.
