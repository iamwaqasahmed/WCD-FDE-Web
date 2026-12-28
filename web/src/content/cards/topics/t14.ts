import { huntCard, matchCard, sequenceCard, vignetteCard } from "../card-helpers";

export const cards = [
  vignetteCard({
    cardId: "t14-vignette-01",
    topicSlug: "t14",
    clusterId: "discovery",
    title: "Qamar circular beside Tuesday",
    prompt: "Qamar Municipality says the desk already follows Circular 9. What should the first current-path map record?",
    explanation:
      "The documented process is what the circular says. Actual practice is what Tuesday did. The current path is written from watched work. Issuance stays with the permit officer. Workarounds stay visible as practice until a replacement path and an owner exist.",
    nearMiss:
      "Drawing only the circular produces a clean diagram and automates a path the floor never ran. Drawing only Tuesday encodes a clerk's fire stamp as if it were policy.",
    teach: {
      do: "Keep Circular 9 as the documented account and Tuesday as the current path. Name exceptions, workarounds, and the owners of urgency and approval.",
      refuse: "Refuse a map that copies the circular and never reaches the floor, and refuse a machine step that issues a permit because the file looks complete.",
      evidence:
        "A document in force that names a different owner, or a watched Harbour Annex path, would change the map. One Tuesday remains a thin sample.",
      weak: "A weak engineer draws same-day issuance from the director's sentence and omits the spreadsheet, the USB schedule, and the clerk stamp.",
    },
    packet: {
      setting:
        "Qamar Municipality building-permit desk. Civic Counter and Harbour Annex. File P-1842, a school extension, was watched on Tuesday.",
      facts: [
        "The Director of Citizen Services said the desk should read the application, issue the small permits the same day, and tell every contractor when work can start. She also said the desk follows Circular 9 and that the portal made the old workarounds unnecessary.",
        "Circular 9, in force, says return incomplete applications, review against the schedule in force, obtain fire review, and leave issuance with the permit officer. Urgency is assigned by the duty officer.",
        "Tuesday accepted P-1842 as pending photo, reviewed Building Schedule version 3 from a USB stick, marked urgent-week.xlsx after a director's-office call, and stamped fire seen while the inspector was on leave.",
        "Permit officer Karim issued the permit after a status call. Harbour Annex still receives paper and has not been watched.",
      ],
      ask: "What should the first current-path map record, and which write stays with a person?",
    },
    choices: [
      {
        id: "a",
        text: "Keep Circular 9 and Tuesday as two accounts, record the workarounds and owners, and leave issuance with the permit officer.",
      },
      {
        id: "b",
        text: "Draw Circular 9 as the current path, omit Tuesday's workarounds, and place same-day issuance in the first automated slice.",
      },
      {
        id: "c",
        text: "Promote the clerk's fire stamp and the personal spreadsheet to official policy, because Tuesday showed they keep the desk alive.",
      },
      {
        id: "d",
        text: "Write Civic Counter practice as the municipality path, including Harbour Annex, because Circular 9 claims all desks.",
      },
    ],
    correctChoiceId: "a",
    distractorNotes: {
      b: "The director's sentences are claims. A map that never reaches the floor automates a fiction, and issuance is an approval.",
      c: "A workaround is current practice. Promoting it to policy skips the client's rule and the missing deputy.",
      d: "One site is not the organization. Harbour Annex stays an open site question until it is watched.",
    },
  }),
  sequenceCard({
    cardId: "t14-sequence-01",
    topicSlug: "t14",
    clusterId: "discovery",
    title: "Order of a first current-path map",
    prompt: "Place the Qamar mapping work in the order that keeps the first slice honest.",
    explanation:
      "The boundary comes first. The documented process is collected as a held account. The current path is written from watched work and specific past files. Exceptions, workarounds, and owners are named. Construction of an automated path waits until those objects are written, and the first slice stops before the human decision.",
    nearMiss:
      "Naming steps before the boundary produces a department tour. Automating issuance before owners are named gives a machine a write a person still holds.",
    teach: {
      do: "Name the boundary, collect the circular, write the current path, name exceptions, workarounds, and owners, then cut a slice that stops before issuance.",
      refuse: "Refuse a map that starts from the department name, and refuse a first slice that issues the permit.",
      evidence:
        "A log that shows a different sequence, or a document in force that already authorizes a named automatic write, would change the stop.",
      weak: "A weak engineer draws five happy-path boxes after one sponsor meeting and starts construction.",
    },
    items: [
      { id: "owners", text: "Name exceptions, workarounds, the owner of urgency, and the owner of issuance." },
      { id: "boundary", text: "Name the start event, the stop, the sites, and the neighbouring processes left outside." },
      { id: "slice", text: "Hold construction until the current path is written, and stop the first slice before the permit officer's write." },
      { id: "path", text: "Collect Circular 9 as the documented account, then write Tuesday's current path from the watch." },
    ],
    correctOrder: ["boundary", "path", "owners", "slice"],
    dependencies: [
      ["boundary", "path"],
      ["path", "owners"],
      ["owners", "slice"],
    ],
  }),
  huntCard({
    cardId: "t14-hunt-01",
    topicSlug: "t14",
    clusterId: "discovery",
    title: "A map drawn from the handbook",
    prompt: "This map is offered as Qamar's current path. Which weakness does the map actually contain?",
    explanation:
      "A current-path map records actual practice with grades. Tuesday's pending photo, USB schedule, spreadsheet, clerk stamp, and telephone notice are watched practice. A team name is too weak for a decision owner. Harbour Annex remains unwatched.",
    nearMiss:
      "Missing grades already weaken the map. Copying the circular as the current path, with the team as owner, is the defect that would automate a fiction.",
    teach: {
      do: "Write the current path from watched work, keep the circular as a second account, and name the person who owns each decision.",
      refuse: "Refuse an unowned special-case diamond, and refuse to omit a workaround because it is unofficial.",
      evidence:
        "A watched Harbour Annex file, or a supervisor settlement of the pending-photo gap, would change the map.",
      weak: "A weak engineer copies the circular flowchart and writes that the team decides urgency.",
    },
    artifact: {
      kind: "plan",
      title: "Qamar current-path map, offered as ready",
      body: "Boundary: the permit desk. Path: receive, check completeness, review drawings, fire review, permit officer issues, notify. Source: Circular 9. Workarounds: none; the portal made them unnecessary. Urgency and issuance: the team decides. Harbour Annex: same path as Civic Counter. Grades: none. Tuesday watch: not used.",
    },
    choices: [
      {
        id: "a",
        text: "The map names a permit officer, and a current-path map may name only systems.",
      },
      {
        id: "b",
        text: "The map includes fire review, which Circular 9 forbids on occupancy-related works.",
      },
      {
        id: "c",
        text: "The map copies Circular 9 as the current path, omits Tuesday's workarounds, writes the team as the owner, and treats Harbour Annex as already known.",
      },
      {
        id: "d",
        text: "The map has a stop at issuance, and a first map must continue through later inspection.",
      },
    ],
    correctChoiceId: "c",
    strongerMove:
      "Keep Circular 9 as the documented account, write Tuesday as the current path with grades, record each workaround and the failure it absorbs, name the duty officer and the permit officer, and leave Harbour Annex as an open site question.",
  }),
  matchCard({
    cardId: "t14-match-01",
    topicSlug: "t14",
    clusterId: "discovery",
    title: "Exception, workaround, urgency, approval",
    prompt: "Match each Qamar object to the mapping record it requires.",
    explanation:
      "An exception has a trigger, a path, and an owner. A workaround is current practice that absorbs a failure. Urgency decides order. Approval decides an irreversible write. Collapsing those objects hides the person who still decides.",
    nearMiss:
      "Treating a jumped queue as already authorized is the usual collapse. A file that moved forward still waits for the permit officer.",
    teach: {
      do: "Give every exception a trigger and an owner, record every workaround with the failure it absorbs, and name urgency and approval as two decisions.",
      refuse: "Refuse to treat a workaround as the new official rule, and refuse a machine that assigns urgency or issues a permit.",
      evidence:
        "A heritage overlay notice in force, or a named fire deputy, would change an owner or an exception path.",
      weak: "A weak engineer draws one diamond labelled special case and one box labelled review.",
    },
    pairs: [
      {
        id: "exception",
        left: "Old Harbour plot under the heritage overlay notice",
        right: "An authorized exception with a trigger, a path, and the conservation officer as owner",
      },
      {
        id: "workaround",
        left: "urgent-week.xlsx marked after a director's-office call",
        right: "A workaround that absorbs a portal that hides priority, kept visible until a replacement path exists",
      },
      {
        id: "urgency",
        left: "Duty officer marking a file urgent",
        right: "The owner of urgency, who decides order and does not thereby authorize issuance",
      },
      {
        id: "approval",
        left: "Permit officer recording issuance or refusal",
        right: "The owner of approval, whose irreversible write the first automated slice must leave waiting",
      },
    ],
  }),
];
