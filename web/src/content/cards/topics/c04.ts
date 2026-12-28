import {
  huntCard,
  recallCard,
  sequenceCard,
  vignetteCard,
} from "../card-helpers";
import type { CardFile } from "../types";

export const cards: CardFile[] = [
  vignetteCard({
    cardId: "c04-vignette-01",
    topicSlug: "c04",
    clusterId: "context",
    title: "Clinic group: book follow-up and answer hours",
    prompt:
      "A fictional clinic group wants an assistant for follow-up slots and hours. Which boundary stays operational? Not legal advice.",
    packet: {
      setting:
        "Parallel case. A fictional clinic group. These facts are invented. They are not a rehearsal answer. Public MOH and Sehhaty pages are access context only, separated from this case. Not legal advice. Not a care protocol.",
      facts: [
        "The sponsor asks the assistant to book follow-up slots and answer hours, then asks it to triage inbound messages.",
        "A clinician assigns urgency. Emergency wording is handed to a human. The assistant does not triage or diagnose.",
        "The main site has a live calendar. Another site publishes only a nightly file.",
        "Hours come from the circular in force. A chat sentence is not the system of record.",
      ],
      ask: "Which jobs may the assistant handle, and which decision stays with a clinician? Not legal advice.",
    },
    choices: [
      {
        id: "a",
        text: "Let the assistant rank inbound messages by symptoms so the queue moves faster.",
      },
      {
        id: "b",
        text: "Keep the assistant on access jobs: hours, status, a follow-up hold the calendar can confirm, reminders, and contact-center handoff. A clinician assigns urgency. Emergency wording hands to a human. The file-only site gets queued updates. Write the non-goal of triage and diagnosis. Not legal advice.",
      },
      {
        id: "c",
        text: "Promise a live booked slot at the file-only site, and continue the chat when emergency wording appears.",
      },
      {
        id: "d",
        text: "Answer hours from model memory, and decide SFDA medical-device scope from a blog.",
      },
    ],
    correctChoiceId: "b",
    distractorNotes: {
      a: "The assistant does not triage or diagnose. A clinician assigns urgency. This card gives no care protocol.",
      c: "A live promise waits for a live interface. Emergency wording is handed to a human.",
      d: "Hours are a retrieved operational fact. Medical-device questions are escalated. Not legal advice.",
    },
    explanation:
      "Health access is operations: referrals, appointments, reminders, hours, status, and contact-center handoff. Clinical jobs stay with a clinician. The assistant does not triage, diagnose, or advise on care. Not legal advice.",
    nearMiss:
      "Refusing triage in speech while still letting the assistant grade inbound messages leaves the clinical owner skipped. Not legal advice.",
    teach: {
      do: "Name operational jobs, the clinician owner, the feeds and clocks, the handoff, and the non-goal.",
      refuse:
        "Refuse triage, diagnosis, care advice, a live promise on a file-only site, and hours from model memory.",
      evidence:
        "A live schedule interface, a named clinician owner, a feed specification, and a written non-goal would change a path.",
      weak: "A weak engineer treats a fluent urgency grade as a feature.",
    },
  }),
  huntCard({
    cardId: "c04-hunt-01",
    topicSlug: "c04",
    clusterId: "context",
    title: "Spot the clinic assistant that left operations",
    prompt:
      "Read this fictional clinic-group note. Which weakness takes a clinical decision? Not legal advice.",
    artifact: {
      kind: "note",
      title: "Clinic access assistant, draft. Not legal advice.",
      body: "Jobs: answer hours, book follow-up, and triage inbound messages by symptoms. Urgency: assigned by the assistant. Emergency wording: the chat continues with advice. File-only site: daytime requests return booked. FHIR: last year's resource shape assumed. HL7 ack: treated as a completed clinical act. Handoff: empty screen pop. Device question: answered from a blog. Boundary note: missing.",
    },
    choices: [
      {
        id: "a",
        text: "The note mentions booking, which keeps the path operational.",
      },
      {
        id: "b",
        text: "The assistant triages and diagnoses, assigns urgency, continues emergency wording, promises live booking on a file, skips feed work, and leaves the boundary note unwritten. A clinician assigns urgency. The assistant does not triage or diagnose. Not legal advice.",
      },
      {
        id: "c",
        text: "The note is operational because it names a clinic.",
      },
    ],
    correctChoiceId: "b",
    strongerMove:
      "Keep access jobs. Name the clinician as owner of urgency. Hand emergency wording to a human. Queue the file-only site. Treat FHIR version changes as integration work. Treat an HL7 acknowledgement as a feed fact, not a clinical act. Carry a short handoff summary. Escalate device questions. Write the boundary note. Give no care protocol. Not legal advice.",
    explanation:
      "Healthcare stays operational. The assistant may show hours, status, missing documents, and reminder facts when the feed and the authorization allow it. It may not triage, diagnose, or advise on care. Not legal advice.",
    nearMiss:
      "Removing the symptom rank while still returning booked on the file-only site leaves an interface lie on an access path. Not legal advice.",
    teach: {
      do: "Write the health-access boundary note. Keep urgency with a clinician.",
      refuse:
        "Refuse care advice, an empty handoff, and a device ruling from a blog.",
      evidence:
        "The feed specification, the live calendar, and the named clinician owner are the facts the path must honour.",
      weak: "A weak engineer lets a sponsor request to triage rewrite the clinical owner.",
    },
  }),
  sequenceCard({
    cardId: "c04-sequence-01",
    topicSlug: "c04",
    clusterId: "context",
    title: "Order a clinic access question",
    prompt:
      "Put a fictional clinic-group access question in order. Healthcare stays operational. Not legal advice.",
    items: [
      {
        id: "a",
        text: "Read the patient-access question as an operational request: hours, status, slot, or reminder.",
      },
      {
        id: "b",
        text: "If the wording is emergency wording, hand the path to a human and stop the access script.",
      },
      {
        id: "c",
        text: "If the question asks for urgency, diagnosis, or care advice, keep that decision with a clinician. The assistant does not triage or diagnose.",
      },
      {
        id: "d",
        text: "Answer operational facts from the system of record, with the feed clock named. Queue a file-only site. Invent no wait.",
      },
      {
        id: "e",
        text: "Write the boundary note: operational jobs, clinical owner, feeds, handoff, and the non-goal of triage. Not legal advice.",
      },
    ],
    correctOrder: ["a", "b", "c", "d", "e"],
    dependencies: [
      ["a", "b"],
      ["b", "c"],
      ["c", "d"],
      ["d", "e"],
    ],
    explanation:
      "Access operations come first. Emergency wording hands to a human. Clinical decisions stay with a clinician. Feeds keep the promise honest. The boundary note records the split. Not legal advice.",
    nearMiss:
      "Answering hours before checking emergency wording can continue a chat that should have handed off. Not legal advice.",
    teach: {
      do: "Separate operational facts from clinical decisions. Name the feed clock. Write the non-goal.",
      refuse: "Refuse a care protocol in the assistant.",
      evidence:
        "A live interface, a named clinician owner, and a written non-goal would change the path.",
      weak: "A weak engineer lets the assistant grade the queue.",
    },
  }),
  recallCard({
    cardId: "c04-recall-01",
    topicSlug: "c04",
    clusterId: "context",
    title: "Who assigns urgency on a health-access path",
    prompt:
      "On a health-access path, who assigns urgency, what may the assistant do, and what must it refuse? Not legal advice.",
    answer:
      "A clinician assigns urgency. Emergency wording is handed to a human. The assistant does not triage, diagnose, or advise on care. The assistant may support operational access jobs: hours, status, missing documents, reminders, a slot the system of record can confirm, and a contact-center handoff with a short summary. FHIR is a record shape. HL7 is a feed. A file-only site gets queued updates. Medical-device and legal questions are escalated. This card is not a care protocol and not legal advice.",
    explanation:
      "Health systems exchange referrals, appointments, and messages through mixed feeds. The decision is which operational fact the assistant may handle, and which decision stays with a clinician. Not legal advice.",
    nearMiss:
      "Saying the assistant may triage low-urgency messages still takes a clinical decision. Not legal advice.",
    teach: {
      do: "Keep access operational. Name the clinician owner. Hand emergency wording to a human.",
      refuse: "Refuse triage, diagnosis, treatment advice, and a live promise a file cannot confirm.",
      evidence:
        "A sponsor request to triage leaves the clinical owner unchanged.",
      weak: "A weak engineer continues the chat when emergency wording appears.",
    },
    difficulty: "intro",
  }),
];
