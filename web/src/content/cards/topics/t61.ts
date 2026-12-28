import { gateCard, huntCard, sequenceCard, vignetteCard } from "../card-helpers";
import type { CardFile } from "../types";

export const cards: CardFile[] = [
  vignetteCard({
    cardId: "t61-vignette-01",
    topicSlug: "t61",
    clusterId: "delivery",
    title: "Include West without a live lie",
    prompt:
      "On Friday the Naseem director asks to include West today, with live booking, before the weekend rush. What can the engagement honestly promise?",
    packet: {
      setting:
        "Parallel case. Naseem Municipality runs an invented permit desk. These facts belong to Naseem.",
      facts: [
        "The main hall publishes a live inspection calendar. District office West publishes only a nightly file of inspection slots.",
        "Each night West writes a full slot file. The last complete file is current. A file still being written must not be loaded.",
        "A starter path treated every district as if it had the main hall's calendar. A daytime West request returned booked.",
        "The director's weekend date is a claim. A green status URL says nothing about whether the West file arrived.",
      ],
      ask: "What sequence can West inclusion keep?",
    },
    choices: [
      {
        id: "a",
        text: "Say yes in the room, return booked for a daytime West request, and repair the status after the weekend.",
      },
      {
        id: "b",
        text: "Record the request. Read West's scheduler note. Keep a daytime request queued. Show pending language and invent no wait. Treat a second tap as a replay. Confirm only after overnight settlement against the last complete file. Refuse live confirmation. Tell steering what the deployment still cannot confirm.",
      },
      {
        id: "c",
        text: "Refuse any West inclusion, because a file-only site cannot join the slice at all.",
      },
      {
        id: "d",
        text: "Paint a live wrapper on the nightly file so the screen can say booked during the day.",
      },
    ],
    correctChoiceId: "b",
    distractorNotes: {
      a: "A yes the interface cannot keep is an unfinished promise. A false confirmation can send a person toward a slot the store never confirmed.",
      c: "A file-only site can still be included. Inclusion means accept, queue, settle overnight, and show pending language.",
      d: "Paint is not confirmation. A wrapper that cannot confirm still leaves a delayed fact.",
    },
    explanation:
      "Promise only what the interface can keep. Accepted, queued, held, confirmed, and refused stay distinct. Pending language may say queued. It invents no duration the file does not support.",
    nearMiss:
      "Queuing the request while still telling the applicant a guessed number of days invents a wait the file does not support.",
    teach: {
      do: "Record the request, read the interface, sequence the states, refuse the live promise, and tell steering the remainder.",
      refuse:
        "Refuse a daytime booked status on a nightly file, a guessed wait, and a green URL offered as proof of a partner confirmation.",
      evidence:
        "A live West slot call, a closed completeness rule, or a measurement that the queued path still misses the outcome would change the promise.",
      weak: "A weak engineer says yes in the room and repairs the lie later.",
    },
  }),
  gateCard({
    cardId: "t61-gate-01",
    topicSlug: "t61",
    clusterId: "delivery",
    title: "West live booking before the weekend",
    prompt:
      "The Naseem director asks to include West today with live booking. Choose the delivery gate.",
    situation:
      "West publishes only a nightly slot file. Daytime requests can be accepted as work. They cannot be confirmed as a live slot. The weekend date is loud. Identity, privacy, and the human wait are still in force. A shared admin token has been offered to save Friday.",
    gates: ["proceed", "narrow", "refuse", "stop"],
    correct: "narrow",
    criticalIfGo: true,
    why: {
      proceed:
        "Proceeding with live booking promises a confirmation West cannot give, and a bypass of a control to save a date is a refused repair.",
      narrow:
        "Narrow the inclusion: accept daytime West requests as queued work, keep pending language honest, refuse live confirmation, and write the smaller promise steering can accept.",
      refuse:
        "A bare refusal of any West inclusion drops a remainder the file can keep. The live promise is what must be refused.",
      stop: "The engagement still has access, a sponsor, and a path the file can keep. Stop is for a gate that cannot close.",
    },
    explanation:
      "Narrow when a date or a missing live interface forces a smaller slice. Write the smaller promise, the new non-goal, and the trade. Do not bypass identity, privacy, evaluation, or a human wait to decorate the date.",
    nearMiss:
      "Refusing West entirely sounds firm and still hides the queued inclusion the nightly file can keep.",
    teach: {
      do: "Name the held corner and the moved corner. Sequence the honest inclusion. Record the trade-off note.",
      refuse:
        "Refuse live confirmation on a file-only site, and refuse a shared admin token used for one Friday.",
      evidence:
        "A live West interface, an arrived dependency, or a closed gate would reopen a larger promise.",
      weak: "A weak engineer protects the date and drops quality or a control in silence.",
    },
    difficulty: "stretch",
  }),
  huntCard({
    cardId: "t61-hunt-01",
    topicSlug: "t61",
    clusterId: "delivery",
    title: "Spot the West change note that overpromises",
    prompt:
      "Read this Naseem change note. Which weakness would send a false confirmation?",
    artifact: {
      kind: "plan",
      title: "West inclusion, Friday",
      body: "Request: include West today with live booking. Action: treat West like the main hall. Status word: booked. If the nightly file is late, tell the applicant the slot will confirm in two days. A second tap creates a second row. Completeness: load the file as soon as bytes appear. Steering: the status URL is green, so West is live. Stop rule: none.",
    },
    choices: [
      {
        id: "a",
        text: "The note records a request, which is already enough.",
      },
      {
        id: "b",
        text: "The note promises live booking on a file-only site, invents a wait, collapses queued and confirmed, ignores completeness and replay, treats a green URL as partner proof, and names no stop rule.",
      },
      {
        id: "c",
        text: "The note is short, and shortness is the delivery standard.",
      },
    ],
    correctChoiceId: "b",
    strongerMove:
      "Write the interface fact. Keep daytime West requests queued. Show pending language with no invented duration. Treat a second tap as a replay. Load only the last complete file. Tell steering that live confirmation remains a non-goal. Write the stop rule: if the nightly file fails completeness twice, West inclusion pauses.",
    explanation:
      "A change sequence records the request, the interface fact, the states, the pending language, the replay rule, and what steering will be told. A screen that says confirmed when the store says queued is a delivery defect.",
    nearMiss:
      "Keeping the word queued while still guessing two days leaves pending language dishonest.",
    teach: {
      do: "Write distinct states, honest pending language, a replay rule, completeness, and what steering will hear.",
      refuse:
        "Refuse one status word for every site, a partial file loaded as current, and a green URL offered as proof of a partner file.",
      evidence:
        "West's scheduler note, the last complete file, and a completeness failure are the facts that change the sequence.",
      weak: "A weak engineer protects the weekend date and lets operators tell applicants a false confirmation.",
    },
  }),
  sequenceCard({
    cardId: "t61-sequence-01",
    topicSlug: "t61",
    clusterId: "delivery",
    title: "Sequence a West inclusion the file can keep",
    prompt:
      "Put the professional West inclusion in order, from the arriving request to what steering hears.",
    items: [
      { id: "a", text: "Record the inclusion request before anyone promises." },
      {
        id: "b",
        text: "Read West's scheduler note, including completeness and missed-file rules.",
      },
      {
        id: "c",
        text: "Keep a daytime West request queued, with pending language that invents no wait.",
      },
      {
        id: "d",
        text: "Confirm only after overnight settlement against the last complete file.",
      },
      {
        id: "e",
        text: "Refuse live confirmation, write the non-goal, and tell steering what the deployment still cannot confirm.",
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
      "The request is recorded, the interface is read, the honest states are written, confirmation waits for the file, and steering hears the remainder. A yes in the corridor skips that order.",
    nearMiss:
      "Telling steering first, then reading the interface, still lets a live promise leave the room before the constraint is known.",
    teach: {
      do: "Record, read, sequence, confirm on the partner clock, then refuse and report.",
      refuse: "Refuse a late no after a false confirmation has already gone out.",
      evidence:
        "A live slot call at West would change step d and could reopen live confirmation as a later increment.",
      weak: "A weak engineer agrees in the corridor and discovers the nightly file after applicants have been told booked.",
    },
  }),
];
