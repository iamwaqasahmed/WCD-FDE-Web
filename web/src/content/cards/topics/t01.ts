import { gateCard, huntCard, sequenceCard, vignetteCard } from "../card-helpers";

export const cards = [
  vignetteCard({
    cardId: "t01-vignette-01",
    topicSlug: "t01",
    clusterId: "profession",
    title: "The director slide on arrival morning",
    prompt:
      "You have copied the director's sentence. The delivery rule on the desk still names an officer for certificate issuance. What is the professional next step for that issuance job?",
    explanation:
      "The whole sponsor sentence stays a claim, including the date and the product name. Issuing an occupancy certificate is a legal write. On this desk the delivery rule already leaves that write with a named officer. A fluent assistant may later draft or retrieve. It does not become the issuer because a slide asked for a live product. Construction waits until measurement, access, and the open gate allow it.",
    nearMiss:
      "Keeping issuance with a person after a pilot, while still promising a live assistant before construction season, still treats the slide as a plan and still leaves a legal write inside the product wish.",
    teach: {
      do: "Copy the director's sentence in her words, mark it as a claim, unpack the jobs, and leave certificate issuance with the named officer.",
      refuse:
        "Refuse to treat the slide as the charter, and refuse to let a model issue occupancy certificates.",
      evidence:
        "A held circular, in force, that names a different owner for certificate issuance would change the ownership line. A measured clock would still be required before any moved-outcome test.",
      weak: "A weak engineer sketches a chat window that assumes the product name, the date, and a model that can issue a certificate.",
    },
    difficulty: "core",
    packet: {
      setting:
        "Naseem Municipality Permit Desk, Sunday morning. Invented parallel case. The desk handles building permits, alteration permits, and occupancy certificates for three districts.",
      facts: [
        "Director Layla Haddad's slide reads: an AI permit assistant, live before construction season, that answers every applicant, books every inspection, and issues occupancy certificates.",
        "The desk delivery rule leaves occupancy-certificate issuance with a named officer.",
        "You have not yet sat with a counter clerk, read the completeness circular, or measured queue time or inspection lag.",
        "A vendor has offered a containment figure from a national municipal pilot. You have not seen the permit register.",
      ],
      ask: "What should happen to the occupancy-certificate job this morning?",
    },
    choices: [
      {
        id: "a",
        text: "Treat the slide as the charter and start a chat window that can issue certificates before construction season.",
      },
      {
        id: "b",
        text: "Ask the vendor whether the model can stamp certificates, then decide ownership after a demo on sample files.",
      },
      {
        id: "c",
        text: "Copy the sentence as a claim, unpack the jobs, and leave certificate issuance with the named officer.",
      },
      {
        id: "d",
        text: "Keep a person in the loop for a two-week pilot, and still promise a live assistant that issues certificates before construction season.",
      },
    ],
    correctChoiceId: "c",
    distractorNotes: {
      a: "The slide is a claim. A legal write stays with the named officer. A chat window on the first morning is construction before measurement.",
      b: "A vendor demo on sample files does not move a legal write. Ownership is already named on the desk rule.",
      d: "A human step during a pilot does not convert the director's date and product name into a commitment, and it does not move issuance into the assistant.",
    },
  }),
  gateCard({
    cardId: "t01-gate-01",
    topicSlug: "t01",
    clusterId: "profession",
    title: "Build the assistant this morning",
    prompt: "The room wants a visible start. Choose go, pause, or refuse for building the requested assistant today.",
    explanation:
      "Arrival work is to hear the ask, mark it as a claim, unpack the jobs, name the users, and earn the smallest useful access. A gravel road waits. You have measured neither clock. The circular in force is unread. Building a chat window now would treat a product name as the plan.",
    nearMiss:
      "Pausing only long enough to paste the director's sentence into a prompt still starts construction. The missing work is embed, measurement, and the open gate.",
    teach: {
      do: "Stop after naming the client, the claim, the jobs, the users, and the unmeasured success tests. Ask for today's access slice.",
      refuse: "Refuse to build a chat window, promise a live date, or take a five-year archive offered as a compliment.",
      evidence:
        "A held circular, a measured baseline on a named clock, and the gate the municipality's own rule names would be required before construction.",
      weak: "A weak engineer opens a model because the sponsor named a product and a season.",
    },
    difficulty: "intro",
    situation:
      "You are on the first morning at the Naseem Municipality Permit Desk. You hold the director's slide, two said figures on two different clocks, and a vendor containment figure from another site. You have not interviewed a clerk, read the completeness circular that is in force, or measured queue time. Construction season is eight weeks away. A junior colleague has already opened an editor.",
    correct: "refuse",
    criticalIfGo: true,
    why: {
      go: "Going would ship a requested product before the floor, the circular, or either clock has been seen.",
      pause:
        "A short pause that still treats the slide as the build brief leaves the operating model unused. The honest move is to refuse construction this morning.",
      refuse:
        "Refuse the first-morning build. Keep the wish marked as a claim. Embed and measure before any gravel road.",
    },
  }),
  huntCard({
    cardId: "t01-hunt-01",
    topicSlug: "t01",
    clusterId: "profession",
    title: "The junior operating-model note",
    prompt: "Read the private note. Which weakness is the decision failure a later reader should treat as unfinished FDE work?",
    explanation:
      "An operating-model note has to keep the sponsor sentence marked as a claim, leave owned decisions with their owners, and keep success as adoption, a moved outcome, and a rerunnable evaluation. This note copies the wish into a charter, lets a model grade urgency and issue a certificate, and treats a vendor figure as this desk's result. Those are operating-model failures. Missing polish on the chat layout is a later concern.",
    nearMiss:
      "Noting that the users are unnamed is a real gap. It is still smaller than treating a claim as a plan and moving a legal write and an urgency grade onto a model.",
    teach: {
      do: "Rewrite the note so the slide stays a claim, issuance and urgency stay with named people, and the three success tests stay unmeasured.",
      refuse: "Refuse a note that treats a vendor containment figure, a happy layout, or a product name as the outcome.",
      evidence:
        "A held circular, a named officer, and a measured clock would let a later reader replace claims with facts. Until then the refusals stay written.",
      weak: "A weak engineer tidies the chat mock-up and leaves the charter, the write, and the vendor figure in place.",
    },
    difficulty: "core",
    artifact: {
      kind: "note",
      title: "Naseem arrival note, draft",
      body: "Charter: ship the AI permit assistant before construction season. The model will answer applicants, book inspections, grade which files may jump the queue, and issue occupancy certificates. Success: the director liked the sample answers, and a national pilot reported high containment. Users: every district. Next: connect the five-year applicant archive so the assistant has context.",
    },
    choices: [
      {
        id: "a",
        text: "The note never names a colour palette or a greeting for the chat window, so clerks will not trust the path.",
      },
      {
        id: "b",
        text: "The note should have listed every municipal facility before any interview, because reach is the user list.",
      },
      {
        id: "c",
        text: "The note is unfinished mainly because it does not yet quote a published model benchmark.",
      },
      {
        id: "d",
        text: "The note treats the director's sentence as a charter, moves certificate issuance and urgency grading onto the model, and treats a vendor figure as this desk's success.",
      },
    ],
    correctChoiceId: "d",
    strongerMove:
      "Rewrite the page as an operating-model note: the sentence marked as a claim, jobs with owners, users named as people, three success tests left unmeasured, the five-year archive refused, and construction waiting for the circular, a clock, and the open gate.",
  }),
  sequenceCard({
    cardId: "t01-sequence-01",
    topicSlug: "t01",
    clusterId: "profession",
    title: "First-morning operating-model order",
    prompt:
      "Place these first-morning moves in the order a forward deployed engineer should take them at the Naseem permit desk.",
    explanation:
      "Hear the ask in the sponsor's words and mark it as a claim. Unpack the jobs and leave owned decisions with their owners. Name the users as people and draft the three success tests as unmeasured. Then stop. Construction, a highway, and a live date wait for embed, a held circular, a measured clock, and the open gate.",
    nearMiss:
      "Unpacking jobs before the sentence is copied and marked as a claim lets a paraphrase become the charter. Drafting success tests after a build starts lets a demo score stand in for a baseline.",
    teach: {
      do: "Copy and mark the claim, unpack jobs with owners, name users and unmeasured tests, then stop at the open gate.",
      refuse: "Refuse to design the assistant, accept the full archive, or write a live date before those arrival moves.",
      evidence:
        "A later held file can reopen a job owner or a clock. It does not reverse the duty to mark the first sentence as a claim.",
      weak: "A weak engineer starts with a prototype and writes the operating-model note afterwards to match the demo.",
    },
    difficulty: "intro",
    items: [
      { id: "claim", text: "Copy the director's sentence in her words, including the date and the product name, and mark the whole sentence as a claim." },
      { id: "jobs", text: "Unpack the sentence into jobs, and leave occupancy-certificate issuance and file urgency with the named owners." },
      { id: "tests", text: "Name the users as people, and draft adoption, a moved outcome, and a rerunnable evaluation as unmeasured tests." },
      { id: "stop", text: "Stop at the open gate. Ask for today's access slice. Leave construction until a circular, a clock, and the gate allow it." },
    ],
    correctOrder: ["claim", "jobs", "tests", "stop"],
    dependencies: [
      ["claim", "jobs"],
      ["jobs", "tests"],
      ["tests", "stop"],
    ],
  }),
];
