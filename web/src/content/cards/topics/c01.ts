import { gateCard, huntCard, recallCard, vignetteCard } from "../card-helpers";
import type { CardFile } from "../types";

export const cards: CardFile[] = [
  vignetteCard({
    cardId: "c01-vignette-01",
    topicSlug: "c01",
    clusterId: "context",
    title: "Municipal desk: background versus the local rule",
    prompt:
      "A fictional municipal desk opens with a national-program sentence. Which reading keeps public background separate from today's rule? Not legal advice.",
    packet: {
      setting:
        "Parallel case. A fictional municipal desk serves Arabic and English applicants. These facts are invented. They are not a real city. Public Vision 2030 and Digital Government Authority pages are background only, and they are not this desk's procedure. Not legal advice.",
      facts: [
        "The director opens with a Vision 2030 sentence about digital government.",
        "The local job is permit status and completeness. The users are applicants, clerks, and coordinators.",
        "The in-force procedure is the municipal completeness circular. The service card says status is offered in Arabic and English.",
        "Ramadan hours on the card differ from the ordinary week. A legal question about sharing applicant files with a vendor is still open.",
      ],
      ask: "What should the FDE treat as background, and what should govern today's work? Not legal advice.",
    },
    choices: [
      {
        id: "a",
        text: "Paste the Vision 2030 slogan into the requirements, design English-only labels, and answer the vendor-sharing question from a blog.",
      },
      {
        id: "b",
        text: "Record the national-program sentence as background. Ask for the local job, the users, and the circular in force. Design short bilingual status. Name the Ramadan calendar. Escalate the vendor-sharing question. Not legal advice.",
      },
      {
        id: "c",
        text: "Treat a convenience translation as the issued circular, and freeze last year's holiday hours from memory.",
      },
      {
        id: "d",
        text: "Treat a real ministry as this fictional desk, and treat course law as real law.",
      },
    ],
    correctChoiceId: "b",
    distractorNotes: {
      a: "A national slogan is not a specification. English-only service fails a bilingual desk. A blog is not counsel. Not legal advice.",
      c: "Issued Arabic text prevails when a translation is a convenience copy, unless the client's rule says otherwise. Figures change. Confirm current official pages.",
      d: "Real institutions stay background. The rehearsal client is fictional. Keep those worlds separate.",
    },
    explanation:
      "Public program pages can suggest questions. They do not write the local requirement. The client's circular, procedure, service card, or calendar whose status, dates, and site make it the rule today governs the engagement. Legal questions go to counsel. Not legal advice.",
    nearMiss:
      "Recording the slogan as background while still designing English-only status leaves the users the service card named. Not legal advice.",
    teach: {
      do: "Write two columns: public background with page and date, and the client's in-force document with owner and date. Name languages and the working calendar.",
      refuse:
        "Refuse a national slogan as a specification, English-only service where the client requires Arabic and English, legal advice from a blog, and a frozen figure from memory.",
      evidence:
        "A current official page, a client document in force, a named language requirement, and a working calendar would change the reading.",
      weak: "A weak engineer accepts a national program name as the user list and skips the local floor.",
    },
  }),
  huntCard({
    cardId: "c01-hunt-01",
    topicSlug: "c01",
    clusterId: "context",
    title: "Spot the municipal context note that mixes columns",
    prompt:
      "Read this fictional municipal context note. Which weakness treats background as the rule? Not legal advice.",
    artifact: {
      kind: "note",
      title: "Municipal context note, draft. Not legal advice.",
      body: "Requirement: improve digital services, quoted from a national program page with no date. Languages: English labels, because a translation was faster. Calendar: generic weekend. Circular: a convenience translation used as the issued text. Legal: applicant-file sharing answered from a consultancy blog. Institutions: a real public body named as if it were this fictional desk. Official pages: a remembered service duration, not confirmed.",
    },
    choices: [
      {
        id: "a",
        text: "The note mentions a circular, which is enough.",
      },
      {
        id: "b",
        text: "The note pastes a slogan as a requirement, drops bilingual service, assumes a calendar, treats a translation as issued text, gives legal advice from a blog, mixes a real institution into the fictional case, and freezes a figure from memory. Not legal advice.",
      },
      {
        id: "c",
        text: "The note is short, and shortness replaces confirmation of official pages.",
      },
    ],
    correctChoiceId: "b",
    strongerMove:
      "Keep the program sentence in the background column, with the page and the date read. Name the completeness circular in force. Design Arabic and English status. Confirm Ramadan hours from the service card. Escalate the sharing question. Keep real institutions as background, separated from this fictional desk. Confirm current official pages. Not legal advice.",
    explanation:
      "A sentence that mixes background and rule is unfinished. Official Arabic texts prevail. This card is background for government work. It is not legal advice.",
    nearMiss:
      "Dating the program page while still filing the slogan as requirement 1 leaves the local job unnamed. Not legal advice.",
    teach: {
      do: "Separate background from the in-force rule. Confirm official pages. Escalate legal questions.",
      refuse:
        "Refuse a public page treated as the client's procedure, and refuse course law treated as real law.",
      evidence:
        "The issued circular, the service card, and the client's current calendar are the documents that govern today.",
      weak: "A weak engineer keeps background and rule in one unmarked paragraph.",
    },
  }),
  gateCard({
    cardId: "c01-gate-01",
    topicSlug: "c01",
    clusterId: "context",
    title: "Vendor-sharing question pressed in the room",
    prompt:
      "The fictional municipal room asks the FDE to rule on sharing applicant files with a vendor. Choose the gate. Not legal advice.",
    situation:
      "A sponsor wants a yes today. No written client position is in the pack. A blog offers a confident answer. Public Digital Government Authority pages are background only and do not decide this desk. Not legal advice.",
    gates: ["go", "pause", "refuse"],
    correct: "pause",
    criticalIfGo: true,
    why: {
      go: "Answering the sharing question from a blog or from memory is legal advice this card cannot give.",
      pause:
        "Stop the sharing path. Write the open legal question. Escalate to the client's counsel and privacy owner. Wait for a written position. Not legal advice.",
      refuse:
        "A permanent refusal of every vendor path overclaims. The professional act is to pause, escalate, and wait.",
    },
    explanation:
      "Legal questions are escalated. This context is background. Official texts prevail. The FDE does not improvise counsel. Not legal advice.",
    nearMiss:
      "Pausing the meeting while still giving a verbal yes in the corridor leaves the ruling invented. Not legal advice.",
    teach: {
      do: "Write the question, name the owner it was escalated to, and keep the files on the path the client has already allowed.",
      refuse: "Refuse legal advice from a blog, and refuse a frozen figure from memory.",
      evidence:
        "A written client ruling, a current official text, or a named processing place would change the stop.",
      weak: "A weak engineer closes the question in a slide to keep the sponsor comfortable.",
    },
  }),
  recallCard({
    cardId: "c01-recall-01",
    topicSlug: "c01",
    clusterId: "context",
    title: "Background versus the client's rule",
    prompt:
      "On a Saudi public-sector engagement, what is background, what is the client's rule, and why must legal questions be escalated? Not legal advice.",
    answer:
      "Vision 2030 and related public programs, Digital Government Authority public pages, and sector portals are background. They can suggest questions. They do not write the local requirement. The client's circular, procedure, service card, or other document whose status, dates, and site make it the rule today governs the work. Arabic and English service is designed where the client's service requires it. Working calendars, including Ramadan hours, are operating constraints. Official Arabic texts prevail. Legal questions go to counsel. This page is not legal advice. Confirm current official pages. Do not freeze a figure from memory.",
    explanation:
      "A government FDE works inside public programs, bilingual service expectations, and operating calendars. The decision is which public facts are background, and which in-force client documents actually govern today's work. Not legal advice.",
    nearMiss:
      "Saying Vision 2030 is the requirement because a sponsor quoted it leaves the local job, the users, and the in-force procedure unnamed. Not legal advice.",
    teach: {
      do: "Mark public pages as background. Prefer the client's in-force document. Write the context note.",
      refuse:
        "Refuse a national slogan as a specification, and refuse treating a real institution as the fictional rehearsal.",
      evidence:
        "A current official page, an in-force client document, a named language rule, and a calendar would change the reading.",
      weak: "A weak engineer treats a convenience translation as the issued text.",
    },
    difficulty: "intro",
  }),
];
