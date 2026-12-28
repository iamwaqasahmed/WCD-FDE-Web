import { gateCard, recallCard, sequenceCard, vignetteCard } from "../card-helpers";
import type { CardFile } from "../types";

export const cards: CardFile[] = [
  vignetteCard({
    cardId: "c06-vignette-01",
    topicSlug: "c06",
    clusterId: "context",
    title: "Naseem two-week discovery",
    prompt:
      "The invented Naseem municipality gives two weeks. What can be honestly finished? Not legal advice.",
    packet: {
      setting:
        "Parallel case. Naseem Municipality is invented. These facts belong to Naseem. Not legal advice.",
      facts: [
        "The sponsor wants a city-wide assistant.",
        "Days 1 and 2 find that the delay is missing documents, not the public FAQ.",
        "Access to a sample of applications is granted. Classified staff papers stay out.",
        "One site has only a nightly file. Users must finish a real status task. A caregiver path may fail on long labels.",
      ],
      ask: "What is an honest two-week outcome? Not legal advice.",
    },
    choices: [
      {
        id: "a",
        text: "Promise the city-wide assistant on day one, tour a demo, and ask steering for nothing.",
      },
      {
        id: "b",
        text: "Confirm the missing-document problem. Scope a checklist and a status read. Write the city-wide assistant as a non-goal. Show queued status for the file-only site. Validate with users on a real task. Ask steering to continue, reshape, or stop. Leave the pack. Escalate legal questions. Not legal advice.",
      },
      {
        id: "c",
        text: "Pull classified staff papers onto a laptop because the calendar is short.",
      },
      {
        id: "d",
        text: "Copy rehearsal answers, invent a sample from memory, and treat a sponsor watching a tour as validation.",
      },
    ],
    correctChoiceId: "b",
    distractorNotes: {
      a: "Two weeks is a thin slice with a decision at the end. A demo tour is not validation, and a readout asks for a decision.",
      c: "Classified or highly sensitive fields stay out unless a written ruling allows the path. Escalate. Not legal advice.",
      d: "Do not copy the rehearsal. Do not invent a sample. Users finish real tasks.",
    },
    explanation:
      "A two-week real-client project confirms the problem, limits scope, assesses access, builds a proof the client can judge, validates with users, and presents next steps. An honest outcome can also be a stop. Not legal advice.",
    nearMiss:
      "Scoping the checklist while still promising the city-wide assistant as the two-week outcome overclaims the window. Not legal advice.",
    teach: {
      do: "Discover first. Limit scope to one workflow. Assess access before promising a build. Validate with users. Recommend continue, reshape, or stop.",
      refuse:
        "Refuse building on day one, a ministry-wide scope, a demo as the only evidence, and classified data pulled without a ruling.",
      evidence:
        "A floor observation that changes the problem, missing access, missing sponsorship, a thin sample, or a user who cannot finish the journey would change the decision.",
      weak: "A weak engineer treats two weeks as a production program.",
    },
  }),
  recallCard({
    cardId: "c06-recall-01",
    topicSlug: "c06",
    clusterId: "context",
    title: "Honest two-week outcome",
    prompt:
      "What must be true before a two-week build starts, and what is an honest outcome? Not legal advice.",
    answer:
      "Discovery comes first. The operational problem is confirmed. Scope is limited to one workflow, with non-goals. Data and access are assessed before a build is promised. An honest outcome is a confirmed problem, a limited scope, a proof the client can judge, user notes, and a recommendation to continue, reshape, or stop. An honest outcome can also be a stop: no access, no sponsor, no allowed sample, or classified data the team cannot hold. A city-wide promise with no floor observation is unfinished. Invent no figure. Do not copy rehearsal answers. Escalate legal questions. Not legal advice. If the client is clinical, a clinician assigns urgency and the assistant does not triage.",
    explanation:
      "The syllabus criteria are gates: a genuine problem, an accessible sponsor, an achievable proof, sufficient sample data, and no uncontrolled classified data. If a criterion fails, write the failure. Not legal advice.",
    nearMiss:
      "Calling a laptop demo a production handover still leaves the client with a proof they cannot run. Not legal advice.",
    teach: {
      do: "Leave discovery notes, scope, access assessment, the graded proof, user notes, and the recommendation.",
      refuse: "Refuse a readout that tours the demo and asks for nothing.",
      evidence:
        "Missing access on day 3 narrows the proof or stops. The team does not invent a sample from production papers.",
      weak: "A weak engineer builds on day one.",
    },
    difficulty: "intro",
  }),
  sequenceCard({
    cardId: "c06-sequence-01",
    topicSlug: "c06",
    clusterId: "context",
    title: "Order the Naseem two-week shape",
    prompt:
      "Put the Naseem two-week project in order. Discover first. Not legal advice.",
    items: [
      {
        id: "a",
        text: "Meet stakeholders and the floor. Collect nouns. Watch the work. Request the smallest useful access.",
      },
      {
        id: "b",
        text: "Confirm the operational problem. Write scope and non-goals. Assess data, feeds, and zones.",
      },
      {
        id: "c",
        text: "Build or refine a thin proof only if an allowed sample exists. Grade state. Invent no figure.",
      },
      {
        id: "d",
        text: "Validate with users on real tasks, including a phone or caregiver path when those users exist.",
      },
      {
        id: "e",
        text: "Ask steering to continue, reshape, or stop. Leave the pack. Say what the proof is not. Escalate legal questions. Not legal advice.",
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
      "Days 1 and 2 discover. Scope and access follow. The middle builds only if access exists. Later days validate and recommend. The demo is an appendix. Not legal advice.",
    nearMiss:
      "Building before access is granted invents a proof the files cannot support. Not legal advice.",
    teach: {
      do: "Keep the two-week shape. Stop when a gate fails. Present evidence first.",
      refuse: "Refuse a mid-project showing that claims production readiness or ministry-wide coverage.",
      evidence:
        "If users have not finished a real task, validation is unfinished and the recommendation stays reshape or stop.",
      weak: "A weak engineer scopes the whole ministry because the sponsor asked.",
    },
  }),
  gateCard({
    cardId: "c06-gate-01",
    topicSlug: "c06",
    clusterId: "context",
    title: "No allowed sample on day 3",
    prompt:
      "Naseem has not granted an allowed sample by day 3. Choose the gate. Not legal advice.",
    situation:
      "The sponsor is present. Access to applications is refused. Classified staff papers are the only files offered, with no written ruling. The calendar is short. A vendor offers a ready model trained elsewhere. Not legal advice.",
    gates: ["go", "pause", "refuse"],
    correct: "pause",
    criticalIfGo: true,
    why: {
      go: "Building on classified papers or an invented sample skips the access gate and can pull uncontrolled data onto a laptop.",
      pause:
        "Stop the build. Write the access gap. Ask for a redacted extract, a synthetic stand-in the client accepts, or a supervised read in the client's zone. Narrow or stop if the sample cannot be granted. Escalate classification. Not legal advice.",
      refuse:
        "A permanent refusal of the whole engagement may be early. The working stop is to pause the build, write the gap, and stop if the gate cannot close.",
    },
    explanation:
      "Access is a gate. No sample, no honest proof. If the sample cannot be granted, the honest outcome is a stop or a discovery-only recommendation. Not legal advice.",
    nearMiss:
      "Pausing the meeting while still copying classified papers overnight leaves the gate bypassed. Not legal advice.",
    teach: {
      do: "Assess data and access before promising a build. Write the stop if the gate cannot close.",
      refuse:
        "Refuse an invented sample, a copied rehearsal, and classified data pulled without a ruling.",
      evidence:
        "A granted allowed sample, or a written ruling, would change whether a thin proof can start.",
      weak: "A weak engineer invents a sample from memory because the calendar is short.",
    },
  }),
];
