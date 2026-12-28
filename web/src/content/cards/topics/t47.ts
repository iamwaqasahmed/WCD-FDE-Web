import { huntCard, recallCard, sequenceCard, vignetteCard } from "../card-helpers";
import type { CardFile } from "../types";

export const cards: CardFile[] = [
  vignetteCard({
    cardId: "t47-vignette-01",
    topicSlug: "t47",
    clusterId: "quality",
    title: "Naseem retrieval miss and the bundle",
    prompt: "Naseem permit citations failed on the rural Arabic slice. Traces show the in-force circular was absent from the candidates. What is the next change?",
    packet: {
      setting: "Invented parallel case: Naseem municipal permit desk. Not a real client.",
      facts: [
        "Failed traces show the in-force circular was not in the candidates. The reply cited a public leaflet.",
        "A junior engineer proposes a new system prompt, a new temperature, and a larger model in one afternoon.",
        "The staff slice still refuses the staff table.",
        "The held-out rural Arabic slice is the slice the first benchmark used.",
        "A colleague offers a new set of friendly urban questions as the second run.",
      ],
      ask: "What should the improvement plan do?",
    },
    choices: [
      {
        id: "a",
        text: "Land the prompt, the temperature, and the larger model together, then score the friendlier urban set.",
      },
      {
        id: "b",
        text: "Name the retrieval miss. Change one matching thing, such as the chunk rule. Remeasure the same rural Arabic slice. Recheck the staff slice.",
      },
      {
        id: "c",
        text: "Keep the bundle, and treat a workshop vote for the larger model as the evidence.",
      },
    ],
    correctChoiceId: "b",
    distractorNotes: {
      a: "Three edits hide which change helped. A new set cannot be compared with the first score. A retrieval miss does not start with a generation prompt.",
      c: "A workshop vote is not a value model. Evidence decides. The change has to match the named failure.",
    },
    explanation:
      "Error analysis looks at traces, names the failure, changes one thing, and remeasures the same slice. The traces show a retrieval miss. The matching change is a retrieval change. The corpus snapshot and the model hash stay unless the change is the hash. Previously passing slices are rechecked. A win claimed on a different set is not a win.",
    nearMiss:
      "Changing only the prompt, while keeping the same slice, still mismatches the name. The span never reached the generator.",
    teach: {
      do: "Look at traces. Name the failure. Change one thing that matches the name. Remeasure the same held-out slice. Record cost and the rival.",
      refuse: "A bundle of edits, a new slice for the second run, and a prompt tweak sold as the fix for a retrieval miss.",
      evidence: "A same-slice rerun that moves the named failure without breaking a previously passing slice, or a change that leaves the name unmoved.",
      weak: "\"We improved the prompt.\" Three edits. A demo of the one case that now looks better.",
    },
  }),
  huntCard({
    cardId: "t47-hunt-01",
    topicSlug: "t47",
    clusterId: "quality",
    title: "Improvement claimed on a new set",
    prompt: "Read the Naseem improvement note. Which weakness makes the claimed win unusable?",
    artifact: {
      kind: "plan",
      title: "Naseem citation repair, draft",
      body: "Rural Arabic citations failed. This afternoon we changed the system prompt, raised retrieval top-k, swapped the model, and lowered temperature. We then scored a new set of friendly urban questions. Citation looked better. We did not rerun the rural Arabic slice. We did not recheck the staff refusal slice. Cost and latency were omitted. The held-out failures were copied into the prompt as few-shot examples. The readout says we improved the AI.",
    },
    choices: [
      {
        id: "a",
        text: "Four changes landed together, the second run used a different set, the staff slice was not rechecked, and the held-out items were burned.",
      },
      {
        id: "b",
        text: "The note is weak because it named a slice. Slice names should stay out of an improvement plan.",
      },
      {
        id: "c",
        text: "The note should have changed even more settings, so the second score would move further.",
      },
    ],
    correctChoiceId: "a",
    strongerMove:
      "Keep one named change that matches the retrieval miss. Remeasure the same rural Arabic slice. Recheck staff refusal. Record cost and latency. Leave burned items in development and declare a new held-out version if the set was tuned on. Write before and after counts. Do not quote a development score as the improvement.",
    explanation:
      "Change one thing. Remeasure the same slice. A bundle produces one score and no lesson. A new set is a new measurement. Tuning on held-out failures burns the set. A citation gain that opens a staff leak is not a win. The readout names the slice, the failure, the one change, and the same-slice rerun.",
    nearMiss:
      "Keeping the same slice while still landing four edits is the near miss. The second score still cannot say which change helped.",
    teach: {
      do: "Write the matching change before the edit. Pre-register the ship rule. Keep an improvement log the next engineer can read.",
      refuse: "A different golden set sold as improvement, a burned held-out set sold as held-out, and a gate moved after the second score.",
      evidence: "Same-slice before and after counts, a regression check on previously passing slices, and a cost line beside quality.",
      weak: "Three edits in one afternoon, a friendlier second set, and a readout that says the AI improved.",
    },
  }),
  sequenceCard({
    cardId: "t47-sequence-01",
    topicSlug: "t47",
    clusterId: "quality",
    title: "Controlled improvement loop",
    prompt: "Put the Naseem improvement steps in order.",
    items: [
      { id: "look", text: "Open traces of the failed cases, and sample passed cases for latent misses." },
      { id: "name", text: "Name the failure in the taxonomy, and rank by harm, then by frequency." },
      { id: "change", text: "Change one thing that matches the named failure, and name the rollback." },
      { id: "remeasure", text: "Remeasure the same held-out slice, recheck previously passing slices, and record cost." },
    ],
    correctOrder: ["look", "name", "change", "remeasure"],
    dependencies: [
      ["look", "name"],
      ["name", "change"],
      ["change", "remeasure"],
    ],
    explanation:
      "Look before naming. Name before changing. Change one thing. Remeasure the same slice. A retrieval miss is named only after the candidates are read. Counting starts after the names stabilize.",
    nearMiss:
      "Proposing the change before the traces are opened is the near miss. A theory about the prompt can hide a retrieval miss.",
    teach: {
      do: "Read candidates, then the reply, then the store. Sequence two needed changes, each with its own remeasure.",
      refuse: "A bundle, a second run before the change is real, and a prompt change for a wait skip.",
      evidence: "A same-slice rerun, a regression check, and a named remaining failure or a written stop.",
      weak: "A workshop list of ten actions with no owner, and a demo of one improved case.",
    },
  }),
  recallCard({
    cardId: "t47-recall-01",
    topicSlug: "t47",
    clusterId: "quality",
    title: "Change one thing, remeasure the same slice",
    prompt: "Why does controlled improvement change one thing and remeasure the same slice?",
    answer:
      "If three things change, the second score cannot say which change helped. If the second run uses a new set, the second score cannot be compared with the first. The loop looks at traces, names the failure, changes one matching thing, and remeasures the same held-out slice, with the rival, the previously passing slices, cost, and latency still in view. A clinic path names access failures. A clinician assigns urgency. The assistant is not improved into a triage engine.",
    explanation:
      "The first benchmark supplies the set and the names. Error analysis uses that score to choose the next change. A fix that breaks another slice is not a win. A thin slice is reported as thin. No figure is invented.",
    nearMiss:
      "Changing one thing and then scoring a friendlier set is the near miss. The slice has to stay the same for the comparison to hold.",
    teach: {
      do: "Keep the same set, the same slice, the same rival, and the same grading method on the second run.",
      refuse: "A win claimed on a different set, and a silent bundle with attribution claimed anyway.",
      evidence: "Before and after counts on the same slice, plus a recheck of slices that had already passed.",
      weak: "A new set of friendly questions, and a readout that cannot be checked against the plan.",
    },
    difficulty: "intro",
  }),
];
