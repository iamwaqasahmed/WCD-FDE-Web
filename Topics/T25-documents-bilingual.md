# T25 — Documents, scans, and bilingual content

This topic is about **documents as evidence that arrive in more than one physical form and more than one language**. The decision it trains is: which object arrived, which job the page is being asked to do, which text may be searched, which text may be cited or extracted, and when a vision or OCR pass has already reached its limit.

Read [How to use this library](00-how-to-use.md) if this is your first topic. Prerequisites are named in section 4.

## 1. What this topic is, and the decision it trains

A document, in this library, is a page-oriented record: a PDF, a photograph of a page, a fax, a scan, a table printed on a page, or a bilingual form whose Arabic and English sit on the same sheet. The bytes may already contain recoverable text. They may contain only pixels. They may contain both, and the two copies may disagree.

The decision this topic trains has four parts.

**Name the object that arrived.** A born-digital PDF, a flatbed scan, a phone photograph, and a fax are four capture types. A filename, a clerk habit, and a `Content-Type` header are claims about that object. The bytes, the capture path, and the page image are the facts.

**Name the job.** Extraction pulls one named field out of a page and gives it a name. Retrieval finds a document or a span that can answer a question, and a later control decides whether that span may speak. A catalog lookup reads a row. A photo read transcribes or inspects an image. Those jobs share pages. Each job keeps its own success criteria.

**Name the text copies.** Issued text, a PDF text layer, an OCR transcript, a normalized search copy, and a machine translation are different objects. Search may use a finding aid. Citation and extraction that a reviewer will audit open the issued page, or they open a transcript that is labeled as a transcript.

**Name the limit.** Document vision and OCR can propose a reading. They can also drop a table, invent a digit, reverse a mixed Arabic-English line, or treat a stamp as body text. When the page is unreadable, when the table structure is the fact, or when the issued store already holds the rule, the honest path refuses the fluent transcript and keeps the original object.

A weak engineer treats every incoming file as "a PDF," runs one vision model, and pastes the transcript into the next step. A stronger engineer writes the capture type, the job, the copies, the language policy, and the residual human review band.

## 2. Why an FDE needs it

A forward deployed engineer sits with a client whose work still travels on paper, on phones, and on fax gateways that nobody has retired. Brokers upload PDFs. Policyholders photograph invoices. Repair shops fax estimates. Branch clerks scan bilingual claim forms. The same morning can also hold a policy wording that must be retrieved and cited, and a product catalog whose open-or-closed flag lives in a row.

If the engineer skips the document job, later work inherits the skip. An extractor trained on last year's clerk labels will learn yesterday's capture rule. A retrieval index built from OCR of last year's circular will cite a transcript the store never issued. A table flattened into a paragraph will attach the wrong amount to the wrong line. An Arabic question searched against issued spelling with diacritics still in place will miss the page a clerk can open. A vision model asked to "read the claim" will return a fluent packet that no reviewer can check against a span.

The competency under load is data integrity under a client constraint. The page may carry personal data. The zone that may hold those bytes is a residency fact. A public vision endpoint is a copy. Classification and minimization still apply after the transcript exists, because the transcript inherits the class of the page.

Week 1 already named the approach families: extraction for a named field in text, retrieval for a document that can change, a query for a catalog row. This topic sits under those families. It teaches what the page actually is before any family is allowed to run.

## 3. Learning objectives

After this topic you should be able to do the following.

1. Distinguish a born-digital PDF, a scanned PDF, a phone photograph, a fax, and a hybrid page that carries both an image and a text layer, and treat a filename or a media type as a claim until the bytes are inspected.
2. Separate extraction, retrieval, catalog lookup, and photo read as four jobs, and refuse a design that uses one transcript for all four.
3. Explain why a PDF text layer, an OCR transcript, a normalized search copy, and a machine translation are derived copies, and why citation and audited extraction open the issued page or a labeled transcript.
4. Read a table as a structure: rows, columns, headers, merged cells, and reading order, including right-to-left tables, and refuse a flattened paragraph when the line item is the fact.
5. Apply a named Arabic normalization policy for search, cite the official issued text, and keep Arabic, English, and mixed pages as bilingual content with a stated language of issue.
6. State the working limits of OCR and document vision on faxes, photographs, handwriting, stamps, small type, dense tables, and mixed-direction lines.
7. Keep document text, including text recovered from a letter or a retrieved page, as untrusted input, and keep page images and transcripts in the zone the source fields allow.
8. Write a document-intake note that a later extractor, retriever, or clerk can apply without the author in the room.

## 4. Prerequisites

This topic assumes [T08 HTTP, REST, JSON, and API contracts](T08-http-api-contracts.md). A document often arrives as an HTTP body: a multipart upload, a stored object fetched by URL, or a JSON envelope that points at bytes held elsewhere. T08 is the floor for reading that arrival. A `Content-Type` of `application/pdf` is a header. A successful `200` says the server returned a body. The header and the status leave open whether the body is a born-digital policy wording, whether a text layer exists, and whether the page is in the language the form claimed.

You should already be able to separate a claim, a request, and a fact. You should already know that a system of record holds the fact, that a zone says where a field may be stored and processed, and that an in-force document is the rule today when its status, dates, and site agree. Those course words keep the meanings in the [glossary](glossary.md).

Open neighboring topics when the morning needs them: [T19](T19-systems-of-record.md), [T21](T21-identity-resolution.md), [T23](T23-annotation-labels.md), [T32](T32-rag.md), [T33](T33-permission-aware-retrieval.md).

## 5. Mental model

Hold eight objects apart.

The **source object** is the file or image that arrived: bytes, capture type, page count, and the channel that delivered it. The source object is evidence. A later transcript is a reading of that evidence.

The **capture type** is how the page was made. Born-digital means the producer wrote text and layout into the file. A scan means a scanner sampled a paper page at a stated resolution. A photograph means a camera, usually a phone, sampled a page in the room: perspective, glare, shadow, and a thumb in the corner are part of the object. A fax means a facsimile transmission, historically Group 3, usually bi-tonal, often near 200 dots per inch, with a transmission header the machine added.

The **page image** is the visual appearance a human clerk would see. For a scan, a photograph, or a fax, the image is the source. For a born-digital PDF, the image is a rendering of the file.

The **text layer** is recoverable character data inside a PDF. A born-digital file usually has one. A scanned PDF may have none, or it may have an invisible OCR layer laid over the image. ISO 32000 describes text showing operators and image objects. OCR sits outside that specification. A text layer is a derived reading whenever a recognizer wrote it.

The **transcript** is any machine or clerk reading of the page into characters: OCR output, a vision-model reading, a typed re-key. It carries the errors of that reading, and it is labeled with method, date, and source identifier.

The **search copy** is a finding aid. For Arabic and bilingual pages it is often a normalized form under a named policy. The issued text remains the wording a reviewer opens.

The **issued text** is the wording the store published. A machine translation is a derived copy unless the store issued the translation as its own document.

The **job** is what the client asked the page to do. Extraction names a field. Retrieval proposes a span. Lookup reads a row. Photo read inspects an image. The job decides which copy may speak, and which errors are tolerable.

A useful picture is a claims desk with two trays. The left tray holds packets that arrived today. The right tray holds the store: policy wordings, bilingual notices, and a product catalog. The left tray is intake. The right tray is authority. A photograph of a policy page remains a photograph. The store's issued wording remains the citation text when the store holds it.

## 6. Decision rules

Use these rules in order. Defend them in a design review.

**Inspect the bytes before you name the type.** Open the file. Check whether pages are images, text, or both. A `.pdf` suffix and an `application/pdf` header are claims. A scan saved as PDF remains a scan. A photograph wrapped in a PDF remains a photograph.

**Name the capture type on the intake record.** Born-digital, scan, photograph, and fax stay distinct. Capture type changes expected resolution, color, skew, header noise, and the chance that a text layer exists. A labeling guideline in force may also treat capture type as a label. T23 covers the labeling job. This topic covers why the capture types differ as objects.

**Name the job before you choose a model.** A named field is extraction. A rule that lives in a document that can change is retrieval and citation. A product flag in a catalog row is a lookup. A photograph the asker uploaded, with no store copy, is a photo read.

**Prefer the issued store when the store holds the page.** A photograph, a fax, or an OCR of a wording can help a clerk find the store record. Citation opens the store.

**Keep every derived copy labeled.** Text layer, OCR transcript, vision reading, search copy, and translation each carry method, source identifier, and language. An unlabeled transcript will be treated as issued text by the next engineer who arrives.

**Search the finding aid. Cite or extract from the issued page, or from a transcript marked as a transcript.** For Arabic, search a normalized copy under a named policy, and cite the official issued text. For a scanned packet with no store copy, extract from the transcript and keep the page image beside the field.

**Read tables as tables.** If the fact is a line item, a column total, or a header-to-cell binding, keep the table structure.

**Refuse a fluent reading when the page cannot support it.** Unreadable fax type, a glare-washed photograph, a collapsed table, a mixed-direction line whose digits moved, or a stamp that OCR treated as a date: those pages go to human review, or the path abstains. A vendor confidence score is a claim until a reviewed sample on this client's pages supports it.

**Treat recovered text as untrusted input.** A letter, a fax, a retrieved clause, and a vision transcript can carry instructions aimed at a model. The application still decides what may be extracted, cited, or shown.

**Keep copies in the zone the source allows.** A page image, an embedding, a transcript, a search copy, and vendor telemetry that includes the image are copies. Classification and residency apply to the copies.

**What would change the decision.** A store record that the packet duplicates an issued document; a capture log that shows the "PDF" was a phone upload; a client rule that a named translation is itself issued; a reviewed sample that clears fax OCR for a named field; a catalog whose system of record moves. Until that evidence arrives, the rules above hold.

## 7. Foundations at working depth

### 7.1 Arrival over HTTP, and why T08 still binds

T08 taught that an HTTP response has a status, headers, and a body, and that a contract says which fields a consumer may trust. Document intake uses that floor.

A claims portal may accept `multipart/form-data`. A broker API may return JSON whose `document_url` points at object storage. A fax gateway may drop a TIFF or a PDF into a folder and then notify intake. In every case the engineer still asks T08 questions: which status means the bytes were stored, which identifier is idempotent on retry, which media type the server recorded, and which error body a clerk can read.

The stored object then needs a content hash, a byte length, a detected type from the bytes, a declared type from the client, capture type, language when known, page count, and residency class. A retry that stores the same packet twice is an idempotency defect. A consumer that trusts the declared media type and skips byte inspection will OCR a JPEG labeled as PDF, or will skip OCR on a scanned PDF that already carries a weak text layer.

JSON is a poor home for page images. Base64 inflates size, hides the object from file tooling, and tempts logs to print the payload. Identifiers and metadata stay in JSON. Bytes stay in the object store the zone allows.

### 7.2 PDFs: born-digital, scanned, and hybrid

PDF, Portable Document Format, is specified by ISO 32000. The file is a page tree. Each page can paint text, images, and vector graphics. PDF records how marks appear. Logical reading order, table structure, and a trustworthy language tag remain separate facts.

**Born-digital PDFs** come from software. Text operators usually carry codes an extractor can map to Unicode when the font encoding and `ToUnicode` map are honest. Extraction can still fail: broken maps yield mojibake, vector outlines yield no characters, two columns can interleave, and headers can land inside a clause. Tagged PDF can carry reading order. Many operational files are untagged.

**Scanned PDFs** wrap page images. A text extractor that reads only text operators returns an empty string. The page can still look perfect to a clerk. Search and extraction then need OCR, a vision model, or a human re-key. PDF/A, ISO 19005, allows an invisible OCR layer over a scanned page. That layer is still a recognizer's reading.

**Hybrid PDFs** mix both. A broker may append a scanned signature page to a born-digital form. Intake inspects page by page. A document-level "has text" flag hides the scanned pages.

Three PDF facts belong on every intake note. Visual success leaves text success unproven. The text layer can disagree with the image: an old OCR layer may say `1500` where the image shows `1800`. When the image is the source, the image wins, and the old layer is a suspect copy. Embedded files and attachments are further objects and must be inventoried.

A digital signature is an integrity fact. Cryptographic validation stays with the client's records practice.

### 7.3 Scans

A scan is a controlled capture of a page, usually square to the paper. Resolution is a setting: 200, 300, or 400 dots per inch are common. Color or grayscale scans keep stamps and colored fields. Bi-tonal scans throw color away and can erase a stamp or a handwritten amount.

Defects that change extraction include skew, cropped margins, binder shadows, bleed-through, moiré, and a feeder that captured two pages as one image. Deskew and crop are writes: keep the original scan and the cleaned derivative as two objects. A bilingual scan still needs language identification per region.

### 7.4 Photographs

A phone photograph of a page is a scene. The camera is rarely square to the paper. Perspective, glare, motion blur, a finger, and a second page in the background become part of the object. EXIF may carry a timestamp. That timestamp is a capture clock. The loss date on the form is a separate field.

Messaging apps recompress images. Fine type and Arabic dots suffer first. A clerk who says "the customer sent the invoice" has named a channel. The engineer still records that the object is a photograph. Vision demos on photographs leave the capture-type field in place. If the issued policy lives in the store, retrieval cites the store.

### 7.5 Faxes

Facsimile remains because counterparties still own fax machines and fax-to-email gateways. ITU-T T.4 specifies Group 3 terminals. Historical standard resolution is about 200 by 200 pels per inch, with a coarser vertical option near 100 lines per inch, and higher square resolutions as later options. T.30 specifies the call procedure. Many gateways still emit bi-tonal pages near that standard resolution, plus a header: date, time, remote identifier, and page count.

Fax limits that matter on a claims desk: small Arabic type and dense tables lose strokes at 200 dpi; bi-tonal sampling drops grey pencil and colored stamps; speckle becomes punctuation or Arabic dots; the header date can be mistaken for the document date; each re-fax generation adds noise. A gateway that wraps the TIFF in a PDF has changed the container. Capture type remains fax. The intake note records container and capture type as two fields.

### 7.6 Tables

A table is a structure. Headers name columns. Rows bind cells. A merged cell spans. A total row sums. A footnote qualifies a column. On a right-to-left form, the first column a clerk reads may sit on the right of the page.

Flattening a table into a paragraph is the usual silent failure. The amount `1,250` then sits next to the wrong part number. A retrieval chunk that cuts through a table splits a row from its header. An extractor asked for "the total" may return a line amount because "total" appeared in a footnote.

Layout analysis finds regions: titles, paragraphs, tables, figures, headers, footers. DocLayNet, Pfitzmann and colleagues, IBM, KDD 2022, is a public layout dataset across financial, legal, patent, tender, and manual pages. Models trained only on scientific articles drop on operational forms. The client's pages still need a reviewed sample.

Honesty has a ladder. Prefer a structured payload the producer also sent, after a contract check. On a born-digital PDF, recover text with coordinates, reconstruct rows, and check a sample against the rendered page. On a scan, photograph, or fax, detect the table, recover cells, and check a sample. If headers cannot bind to cells, send the table to a clerk. An honest "table unread" beats a fluent paragraph. Arabic-Indic and Latin digits can share one table; the policy names which forms the field stores and keeps the original glyphs on the transcript.

### 7.7 Arabic, English, and bilingual pages

A bilingual desk receives Arabic pages, English pages, side-by-side forms, and mixed lines: an Arabic sentence with an English product code, a Latin policy number, or a URL.

Arabic script is cursive and right-to-left. Letters change shape by position. Dots distinguish letters that share a skeleton. Diacritics may be present on issued legal text and absent on everyday forms. Tatweel stretches a word. Alef has several forms. Alef maqsura and yeh collide in casual typing. Ta marbuta and ha collide in the same way. Arabic-Indic and Latin digits both appear. A searcher who requires issued spelling will miss a bare query. A folder that collapses every variant can merge words the issued text kept apart.

The working split is two copies. The **normalized search copy** is the finding form. A named policy decides the folds: diacritics, tatweel, alef variants, yeh and alef maqsura, digit forms, and spacing. The query uses the same policy. Offsets, when kept, map a hit back onto issued text. The **official issued text** is what citation quotes. A legal name field keeps the issued spelling, or keeps the page image beside a normalized matching key.

Unicode Standard Annex #9 specifies logical order in storage and visual order on display. Extractors sometimes emit visual order, sometimes logical order, and sometimes a broken mix. A policy number that displayed on the left of an Arabic line can land in the middle of the transcript. Mixed lines are checked by rendering transcript beside page image on a reviewed sample.

Language of issue is a field. An Arabic form with an English courtesy translation is two texts. The client's rule says which text binds. A pipeline translation is a derived copy. Digital Government Authority bilingual-service pages are public background for Saudi government digital content in Arabic and English. They are background, outside legal advice, and outside this client's records rule.

An Arabic name and a Latin transliteration can both appear on one packet. T21 covers matching people. This topic keeps both spellings, labeled by script.

### 7.8 Extraction versus retrieval

**Extraction** pulls one named field out of text and gives it a name: policy number, loss date, invoice total, workshop name, currency. Success means the field is present, typed, checked against the page, and stored with provenance: source object, page, region if known, method, and transcript identifier. Extraction fails closed when the field is missing, unreadable, or ambiguous. A guessed total is a defect.

**Retrieval** leaves weights alone and answers from a document the reader may see, when the answer lives in a document that can change. "Does this product cover flood for a vehicle stored outdoors" is a wording question. The packet may mention flood. The rule lives in the policy wording in force for that product, on that date, for that site. Retrieval proposes spans. Citation, audience, and version decide. T32 and T33 carry that path. This topic insists that retrieval indexes the right copy: issued text for store documents, labeled transcripts for image-only packets, and a search copy where Arabic finding needs one.

| Question | Extraction check | Retrieval check |
| --- | --- | --- |
| What is success? | Named field, typed, matching the page | In-force span the asker may see, supporting the sentence |
| What is the source? | This packet, this page | The store, at a version and a date |
| What is a tempting error? | A fluent total the table never held | A nearby packet paragraph cited as the wording |
| What does a reviewer open? | Page image and field provenance | Issued document, version, and span |
| When to abstain? | Field unreadable or contradicted | No binding document, or asker outside audience |

A joined path is common and still several jobs. Intake extracts the product code. Lookup reads the catalog row. Retrieval cites the wording in force. One vision model asked to "handle the claim" collapses three systems of record into one transcript.

Photo read is a neighboring job: transcribe a photograph, describe damage in the client's operational language, or detect a blank page. A photo read cites no rule and writes no catalog flag. A clinician assigns urgency. A claims adjuster assigns coverage. The assistant leaves both authorities with the people who hold them.

### 7.9 OCR, layout models, and document vision

**OCR** maps pixels to characters. Classical pipelines binarize, deskew, find lines, and recognize glyphs. Arabic OCR literature covers cursive joining, dots, diacritics, and ligatures, and records a shortage of labeled operational pages compared with Latin benchmarks. Those papers are background. The client's bilingual fax is the evaluation set that matters.

**Layout-aware models** add geometry. LayoutLMv3, Huang and colleagues, 2022, pre-trains on text, image patches, and layout. Such models still need a text source. A wrong OCR reading remains wrong after a layout model has attended to it.

**Vision-language models** read a page image and emit text, fields, or answers. They can handle photographs that classical OCR mishandles. They can also emit a fluent page that never appeared: a completed table, a repaired digit, a translated sentence presented as form text. Provenance and a page-image check stay mandatory.

**Visual document retrieval** embeds page images. ColPali, Faysse and colleagues, 2024, embeds page images and matches a text query by late interaction, with ViDoRe as a visual retrieval benchmark. Finding a page is still a proposal. Status, audience, version, and citation remain later controls. A photograph of last year's wording can look like this year's wording.

Public leaderboard numbers date quickly. A vendor benchmark is a claim. The FDE asks for a reviewed sample on this client's mix: born-digital, scan, photograph, fax, Arabic, table, and handwriting shares.

### 7.10 Limits of document vision

Document vision is useful, and limited in ways a design review can name before the first production packet.

**Capture quality sets a ceiling.** Below a readable resolution, dots vanish. Arabic letters that differ by one dot become other letters. Coarse fax, a compressed messaging-app photograph, and motion blur sit under that ceiling. Preprocessing can help skew and contrast. Strokes the sensor never captured stay missing.

**Handwriting and stamps are a different distribution.** Printed-form models drop on handwritten amounts, margin notes, and overlapping stamps. A stamp across a date is a human-review page.

**Tables and reading order remain hard.** Vision models often stream cells in an order that ignores headers. Right-to-left tables invert that stream. Merged cells disappear.

**Mixed direction and mixed script remain hard.** Digits, Latin codes, and Arabic words on one line are where transcripts silently reorder.

**Small type and footnotes remain hard.** The body may transcribe well while a six-point exclusion vanishes. Retrieval that needed the exclusion then never sees it.

**The model can complete the form.** A missing total may be filled with a computed or typical sum. Completing a form is a write. A computed field is allowed only when the job asked for it and the note labels it as computed.

**The model can translate without being asked.** A bilingual page may come back only in English. The intake contract says which languages the transcript must keep.

**Confidence is poorly calibrated across capture types.** A score that looked honest on born-digital English invoices can be meaningless on Arabic faxes. Slice the sample by capture type and language.

**Vision leaves authorization to later controls.** A retrieved page image still needs status, audience, and version. Document vision is a reading aid.

**Residency still binds.** A public vision API copies personal data into that service's zone, logs, and possibly training path. The zone map decides. A public demo is a disclosure.

When a limit fires on a field the desk will pay or refuse against, the packet waits for review. Throughput is a capacity problem. Sampling, better capture, and a staffed review band address it.

### 7.11 Untrusted document text

Letters, faxes, uploaded PDFs, retrieved clauses, and vision transcripts are untrusted inputs. A page can contain operational text and also sentences aimed at a model. Recovered text is data. Field schemas, allow lists, human approval for writes, and citation checks against the store sit outside the model. This topic names the boundary. Payload construction, obfuscation, and bypass methods stay outside the teaching.

Indirect injection is the name for instructions that arrive inside a document rather than in the typed question. Document intake already refuses to paste an unlabeled transcript into a privileged prompt and call the result a completed claim.

### 7.12 Measurement on a document desk

A document path needs a baseline the heavier method must beat. For extraction, a clerk re-key or a regular expression on born-digital packets is a baseline. Character error and field error differ: a transcript can look close and still miss the policy number. Field-level precision and recall, sliced by capture type and language, are the readable scores. Finding the right page leaves citation of the in-force span as a later check. T45 covers retrieval evaluation. The evaluation set must contain the capture mix the desk actually receives.

Report the review-band rate. A pipeline that sends every fax to a clerk has told the truth about faxes. Auto-accepting every fax hides the limit.

## 8. Worked example on a parallel case

Harborline Mutual is an invented regulated insurer writing motor and property products. Nothing here is a real policyholder's record. Intake receives packets from a broker portal (PDFs), a policyholder app (phone photographs), a workshop fax gateway, and a branch scanner.

The operations lead wants "all claims readable by Friday" and holds a vendor slide for a public vision API. The bilingual desk wants Arabic and English packets in one queue. The wording team wants coverage questions cited from the policy wording in force. The catalog owner wants open-or-closed flags read from the product table. Those are four requests. The engineer writes the jobs apart.

**Inventory.** Broker uploads are mostly born-digital PDFs with occasional scanned annexes. App uploads are photographs of workshop invoices. Workshop faxes arrive as PDFs of bi-tonal pages with a gateway header. Branch scans are 300 dpi color PDFs. Several packets pair an Arabic claim form with an English invoice. A few photographs show a printed policy schedule from a drawer.

Byte inspection reclassifies three app "PDFs" as photographs, and one broker "scan" as a printed-and-rescanned born-digital file whose text layer is gone. The fax header date is stored as transmission time, separate from any loss date on the form.

**Refuse the public vision hop.** Packet images carry names, phones, and plate numbers. Harborline's zone map keeps claim packets in the private processing zone. A local reading path inside that zone remains a candidate after a reviewed sample.

**Extraction contract.** Named motor fields: policy number, loss date, vehicle plate, workshop invoice total, currency, and packet language. Each field stores provenance. A Hijri stamp is converted only after the calendar is named; the original string stays. Invoice total comes from the reconstructed table's total cell and is checked against the page image. A total with no page and no region is incomplete.

**Retrieval and lookup.** Coverage is cited from the issued wording when the store holds it. The drawer photograph can help a clerk find the policy number. Extraction reads that number. Lookup confirms the product. Retrieval cites the wording in force on the loss date. Whether a product is open to a named kind of claim is a catalog fact when the catalog owns the flag. The desk looks the row up.

**Bilingual handling.** Search uses a named Arabic normalization policy and an English copy for English pages. Reviewers open the issued Arabic form. A machine translation is a labeled aid, unused as binding text unless Harborline issued that translation as its own document.

**Three packets.**

Packet A is a born-digital broker PDF: English invoice and Arabic claim form. Text extraction recovers policy number and invoice total. The Arabic text layer drops letters because of a broken font map. The engineer re-reads the rendered Arabic page, keeps the broken layer as a suspect copy, stores the issued Arabic name, and stores the Latin transliteration as a second field labeled by script.

Packet B is a phone photograph with glare across the invoice total. A local vision pass returns a fluent total. The page image shows glare over the last two digits. The field is marked unreadable. The packet enters the review band. The fluent total is discarded.

Packet C is a workshop fax of a parts table: Arabic part names, Latin codes, Latin amounts. A flattened transcript interleaves a code with the next row's amount. The engineer reconstructs the table, ignores the fax header as a document date, sends two rows with vanished ruling lines to a clerk, and accepts the rest with provenance.

**Review band.** Table-defective faxes, glare on a required field, unresolved Arabic dots, and policy numbers that fail the catalog check wait for a clerk. The operations lead receives packet counts by capture type, the review-band count, and the refused public hop. The vendor slide supplies no measurement the desk can publish.

The intake note names capture types, jobs, copies, the Arabic search policy, the citation source, the catalog lookup, the review band, and the zone. A later engineer can open Packet B and see why the total is empty.

## 9. Judgment under client constraints

The constraints that bind the answer are capture type, job, issued text, table structure, language of issue, review band, and zone.

If an operations lead wants every packet auto-accepted because the backlog is visible, the engineer reports the mix and the review band. Auto-accepting unreadable faxes moves the error into payment or refusal.

If a vendor says the vision API "supports Arabic," the engineer asks for a field-sliced sample on Harborline faxes and photographs. A supported language on a product page is a claim.

If a clerk wants photographs treated as scans because the labeling sheet has one image column, the engineer keeps capture type as a fact. A guideline in force may define labels. The bytes still arrived as photographs.

If a wording lawyer wants OCR of a circular cited because the store is slow, the engineer cites the store when the store holds the circular. Speed is a retrieval-operations problem.

If a bilingual desk wants English-only transcripts, the engineer keeps the issued language. Translation may help a clerk. Binding text follows the records rule.

If a privacy officer wants public-region OCR, the engineer asks where images, transcripts, and logs will sit. OCR is processing.

If a data scientist wants to fine-tune on real packets in a laptop folder, the engineer keeps packets in the allowed zone and treats training as a later register decision. T34 covers adaptation.

If a product owner wants table extraction skipped because "the total is enough," the engineer asks whether line items drive the payment. When the line item is the fact, the table stays a table.

A capture log, an issued-translation rule, a sliced fax sample, a zone ruling for a named local vision service, or a catalog that takes ownership of a flag would change the matching decision. Until that evidence arrives, the intake note stands.

## 10. Where this appears in an FDE engagement

Document work appears whenever the client's evidence is still a page.

In discovery, the engineer watches how packets arrive, who re-keys them, which channel produces photographs, and which counterparties still fax. The observed mix is a fact. "Everything is PDF now" is a claim.

In data work, intake records capture type, language, page count, and residency. Labels follow the guideline in force. Synthetic packets stay invented and scanned before they leave.

In approach selection, named fields stay on extraction. Changing documents stay on retrieval and citation. Catalog flags stay on lookup. Photographs stay photo reads until a store record replaces them.

In integration, uploads follow the HTTP contract. Fax gateways and scanner folders are feeds. T40 covers files and idempotency. This topic covers what the file is after it lands.

In evaluation, the sample matches the capture mix. Field errors on Arabic faxes sit beside errors on English born-digital PDFs.

In operations, review-band staffing, reprocessing after an OCR upgrade, and retention of source images are runbook items. An OCR upgrade is a new method version.

In security and privacy, packet images and transcripts are copies. Untrusted document text stays data.

The rehearsal client for this program is the fictional Al-Waha Health Cluster. This topic leaves Al-Waha questions unanswered. The same method applies: name the object, name the job, keep issued text distinct from a transcript, and leave client files to the lab that holds them. Healthcare stays operational. A clinician assigns urgency. Emergency wording is handed to a human.

## 11. Failure modes

Weak document work is usually a collapsed type, a collapsed job, or a collapsed copy.

**Treating every file as a born-digital PDF.** Scans and faxes return empty text. The packet is declared blank.

**Trusting the filename, suffix, or media type.** A photograph wrapped as PDF skips the photograph path. A stale OCR layer is trusted as issued text.

**One model for every job.** A vision transcript is asked to extract fields, cite wording, and decide coverage.

**Citing a transcript or a photograph when the store holds the issued page.**

**Searching issued Arabic with no named normalization, or citing the search copy.**

**Flattening tables.** Amounts detach from rows. Totals come from footnotes.

**Dropping fax headers or photograph timestamps into document dates.** T19 covers clocks. Intake is where the mix often starts.

**Accepting a fluent vision reading of an unreadable region.**

**Translating away the issued language.**

**Sending packet images to a public endpoint.**

**Evaluating only clean English PDFs.**

**Pasting recovered text into a privileged prompt as instruction.**

**Discarding source images after transcription.**

A strong engineer keeps source objects, labels every copy, slices quality by capture type and language, and staffs the review band the limits require.

## 12. Field checklist

- Bytes inspected. Declared media type and suffix recorded as claims. Detected type recorded as a fact.
- Capture type named per page: born-digital, scan, photograph, fax, or hybrid. Container named separately.
- Job named: extraction, retrieval, lookup, or photo read.
- Source object stored with hash, page count, channel, and residency class. Retries are idempotent.
- Text layer, OCR transcript, vision reading, search copy, and translation labeled as copies.
- Issued store preferred for citation when the store holds the document.
- Arabic search uses a named normalization policy. Citation uses issued text.
- Tables reconstructed when line items are facts.
- Fax headers and capture timestamps kept apart from document dates. Calendars named before conversion.
- Review band defined for unreadable regions, broken tables, mixed-direction failures, and catalog mismatches.
- Quality sliced by capture type and language. Vendor figures marked as snapshots.
- Images, transcripts, embeddings, and vendor logs kept in the allowed zone.
- Recovered text treated as untrusted input. Writes stay behind the client's approval rule.
- Intake note readable without the author. Source images retained for reopen.

## 13. Artifact or evidence

The learner should be able to produce a **document-intake note** and a **reviewed sample sheet**.

### Document-intake note

**Purpose.** A rule a clerk, an extractor owner, a retrieval owner, and a privacy reviewer can apply.

**Must contain.** Capture types and how each is detected. Jobs and the system of record for each job. The copies: source object, page image, text layer, transcript, search copy, issued text, translation. The named Arabic normalization policy. Language of issue. Table handling. Date and calendar handling. Review-band rules. Zone and refused processing locations. Retention of source images. Recovered text as untrusted input.

**Must not claim.** A media type as proof of capture type. A vendor language list as a field-level score. A transcript as issued text. A photograph as a store citation when the store holds the page. A public vision hop as harmless because the task is labeled OCR. A single accuracy number with no capture-type slice.

**Traceability.** A later reader can take one packet and say capture type, job, searchable copy, citable or extractable text, and whether the packet waits for review.

### Reviewed sample sheet

**Purpose.** Evidence that the reading path was judged on this client's mix.

**Must contain.** Sample size, draw method, and slices: capture type, language, table versus prose, handwriting. For each sliced field: accepted, corrected, or sent to review. Disagreement examples that forced a rule change. Reader method version. Review date.

**Must not claim.** A public benchmark as a substitute. A born-digital English score as an Arabic-fax score. Invented client measurements.

**Traceability.** A reviewer can reopen the source image for a corrected field and see the recorded error.

## 14. Course lookup

Open this topic when a morning needs documents, scans, photographs, faxes, tables, or bilingual pages as objects.

| Day | Why this topic is on the map |
| --- | --- |
| Week 3 Day 01 | Data engineering, annotation, and synthetic data. Packets and letters arrive as objects with capture types. Labels follow a guideline in force. Arabic and transliterated text appear on records. Sharing waits on classification and zone. |
| Week 3 Day 03 | Retrieval-augmented generation. Store documents are found, filtered, and cited. Arabic and bilingual pages use a search copy and an issued citation text. A photograph remains a neighboring photo read when the store is the authority for the rule. |

Open this topic when the morning uses the idea. The day's files stay the lab. This topic unlocks no day and holds no lab answers.

Neighboring lookups: T08 for the arrival contract, T23 for guideline-stamped labels, T32 and T33 for citation and audience, T21 for names that appear on pages.

## 15. Review, transfer, and further reading

### Review

1. Why is a PDF suffix a claim, and which inspection turns capture type into a fact?
2. How do a born-digital PDF, a scan, a photograph, and a fax differ as objects, and why does a fax wrapped in PDF remain a fax?
3. What is a PDF text layer, and when is that layer a suspect copy?
4. Why are extraction, retrieval, lookup, and photo read four jobs, and what does a reviewer open for extraction versus retrieval?
5. Why does a table need headers and row binding, and when is flattening a defect?
6. What belongs in a named Arabic normalization policy, and why does citation still open the issued text?
7. Why is mixed Arabic-English text a bidirectional problem as well as an OCR problem?
8. Name four limits of document vision that a design review can test on a client sample.
9. Why does a public vision API copy more than the recovered characters?
10. What must a document-intake note contain so a later reader can process one packet without the author?

### Transfer prompt

Think of a claims queue, a permit desk, a spare-parts receiving dock, or a benefits portal in your own organization. Write the capture types that actually arrive, the jobs those pages are asked to do, the copies you would keep, the Arabic or bilingual rule if the desk has one, the table fields that must stay structured, the review-band triggers, and the zone that may hold the images. Name one vendor sentence you would treat as a claim until a sliced sample exists. Leave Al-Waha files closed. Paste no personal data.

### Further reading

Public sources are summarized. Course laws stay fictional. Saudi pages are background, not legal advice. Vendor scores date quickly.

**PDF, text layers, and archival copies**

- ISO 32000-2, PDF 2.0. https://www.iso.org/standard/75839.html
- PDF Association, PDF 2.0 overview. https://pdfa.org/resource/iso-32000-2/
- ISO 19005, PDF/A family. Library of Congress format description. https://www.loc.gov/preservation/digital/formats/fdd/fdd000318.shtml

**Facsimile**

- ITU-T T.4, Group 3 facsimile terminals. https://www.itu.int/rec/T-REC-T.4
- ITU-T T.30, facsimile call procedures. https://www.itu.int/rec/T-REC-T.30

**Layout, tables, and document models**

- Pfitzmann et al., DocLayNet, KDD 2022. https://arxiv.org/abs/2206.01062
- Huang et al., LayoutLMv3, 2022. https://arxiv.org/abs/2204.08387
- Faysse et al., ColPali, 2024. https://arxiv.org/abs/2407.01449
- ViDoRe benchmark. https://huggingface.co/vidore

**Arabic script, bidirectional text, and OCR background**

- Unicode Standard Annex #9, Bidirectional Algorithm. https://www.unicode.org/reports/tr9/
- Unicode Arabic block chart. https://www.unicode.org/charts/PDF/U0600.pdf
- ACM Computing Surveys, Arabic OCR survey, 2025. https://dl.acm.org/doi/10.1145/3768150

**Bilingual public-service background**

- Digital Government Authority, Digital Government Policies. https://dga.gov.sa/en/regulatory-documents/Digital-government-policies
- DGA policies PDF, bilingual content clause as public background. https://dga.gov.sa/sites/default/files/2024-03/Digital%20Government%20Policies%20-%20V2.0.pdf

**Retrieval and untrusted documents, neighboring topics**

- Lewis et al., RAG, 2020. https://arxiv.org/abs/2005.11401
- OWASP Top 10 for LLM Applications. https://genai.owasp.org/
- UK NCSC, prompt injection is not SQL injection. https://www.ncsc.gov.uk/blog-post/prompt-injection-is-not-sql-injection

**Course anchors**

- [Glossary](glossary.md): extraction, retrieval, in force, zone, system of record.
- [T08](T08-http-api-contracts.md), [T23](T23-annotation-labels.md), [T32](T32-rag.md), [T33](T33-permission-aware-retrieval.md).

## 16. Instructor slide spine

Lean slides. One idea each. The topic remains the after-class reference.

1. **Title.** Documents, scans, and bilingual content. Decision: name the object, the job, the copy, and the limit.
2. **Four capture types.** Born-digital PDF, scan, photograph, fax. Filename and media type are claims.
3. **PDF is a container.** Image pages, text layers, hybrid packets. Visual success leaves text success unproven.
4. **Four jobs.** Extraction, retrieval, lookup, photo read. One transcript cannot own all four.
5. **Copies.** Source image, text layer, transcript, search copy, issued text, translation. Label every copy.
6. **Tables.** Headers bind cells. Flattening detaches amounts. Fax tables need reconstruction.
7. **Bilingual split.** Search a named normalized copy. Cite issued text. Keep language of issue.
8. **Vision limits.** Dots, glare, fax resolution, mixed direction, completed forms, weak calibration.
9. **Harborline packets.** Photograph with glare goes to review. Drawer photo stays a packet image. Catalog stays a lookup.
10. **Zone and trust.** Images and transcripts are copies. Recovered text is data. Public OCR is processing.
11. **Review band.** Unreadable required fields wait. Slice scores by capture type and language.
12. **Artifact.** Intake note plus reviewed sample sheet. A later reader can process one packet.
13. **Course lookup.** Week 3 Day 01 and Day 03. Labs keep the client files.
14. **Refuse.** Public vision hop, unlabeled transcript as citation, auto-accept of unreadable faxes.
