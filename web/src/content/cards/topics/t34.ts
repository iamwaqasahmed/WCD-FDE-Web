import { gateCard, huntCard, recallCard, sequenceCard } from "../card-helpers";

export const cards = [
  recallCard({
    cardId: "t34-recall-01",
    topicSlug: "t34",
    clusterId: "ai",
    title: "What may be served after adaptation",
    prompt:
      "When may leftover form justify an adapter, and which artifact may the serving path load?",
    explanation:
      "Facts that change stay retrievable. Form failures that remain after a scored prompt baseline may justify an adapter inside quota, price, and residency. The register is the system of record. Serving loads only an approved hash. An alias, a slide, or an unapproved notebook file is not that row.",
    nearMiss:
      "A one-line gain that spends quota, price, and a new serving object is not a ship. The adapter still has to beat the prompt baseline on the same held-out slice.",
    teach: {
      do: "Score the prompt baseline, name leftover form, fit only inside the gates, register the artifact, and serve only an approved hash.",
      refuse: "Refuse a fine-tune offered as a store of hours, catalogs, or live status. Refuse serving the latest notebook.",
      evidence: "A repaired prompt that later clears the form gate, a closed residency path, or a quota miss changes the call.",
      weak: "A weak engineer trains on the client's letters to teach the catalog, serves the last checkpoint from a laptop, and never writes the hash.",
    },
    difficulty: "core",
    answer:
      "Consider an adapter only for leftover form or behavior after a repaired prompt baseline, and only inside quota, price, and residency. Serve only a hash the model register has approved. Keep changing facts on retrieval and tools. Keep the prompt baseline as the rival.",
  }),
  gateCard({
    cardId: "t34-gate-01",
    topicSlug: "t34",
    clusterId: "ai",
    title: "Public fine-tune of identifying letters",
    prompt: "May Qamar send sample letters to a public fine-tune?",
    explanation:
      "Training text is a copy with residency and memorization risk. A public fine-tune of private data is closed when residency forbids it. A vendor score on a public benchmark is a claim about that benchmark. Qamar's gate is the house-form slice on the local base.",
    nearMiss:
      "A higher public-benchmark score does not open a closed residency path. Pausing to compare scores still leaves identifying text on a public training path.",
    teach: {
      do: "Keep identifying letters in the allowed zone. Train only on a scanned set the ruling allows. Register the local artifact if it beats the baseline.",
      refuse: "Refuse a public fine-tune of private or identifying samples when residency keeps that text in the private zone.",
      evidence: "A signed ruling that opens an external training path, or a classification that makes the catalog lines identifying, would change the call.",
      weak: "A weak engineer accepts the vendor region because the quoted score is higher and the notebook is convenient.",
    },
    difficulty: "core",
    situation:
      "Qamar Foundry's sample letters contain supplier identifiers. The residency ruling keeps identifying text in the private zone. A vendor offers to fine-tune those letters in a public region and quotes a higher public-benchmark score.",
    correct: "refuse",
    criticalIfGo: true,
    why: {
      go: "Sending identifying letters to a public fine-tune copies them out of the allowed zone.",
      pause: "The ruling already closes the public path. Waiting for the vendor score does not change residency.",
      refuse: "The public fine-tune is closed. Any fit stays on the local path the quota and the register can hold.",
    },
  }),
  huntCard({
    cardId: "t34-hunt-01",
    topicSlug: "t34",
    clusterId: "ai",
    title: "Contractor loads an unevaluated checkpoint",
    prompt: "Which weak move does this Qamar serving note make?",
    explanation:
      "Serving reads the register. It does not read a notebook path. A contractor file named lora-final-v3 is not an approved hash. Evaluation is not serving. Rollback serves the previous approved hash, not the last file on disk. Hours stay on retrieval when a circular changes.",
    nearMiss:
      "Trying the checkpoint tonight still serves an unapproved artifact. The desk continues on the approved hash until a new row is approved.",
    teach: {
      do: "Load only the approved hash. Let the probe report that hash. Roll back to the named previous approved hash.",
      refuse: "Refuse an unregistered checkpoint, an alias that silently moved, and a retrain when a circular changed.",
      evidence: "A probe that reports a notebook hash, or a circular that changes East-mill hours, changes the operate step.",
      weak: "A weak engineer copies the latest checkpoint onto the serving host so the desk can try it tonight.",
    },
    difficulty: "core",
    artifact: {
      kind: "note",
      title: "Qamar night-shift serving note",
      body: "If house form looks off, load lora-final-v3 from the contractor laptop. The register still lists the prompt-only rollback hash. East-mill hours changed this morning; retrain the adapter on the new circular before the desk opens. The probe may keep showing the alias parts-lora-latest.",
    },
    choices: [
      { id: "a", text: "The note names a rollback hash, which is unnecessary once an adapter exists." },
      { id: "b", text: "The note mentions East-mill hours, which must be stored in the adapter." },
      { id: "c", text: "The note asks the night shift to read form, which only the engineer may judge." },
      {
        id: "d",
        text: "The note serves an unregistered checkpoint, retrains when a circular changed, and lets the probe hide the loaded hash.",
      },
    ],
    correctChoiceId: "d",
    strongerMove:
      "Refuse the unapproved hash, keep the approved serve, retrieve the new circular for hours, and require the probe to report the hash the process actually loaded.",
  }),
  sequenceCard({
    cardId: "t34-sequence-01",
    topicSlug: "t34",
    clusterId: "ai",
    title: "From leftover form to a registered serve",
    prompt: "Put Qamar's adaptation path in the order the gates require.",
    explanation:
      "Measure the prompt baseline first. Repair the prompt before treating leftover form as an adapter job. Fit only inside quota, price, and residency. Score the adapter on the same held-out slice. Register only after it beats the rival and a named person approves the hash. Serving then loads that hash.",
    nearMiss:
      "Fitting before the baseline, or serving before the register row is approved, skips the rival the adapter must beat.",
    teach: {
      do: "Score the prompt, name leftover form, fit inside the gates, then register and serve only the approved hash.",
      refuse: "Refuse an adapter proposed before the prompt was scored, and refuse a serve of an unapproved file.",
      evidence: "A repaired prompt that later writes the house form without an adapter keeps the baseline in place.",
      weak: "A weak engineer starts the fit because LoRA is this week's method, then serves whatever the notebook wrote.",
    },
    difficulty: "core",
    items: [
      { id: "baseline", text: "Score and, if needed, repair the prompt baseline on the named held-out slice." },
      { id: "class", text: "Name the leftover failure as form. Leave hours, stock, and catalog substitutes on retrieval and tools." },
      { id: "fit", text: "Fit a LoRA or QLoRA adapter only inside quota, price, and residency, on a scanned training set." },
      { id: "register", text: "Register the hash after it beats the baseline, and serve only that approved hash with a named rollback." },
    ],
    correctOrder: ["baseline", "class", "fit", "register"],
    dependencies: [
      ["baseline", "class"],
      ["class", "fit"],
      ["fit", "register"],
    ],
  }),
];
