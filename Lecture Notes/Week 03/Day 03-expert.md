# Week 3, Day 03 expert companion — Cite the document in force

Read the morning chapter first. This companion is the optional companion. It holds remaining 2024–2026 mechanisms, primary sources, and review questions. It does not solve the simulation. It does not answer Al-Waha questions. Leave clause text, document identities, spans, leaflet text, and catalog preparation text in the files that hold them.

The morning already taught the decision: search proposes, the filter disposes, and the citation or the refusal is what the client sees. A catalog fact is a row lookup. A citation mark is not support. This companion names the production machinery a client site will already have, and it keeps every one of those machines downstream of status, audience, version, and support.

## 1. How to use this companion

Use this page after the morning lecture, or after you have finished the chapter, when you need to defend a production choice. The morning chapter stays the lecture. The matching simulation morning stays optional practice. If a sentence here would let you skip a lab discovery, the sentence does not belong, and this companion does not contain that sentence.

Hold the classroom forms in mind while you read. Today's engagement still uses a token vector, a code boost, an in-force keep, a clause cut, and maps kept in the files already opened. A client who already runs a vector database, a reranker, a multilingual embedding model, or a photo pipeline still needs the same citation path. The names change. The allow rule does not.

Cedar Quay remains the parallel case when a worked beat helps. Al-Waha stays closed.

## 2. Vector-database mechanics and HNSW

A **vector database** stores embeddings beside the metadata a later filter will need, and it answers nearest-neighbor queries. The morning chapter kept the maps in files because the classroom corpus is small. A client corpus of circulars, staff notes, leaflets, and photo pages will usually sit in an index built for nearness. The store remains the system of record. The vector database is a derived copy, in the same sense the morning index was a derived copy.

**Exact nearest neighbor** search scores the query vector against every stored vector and returns the true top-k. It is honest and expensive. **Approximate nearest neighbor** search, ANN, returns near vectors without scoring the whole collection. Approximation buys latency. It also buys a recall gap: a true neighbor can be missed. Eligibility, status, and citation remain later controls either way. A missed eligible circular is a retrieval failure. A found ineligible circular is still not a citation.

Several ANN families exist. Inverted-file indexes cluster vectors and search a few clusters. Product quantization compresses vectors so more of them fit in memory. Graph indexes walk a proximity graph. Production document search in 2024–2026 most often uses **HNSW**, Hierarchical Navigable Small World graphs.

Malkov and Yashunin, *Efficient and Robust Approximate Nearest Neighbor Search Using Hierarchical Navigable Small World Graphs*, IEEE TPAMI 2020, build a multi-layer proximity graph. Each stored vector is a node. The top layers are sparse and hold long-range links. The bottom layer holds every vector and short-range links. Search starts at an entry point on the top layer, walks greedily toward the query, then drops a layer and continues. The hierarchy is the reason the walk can cross the collection without visiting every node.

Three parameters dominate an HNSW conversation with a client.

**M** is the number of bidirectional links created for a new node. A reasonable published range is about 5 to 48, with higher M used for high-dimensional vectors and high recall. Memory grows with M. The ground layer commonly allows about `2M` links.

**efConstruction** is the candidate-list size used while the graph is built. A larger list builds a better graph and costs more index time. Past a point, more construction effort stops improving recall.

**efSearch**, called `ef` in the paper and in hnswlib, is the candidate-list size used at query time. It cannot sit below k. Raising efSearch raises recall and latency. A client who wants "the same index, faster" is often asking to lower efSearch, which is a recall decision.

Primary pages: https://arxiv.org/abs/1603.09320 and https://github.com/nmslib/hnswlib/blob/master/ALGO_PARAMS.md

A vector database also has to store **payload metadata** on every vector: document identity, version, status, audience, site, specialty, window, and the clause handle. The morning rule that metadata must survive chunking is the same rule here. A vector with no audience field cannot be filtered. An HNSW graph organized by nearness will not invent that field.

Updates and deletes are derived-data work. Many HNSW implementations mark a deleted node and leave a tombstone until a rebuild. A superseded circular whose vector remains searchable can still be ranked. Citation still reads status from the store as the feed left it. A rebuild, a tombstone sweep, and a change-feed consumer are three ways to keep the derived copy honest. Skipping all three is a silent return to the snapshot.

Filtered search inside HNSW is the production form of the morning eligibility rule. The morning chapter already required the same eligibility filter on the lexical list and the vector list before fusion. Inside the vector database that filter is pre-filtering, post-filtering, or in-graph filtering. A selective audience filter that runs after the graph walk can empty a patient page. Elasticsearch documents that a filter inside the kNN clause pre-filters, and that a sibling filter outside that clause post-filters. Lucene can fall back to scoring the filtered set directly when the eligible set is small. Those are implementation choices. The FDE still writes the eligibility rule down, and still applies it before a hit is treated as usable for this asker.

Primary pages: https://www.elastic.co/docs/solutions/search/vector/knn/filtered-knn-search and https://blog.vespa.ai/constrained-approximate-nearest-neighbor-search/

Residency follows the source text. A vector database that holds staff or restricted embeddings, or embeddings of text that carries patient identifiers, stays in the zone those fields allow. Replicas, backups, and query logs are copies. OWASP LLM08:2025 still applies: unauthorized access, cross-context leakage, inversion, and poisoning.

The classroom boundary stays explicit. Today's lab does not ask you to stand up HNSW, tune M, or choose a vector database. The companion names the machine so a client site can be read. Citation still opens the store.

## 3. Rerankers, cross-encoders, and ColBERT

First-stage retrieval proposes a candidate list. A **reranker** reorders that list with a more expensive scorer, then keeps a shorter prefix. Anthropic's contextual-retrieval note treated reranking as a later, costed step over the top candidates. The morning chapter already said that a retrieval-failure reduction is not a ship criterion for a policy desk. This section names the three scorers a client will mention.

A **bi-encoder**, also called a dual encoder, embeds the query and the document separately. Nearness is then a cheap comparison of two vectors. DPR and Sentence-BERT are bi-encoders. First-stage dense retrieval uses this shape because document vectors can be computed offline. The cost is interaction: the query never attends to the document tokens while the document is encoded.

A **cross-encoder** concatenates the query and one candidate and scores the pair together. Nogueira and Cho, *Passage Re-ranking with BERT*, 2019, feed the query as one segment and the passage as the other, then read a relevance score from the joint encoding. Every query token can attend to every passage token. The score is usually better than a bi-encoder score on the same candidates. The cost is one model pass per candidate, so a cross-encoder is a reranker over a short list, not a first-stage search over the whole store. A client who wants to "rerank everything" has asked for a latency budget the desk may not have.

Primary page: https://arxiv.org/abs/1901.04085

**ColBERT**, Khattab and Zaharia, 2020, sits between those two shapes. It encodes the query and the document independently into bags of token vectors, then scores by **late interaction**: for each query token vector, take the maximum similarity against the document token vectors, and sum those maxima. Document token vectors can be precomputed. The interaction is finer than a single cosine of two pooled vectors, and cheaper than a full cross-encoder over the whole store. ColBERT can rerank, and it can also serve as a first-stage retriever over a token-vector index. The storage cost is many vectors per chunk.

Primary page: https://arxiv.org/abs/2004.12832

Late interaction is a finding method. It can lift a clause whose distinctive tokens match the question. It can also lift a staff clause whose tokens match a patient question. The eligibility filter still has to run before retrieved text reaches the answer. A reranker that sees a staff page has already copied that page into the reranker's input. On a regulated desk, rerank the eligible list.

Reranking also does not bind version. A cross-encoder can prefer last year's well-written circular because the wording is close. Bind still uses the start day. Citation still checks support. A high rerank score is a ranking. The morning rule stands: a search hit is a candidate.

ColBERT's token vectors inherit classification in the same way a pooled embedding does. An index of staff token vectors stays in the staff zone. Treat those vectors as copies of the source text.

Classroom boundary: today's lab does not add a cross-encoder, a ColBERT index, or a hosted rerank API. The companion names the scorers so that "we added a reranker" can be heard as a retrieval change, and then checked against audience, status, and support.

## 4. Embedding choice, MMTEB, BGE-M3, and SPLADE

The morning chapter already refused a leaderboard argument as a substitute for a citation path. MTEB showed that no embedding method led every task. Production choice in 2025–2026 is wider, and the refusal is the same.

**MMTEB**, the Massive Multilingual Text Embedding Benchmark, Enevoldsen and colleagues, 2025, extends MTEB to more than 500 tasks across more than 250 languages. It adds instruction following, long-document retrieval, and code retrieval. The paper reported that large language-model embedders can lead some language subsets, and that a much smaller public model led their overall public comparison at the time of writing. Those rankings move. The operational lesson is the one MTEB already taught, now with Arabic and bilingual retrieval in view: a multilingual leaderboard is a starting list. The client's circulars, program codes, asker classes, and issued Arabic still need a retrieval evaluation on the client's own store. Day 4 will measure. Day 3 already refuses to ship a model because a public table moved.

Primary pages: https://arxiv.org/abs/2502.13595 and https://huggingface.co/spaces/mteb/leaderboard

**BGE-M3**, Chen and colleagues, 2024, is a multilingual embedding model built for three retrieval functions at once: dense retrieval, learned sparse retrieval, and multi-vector retrieval. It supports more than 100 languages and inputs up to 8,192 tokens. That combination is why a bilingual desk will hear the name. Dense retrieval helps paraphrase and cross-lingual nearness. The sparse head helps rare tokens and codes. The multi-vector head is a ColBERT-style late interaction. One model can therefore feed more than one list. Fusion still needs ranks, or a documented score combination. Eligibility still sits outside the model. A BGE-M3 hit on a staff page is still a staff page.

Primary page: https://arxiv.org/abs/2402.03216

**SPLADE**, Formal, Piwowarski, and Clinchant, SIGIR 2021, learns sparse lexical representations. A document becomes a sparse vector over the vocabulary, with term weights that can expand to related terms the document never literally contained. The representation stays compatible with an inverted index. SPLADE is a first-stage ranker. It can recover a paraphrase that BM25 missed, and it can still reward a rare program code. Expansion is also a risk: a learned expansion can pull in a neighboring specialty whose terms the model treats as related. The citation filter still has to see specialty, site, and status.

Primary pages: https://arxiv.org/abs/2107.05720 and https://doi.org/10.1145/3404835.3463098

Embedding choice on a bilingual desk has a further constraint the morning already named. Search may use a normalized Arabic copy. Citation uses the official issued text. An embedding model that was trained mostly on English web text can rank an English leaflet above an Arabic circular that actually binds. Cross-lingual nearness is a proposal. The official document, the version, and the span still have to be named. A machine translation of a circular remains a derived copy unless the store issued that translation as its own document.

Residency still decides where the embedding call may run. A public embedding API that receives staff text has copied that text out of the allowed zone. Yesterday's register named a local embedding row. Today that row is still a token vector, and training stays closed. A client who already hosts a multilingual model inside the private zone can evaluate that model. The evaluation still includes codes, Arabic queries, and asker classes.

No model on this page decides in force, audience, or support. MMTEB, BGE-M3, and SPLADE are finding tools. The citation path remains the control.

## 5. GraphRAG as a neighbour

Ordinary RAG retrieves chunks that sit near the question. Some questions are not chunk questions. Edge and colleagues, Microsoft, 2024, introduce **GraphRAG** for query-focused summarization over a private corpus. Their diagnosis is that baseline RAG fails on global questions such as the main themes in a dataset, because those questions ask for a summary of the collection. GraphRAG uses a model to extract an entity graph from the source documents, clusters that graph into communities, and pre-writes a summary for each community. A global question is answered from those community summaries. A local question can still walk the graph around named entities.

Primary pages: https://arxiv.org/abs/2404.16130 and https://www.microsoft.com/en-us/research/project/graphrag/

GraphRAG is a neighbour of this morning's path. It is useful when the asker wants a map of a corpus: which programs exist, which offices publish heating rules, which themes recur in complaint reconstructions a records officer may see. It is a weak substitute for a citation of the rule in force. A community summary is a derived text. It can mix generations. It can mix audiences if the graph was built from staff and public pages together. It can omit the clause a reviewer needs to open. A policy answer that rests on a community summary, with no in-force span, has left the citation path.

Three controls travel with any graph built from a regulated store.

**Audience on the graph.** A graph built from public, staff, and restricted pages is a restricted derived copy unless the build was partitioned. A patient question cannot walk a community that was summarized from staff notes.

**Version on the graph.** A graph built from a snapshot, and never updated from the change feed, is yesterday's store. Community summaries have to die or be rebuilt when a circular is superseded, withdrawn, or marked unauthorized.

**Citation after the graph.** If a graph walk proposes a circular, the path still binds, filters, and cites a supporting span from the official text. The graph proposed. The store decides.

GraphRAG also inherits untrusted-input risk. Entity extraction reads retrieved or stored documents. Model-directed wording in a circular can enter the graph as if it were a fact. The application still decides what may be cited and shown.

Classroom boundary: today's lab does not build an entity graph or community summaries. The companion names GraphRAG so that a vendor's "graph RAG" slide can be placed: neighbour for corpus sensemaking, later control still required for a rule in force.

## 6. Vision photos and ColPali

Week 3 Day 1 already recorded that phone photos were photos. A photo of a letter, a leaflet, or a circular page is a visual object. A transcription of that photo is a derived text. The official document, when the store holds one, remains the citation text.

Many document pipelines still extract text from pages, then chunk and embed that text. Extraction can drop a table, a stamp, a header, or a layout cue that told a clerk which generation the page belonged to. Faysse and colleagues, 2024, introduce **ColPali**: a vision-language model that embeds images of document pages and matches a text query by ColBERT-style late interaction. They also release ViDoRe, a visual document retrieval benchmark. The operational claim is that page images can be retrieved without a brittle OCR pipeline, including pages whose meaning sits in layout.

Primary pages: https://arxiv.org/abs/2407.01449 and https://hf.co/vidore

ColPali is a finding method for visually rich pages. It can propose the page a clerk meant. It does not decide that the page is in force, that this asker may see it, or that a span on the page supports the sentence. A photo of last year's circular can look like this year's circular. A photo of a staff rota can look like a public hours page. Audience and status still have to travel with the page image, or with the store record the image belongs to.

A photo transcription is untrusted input in two ways. The vision model can misread a digit, a date, or a program code. The page can also carry model-directed wording. The application still decides what may be cited and shown. If the store holds the issued circular, cite that circular. If the only object is a photo the asker uploaded, the path has a photo read, and a photo read is a neighboring job. The morning chapter already kept photo transcriptions in the files that hold them.

Residency follows the photo. A page image of a staff document, or of a letter that carries patient identifiers, stays in the zone those fields allow. Embeddings of those images are copies.

Classroom boundary: today's lab may replace a photo-read stub because the day's files include neighboring jobs. This companion does not tell you how that stub is implemented, and it does not paste a transcription. The professional point is the family split: a photo can be retrieved or read; a rule in force is cited from the store.

## 7. RAGAS and ARES as Day 04 neighbours

Day 4 measures the path. Two public RAG evaluation frameworks sit beside that measurement. They are neighbours. They are not today's lab, and they are not a substitute for opening the store.

**RAGAS**, Es and colleagues, 2023, is a reference-free evaluation framework for RAG pipelines. It scores dimensions that a pipeline can fail separately: whether the answer is faithful to the retrieved context, whether the answer is relevant to the question, and whether the retrieved context is relevant. Faithfulness asks whether claims in the answer are grounded in the retrieved passages. A fluent answer that adds a clause the passages never held fails faithfulness even when the wording sounds official.

Primary page: https://arxiv.org/abs/2309.15217

**ARES**, Saad-Falcon, Khattab, Potts, and Zaharia, 2023, trains lightweight judges for context relevance, answer faithfulness, and answer relevance. It uses synthetic data, then a small human-annotated set and prediction-powered inference to report scores with confidence intervals. The paper argued that fixed RAGAS prompts adapt poorly across domains, and that domain-tuned judges rank systems more accurately on their evaluation sets. Those figures belong to ARES's tasks. An uncalibrated judge remains an opinion. Day 4 already says that a fluent wrong citation can be marked correct.

Primary page: https://arxiv.org/abs/2311.09476

Three limits keep these frameworks in their place.

**Faithfulness to retrieved context is not citation of the document in force.** A reply can be faithful to a retrieved staff page and still be a retrieval failure for a patient. A reply can be faithful to last year's circular and still ignore the start day. RAGAS faithfulness sees the passages the pipeline retrieved. The course rule sees the in-force span this asker may see.

**Context relevance is not support.** A retrieved circular can be relevant to the question and still fail to support the sentence the generator wrote. Citation recall and citation precision, from ALCE, remain the support tests. A citation mark remains a label.

**A framework score is a measurement aid.** Day 4 will grade outcomes, traces, and named failures. An average RAGAS score can hide a thin slice of in-flight referrals, Arabic questions, or audience refusals. The morning path has to be scorable. The score still has to be sliced.

Classroom boundary: today's lab does not run RAGAS or ARES. Name them so that a vendor evaluation slide can be read, and so that Day 4's measurement can sit beside them without being replaced by them.

## 8. Self-RAG, CRAG, and HyDE

Three retrieval recipes appear often on client slides. Each one changes how candidates are proposed. None of them replaces bind, audience, or citation.

**Self-RAG**, Asai and colleagues, 2023, trains a model to decide when to retrieve, and to critique retrieved passages and its own generation with reflection tokens. The model can skip retrieval when it judges retrieval unnecessary, and it can mark a passage as irrelevant. That adaptive behavior is a generation policy. On a policy desk, "the model decided not to retrieve" is not an abstention the client can audit. Abstention is a path outcome: nothing in force binds, or the asker cannot see the binding document. A reflection token is not a citation. If Self-RAG is used as a proposal engine, the application still filters, binds, and cites, or refuses.

Primary page: https://arxiv.org/abs/2310.11511

**CRAG**, Corrective Retrieval Augmented Generation, Yan and colleagues, 2024, adds a lightweight retrieval evaluator that scores the retrieved set and then chooses an action: keep the retrieval, correct it, or fall back to another source, including a web search in the paper's design. A web fallback is a residency and authority problem on a regulated desk. A public web page is not the client's circular. A corrective rewrite of retrieved text is a derived copy. CRAG can be a useful diagnosis that retrieval looked weak. The correction still has to land on an authorized, in-force, visible document, or the path abstains.

Primary page: https://arxiv.org/abs/2401.15884

**HyDE**, Hypothetical Document Embeddings, Gao, Ma, Lin, and Callan, 2022, writes a hypothetical document that would answer the query, embeds that hypothetical document, and retrieves real documents near it. The hypothetical text can contain false details. The encoder's job is to land near real neighbors. HyDE is a zero-shot dense-retrieval method. The hypothetical document is not a source. Citing it would cite a generated paragraph. Using it as a query expansion can help a short question find a circular. The retrieved circular still has to pass status, audience, bind, and support.

Primary page: https://arxiv.org/abs/2212.10496

A shared rule covers all three. Generated text that helps retrieval stays on the proposal side of the path. The citation side opens the store. A Self-RAG critique, a CRAG correction, and a HyDE hypothetical are untrusted generated text. They can also carry instructions. Deterministic controls sit outside the model.

Classroom boundary: today's lab does not implement Self-RAG, CRAG, or HyDE. Name them so that a slide can be translated back into the morning path.

## 9. Poisoning, named defensively

A retrieval store can be poisoned. OWASP LLM08:2025 lists poisoning among vector and embedding weaknesses. The defensive meaning is enough for this companion: an unauthorized or malicious page that enters the index can be ranked, and a generator that treats retrieved text as instruction can then speak that page.

Zou, Geng, Wang, and Jia, *PoisonedRAG*, 2024, study knowledge corruption of a RAG store. The paper's existence is the defensive lesson: a small number of injected texts can steer answers on questions the attacker chose. This companion does not describe how those texts are built, how they are injected, or how a defense is bypassed. Payload construction stays outside the notes.

Primary page: https://arxiv.org/abs/2402.07867

The morning path already contains the defensive controls.

**Source authentication.** The citation universe is the store's authorized pages. A page that arrives on a change feed is not authorized by arrival. An unauthorized circular stays outside the citation set, whatever its wording.

**Audience and status filters.** A poisoned page that is indexed for internal inspection still has to fail the citation filter. Search may see similar text. Citation refuses it.

**Retrieved text as data.** A circular, a leaflet, a photo transcription, a graph summary, and a HyDE hypothetical can all carry model-directed wording. The application decides what may be cited and shown.

**Derived-copy hygiene.** Deletes, de-permissioning, and unauthorized marks have to leave the vector store, the caches, and the graph. A poisoned vector that remains searchable is a live derived copy.

**Logs.** Retrieval logs record which chunks were proposed and which were cited. An incident review that cannot name the chunk cannot reconstruct the path.

**Fail closed.** If the store cannot authenticate a page, the path does not fill the gap from model memory.

Cedar Quay's unauthorized neighborhood notice is the parallel-case picture: similar wording, similar program code, never issued by the municipality. Search can rank it. Citation refuses it. The same picture applies to a poisoned page on any client. The FDE writes the refusal. The FDE does not rehearse the injection.

## 10. ISO 15489

ISO 15489-1:2016, *Information and documentation — Records management — Part 1: Concepts and principles*, is the public records-management standard a mixed cohort can share. It is background. It is not the course's law, and it is not legal advice. Al-Waha's document-management schema remains the cluster's own store.

The standard treats records as evidence of business activity and as information assets. Records are distinguished by that evidential role and by their reliance on metadata. Metadata indicates and preserves context, and it carries the rules for managing the record through time. A circular with no status, no version, no audience, and no window is a weak record even when the prose is clear.

ISO 15489 names four characteristics of an authoritative record.

**Authenticity.** The record can be shown to be what it purports to be, created or sent by the purported agent, at the purported time. An unauthorized neighborhood notice fails authenticity for the municipality, however familiar the wording.

**Reliability.** The contents can be trusted as a full and accurate representation of the transaction or facts they attest. A draft is a preparation. It is not yet the reliable rule for new work.

**Integrity.** The record is complete and unaltered. A normalized search copy is a finding aid. The official issued text is the record a reviewer opens. Citing the search copy would present an altered spelling as if it were the issued record.

**Useability.** The record can be located, retrieved, presented, and interpreted. A chunk that lost its identifier, or a citation that omitted version, fails useability for the next reader.

Primary pages: https://www.iso.org/standard/62542.html and https://www.iso.org/news/2016/04/Ref2072.html

The standard also asks organizations to protect those characteristics as business context changes. A change feed that updates text and leaves status stale has failed that protection. A snapshot rebuild that skips the feed has served yesterday's record as if it were today's.

ISO 15489 does not tell a retrieval path how to fuse BM25 with vectors. It does tell a records officer why version, status, audience, and official text are not decorations. The morning citation path is a retrieval design that happens to honor those records characteristics. FHIR DocumentReference status and OpenAPI `info.version`, already named in the morning chapter, are neighboring public practices for the same naming problem.

Keep the boundary. Course law stays fictional. A records standard does not authorize a page, and it does not replace the client's own store.

## 11. Putting the neighbours back on the morning path

A client site will offer several machines at once: a vector database, a reranker, a multilingual embedder, a graph index, a photo retriever, an evaluation framework, and a slide about Self-RAG. The companion's job is to place each machine.

Finding machines propose. HNSW, ColBERT, SPLADE, BGE-M3, ColPali, HyDE, and GraphRAG walks all propose. They can miss an eligible page, and they can surface an ineligible one.

Control machines dispose. The eligibility filter on both lists, bind, status, audience, site, specialty, and the unauthorized keep all dispose. ISO 15489 names why the official record and its metadata have to survive.

Citation opens the official text and asks whether the span supports the sentence. A mark, a community summary, a hypothetical document, and a faithfulness score are not that opening.

Measurement comes tomorrow. RAGAS and ARES can sit beside Day 4. They do not grade in-force citation by themselves.

The classroom lab remains the classroom lab. Token vector, code boost, in-force keep, clause cut, audience filter, bind, cite or refuse, sync. The production names on this page are how you read a client site after you can already run that path.

## 12. Review questions

1. What does HNSW approximate, and which three parameters change recall, latency, and memory?
2. Why is a vector database a derived copy, and what must a tombstone or a rebuild still leave citation free to read from the store?
3. How do a bi-encoder, a cross-encoder, and ColBERT differ in what they can precompute, and why does a reranker still see only an eligible list on a regulated desk?
4. What does MMTEB add to MTEB, and why does a multilingual leaderboard still leave a citation path unevaluated on the client's own circulars?
5. Which three retrieval functions does BGE-M3 combine, and why can a learned sparse expansion still need a specialty filter?
6. When is GraphRAG a useful neighbour, and why is a community summary a weak citation of a rule in force?
7. What does ColPali retrieve, and why does a photo transcription remain a derived text beside the official issued document?
8. What do RAGAS faithfulness and ARES answer faithfulness measure, and why can a faithful reply still fail the course citation rule?
9. Why are Self-RAG, CRAG, and HyDE proposal recipes, and why is a hypothetical document not a source?
10. Which morning controls already defend a store against poisoning, and why does this companion refuse to describe injection?
11. Which four ISO 15489 characteristics does an official circular need, and why does citing a normalized search copy fail integrity?
12. After a client offers a vector database, a reranker, and a graph index, which decisions still belong to bind, audience, and support?

## 13. Further reading

Public sources are summarized here. Read the primary pages when you need the detail.

- Malkov and Yashunin, HNSW. https://arxiv.org/abs/1603.09320
- hnswlib parameters. https://github.com/nmslib/hnswlib/blob/master/ALGO_PARAMS.md
- Elasticsearch filtered kNN. https://www.elastic.co/docs/solutions/search/vector/knn/filtered-knn-search
- Vespa constrained ANN. https://blog.vespa.ai/constrained-approximate-nearest-neighbor-search/
- Nogueira and Cho, passage reranking with BERT. https://arxiv.org/abs/1901.04085
- Khattab and Zaharia, ColBERT. https://arxiv.org/abs/2004.12832
- Enevoldsen and colleagues, MMTEB. https://arxiv.org/abs/2502.13595
- Chen and colleagues, BGE-M3. https://arxiv.org/abs/2402.03216
- Formal, Piwowarski, and Clinchant, SPLADE. https://arxiv.org/abs/2107.05720
- Edge and colleagues, GraphRAG. https://arxiv.org/abs/2404.16130
- Faysse and colleagues, ColPali. https://arxiv.org/abs/2407.01449
- Es and colleagues, RAGAS. https://arxiv.org/abs/2309.15217
- Saad-Falcon and colleagues, ARES. https://arxiv.org/abs/2311.09476
- Asai and colleagues, Self-RAG. https://arxiv.org/abs/2310.11511
- Yan and colleagues, CRAG. https://arxiv.org/abs/2401.15884
- Gao, Ma, Lin, and Callan, HyDE. https://arxiv.org/abs/2212.10496
- Zou and colleagues, PoisonedRAG, defensive reading only. https://arxiv.org/abs/2402.07867
- OWASP LLM08:2025. https://genai.owasp.org/llmrisk/llm082025-vector-and-embedding-weaknesses/
- ISO 15489-1:2016. https://www.iso.org/standard/62542.html
- Morning chapter: Week 3 Day 03. Day 4 measures the path.

Day 4 opens the hidden-test protocol. A citation path that cannot be scored is still a demo. The machines on this page can make finding better. They do not make a mark into support, and they do not make an unauthorized page into a citation.
