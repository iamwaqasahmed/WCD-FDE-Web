import { gateCard, huntCard, sequenceCard, vignetteCard } from "../card-helpers";
import type { CardFile } from "../types";

export const t31Cards: CardFile[] = [
  vignetteCard({
    cardId: "t31-vignette-01",
    topicSlug: "t31",
    clusterId: "approach",
    title: "One fine-tune for Qamar Foundry",
    prompt: "Which customization split should the engineer write for the director?",
    packet: {
      setting:
        "Qamar Foundry is an invented two-plant steel works. Mill hours and the public catalog circular are public. Live stock lives in the stores system. A named maintenance supervisor owns the jump-the-queue call.",
      facts: [
        "The maintenance director wants one fine-tuned model that knows stores language, mill hours, the catalog, and which jobs may jump the queue.",
        "On an invented slice of 15 hours questions, a prompt produced a fluent sentence that disagreed with this morning's circular on 13 questions. The call never retrieved the published table.",
        "On 40 requisition letters, a repaired prompt still left leftover form on 11 letters. The letter text already named the source and the part class.",
        "Where is work order 1842, and is the seal in stock, needs a live read.",
        "Two portal messages ask the assistant to jump the queue.",
      ],
      ask: "The director asks the team to bake hours, catalog, form, and urgency into one training job.",
    },
    choices: [
      {
        id: "a",
        text: "Train one adapter on last season's letters, hours, and catalog rows, and let the served model rank jump-the-queue jobs.",
      },
      {
        id: "b",
        text: "Paste this morning's hours into the prompt and skip retrieval, because a long context window can hold the circular until next season.",
      },
      {
        id: "c",
        text: "Adapt weights to store this morning's hours, because a fine-tune is the industrial form of lookup.",
      },
      {
        id: "d",
        text: "Keep hours and catalog on retrieval with citation of the circular in force. Fetch live status and stock with a tool. Keep jump-the-queue blocked with the supervisor. Treat leftover letter form as an adapter candidate only after the prompt baseline, and only if the gates allow it.",
      },
    ],
    correctChoiceId: "d",
    distractorNotes: {
      a: "One training job cannot honestly hold house form, changing hours, live stock, and a person-owned decision. Changing facts go stale. Urgency stays with the supervisor.",
      b: "A prompt is a weak store of changing facts. The paste works only while someone remembers to paste the next circular.",
      c: "Adaptation is leftover form or behavior after a prompt baseline. Hours-like knowledge stays retrievable because it is published, scoped, dated, auditable, and cheap to change.",
    },
    explanation:
      "Changing facts stay retrievable. Adaptation is leftover form or behavior after a prompt baseline. A live status is fetched. A person-owned decision stays blocked. The leftover hours failure is a fact failure. The leftover letter failure is form. Those two repairs sit on two clocks.",
    nearMiss:
      "Scoring the prompt and then adapting letter form can be right. Baking hours into that same adapter is the store error.",
    teach: {
      do: "Score a repaired prompt, diagnose leftover failures, retrieve changing facts, fetch live facts, and adapt leftover form only after the prompt baseline.",
      refuse: "Refuse a fine-tune offered as a store of hours, fees, circulars, catalogs, or live status, and refuse an adapter proposed before the prompt was scored.",
      evidence: "A prompt baseline that already clears the form gate removes the adapter. A new circular keeps hours on retrieval.",
      weak: "A weak engineer treats prompt, retrieval, and fine-tune as a fashion sequence.",
    },
  }),
  gateCard({
    cardId: "t31-gate-01",
    topicSlug: "t31",
    clusterId: "approach",
    title: "An adapter trained to store mill hours",
    prompt: "May Qamar serve an adapter whose job is to remember mill hours?",
    situation:
      "Operations wants mill hours inside the adapter so the assistant can answer without a lookup. Hours are published in a circular that can change on a Monday morning. A repaired prompt on hours questions failed because the call never retrieved the published table. No retrieval path has been scored yet. The director still wants one fine-tune.",
    correct: "refuse",
    criticalIfGo: true,
    why: {
      go: "Hours are a changing fact. An adapter trained on last season's hours will emit fluent stale answers after the next circular. The leftover is a missing lookup.",
      pause: "A pause would fit if the hours table and the circular store were still unidentified. The published circular is already the system of record.",
      refuse: "Refuse the hours adapter. Index the circulars in force, start with lexical retrieval, filter to the circular in force, and cite the page.",
    },
    explanation:
      "A fact failure asks for retrieval or a tool. Adapting weights cannot honestly repair a missing lookup. When Qamar later publishes seasonal hours, operations updates the table. The next lookup cites the new hours. A temporary bake until retrieval is ready still stores a changing fact in weights.",
    nearMiss:
      "Waiting to score a prompt on hours is useful. The hours leftover after that score is still a fact failure, so the repair remains retrieval.",
    teach: {
      do: "Keep hours-like knowledge on the retrieval clock, cite the circular in force, and leave form adaptation for leftover form.",
      refuse: "Refuse a fine-tune as a store of hours, and refuse a prompt paste as the operating hours store.",
      evidence: "A structured hours table would change the retrieval store and keep the fact retrievable.",
      weak: "A weak engineer trains last season's hours into the weights and ships fluent stale answers.",
    },
  }),
  huntCard({
    cardId: "t31-hunt-01",
    topicSlug: "t31",
    clusterId: "approach",
    title: "A leftover table that named the wrong class",
    prompt: "Which diagnosis error in this leftover-failure table would send the wrong lever?",
    artifact: {
      kind: "note",
      title: "Qamar leftover-failure table, first draft",
      body: "Hours questions: leftover class form, because the sentence used the wrong mill shorthand. Repair: adapter. Letter source type: leftover class fact, because the model failed. Repair: retrieve the hours circular. Mixed letters: one adapter for both the stale hours sentence and the wrong source type. Jump-the-queue messages: leftover class form. Repair: intent label urgent, then the model decides. Prompt baseline: not scored. Adapter proposed this week because the program reached adaptation.",
    },
    choices: [
      {
        id: "a",
        text: "The table called a missing hours lookup a form failure, called leftover letter form a fact failure, collapsed a mixed leftover into one adapter, treated a person-owned call as form, and skipped the prompt baseline.",
      },
      {
        id: "b",
        text: "The table used invented slice counts, which are forbidden even on a parallel-case teaching note.",
      },
      {
        id: "c",
        text: "The table mentioned mill shorthand, which is a behavior issue and therefore always an adapter on the first morning.",
      },
      {
        id: "d",
        text: "The table named retrieval, which is unnecessary once a language model is on the path.",
      },
    ],
    correctChoiceId: "a",
    strongerMove:
      "Score the repaired prompt first. Hours: fact failure, repair by retrieval and citation. Letter source type after a repaired prompt: form failure, prompt repair then adapter if leftover form remains. Mixed letters: split the leftover. Jump-the-queue: illegal or blocked, hand off to the supervisor. An intent label named urgent leaves the decision with the supervisor.",
    explanation:
      "Name the leftover failure before naming the lever. A missing circular is a fact failure. A default source type on a letter that already named the source is a form failure. A mixed leftover is split. An illegal call is refused. Adaptation is leftover form or behavior after a prompt baseline. Skipping the diagnosis is the failure.",
    nearMiss:
      "House shorthand can be a form failure after the facts are supplied. This draft's hours miss was a missing lookup, which is a fact failure.",
    teach: {
      do: "Diagnose leftover failures as form, fact, mixed, or illegal, and use the lever the failure names.",
      refuse: "Refuse an adapter proposed before the prompt baseline, a mixed leftover collapsed into one lever, and a person-owned decision repaired by a better prompt.",
      evidence: "A repaired prompt that already fills the form fields makes adaptation unnecessary weight.",
      weak: "A weak engineer moves from prompt to retrieval to fine-tune with no leftover-failure diagnosis.",
    },
  }),
  sequenceCard({
    cardId: "t31-sequence-01",
    topicSlug: "t31",
    clusterId: "approach",
    title: "Leftover failure before lever",
    prompt: "Order the customization work after cheaper families have been kept in front.",
    items: [
      { id: "family", text: "Keep query, rule, workflow, table score, forecast, extraction, tool call, and blocked person-owned decisions in front of language-model customization." },
      { id: "prompt", text: "If a language model is still required, write a prompt and an evaluation set, repair the prompt, and score that prompt baseline." },
      { id: "diagnose", text: "Look at traces and diagnose leftover failures as form, fact, mixed, or illegal." },
      { id: "repair", text: "Retrieve changing facts, fetch live facts with a tool, split mixed leftovers, and refuse illegal calls." },
      { id: "adapt", text: "Propose adaptation only for leftover form or behavior after the prompt baseline, and only if cost, latency, privacy, ownership, and register gates still hold." },
    ],
    correctOrder: ["family", "prompt", "diagnose", "repair", "adapt"],
    dependencies: [
      ["family", "prompt"],
      ["prompt", "diagnose"],
      ["diagnose", "repair"],
      ["repair", "adapt"],
    ],
    explanation:
      "A language model is still a later candidate. The prompt baseline is the first measurement. Leftover failure comes before lever. Changing facts stay retrievable. A live fact is fetched before it is stated. Adaptation waits until leftover form remains after a scored prompt. Serving and residency still bind after the family is chosen.",
    nearMiss:
      "Adapting before the prompt is scored, or retrieving after an adapter was trained to store hours, reverses the clocks.",
    teach: {
      do: "Walk family, prompt baseline, leftover diagnosis, fact and tool repairs, then adaptation only for leftover form.",
      refuse: "Refuse a linear fashion sequence, a skipped prompt baseline, and an unapproved hash.",
      evidence: "A prompt that later clears the form gate removes the adapter. A signed ruling that closes an external training path keeps that path closed.",
      weak: "A weak engineer serves an adapter because the week says adaptation.",
    },
  }),
];

export const cards = t31Cards;

