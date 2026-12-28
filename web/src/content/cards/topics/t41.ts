import { huntCard, matchCard, recallCard, vignetteCard } from "../card-helpers";

export const cards = [
  vignetteCard({
    cardId: "t41-vignette-01",
    topicSlug: "t41",
    clusterId: "integration",
    title: "Quay cannot confirm a live slot",
    prompt:
      "Naseem steering asks for online booking at all sites this month. Harbor and Ridge have a live scheduler. Quay drops a nightly file. What may the person-facing sentence say at Quay?",
    explanation:
      "The promise is per site, not per brand. Confirmed means the system of record accepted the fact. Queued means the request is waiting for a feed, a clerk, or a later poll. Quay's online path stores the request as queued and tells the patient the Quay diary confirms after the morning file. The assistant does not invent a slot. Clinical urgency is out of scope. Emergency wording goes to a human. These notes give no care protocol.",
    nearMiss:
      "All sites live on a slide while one site still drops a file mixes the two clocks. Reconcile Quay later is not a confirmation.",
    teach: {
      do: "Sequence the change. Confirm live where the live API exists. Keep file-only sites queued. Name the clock.",
      refuse: "Refuse a live slot promised from a nightly file, and refuse a blended all-sites sentence.",
      evidence: "A published live scheduler API at Quay, and a successful confirmation write, would move Quay from queued to live.",
      weak: "A weak engineer offers live confirmation everywhere and plans to reconcile the file-only site later.",
    },
    difficulty: "core",
    packet: {
      setting: "Naseem, an invented clinic group with three sites. The facts are invented. This card gives no care protocol.",
      facts: [
        "Harbor and Ridge use a live scheduler API. A booking write returns a confirmation identifier.",
        "Quay is a newly added site. Its scheduler drops a nightly file of accepted and rejected requests, due by 06:30, with a checksum and a request identifier.",
        "Steering asks for online booking at all sites this month.",
        "A patient at Quay asks whether Thursday morning is booked.",
      ],
      ask: "What should the Quay path tell the patient?",
    },
    choices: [
      {
        id: "a",
        text: "Store the Quay request as queued, say the diary confirms after the morning file, and keep Harbor and Ridge on live confirmation.",
      },
      {
        id: "b",
        text: "Say the slot is booked, because Harbor can confirm live and the brand is one group.",
      },
      {
        id: "c",
        text: "Hide Quay from the online path until a live API exists, and tell steering every site is already live.",
      },
      {
        id: "d",
        text: "Read last night's warehouse extract and treat on-hand stock as if it were the Quay scheduler.",
      },
    ],
    correctChoiceId: "a",
    distractorNotes: {
      b: "A pilot site with a live scheduler does not speak for a second site that still drops a file.",
      c: "Queued booking at Quay is a working path. A false live confirmation is not. Hiding the site is not the honest sequence.",
      d: "A warehouse extract time is a copy clock. Booking does not read stock as the scheduler.",
    },
  }),
  huntCard({
    cardId: "t41-hunt-01",
    topicSlug: "t41",
    clusterId: "integration",
    title: "Removed field typed back into the client",
    prompt: "Which weak move does this Naseem feed note make?",
    explanation:
      "Generate clients from the current spec. A dropped field stays dropped. Do not type it back in. If the desk still needs the fact, find the current element, a different interface, or a human step. A screen that still asks for a field the current spec removed is a defect. A blank that looks like none is a silent drop.",
    nearMiss:
      "Keeping the old field for safety bypasses the generated client. The server may reject the write, or the screen may show a fact the spec no longer holds.",
    teach: {
      do: "Pin the spec version in force. Rebuild the generated client. Stop asking for the removed field. Use the current confirmation identifier.",
      refuse: "Refuse a hand-kept removed field, and refuse a FHIR or ERP version treated as a slogan.",
      evidence: "A spec that restores a field, or a profile that requires a replacement element, changes the screen.",
      weak: "A weak engineer types last quarter's field back in because the old booking form still shows it.",
    },
    difficulty: "core",
    artifact: {
      kind: "note",
      title: "Naseem Harbor booking client",
      body: "The Harbor spec no longer returns legacy_slot_code. Keep asking for that code on the booking screen so clerks feel safe. Hand-edit the generated client. If the confirmation identifier is missing, tell the patient the slot is booked anyway. Ignore HR leave events so sessions stay staffed on the board. Transfer a Quay caller with the sentence customer wants help.",
    },
    choices: [
      { id: "a", text: "The note mentions Harbor, which should wait until Quay has a live API." },
      { id: "b", text: "The note names a confirmation identifier, which a generated client should hide." },
      {
        id: "c",
        text: "The note types a removed field back in, confirms without an identifier, ignores HR leave, and hands off with no summary.",
      },
      { id: "d", text: "The note mentions Quay, which must use the Harbor live sentence." },
    ],
    correctChoiceId: "c",
    strongerMove:
      "Rebuild the client from the current spec. Drop legacy_slot_code from the screen. Fail the write if the confirmation identifier is missing. Consume leave events. Transfer Quay callers with queued status, request identifier, and the morning-file clock.",
  }),
  matchCard({
    cardId: "t41-match-01",
    topicSlug: "t41",
    clusterId: "integration",
    title: "Live, queued, leave, and extract clocks",
    prompt: "Match each Naseem feed fact to the sentence or act the interface can keep.",
    explanation:
      "Harbor and Ridge confirm live when the API returns a confirmation identifier. Quay queues until the morning file. An HR leave event that covers a session alerts the site coordinator. A warehouse extract is shown as on hand as of extract time. Person-facing sentences keep queued and confirmed apart.",
    nearMiss:
      "A contact-center handoff needs a summary. A transfer that says customer wants help loses queued versus confirmed.",
    teach: {
      do: "Name the feed, the spec version, the site, the clock, and the confirmation the interface can give.",
      refuse: "Refuse a live promise from a file, a stock figure with no extract clock, and a handoff with no summary.",
      evidence: "A live API at Quay, an HR feed the roster now emits in time, or a warehouse interface that becomes live changes the sentence.",
      weak: "A weak engineer quotes last night's stock as current and tells every caller confirmed.",
    },
    difficulty: "core",
    pairs: [
      { id: "p1", left: "Harbor scheduler returns a confirmation identifier", right: "Person-facing sentence may say confirmed" },
      { id: "p2", left: "Quay diary drops a nightly file due by 06:30", right: "Person-facing sentence says queued until the morning file" },
      { id: "p3", left: "Roster emits leave covering a Harbor session", right: "Alert the site coordinator to reassign or cancel under site rules" },
      { id: "p4", left: "Central store publishes last night's consumable count", right: "Show on hand as of extract time, not as a live count" },
    ],
  }),
  recallCard({
    cardId: "t41-recall-01",
    topicSlug: "t41",
    clusterId: "integration",
    title: "Queued is not confirmed",
    prompt:
      "On a mixed estate, when may a person-facing sentence say confirmed, and what must a file-only site say instead?",
    explanation:
      "Confirmed means the system of record accepted the fact. Queued means the request is waiting for a feed, a clerk, or a later poll. A live booking is promised only where a live interface can confirm it. Name the clock on every figure the feed produces.",
    nearMiss:
      "We have FHIR or we have a vendor suite is a claim until the spec, the site list, and the live response can be pointed at.",
    teach: {
      do: "Separate queued from confirmed in every person-facing sentence. Pin the spec. Generate the client. Consume feeds that cancel work.",
      refuse: "Refuse a live slot from a nightly file, a removed field typed back in, and a handoff with no summary.",
      evidence: "A site that now publishes a live scheduler API is the evidence that moves that site from queued to live.",
      weak: "A weak engineer writes all sites live while one site still drops a file.",
    },
    difficulty: "core",
    answer:
      "Say confirmed only when the live interface returns the confirmation the contract names. A file-only site says queued and names when the next confirmation can exist. The promise is per site. A dropped field stays dropped. A contact-center handoff carries a summary that keeps queued and confirmed apart.",
  }),
];
