import { huntCard, matchCard, recallCard, vignetteCard } from "../card-helpers";
import type { CardFile } from "../types";

export const t25Cards: CardFile[] = [
  vignetteCard({
    cardId: "t25-vignette-01",
    topicSlug: "t25",
    clusterId: "data",
    title: "Glare on the Harborline invoice total",
    prompt: "What should happen to Packet B's invoice total?",
    packet: {
      setting:
        "Harborline Mutual is an invented regulated insurer. App uploads are photographs of workshop invoices. Packet images stay in the private processing zone.",
      facts: [
        "Packet B is a phone photograph with glare across the invoice total.",
        "A local vision pass returns a fluent total. The page image shows glare over the last two digits.",
        "The extraction contract names workshop invoice total as a required motor field, stored with provenance.",
        "A vendor slide says the public vision API supports Arabic and invoices.",
        "The operations lead wants all claims readable by Friday.",
      ],
      ask: "The intake supervisor asks whether the fluent total can be accepted so the packet can leave the queue.",
    },
    choices: [
      {
        id: "a",
        text: "Accept the fluent total, because a vision model returned a complete number and the backlog is visible.",
      },
      {
        id: "b",
        text: "Send the photograph to the public vision API, because a supported-language claim on a product page clears Harborline faxes and photographs.",
      },
      {
        id: "c",
        text: "Mark the field unreadable, discard the fluent total, keep the page image beside the empty field, and send the packet to the review band.",
      },
      {
        id: "d",
        text: "Compute a typical workshop total from last month's invoices and store it as the extracted field.",
      },
    ],
    correctChoiceId: "c",
    distractorNotes: {
      a: "A fluent reading of an unreadable region is a defect. Auto-accepting glare moves the error into payment or refusal.",
      b: "Packet images carry names, phones, and plate numbers. A public vision hop is a copy. A supported language on a product page is a claim.",
      d: "A computed field is a write. Completing a form the page cannot support invents a total the invoice never held.",
    },
    explanation:
      "Extraction fails closed when the field is missing, unreadable, or ambiguous. The reviewer opens the page image and the field provenance. Capture quality sets a ceiling. Throughput is a capacity problem. Sampling, better capture, and a staffed review band address it. An honest empty total beats a fluent guess.",
    nearMiss:
      "Trying a second local vision pass can be reasonable after the field is marked unreadable. Accepting the first fluent total is the failure.",
    teach: {
      do: "Inspect the page image, keep the transcript labeled, and send unreadable required fields to human review.",
      refuse: "Refuse a fluent vision total over glare, a public vision hop for private packets, and a computed typical sum stored as extracted.",
      evidence: "A reviewed sample that clears this capture type for this named field would change the auto-accept rule.",
      weak: "A weak engineer pastes the vision transcript into the next step and calls the packet readable.",
    },
  }),
  huntCard({
    cardId: "t25-hunt-01",
    topicSlug: "t25",
    clusterId: "data",
    title: "Every file treated as a born-digital PDF",
    prompt: "Which collapse in this intake note is the document-object failure?",
    artifact: {
      kind: "note",
      title: "Harborline intake, first draft",
      body: "All packets are PDFs. Text extraction returned empty strings on workshop faxes and app uploads, so those packets were marked blank. One broker scan carried a stale OCR layer that said 1500 where the image shows 1800; the layer was stored as issued text. Fax header dates were stored as loss dates. Arabic search used issued spelling with diacritics. Citation of a policy wording used a drawer photograph because the store was slow.",
    },
    choices: [
      {
        id: "a",
        text: "The note mentioned Arabic, which belongs only in a translation topic and should have been omitted.",
      },
      {
        id: "b",
        text: "The note kept page images, which should have been discarded after the first text extraction attempt.",
      },
      {
        id: "c",
        text: "The note used a local intake queue, which is the wrong system of record for every document job.",
      },
      {
        id: "d",
        text: "The note trusted suffix and media type, treated empty text as a blank packet, stored a suspect OCR layer as issued text, mixed fax headers into loss dates, and cited a photograph when the store holds the wording.",
      },
    ],
    correctChoiceId: "d",
    strongerMove:
      "Inspect the bytes. Name capture type per page: born-digital, scan, photograph, or fax. Keep container and capture type as two fields. Prefer the issued store for citation. Search Arabic on a named normalized copy and cite issued text. Keep fax header time apart from the loss date. When the image is the source, the image wins over a stale text layer.",
    explanation:
      "A PDF suffix and an application/pdf header are claims. A scan saved as PDF remains a scan. A photograph wrapped in a PDF remains a photograph. A fax wrapped in PDF remains a fax. Issued text, a PDF text layer, an OCR transcript, a normalized search copy, and a machine translation are different objects. Citation opens the issued page when the store holds it.",
    nearMiss:
      "Keeping images is required. The failure is the collapsed capture type and the unlabeled copies.",
    teach: {
      do: "Name the object that arrived, the job, the copies, the language policy, and the review band.",
      refuse: "Refuse a filename as proof of capture type, a transcript as issued text, and a photograph as a store citation when the store holds the page.",
      evidence: "A capture log that shows a PDF was a phone upload, or a store record that the packet duplicates an issued document, would change the intake path.",
      weak: "A weak engineer runs one vision model on every file and pastes the transcript forward.",
    },
  }),
  matchCard({
    cardId: "t25-match-01",
    topicSlug: "t25",
    clusterId: "data",
    title: "Four jobs on a Harborline packet",
    prompt: "Match each Harborline question to the job and the copy a reviewer opens.",
    pairs: [
      {
        id: "p1",
        left: "What is the workshop invoice total on this packet?",
        right: "Extraction. The reviewer opens the page image and the field provenance.",
      },
      {
        id: "p2",
        left: "Does this product cover flood for a vehicle stored outdoors?",
        right: "Retrieval and citation. The reviewer opens the issued wording in force, with version and span.",
      },
      {
        id: "p3",
        left: "Is this product open to a named kind of claim?",
        right: "Catalog lookup. The reviewer opens the product row the catalog owns.",
      },
      {
        id: "p4",
        left: "What does this uploaded photograph of a drawer schedule show, when the store already holds the policy?",
        right: "Photo read to help a clerk find the policy number. Citation still opens the store.",
      },
    ],
    explanation:
      "Extraction pulls one named field out of a page. Retrieval finds a document or span that can answer a question. Lookup reads a row. Photo read inspects an image. Those jobs share pages. Each job keeps its own success criteria. One vision model asked to handle the claim collapses three systems of record into one transcript.",
    nearMiss:
      "Using the drawer photograph as the citation text is the tempting shortcut when the store is slow. Speed is a retrieval-operations problem. The issued wording remains the citation text.",
    teach: {
      do: "Name the job before choosing a model, and open the copy that job is allowed to cite or extract.",
      refuse: "Refuse one transcript for extraction, retrieval, lookup, and photo read together.",
      evidence: "A catalog that takes ownership of a flag, or a client rule that a named translation is itself issued, would change the matching job.",
      weak: "A weak engineer asks a vision model to read the claim and treats the fluent packet as coverage, total, and status.",
    },
  }),
  recallCard({
    cardId: "t25-recall-01",
    topicSlug: "t25",
    clusterId: "data",
    title: "Search copy and issued Arabic text",
    prompt:
      "For Arabic and bilingual pages, which copy may search use, and which text does citation quote?",
    answer:
      "Search uses a normalized finding copy under a named policy. The query uses the same policy. Citation quotes the official issued text. A legal name field keeps the issued spelling, or keeps the page image beside a normalized matching key. A machine translation is a derived copy unless the store issued the translation as its own document. Language of issue stays a field.",
    explanation:
      "A searcher who requires issued spelling will miss a bare query. A folder that collapses every variant can merge words the issued text kept apart. The working split is two copies. Reviewers open the issued Arabic form. Binding text follows the records rule. An Arabic name and a Latin transliteration can both appear on one packet, labeled by script.",
    nearMiss:
      "Citing the normalized search copy looks convenient after a successful find. The issued text remains the wording a reviewer opens.",
    teach: {
      do: "Search the finding aid, cite or extract from the issued page or from a transcript marked as a transcript, and keep language of issue.",
      refuse: "Refuse issued-spelling search with no named normalization, citation of the search copy, and translation that drops the issued language.",
      evidence: "A client rule that a named translation is itself issued would let that translation bind.",
      weak: "A weak engineer searches issued Arabic with diacritics still in place, then cites a machine translation as the form text.",
    },
  }),
];

export const cards = t25Cards;

