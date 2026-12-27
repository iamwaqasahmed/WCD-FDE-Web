# T32 — Retrieval-augmented generation

This topic is about **retrieval-augmented generation**. The decision it trains is: when a client question must be answered from documents the weights do not hold, which retrieval path to build, which cheaper or heavier path to refuse, and which evidence would change that design.

Read [How to use this library](00-how-to-use.md) if this is your first topic. Prerequisites are named in section 4.

## 1. What this topic is, and the decision it trains

**Retrieval-augmented generation**, usually shortened to RAG, is a generation recipe in which a language model conditions on passages retrieved from an external store. Lewis and colleagues named the recipe in 2020. They combined a parametric generator, whose knowledge sits in trained weights, with a non-parametric index of Wikipedia passages. Two problems they treated as unfinished remain the operational test of a client path: provenance for a model's decisions, and updating world knowledge without retraining.

A practitioner who sits with a client meets a harder store than Wikipedia. Documents change. Some are drafts. Some are superseded. Some are written for staff. Some were never authorized. Some facts live in a catalog row beside the documents. The generator can paraphrase a retrieved span. Choosing which span may speak, and when the path must refuse, stays with the application.

This topic trains one decision. Build a retrieval path when the answer lives in a document that can change, and make that path auditable: ingest the store, cut citable chunks, embed and index them, search with keyword and vector signals, fuse those signals, rerank when the extra cost is earned, and keep the index fresh as the store moves. Refuse a path that treats similarity as authority, that bakes changing facts into weights, that answers a catalog row from a nearby paragraph, or that fills a failed retrieval from model memory. Evidence that would change the decision includes a store whose facts never change and already fit in a measured prompt, a catalog whose system of record is a row, a residency rule that forbids the embedding call the vendor proposed, and a retrieval evaluation that shows a cheaper lexical start already clears the gate.

The course meaning of retrieval stays in force: leave the weights alone and answer from a document the reader may see. RAG is the professional name for that family when a generator writes the reply. Search proposes candidates. Later controls decide which candidate may be cited.

## 2. Why an FDE needs it

A forward deployed engineer leaves a system the client can run. On a document-heavy client, the assistant will be asked questions whose answers live in manuals, bulletins, circulars, leaflets, and site policies. Those documents change on a clock the weights do not follow. If the assistant invents the rule, the client cannot audit the reply. If it cites last year's bulletin after this year's bulletin took the window, a technician can apply the wrong torque. If the index was built from a snapshot and never consumed the overnight feed, search still ranks a page the store no longer treats as the rule for new work.

Week 1 already named the family split. If the answer is a document that can change, retrieve and cite. If the answer is a row in a catalog, look the row up. [T31](T31-prompt-retrieve-adapt.md) placed that split beside prompting and adaptation. This topic is the working machinery of the retrieval family. [T33](T33-permission-aware-retrieval.md) takes permission, citation support, and abstention further. [T67](T67-vector-stores.md) takes vector-store operations further. An FDE still has to design how documents enter, how they are cut, how they are found, how two rankings become one list, and how yesterday's index stops speaking for today's store.

Clients will offer shortcuts. A vendor will paste a public FAQ into a prompt and call it RAG. A data scientist will embed a snapshot once and call the index done. A leader will ask for a fine-tune that "knows the manuals." Prompt stuffing copies every audience into the context window and leaves version unbound. A one-time embed leaves freshness to luck. Weights that store a bulletin cannot be updated by a feed.

The competency under load is building inside identity, data, safety, and residency constraints. Sign-in tells the assistant who is asking. The document store adds who may see which page, and which page is the rule today. A high cosine score on a superseded bulletin is a successful ranking of similar wording. Citation still has to refuse that bulletin for new work when a later generation holds the window.

## 3. Learning objectives

After this topic you should be able to do the following.

1. Define RAG as generation conditioned on retrieved passages, and state what to retrieve, what to refuse, and what evidence would change the path.
2. Separate the store, the catalog, the index, the filter, the citation, and the generator.
3. Design ingestion from a snapshot and a change feed, including scans, bilingual copies, metadata, and zone.
4. Cut chunks on document structure, keep identifiers and access metadata, and describe late chunking and contextual prefixes as finding repairs.
5. Explain an embedding as a vector used for nearness, and treat a vector as a copy of the source text.
6. Run keyword search and vector search as complementary proposal lists, including BM25, cosine ranking, and approximate nearest neighbor search.
7. Fuse a lexical list and a vector list by rank, with the same eligibility filter on both lists before fusion.
8. Place a reranker as a costed second stage over an eligible candidate list.
9. Keep the index fresh: consume the feed, update status as well as text, and name the allowed lag.
10. Write a retrieval design note a later reader can apply.

## 4. Prerequisites

Read these topics first.

- [T25 Documents, scans, and bilingual content](T25-documents-bilingual.md). Retrieval starts from documents. A scan, a phone photograph, an issued Arabic text, and a machine translation are different objects. Search may use a derived copy. Citation uses the official issued text.
- [T31 Prompt versus retrieval versus adaptation](T31-prompt-retrieve-adapt.md). RAG is the retrieval family after that split. A missing fact that changes belongs on retrieval. Baking hours or bulletin text into weights is the adaptation error T31 already named.

Useful neighbors: [T19](T19-systems-of-record.md), [T30](T30-prompting-context.md), [T33](T33-permission-aware-retrieval.md), [T45](T45-llm-evaluation.md), [T67](T67-vector-stores.md). You should already be able to separate a claim from a fact, name a system of record, and treat a document as in force only when its status, dates, and site make it the rule today.

## 5. Mental model

Hold six objects in mind, and keep them separate.

The **store** is the client's document system: bodies, versions, statuses, audiences, sites, effective dates, and sunset dates. A **snapshot** is the store at a moment. A **change feed** is what happened after that moment. The store is the system of record for the rule. Beside the store sits the **catalog**: rows whose facts are looked up. Retrieval over manuals can find a leaflet whose wording sits near a stock question. Nearness leaves the fact in the catalog.

The **index** is the set of chunks the searcher can score. A **chunk** is one citable piece of a document body, with identifiers a later citation can open. An **embedding** is a vector attached to that chunk so nearness can be computed. A **lexical index** stores the terms a keyword ranker will score. The index may contain drafts, superseded pages, and staff pages. Presence in the index leaves citation as a later control. For Arabic and bilingual pages the index also holds a **normalized search copy**. The official issued text stays the citation text.

The **filter** is the allow rule that runs before retrieved text reaches the answer path. It uses the asker's class, audience, status, date, site, and, for work already underway, the version that work started on. The same eligibility filter is applied to the lexical list and to the vector list before those lists are fused.

The **ranker** proposes. Keyword search, vector search, hybrid fusion, and an optional reranker all rank candidates. A search hit is a ranked candidate. The **citation** names the document, the version, and the span, from the official issued text. A citation mark under the reply is a label. Support is the check that the cited span bears on the sentence. When no candidate supports the answer, the path **abstains**. The **generator** writes a reply conditioned on the bound span. Choosing the rule, lifting an audience, and filling a refusal from memory stay with the application.

A locked reading room is a useful picture. The store is the stacks. The index is the catalogue. Ingestion is how a new volume enters the catalogue. Chunking is how the catalogue points at a page. Keyword search finds the call number a reader typed. Vector search finds a volume whose subject sits near the question. Hybrid ranking consults both shelves. Reranking is the librarian who rereads the short list. Freshness is the overnight cart that updates the catalogue when a volume is withdrawn. The filter checks the reader's card on both shelves. The citation names the volume, the edition, and the page, in the wording the library issued.

The path runs in order. Ingest the store. Cut chunks that keep metadata. Embed and write the lexical index, with a normalized search copy where the issued text needs one. Identify the asker. Filter both search lists. Fuse. Rerank the eligible prefix when the budget allows. Bind the version. Cite a supporting span, or abstain. A catalog question reads the catalog row. The change feed then updates status, window, text, and identifiers.

## 6. Decision rules

**Retrieve when the fact lives in a document that can change.** A catalog row is a lookup. A live status is a tool call. A decision a named professional already owns stays blocked.

**Start with the smallest retrieval that can work.** BM25 finds a hyphenated part code and a rare identifier. Add dense retrieval when paraphrase or bilingual nearness is a measured miss. Hybrid search is the usual production form when both kinds of miss appear in the logs.

**Ingest from the store, including status.** A snapshot without the feed is yesterday's store. Record identity, version, status, audience, site, window, and authorization. Arrival on a feed leaves authorization as a separate fact.

**Cut on structure, and keep the handle.** Carry audience, status, version, site, and window on every chunk. A later filter can enforce only the fields the split preserved.

**Treat an embedding as a finding aid and as a copy.** Nearness ranks candidates. An embedding of staff or restricted text stays in the zone those fields allow.

**Search both ways when the corpus mixes codes and paraphrase.** Apply the same eligibility filter to both lists before fusion. Score scales do not add. Reciprocal rank fusion uses ranks.

**Rerank the eligible short list.** Rerank scores leave the hit as a candidate.

**Keep the index fresh, including status.** A deleted, de-permissioned, or expired source leaves the vector store, the caches, and the derived indexes. While the index is known stale, citation reads the store, or the path refuses.

**Cite or refuse.** Cite with document identity, version, and span, from the official text. Abstain when nothing in force binds the question, or when the asker cannot see the binding document. A failed retrieval leaves model memory unused.

**Treat retrieved text as untrusted input.** The application still decides what may be cited and shown.

What would change the decision: a stable public store that already fits a measured prompt; a catalog whose system of record moves; a residency ruling that closes a public embedding call; a client evaluation that shows lexical search already clears the gate; a feed that moves a draft to in force.

## 7. Foundations at working depth

### 7.1 What RAG is, and what it leaves for later controls

Lewis and colleagues, NeurIPS 2020, defined RAG models that retrieve documents and generate a target sequence conditioned on those documents. RAG-Sequence conditions the whole output on one retrieved passage. RAG-Token may use a different passage per token. RAG-Sequence is closer to a citation path that rests one answer on one bound document. The paper's retriever ranked by dense nearness over Wikipedia. Nearness is a proposal. A plant or a clinic still needs the passage to be in force, visible to this asker, and bound to this piece of work. https://arxiv.org/abs/2005.11401

Huyen treats retrieval as the path for facts that change. https://huyenchip.com/2024/07/25/genai-platform.html A bulletin the prompt never saw is a context failure. A reply that knows the torque and still writes it in the wrong form is a behavior failure. Prompt-stuffing a small public FAQ can work when the store is tiny, public, and stable. A store with drafts, staff pages, and changing windows is a different object. Liu and colleagues, *Lost in the Middle*, 2023, showed that models use the middle of a long context less reliably. https://arxiv.org/abs/2307.03172

### 7.2 Ingestion

**Ingestion** takes documents from the store into the forms search can use. The store remains the system of record. The index, search copies, embeddings, and caches are copies.

Connect to the store the client already runs: a document-management system, a register, a content API, or a records archive. Read identity, version, status, audience, site, and window. A folder of PDFs with no register is a weak store. The first professional question is which system holds the rule today. Take a snapshot, then consume the feed. Debezium's public pattern is a consistent snapshot, then a stream of later changes. Google SRE treats derived pipelines as work that must be reprocessed safely. Apply the same change twice and leave the same index. https://debezium.io/documentation/reference/stable/features.html and https://sre.google/workbook/data-processing/

Extract issued text. Born-digital files yield text with structure. Scans and phone photographs yield a derived transcription. [T25](T25-documents-bilingual.md) already separated a photo from a scan. If the store holds the issued document, ingest that document. Extraction can drop a table, a stamp, or a layout cue that named the generation.

Keep two copies of Arabic and bilingual clauses. Issued Arabic may carry diacritics, tatweel, several alef forms, alef maqsura beside yeh, ta marbuta, and Arabic-Indic digits. A bare spelling will miss a bulletin whose issued spelling carries those marks. Folding every variant can also merge words the issued text kept apart, so the fold belongs in a named policy. The **normalized search copy** is the form the index uses to find. The query is normalized with the same policy. The **official citation text** is the wording the store issued. Citing the search copy would hand the asker a spelling the store never issued. A machine translation is a derived copy unless the store issued it as its own document.

Capture metadata at ingest, before the split. Audience, status, version, site, equipment class, effective date, sunset date, and authorization belong on the document record. A field that never entered ingestion cannot be recovered by a later ranker. Classify copies and place them in a zone. An index built from staff or restricted documents stays in the zone those fields allow. Treat the vector and the search copy as copies of the source text. Replicas, backups, query logs, and a public embedding call are copies.

Deduplicate PDF, HTML, and scan arrivals, and record which object is issued. Fail closed on empty text, missing status, or unlabeled audience. Drafts and staff pages may be indexed with their statuses so an authorized asker can find them. An unauthorized page on a feed stays unauthorized. Search may still see similar text. Citation refuses it.

### 7.3 Chunking

A **chunk** is the unit the index stores and the unit a citation can point at. A whole manual is too coarse for a reviewer. A sliding window of arbitrary length can begin mid-rule and end mid-exception.

Cut on the client's structure: clauses, numbered steps, tables, and warnings. Azure's RAG chunking guidance treats document structure as the first design input. https://learn.microsoft.com/en-us/azure/architecture/ai-ml/guide/rag/rag-chunking-phase A fixed token count can split a condition from its exception. A dropped identifier makes the citation unverifiable. Two audiences in one chunk leave the filter unable to withhold half a page. Overlap can help when the source has no usable structure, and it can also produce two citations for one clause. Keep a table header with its rows.

OWASP's RAG Security Cheat Sheet treats stripping access-control metadata during chunking as a common compliance failure. Audience, status, version, site, and window belong on every chunk. https://cheatsheetseries.owasp.org/cheatsheets/RAG_Security_Cheat_Sheet.html

Anthropic's contextual-retrieval note states that a split of a few hundred tokens often removes the context that made the chunk retrievable. A later sentence that says "the pump" can lose the earlier mention of the pump model. https://www.anthropic.com/research/contextual-retrieval Contextual retrieval prepends a short context before embedding and before BM25. Anthropic reported retrieval-failure reductions on their evaluation. Those figures belong to their domains. A generated prefix can invent a company, a date, or a status. A deterministic metadata prefix from the store is the safer regulated option: title, version, site, and equipment class, copied from fields the store already holds.

**Late chunking**, Günther, Mohr, Williams, Wang, and Xiao, 2024, reverses the naive split-then-embed order. A long-context embedding model first encodes the long text, producing a token vector for each token. Chunk boundaries are applied after that encoding. Each chunk embedding is then pooled from the token vectors that fall inside the chunk. The citation unit is unchanged. The chunk vector has been allowed to see the document around it. Late chunking still needs boundary cues, used after the token vectors exist. Finding improves. A chunk that late pooling made easier to retrieve still has to be in force, visible to this asker, bound to this work, and supportive of the sentence. https://arxiv.org/abs/2409.04701

A clause that says the previous window still applies is usable only when the chunk, or its metadata, still names the document, version, site, and audience. Finding repairs leave citation as a later control.

### 7.4 Embeddings

An **embedding** is a numeric representation of text, arranged so that similar texts sit near each other. Nearness is a retrieval signal.

A sparse token map rewards a shared rare token. Most coordinates are zero. A dense embedding is a short real-valued vector in which paraphrase can sit near paraphrase even when the words differ. Karpukhin and colleagues, DPR, EMNLP 2020, showed a dual-encoder dense retriever ahead of Lucene BM25 on several open-domain QA sets. Reimers and Gurevych, Sentence-BERT, EMNLP 2019, made sentence embeddings comparable by cosine. Lexical search remains in the stack. https://arxiv.org/abs/2004.04906 and https://arxiv.org/abs/1908.10084 A bi-encoder embeds query and document separately, so document vectors can be computed offline. The query never attends to the document tokens while the document is encoded. Some models expect a query prefix and a document prefix. The wrong prefix is a silent recall loss.

Cosine is a ranking. A high cosine score on a superseded bulletin is similar wording. Citation still has to refuse that bulletin for new work when a later generation holds the window. Cosine and BM25 live on different scales. A token-vector simplification that keeps hyphenated codes is strong on identifiers and weak on paraphrase. A dense model inverts that weakness, which is one reason hybrid search exists. A client site will usually run a dense model. The evaluation still happens on the client's documents.

OWASP LLM08:2025 lists unauthorized access, cross-context leakage, embedding inversion, and poisoning. Restricted text yields a restricted vector. Treat vectors as copies. Keep them in the zone. Limit who can export them. https://genai.owasp.org/llmrisk/llm082025-vector-and-embedding-weaknesses/ MTEB found that no embedding method led every task. MMTEB later extended the comparison across many languages. A leaderboard winner still needs a retrieval evaluation on the client's documents, codes, and asker classes. https://arxiv.org/abs/2210.07316 An English-heavy model can rank an English leaflet above an Arabic bulletin that binds. Cross-lingual nearness is a proposal. SPLADE learns sparse representations that can expand to related terms. Expansion can recover a paraphrase and can also pull in a neighboring equipment class. BGE-M3 can feed dense, sparse, and multi-vector lists. Fusion still needs ranks. Eligibility still sits outside the model. A public embedding API that receives staff text has copied that text out of the allowed zone.

### 7.5 Keyword search

**Keyword search** ranks by exact or near-exact terms. An inverted index maps each term to the chunks that contain it. **BM25**, Robertson and Zaragoza, 2009, saturates term frequency, weighs rare terms more, and normalizes length. A rare part code weighs more than the word "pump." https://doi.org/10.1561/1500000019

A query for `NP-4418` can miss under embeddings and hit under BM25, especially if the model splits the hyphen. A paraphrase such as "how tight is the cover bolt" can miss under BM25. Keep hyphenated codes as single tokens. Use the same tokenizer, and the same Arabic normalization, on the query and the index.

BEIR, Thakur and colleagues, 2021, found BM25 still a strong zero-shot baseline, and dense retrievers that looked strong in-domain often fell behind BM25 under domain shift. Plant manuals and program codes are a domain-shift setting. https://arxiv.org/abs/2104.08663 Keyword search still ranks drafts and staff pages that share the query terms. A BM25 hit is a candidate.

### 7.6 Vector search

**Vector search** ranks chunks by embedding nearness. It finds paraphrases and can also rank a well-written superseded bulletin highly. Exact nearest neighbor search scores every stored vector. **Approximate nearest neighbor** search, ANN, returns near vectors without scoring the whole collection. Approximation buys latency and a recall gap.

Production search often uses **HNSW**. Malkov and Yashunin, 2020, walk a multi-layer proximity graph. Raising **efSearch** raises recall and latency. A request for the same index faster is often a recall decision. [T67](T67-vector-stores.md) carries store operations. https://arxiv.org/abs/1603.09320

**Filtered ANN** ranks among eligible vectors. Audience, status, window, site, and specialty are metadata. **Post-filtering** ranks first, then drops ineligible hits. The top-k budget is already spent. A selective filter can leave fewer than k survivors, or none, even when eligible pages exist. **Pre-filtering** ranks inside the eligible set. **In-graph filtering** collects only eligible nodes. Vespa and Elasticsearch both record the post-filter failure. Elasticsearch pre-filters when the filter sits inside the kNN clause. A sibling filter outside that clause is a post-filter. https://www.elastic.co/docs/solutions/search/vector/knn/filtered-knn-search and https://blog.vespa.ai/constrained-approximate-nearest-neighbor-search/ Over-fetching a larger k is a partial repair. It still fails when the eligible pages sit outside the over-fetched window. Tombstones can leave a superseded vector searchable until rebuild. Citation still reads status from the store.

### 7.7 Hybrid ranking

**Hybrid search** combines a lexical list and a vector list. One list will miss a class of questions the other list finds.

BM25 scores are unbounded and query-dependent. Cosine scores live on another scale. Reciprocal rank fusion uses ranks. Cormack, Clarke, and Büttcher, SIGIR 2009, score a document as the sum, over rankings, of one divided by `k` plus rank, with `k = 60`. https://cormack.uwaterloo.ca/cormacksigir09-rrf.pdf A teaching hybrid may add a code boost to vector nearness. Production hybrid search fuses BM25 and vector lists by rank. Write the fusion down: lexical signal, vector signal, eligibility filter on both lists, and hard constraints outside ranking.

If only the vector list is filtered, fusion can promote a staff page BM25 ranked highly. If both lists are filtered after fusion, the eligible page can empty. A draft or staff page that wins fusion remains a draft or a staff page. Query `NP-4418 cover bolt torque`: BM25 may rank SB-2026-04 first on the part code; vector search may rank a tightening paraphrase first; fusion lifts the bulletin that both lists ranked highly. If one list is empty, fuse the remaining list or abstain. Filling from model memory is a failed retrieval.

### 7.8 Reranking

A **reranker** reorders a first-stage candidate list with a more expensive scorer, then keeps a shorter prefix. A **cross-encoder** scores the query and one candidate together. Nogueira and Cho, 2019, showed that joint encoding usually beats a bi-encoder on the same candidates, at one model pass per candidate. https://arxiv.org/abs/1901.04085 **ColBERT** uses late interaction over token vectors. Document token vectors can be precomputed. Storage is many vectors per chunk, and those vectors inherit classification. https://arxiv.org/abs/2004.12832

Rerank the eligible list, so a staff page never enters the reranker, its logs, or vendor telemetry. Keep the prefix inside the latency budget. Treat the rerank score as a ranking: last year's well-written bulletin can still win on wording. A reranker earns its cost when the right chunk already entered the candidate window and ranked too low. If it never entered, repair ingestion, chunking, tokenization, fusion, or freshness.

### 7.9 Index freshness

**Index freshness** means the derived copies follow the store closely enough for the decision. Consume the feed. Update clause text, search copy, embedding, lexical postings, status, window, audience, site, and identifiers. A feed that updates text and leaves status unchanged will keep ranking a superseded bulletin.

Replay the same change and leave the same index. Cascade deletes and de-permissioning through the vector store, caches, and derived indexes. Name the allowed lag. While the index is known stale, citation reads the store, or the path refuses. Rebuild after tombstone drift, a feed outage, a new embedding model, or a new chunk rule. Mixing old and new vectors in one nearness space is a silent ranking failure.

A page that arrives on the feed is still unauthorized until the store says otherwise. After sync marks an older generation superseded, new work follows the new window. Work that already started keeps the version it started on, unless the client's own rule says otherwise. A retrieval set with no question asked after a bulletin change will hide a stale index.

### 7.10 Generation, citation, abstention, neighbors, and untrusted text

The generator receives the question and the bound span. **Citation** names the in-force span the asker may see: document identity, version, status, audience, and span, from the official issued text. If the top hit fails, the path cites a hit that passes, or it abstains. A citation mark is a label. A footnote, a bracketed number, or a document title can look sourced. Support is a property of the span, the sentence, the time, and the asker. Rashkin and colleagues define Attributable to Identified Sources: a hearer can affirm that according to those sources the statement holds, interpreted at a stated time. Gao, Yen, Yu, and Chen split citation quality into recall and precision. Post-hoc citation of a closed-book answer is a weak repair.

**Abstention** fires when nothing in force binds the question, or when the asker cannot see the binding document. The refusal keeps the withheld page out of the reply. SQuAD 2.0 showed that answering systems guess when they should abstain. Fail closed: unused model memory, an empty allow check, a blocked reply without attribution. [T33](T33-permission-aware-retrieval.md) carries those controls at full depth.

A catalog fact is a row lookup against the table or the catalog API the client already runs. Citing a leaflet for a catalog fact is a family error. A photo transcription is a derived text. If the store holds the issued bulletin, cite that bulletin. A tool call fetches a live status. GraphRAG community summaries can mix generations and audiences. A rule-in-force answer still cites a supporting span. HyDE, Self-RAG, and CRAG change how candidates are proposed. Generated proposal text stays off the citation side. A hypothetical document is a query aid.

Retrieved documents are untrusted input. OWASP records indirect injection in retrieved documents. The UK NCSC argues that the model has no reliable boundary between instruction and data. https://www.ncsc.gov.uk/blog-post/prompt-injection-is-not-sql-injection Poisoning is named only as a defensive failure: an unauthorized page can be ranked. This topic does not describe how injected texts are built or inserted. The controls are source authentication, audience and status filters, retrieved text as data, derived-copy hygiene, retrieval logs, and fail-closed refusal.

## 8. Worked example on a parallel case

Naseem Industrial Works is an invented two-site plant. Naseem North machines pump housings. Naseem South assembles the same pump line. The facts are invented plant facts.

The plant keeps issued maintenance manuals in Arabic and in English, service bulletins, staff planning notes, and an unauthorized contractor leaflet that uses similar wording and a similar part code. Beside the store, a spare-parts catalog holds rows: part code, stocked or not, site, and lead time. Those rows are looked up.

Pump NP-4418 has a cover-bolt torque. Manual M-NP-4418, generation 2025, states 42 N·m. Bulletin SB-2025-17 repeated that figure. Bulletin SB-2026-04, issued 1 March 2026, sets the torque to 38 N·m for new work at both sites. A work order that started in February keeps the generation it started on, unless Naseem's own rule says otherwise. The catalog row for NP-4418 says stocked at North, and unstocked at South.

A weak vendor path embedded a Sunday snapshot of the manuals, stuffed the top three chunks into a prompt, and let the model write a torque. On Monday a technician at South asked, in Arabic with a bare spelling, for the cover-bolt torque on NP-4418. The assistant quoted 42 N·m from the 2025 manual and added a sentence from a staff planning note about shutdown flags. The technician had no right to see that note. SB-2026-04 had been issued that morning. The reply also answered a stock question from a leaflet paragraph that sat near "NP-4418," although the catalog said South did not stock the cover kit.

The night shift found quieter causes. The index had been rebuilt from Sunday's snapshot and had not consumed Monday's feed, so search still ranked the 2025 manual as current. Last year's wording sat close to the technician's question. The staff note used the same part code the technician had typed. Search had ranked the whole index, then dropped staff pages after the top hits were chosen, so a technician-visible page could empty even when an issued bulletin existed. The Arabic question had been matched against issued text with diacritics still in place, so the bulletin the technician could have opened never entered the candidate list. The reply carried a footnote that named "the NP-4418 manual." The cited span failed to support 38 N·m as the rule for Monday's new work.

The plant builds the path in order. Ingest the snapshot with identity, version, status, audience, site, and window. Arabic pages receive a normalized search copy under a named policy. Official issued texts stay the citation texts. Monday's feed moves SB-2026-04 to in force, marks SB-2025-17 superseded for new work, and records the contractor leaflet as unauthorized. Replaying the same feed leaves the same index. Cut manuals and bulletins on clauses and tables. The torque table keeps its header. Each chunk keeps its identifier and filter metadata. Late chunking may help finding. The citation unit stays the clause or the table.

A technician asks for the cover-bolt torque on NP-4418. The same eligibility filter drops staff notes and the unauthorized leaflet from the lexical list and from the vector list. BM25 finds the part code and the bulletin identifier. Vector search finds the paraphrase about tightening the housing. Reciprocal rank fusion lifts SB-2026-04. A reranker, if the latency budget allows, rereads the eligible prefix. New work binds to SB-2026-04. The citation names SB-2026-04, the clause identifier, and the official issued text. The cited clause supports 38 N·m. A February work order keeps the generation it started on.

A question about supervisor shutdown flags finds no technician-visible document. The path abstains, and the staff note stays out of the refusal. A stores clerk who asks whether NP-4418 is stocked at South gets a catalog lookup. The Monday failure is now readable as a skipped feed, an unfiltered ranking, an Arabic miss, a catalog fact taken from a leaflet, and a mark without support. Naseem writes a retrieval design note so the night shift can apply the path after the engineer leaves.

## 9. Judgment under client constraints

A stuffed prompt asks the model to choose between last year's and this year's manuals. The bound span belongs in the prompt. "Cite the newest bulletin" is the default for new work after the window opens. In-flight work keeps its start version. Feed presence leaves authorization as a separate check.

Retrieving everything and asking the model to be discreet fails open when the model paraphrases. Filter first, on both lists. Post-filtering can empty a contractor page. Searching official Arabic as issued misses a bare spelling. Retrieving a manual because it mentions a part is the wrong family when the catalog lists stock.

A leaderboard embedding leaves status and audience for later controls. Restricted vectors stay in the required zone. Filling a refusal from memory leaves an unauditable paragraph. A skipped feed is a silent return to the snapshot. A reranker earns a trial only when the right chunk already enters the candidate window. Fine-tuning on manuals stores changing bulletin text in weights.

A client who already runs Elasticsearch, a vector store, and an access-control list does not need those systems replaced. Write the fusion down, name the lag, and show that citation still reads the store. Embedding is a batch job with a zone and a quota. Reranking is a per-query cost. [T51](T51-cost-capacity.md) carries commercial timing.

When a later client is clinical, a clinician assigns urgency. Emergency wording is handed to a human. An assistant does not triage. Retrieval of a criteria document is an operational citation.

## 10. Where this appears in an FDE engagement

This topic appears whenever a client asks an assistant to answer from documents the weights do not hold. Discovery may find clerks opening manuals every morning. A vendor demo may show a fluent footnote. A residency ruling may close a public embedding call. A catalog owner may say the stock flag lives in the parts table. After go-live, a bulletin may change overnight.

The running rehearsal client in this program is the fictional Al-Waha Health Cluster. This topic leaves Al-Waha questions for the course. It names no Al-Waha documents, spans, counts, or measurements. When a course morning needs this idea, open the course map. The lecture chapter still comes first. The lab still comes after the lecture.

On a later client, ask which system holds the rule today, which feed updates it, which copy search uses, which text a reviewer opens, which facts live in a row, what lag the operation can tolerate, who may see which page, and what the path does when nothing binds.

## 11. Failure modes

**Similarity as authority.** The top hit is treated as the rule.

**Snapshot without a feed, or text updated with status left behind.** Search still ranks yesterday's rule.

**Score addition of unmatched scales.** BM25 and cosine are added as if they shared a scale.

**One search family only.** Codes miss under embeddings. Paraphrase misses under BM25.

**Post-filter after unfiltered ANN, or a filter on one list only.** The eligible page empties, or fusion promotes a staff page.

**Issued Arabic searched as issued.** The matching bulletin never enters the list, or the desk cites the search copy.

**Chunking that drops the handle or the metadata.** Citation cannot open the span. The filter cannot withhold a staff clause.

**Catalog fact answered from a nearby document.** The system of record was the catalog.

**Prompt-only grounding, or filter after generation.** Restricted text occupied the candidate window.

**Rerank as a substitute for finding, or rerank before the eligibility filter.**

**Citation without version, a mark treated as support, or memory used when retrieval fails.**

**Codes broken, residency forgotten, retrieved text treated as instruction, or a stale cache after a status change.**

A weak engineer demos a fluent citation. A stronger engineer shows ingest, chunk handle, both search lists, fusion, filter, official text, version, abstention, catalog lookup, and feed.

## 12. Field checklist

1. Name the store, the index, and the catalog, each on its own job.
2. Ingest from a snapshot and a change feed, including status, audience, and authorization.
3. Cite issued text. Keep scans and transcriptions as derived objects.
4. Search a normalized Arabic copy under a named policy. Cite the official issued text.
5. Cut chunks on structure. Keep identifiers and filter metadata.
6. Embed in the zone the source text requires. Keep codes intact.
7. Keep BM25 as the baseline for codes. Use the same tokenizer on query and index.
8. Prefer filtered vector search. Name the recall-latency setting.
9. Fuse hybrid lists by rank, with the same eligibility filter on both lists before fusion.
10. Rerank only an eligible short list, and only when the right chunk already entered the window.
11. Identify the asker. Filter before candidates reach the answer path.
12. Cite with identity, version, and span. Confirm support. Abstain when nothing binds.
13. Consume the feed. Update status as well as text. Cascade deletes. Name the lag.
14. Look catalog facts up as rows. Treat retrieved text as untrusted input. Write the design note.
15. Leave clinical urgency with a clinician when the client is clinical.

## 13. Artifact or evidence

The learner should be able to produce a **retrieval design note** a later reader can apply without the author in the room.

**Must contain.** Store, index, and catalog, each named. Snapshot, feed, freshness lag, and the fields sync updates besides text. Chunk rule, identifiers, and surviving metadata. Official citation text and, where needed, the named search-copy policy. Embedding method, zone, and tokenizer. Hybrid fusion, eligibility filter on both lists, and hard constraints. Rerank stage, if any. Citation fields. Two abstention conditions. Catalog lookups that leave this path. Owner of the note.

**Must not claim.** That the model will refuse without a path. That a footnote is a citation. That a leaderboard score is a client retrieval evaluation. That a snapshot embed stays fresh.

**Traceability.** A reviewer can take a question, apply the note, and see the store object, chunk, lists, filter, and citation or refusal. A later reader should be able to say how a new bulletin enters the index, how a code query and a paraphrase query are both found, and what happens when yesterday's bulletin is superseded.

## 14. Course lookup

Open this topic when a morning uses retrieval-augmented generation, chunking, embeddings, keyword or vector search, hybrid ranking, reranking, or index freshness.

| Day | Why this topic |
| --- | --- |
| Week 3 Day 03 | The morning that typically needs this topic. Retrieval becomes a citation path over an index. T33 and T67 sit beside it that day. |
| Week 1 Day 02 | Retrieval is named as a family. BM25 is the lexical start. Hybrid fusion is pointed forward to Week 3. |
| Week 3 Day 02 | Hours-like facts stay on retrieval. Adaptation is the form lever. |
| Week 3 Day 04 | A citation path has to be scored, including freshness and catalog-versus-document errors. |
| Week 4 Day 01 | Retrieved documents are untrusted inputs. Audience filters belong before the answer path. |

The lecture chapter still comes first. The lab still comes after the lecture. This topic does not unlock a day and does not contain lab answers.

## 15. Review, transfer, and further reading

### Review

1. What decision does RAG train, and which two unfinished problems from Lewis and colleagues still test a client path?
2. Which objects stay separate: store, catalog, index, filter, citation, generator?
3. What does ingestion record besides body text, and why is a snapshot without a feed yesterday's store?
4. What must a chunk keep for a later reviewer and a later filter?
5. What does late chunking change, and why does finding still leave citation as a later control?
6. What can an embedding rank, and which decisions remain for status and audience?
7. Why do keyword search and vector search sit beside each other on a corpus of codes and manuals?
8. What can post-filtering do to a selective audience filter?
9. Why does reciprocal rank fusion use ranks?
10. Why must the same eligibility filter run on both lists before fusion?
11. When does a reranker earn its cost?
12. What does a change feed update besides clause text?
13. When is a catalog fact a lookup?
14. What must a retrieval design note contain?

### Transfer prompt

Think of a document store in your own organization. Which system holds the rule today? Which feed updates it? Where would keyword search find a code that embeddings miss, and where would vector search find a paraphrase BM25 misses? Where would a post-filter empty a page the asker was allowed to see? What lag can the operation tolerate? Which facts live in a catalog row? Write a retrieval design note for that store. Leave confidential clause text in the store that holds it.

### Further reading

Public sources are summarized here. Read the primary pages when you need the detail.

- Lewis and colleagues, RAG, NeurIPS 2020. https://arxiv.org/abs/2005.11401
- Karpukhin and colleagues, DPR. https://arxiv.org/abs/2004.04906
- Reimers and Gurevych, Sentence-BERT. https://arxiv.org/abs/1908.10084
- Robertson and Zaragoza, BM25. https://doi.org/10.1561/1500000019
- Cormack, Clarke, and Büttcher, RRF. https://cormack.uwaterloo.ca/cormacksigir09-rrf.pdf
- Thakur and colleagues, BEIR. https://arxiv.org/abs/2104.08663
- Muennighoff and colleagues, MTEB. https://arxiv.org/abs/2210.07316
- Elasticsearch filtered kNN. https://www.elastic.co/docs/solutions/search/vector/knn/filtered-knn-search
- Vespa constrained ANN. https://blog.vespa.ai/constrained-approximate-nearest-neighbor-search/
- Malkov and Yashunin, HNSW. https://arxiv.org/abs/1603.09320
- Günther and colleagues, late chunking. https://arxiv.org/abs/2409.04701
- Anthropic, Contextual Retrieval. https://www.anthropic.com/research/contextual-retrieval
- Azure RAG chunking. https://learn.microsoft.com/en-us/azure/architecture/ai-ml/guide/rag/rag-chunking-phase
- Liu and colleagues, Lost in the Middle. https://arxiv.org/abs/2307.03172
- Nogueira and Cho, passage reranking. https://arxiv.org/abs/1901.04085
- Khattab and Zaharia, ColBERT. https://arxiv.org/abs/2004.12832
- OWASP LLM08:2025 and RAG Security Cheat Sheet. https://genai.owasp.org/llmrisk/llm082025-vector-and-embedding-weaknesses/ and https://cheatsheetseries.owasp.org/cheatsheets/RAG_Security_Cheat_Sheet.html
- UK NCSC, prompt injection. https://www.ncsc.gov.uk/blog-post/prompt-injection-is-not-sql-injection
- Debezium snapshot plus stream. https://debezium.io/documentation/reference/stable/features.html
- Google SRE derived data. https://sre.google/workbook/data-processing/
- Chip Huyen, GenAI platform notes. https://huyenchip.com/2024/07/25/genai-platform.html
- Course anchors: [writing standard](00-writing-standard.md), [T25](T25-documents-bilingual.md), [T31](T31-prompt-retrieve-adapt.md), [T33](T33-permission-aware-retrieval.md), [T45](T45-llm-evaluation.md), [T67](T67-vector-stores.md).

## 16. Instructor slide spine

Lean slides. One idea each. Do not paste the topic onto the slides.

1. **The decision.** Retrieve when the fact lives in a document that can change. Cite or refuse. A catalog row is a lookup.
2. **Six objects.** Store, catalog, index, filter, citation, generator.
3. **Ingestion.** Snapshot, then feed. Issued text, search copy, metadata, zone.
4. **Chunking.** Cut on structure. Keep the handle and the metadata.
5. **Embeddings.** Nearness is a ranking. A vector is a copy.
6. **Two search lists.** BM25 for codes. Vector search for paraphrase.
7. **Hybrid ranking.** Fuse by rank. Same eligibility filter on both lists.
8. **Reranking.** Costed second stage over an eligible short list.
9. **Freshness.** Consume the feed. Update status as well as text. Name the lag.
10. **Naseem Works.** Skipped feed, unfiltered lists, Arabic miss, catalog fact from a leaflet.
11. **Refuse.** Prompt stuffing as RAG. Fine-tune the manuals. Memory when retrieval fails.
12. **Artifact.** Retrieval design note.
13. **Neighbors.** T25, T31, T33, T45, T67.
14. **Course lookup.** Week 3 Day 03. Lecture first. Lab after.
