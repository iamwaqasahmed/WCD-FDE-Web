import { huntCard, matchCard, sequenceCard, vignetteCard } from "../card-helpers";

export const cards = [
  vignetteCard({
    cardId: "t32-vignette-01",
    topicSlug: "t32",
    clusterId: "ai",
    title: "Monday torque after a Sunday snapshot",
    prompt:
      "Naseem South asks for the cover-bolt torque on NP-4418. The index was rebuilt from Sunday's snapshot. Which retrieval decision holds?",
    explanation:
      "The store is the system of record for the rule. A snapshot without Monday's feed is yesterday's store. New work binds to the bulletin that holds the window, cites the official issued text, and looks catalog facts up as rows. A high cosine score on last year's wording is a ranking, not authority.",
    nearMiss:
      "Citing the 2025 manual because it ranked first treats similarity as the rule. The feed had already moved the torque for new work.",
    teach: {
      do: "Ingest the snapshot and the change feed, bind new work to the in-force bulletin, and cite the official issued span.",
      refuse: "Refuse a path that treats a high ranking on a superseded page as the rule, or that answers a stock question from a nearby leaflet.",
      evidence: "A feed that moves SB-2026-04 to in force, or a catalog row that says South does not stock the kit, changes the reply.",
      weak: "A weak engineer embeds Sunday's manuals once, stuffs the top chunks into a prompt, and lets the model write a torque from memory.",
    },
    difficulty: "core",
    packet: {
      setting: "Naseem Industrial Works, an invented two-site plant. The facts are invented plant facts.",
      facts: [
        "Manual M-NP-4418 generation 2025 and bulletin SB-2025-17 state 42 N·m. Bulletin SB-2026-04, issued 1 March 2026, sets 38 N·m for new work.",
        "The index was rebuilt from Sunday's snapshot and has not consumed Monday's feed.",
        "A technician at South asks, in Arabic with a bare spelling, for the cover-bolt torque on NP-4418.",
        "The spare-parts catalog says the cover kit is unstocked at South. A contractor leaflet uses similar wording.",
      ],
      ask: "What should the retrieval path do before it writes a torque?",
    },
    choices: [
      {
        id: "a",
        text: "Consume Monday's feed, bind new work to SB-2026-04, cite the official issued clause for 38 N·m, and look stock up in the catalog.",
      },
      {
        id: "b",
        text: "Return 42 N·m from the 2025 manual, because that page ranked first and last year's wording sits close to the question.",
      },
      {
        id: "c",
        text: "Ask the model to choose between the 2025 manual and the 2026 bulletin, then add a footnote that names the NP-4418 manual.",
      },
      {
        id: "d",
        text: "Answer the stock question from the contractor leaflet, because the leaflet mentions NP-4418 and sits near the torque paragraph.",
      },
    ],
    correctChoiceId: "a",
    distractorNotes: {
      b: "A top hit on superseded wording is a successful ranking. Citation still refuses that page for new work when a later bulletin holds the window.",
      c: "Prompt stuffing asks the model to pick the rule. The bound span belongs in the prompt, with identity, version, and official text.",
      d: "A catalog fact is a row lookup. Nearness to a leaflet paragraph leaves the fact in the catalog.",
    },
  }),
  huntCard({
    cardId: "t32-hunt-01",
    topicSlug: "t32",
    clusterId: "ai",
    title: "Hybrid lists fused after one filter",
    prompt: "Which weak move does this retrieval design note make?",
    explanation:
      "Keyword and vector lists live on different scales. Reciprocal rank fusion uses ranks. The same eligibility filter belongs on both lists before fusion. Filtering only the vector list lets BM25 promote a staff page. Filling a failed retrieval from model memory leaves an unauditable paragraph.",
    nearMiss:
      "Adding BM25 and cosine as if they shared a scale is also weak. The named failure in this note is the one-list filter and the memory fill.",
    teach: {
      do: "Apply the same eligibility filter to the lexical list and the vector list, fuse by rank, and abstain when nothing eligible binds.",
      refuse: "Refuse score addition, a filter on one list only, and a reply filled from model memory when retrieval fails.",
      evidence: "A log that shows a staff page surviving fusion, or an eligible bulletin that never entered the window, changes the design.",
      weak: "A weak engineer demos a fluent footnote and never shows the two lists, the filter, or the abstention.",
    },
    difficulty: "core",
    artifact: {
      kind: "note",
      title: "Naseem retrieval design, draft",
      body: "Embed the manuals. Run vector search and keep the top eight. Drop staff pages from that list. Run BM25 on the whole index and add the BM25 score to the cosine score. If the fused list is empty, ask the model to recall the torque from training. Cite the title of the highest remaining page.",
    },
    choices: [
      { id: "a", text: "The note keeps BM25 in the stack, which is unnecessary once dense vectors exist." },
      { id: "b", text: "The note names a top-eight window, which is always too small for a plant corpus." },
      {
        id: "c",
        text: "The note filters only the vector list, adds unmatched scores, and fills an empty retrieval from model memory.",
      },
      { id: "d", text: "The note cites a page title, which is stronger than citing a span." },
    ],
    correctChoiceId: "c",
    strongerMove:
      "Filter both lists, fuse by reciprocal rank, cite identity, version, and official span, and abstain when nothing eligible binds. Leave model memory unused.",
  }),
  sequenceCard({
    cardId: "t32-sequence-01",
    topicSlug: "t32",
    clusterId: "ai",
    title: "Order of a citation path",
    prompt: "Put the Naseem retrieval path in the order a later reader can apply.",
    explanation:
      "The path runs in order. Ingest the store, including status. Cut chunks that keep identifiers and filter metadata. Identify the asker and filter both search lists before fusion. Bind the version and cite a supporting official span, or abstain. Ranking before the filter spends the top-k budget on pages the asker may not see.",
    nearMiss:
      "Fusing first and filtering later can empty an eligible page, or promote a staff page that BM25 ranked highly.",
    teach: {
      do: "Ingest, chunk with metadata, filter both lists, then cite or abstain.",
      refuse: "Refuse a path that ranks the whole index and asks the model to be discreet.",
      evidence: "A selective audience filter that empties after unfiltered ranking is evidence to pre-filter.",
      weak: "A weak engineer starts with the generator and treats search as a footnote.",
    },
    difficulty: "core",
    items: [
      { id: "ingest", text: "Ingest the snapshot and the change feed, including identity, version, status, audience, site, and window." },
      { id: "chunk", text: "Cut chunks on clauses and tables, and keep identifiers and filter metadata on every chunk." },
      { id: "filter", text: "Identify the asker, filter the lexical list and the vector list, then fuse and optionally rerank the eligible prefix." },
      { id: "cite", text: "Bind the in-force version, cite a supporting official span, or abstain. Look catalog facts up as rows." },
    ],
    correctOrder: ["ingest", "chunk", "filter", "cite"],
    dependencies: [
      ["ingest", "chunk"],
      ["chunk", "filter"],
      ["filter", "cite"],
    ],
  }),
  matchCard({
    cardId: "t32-match-01",
    topicSlug: "t32",
    clusterId: "ai",
    title: "Six objects on the Naseem path",
    prompt: "Match each Naseem situation to the object that owns the decision.",
    explanation:
      "Store, catalog, index, filter, citation, and generator stay separate. The store holds the rule. The catalog holds rows. The index proposes. The filter allows. The citation binds. The generator writes from the bound span. Collapsing those objects is how a leaflet answers a stock question.",
    nearMiss:
      "Treating the index as the store leaves yesterday's snapshot speaking for today's bulletin.",
    teach: {
      do: "Name the store, the catalog, the index, the filter, the citation, and the generator, each on its own job.",
      refuse: "Refuse a design that lets ranking, memory, or a nearby paragraph own a fact another object holds.",
      evidence: "A catalog owner who says stock lives in the parts table moves that question off the retrieval path.",
      weak: "A weak engineer calls the whole path RAG and never names which object failed.",
    },
    difficulty: "core",
    pairs: [
      { id: "p1", left: "South asks whether NP-4418 is stocked", right: "Catalog row lookup, not a nearby leaflet" },
      { id: "p2", left: "Monday's feed marks SB-2025-17 superseded for new work", right: "Store status the index must consume" },
      { id: "p3", left: "A staff planning note shares the part code the technician typed", right: "Eligibility filter before the answer path" },
      { id: "p4", left: "The reply needs 38 N·m for Monday's new work", right: "Citation of SB-2026-04 official issued span" },
    ],
  }),
];
