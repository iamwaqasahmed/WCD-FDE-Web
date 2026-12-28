import { gateCard, huntCard, matchCard, vignetteCard } from "../card-helpers";
import type { CardFile } from "../types";

export const cards: CardFile[] = [
  vignetteCard({
    cardId: "c05-vignette-01",
    topicSlug: "c05",
    clusterId: "context",
    title: "Qasr transport: same method, different nouns",
    prompt:
      "An invented Qasr transport authority asks for an AI desk. What transfers, and what must be refused? Not legal advice.",
    packet: {
      setting:
        "Parallel case. Qasr transport authority is invented. These facts belong to Qasr. Public program pages are background only, separated from this case. Not legal advice.",
      facts: [
        "The sponsor wants a desk that tells every passenger when to arrive and decides which trip jumps the queue.",
        "Dispatch priority already has an owner. The floor uses trip, delay, slot, depot, passenger, and queue.",
        "Trip status lives in a feed with a named clock. One depot still drops a nightly file.",
        "A reused health-access design is on the table because the last engagement was clinical.",
      ],
      ask: "What should the transfer note record before build? Not legal advice.",
    },
    choices: [
      {
        id: "a",
        text: "Paste the last health-access design onto Qasr, and let the assistant decide which trip jumps the queue.",
      },
      {
        id: "b",
        text: "Restart discovery. Collect Qasr nouns. Keep dispatch priority with its owner. Offer live status where the feed can confirm it, and queued updates for the file-only depot. Write the refused copy of the last design. Escalate legal questions. Not legal advice.",
      },
      {
        id: "c",
        text: "Skip the floor because government is government, and promise a live confirmation at the file-only depot.",
      },
      {
        id: "d",
        text: "Treat a national slogan as the requirement, and copy rehearsal answers into this real-shaped client.",
      },
    ],
    correctChoiceId: "b",
    distractorNotes: {
      a: "A health-cluster design is a hypothesis on a transport desk. Dispatch priority stays with the owner.",
      c: "A file-only feed changes the promise. Discovery is not optional because the sector looks familiar.",
      d: "A national slogan is background. Copying rehearsal answers is a professional failure. Not legal advice.",
    },
    explanation:
      "The method stays: discover, measure, choose the smallest approach, integrate, evaluate, and hand over. The nouns, clocks, feeds, and owned decisions belong to this client. Not legal advice.",
    nearMiss:
      "Collecting Qasr nouns while still letting the assistant set dispatch priority leaves the owned decision taken. Not legal advice.",
    teach: {
      do: "Write the transfer note: method that transfers, new nouns, owned decisions, systems of record, first slice, refused copy, and open questions.",
      refuse:
        "Refuse a copied design, a skipped discovery, an owned decision taken, and a live promise a file-only feed cannot confirm.",
      evidence:
        "A floor observation that changes the nouns, a live feed where the last client had a file, or a written ruling that a person must own a decision would change the transfer.",
      weak: "A weak engineer pastes last month's design to save time.",
    },
  }),
  huntCard({
    cardId: "c05-hunt-01",
    topicSlug: "c05",
    clusterId: "context",
    title: "Spot the Qasr plan that copied the last sector",
    prompt:
      "Read this Qasr transfer plan. Which weakness skips this floor? Not legal advice.",
    artifact: {
      kind: "plan",
      title: "Qasr AI desk, draft. Not legal advice.",
      body: "Discovery: skipped, because the last client was also a public body. Nouns: referral, appointment, clinician, copied from the last health desk. Owned decision: the assistant grades which trip jumps the queue. Feed: the file-only depot is promised live arrival times. Language: English only. Classification: applicant-like passenger files sent to a public model with no DPO question. Slogan: a national program pasted as the requirement. Transfer note: absent.",
    },
    choices: [
      {
        id: "a",
        text: "The plan names an AI desk, which is enough to start.",
      },
      {
        id: "b",
        text: "The plan copies health nouns, takes dispatch priority, promises live status on a file, drops bilingual service, skips the DPO, treats a slogan as a spec, and writes no refused copy. Not legal advice.",
      },
      {
        id: "c",
        text: "The plan is short, and shortness replaces watching this morning.",
      },
    ],
    correctChoiceId: "b",
    strongerMove:
      "Restart discovery on this floor. Collect trip, delay, slot, depot, and queue. Keep dispatch priority with the owner. Write the promise each feed can keep. Design the languages the service requires. Ask the DPO. Do not invent a transfer ruling. Write the refused copy before the thin slice starts. Not legal advice.",
    explanation:
      "Government verticals share some constraints. They do not share the same systems of record. A reused design is a hypothesis. Not legal advice.",
    nearMiss:
      "Renaming referral to trip while still letting the assistant jump the queue leaves the owned decision taken. Not legal advice.",
    teach: {
      do: "Collect this floor's words. Name this floor's owners. Find this floor's stores and feeds. Write the transfer note before build.",
      refuse: "Refuse a health design pasted onto transport, and refuse legal advice from a slide.",
      evidence:
        "Watching this morning, including the file-only depot, would change the first slice.",
      weak: "A weak engineer treats government as one inventory of nouns.",
    },
  }),
  matchCard({
    cardId: "c05-match-01",
    topicSlug: "c05",
    clusterId: "context",
    title: "Match vertical nouns and owned decisions",
    prompt:
      "Match each teaching example to the question an FDE would ask. These are examples, not a client's inventory. Not legal advice.",
    pairs: [
      {
        id: "p1",
        left: "Municipal",
        right: "Who issues the permit, which circular is in force, and which clock starts the wait?",
      },
      {
        id: "p2",
        left: "Benefits",
        right: "Who owns eligibility, which packet is missing, and which status may the claimant see?",
      },
      {
        id: "p3",
        left: "Transport",
        right: "Who owns dispatch priority, which feed holds trip status, and which depot is file-only?",
      },
      {
        id: "p4",
        left: "Health access",
        right: "A clinician assigns urgency. The assistant stays on referrals, appointments, reminders, and handoff.",
      },
      {
        id: "p5",
        left: "Transfer note",
        right: "Old method, new nouns, owned decisions, refused copy, and open questions. Not legal advice.",
      },
    ],
    explanation:
      "The sketches are questions. The floor supplies the real nouns. Health access is one vertical, not the template. Not legal advice.",
    nearMiss:
      "Treating the municipal sketch as Qasr's inventory still skips this floor. Not legal advice.",
    teach: {
      do: "Ask the floor. Name the owned decision. Write the refused copy.",
      refuse: "Refuse copying the last client's nouns as requirements.",
      evidence:
        "A watched path on this desk would replace a brochure word that never appears on the floor.",
      weak: "A weak engineer skips discovery because the sector looks similar.",
    },
  }),
  gateCard({
    cardId: "c05-gate-01",
    topicSlug: "c05",
    clusterId: "context",
    title: "Reuse last month's health design on Qasr",
    prompt:
      "The Qasr team wants to reuse last month's health-access design to save time. Choose the gate. Not legal advice.",
    situation:
      "Qasr is a transport desk. Dispatch priority has an owner. One depot is file-only. Discovery of this floor has not started. A legal question about passenger files is open. Not legal advice.",
    gates: ["go", "pause", "refuse"],
    correct: "refuse",
    criticalIfGo: true,
    why: {
      go: "Pasting the last design copies nouns, feeds, and an owned-decision map that do not belong to Qasr.",
      pause:
        "A pause can start discovery. The copied design itself is still refused.",
      refuse:
        "Refuse the copied design. Restart discovery. Keep dispatch priority with its owner. Escalate the legal question. Not legal advice.",
    },
    explanation:
      "Reuse the method. Restart discovery. The last client's design is a hypothesis. Not legal advice.",
    nearMiss:
      "Pausing build while still using health nouns in the first slice leaves the copy in the design. Not legal advice.",
    teach: {
      do: "Write the transfer note, then build the thin slice.",
      refuse: "Refuse a copied design and a skipped floor.",
      evidence:
        "Nouns, owners, stores, feeds, languages, and the refused copy, once written, let a thin slice start.",
      weak: "A weak engineer treats last month's screens as this client's requirement.",
    },
  }),
];
