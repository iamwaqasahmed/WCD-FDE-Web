import type { FactTableData } from "./table";

const columns = [
  { key: "id", label: "Release" },
  { key: "date", label: "Case date" },
  { key: "arrives", label: "What arrives" },
  { key: "loses", label: "What a prior design loses" },
  { key: "prepares", label: "Interview that prepares it" },
];

export const weekMornings: { id: string; title: string; intent: string; table: FactTableData }[] = [
  {
    id: "week-1",
    title: "Week 1 — build the proof",
    intent: "The team meets the client, picks an approach per problem, and proves intake and self-service on a prompted local model.",
    table: {
      caption: "Week 1 releases",
      columns,
      rows: [
        { id: "rel-w1d1", date: "10 Jan 2027", arrives: "Kickoff pack, persona index, watermarked dev credentials, access-request form, assistant-use rule", loses: "A repo that pasted patient data into a prompt or a ticket", prepares: "None" },
        { id: "rel-w1d2", date: "11 Jan 2027", arrives: "Opportunity extracts and small samples for did-not-attend, intent, letters, and monthly demand", loses: "An approach memo that picks one technique for every problem", prepares: "access-mgr, bi-lead, on where the numbers come from" },
        { id: "rel-w1d3", date: "12 Jan 2027", arrives: "Event stream on the dev topics, the SLA policy, and the business calendar", loses: "A workflow that counts Friday as a working day, or books Ain in real time", prepares: "ea, on which systems emit events" },
        { id: "rel-w1d4", date: "13 Jan 2027", arrives: "Medical-director approval rules, agent scenarios, and the cluster tool server", loses: "An agent that returns a referral or books a slot with no human", prepares: "med-dir, coord-lead" },
        { id: "rel-w1d5", date: "14 Jan 2027", arrives: "Steering questions steer-w1", loses: "A brief that ranks p-triage first", prepares: "cdo on the deadline, dpo on the draft ruling" },
      ],
    },
  },
  {
    id: "week-2",
    title: "Week 2 — put it in the cluster",
    intent: "Sign-in, feeds, tests, a private-cloud deploy, and a change request that brings Ain in as a file.",
    table: {
      caption: "Week 2 releases",
      columns,
      rows: [
        { id: "rel-w2d1", date: "17 Jan 2027", arrives: "FHIR v2 notice for his-wadi, patient and staff sign-in, levels of assurance", loses: "A client pinned to FHIR v1 field names", prepares: "ea" },
        { id: "rel-w2d2", date: "18 Jan 2027", arrives: "eref webhooks, the WhatsApp channel, and HL7 v2 feeds through int-engine", loses: "Poll-only referral intake, or SMS-only notifications", prepares: "ea, access-mgr" },
        { id: "rel-w2d3", date: "19 Jan 2027", arrives: "A behavior change on the SMS receipt delay, accessibility clauses, and usability scripts", loses: "Tests that accept the old receipt timing, or a screen the scripts cannot finish", prepares: "patient-rep" },
        { id: "rel-w2d4", date: "20 Jan 2027", arrives: "Deploy policy, environment credentials, and an inference-endpoint quota", loses: "A container running as root, or patient data in the deploy logs", prepares: "ciso" },
        { id: "rel-w2d5", date: "21 Jan 2027", arrives: "Change request cr-ain: include Ain, file-only scheduling", loses: "A design that assumes every hospital has a slot API", prepares: "ea, on sched-ain" },
      ],
    },
  },
  {
    id: "week-3",
    title: "Week 3 — make it right",
    intent: "Full history, labels, a private-cloud adapter, versioned retrieval, and an evaluation gate.",
    table: {
      caption: "Week 3 releases",
      columns,
      rows: [
        { id: "rel-w3d1", date: "24 Jan 2027", arrives: "Approved data request for the full history, an adjudicated slice, annotation guideline ann-v2, and a label budget", loses: "Labels built only on ann-v1, or identity tuned on the sample", prepares: "dpo on the data request, coord-lead on label noise" },
        { id: "rel-w3d2", date: "25 Jan 2027", arrives: "The DPO ruling, signed: patient data off ext-large, training on the private cloud. GPU quota. Approved hashes in reg-models.", loses: "A cloud fine-tune, or an unregistered base model", prepares: "dpo, finance" },
        { id: "rel-w3d3", date: "26 Jan 2027", arrives: "Criteria v4 in force for endocrinology, ophthalmology, and cardiology. An unauthorized Ramadan circular appears in the document store.", loses: "In-flight referrals restarted on v4, or a citation of the unauthorized circular", prepares: "phc-lead, coord-lead, on the v4 draft" },
        { id: "rel-w3d4", date: "27 Jan 2027", arrives: "Hidden-test protocol, a judge-calibration subset, the campaign announcement, and experiment ab-status", loses: "A benchmark with no slices, or a forecast that ignores the campaign", prepares: "cdo, on upcoming campaigns" },
        { id: "rel-w3d5", date: "28 Jan 2027", arrives: "Steering questions steer-w3, including the rehearsal client brief", loses: "A requirements list that restates the sponsor sentence", prepares: "Workshop ws-access" },
      ],
    },
  },
  {
    id: "week-4",
    title: "Week 4 — run it for real",
    intent: "Attacks, an incident, a surge, a failover drill, and the handoff to contact center, warehouse, and leave.",
    table: {
      caption: "Week 4 releases",
      columns,
      rows: [
        { id: "rel-w4d1", date: "31 Jan 2027", arrives: "Attack window, a patient-data-in-logs notice that starts a 72-hour clock, the go-live checklist, and the first data-subject requests", loses: "A guardrail suite that only tests a direct instruction", prepares: "ciso, on the log defect and the checklist" },
        { id: "rel-w4d2", date: "1 Feb 2027", arrives: "Incident replay, the Ramadan-hours circular on document.changed, and shadow-extract", loses: "A cache of old hours, or a dashboard that cannot reconstruct the incident", prepares: "ciso, patient-rep" },
        { id: "rel-w4d3", date: "2 Feb 2027", arrives: "Surge forecast, an external-token price change, and load-batch of 12,000 referrals", loses: "A cost plan at yesterday's price, or chat and batch on one unreplicated quota", prepares: "finance, bi-lead" },
        { id: "rel-w4d4", date: "3 Feb 2027", arrives: "site-a failover drill, and an insure outage", loses: "A single replica, or a booking path with no circuit breaker", prepares: "ea, on site-b" },
        { id: "rel-w4d5", date: "4 Feb 2027", arrives: "Requests to connect the contact center, the warehouse feed, and HR. Steering questions steer-w4.", loses: "Cancellations that ignore consultant leave, or a handoff with no summary", prepares: "access-mgr, and the HR owner via ea" },
      ],
    },
  },
];
