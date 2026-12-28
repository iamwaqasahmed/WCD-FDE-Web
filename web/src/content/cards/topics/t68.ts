import { gateCard, matchCard, sequenceCard, vignetteCard } from "../card-helpers";

export const cards = [
  vignetteCard({
    cardId: "t68-vignette-01",
    topicSlug: "t68",
    clusterId: "integration",
    title: "Public chatbot offered as the floor interface",
    prompt:
      "Naseem coordinators keep a paper queue of held inspections. The sponsor asks for a public chatbot as the interface. Which surface should ship first?",
    explanation:
      "Start from the operator task. A console shows the queue, age, owner, and the next act. A chat window can ask a question. It does not replace a queue. A coordinator who can finish the hold from the queue, without reading a transcript, is the bar. Chat may follow as a helper.",
    nearMiss:
      "A fluent chat reply is a claim until the page shows the tool result. A transcript cannot show age, owner, or the last complete West file.",
    teach: {
      do: "Watch the morning. Ship the coordinator queue with age, site, and approve or return. Keep chat as an optional helper.",
      refuse: "Refuse chat as the only interface when the job is a queue, and refuse a public chatbot when the floor needs the approval list.",
      evidence: "A named user who cannot finish the task, or a queue the floor still keeps on paper, changes the interface.",
      weak: "A weak engineer ships a chatbot because the sponsor asked for AI.",
    },
    difficulty: "core",
    packet: {
      setting: "Naseem Municipality, an invented municipality. The facts are invented for this parallel case.",
      facts: [
        "Coordinators need a queue of held inspections. Main-hall holds wait for a coordinator. West requests stay queued until the nightly file settles.",
        "Clerks need completeness. Applicants need status. Some applicants call.",
        "The floor still works a paper queue. A chat transcript cannot show age, owner, or the last complete West file.",
        "The sponsor asks for a public chatbot as the interface.",
      ],
      ask: "Which surface should the first slice ship?",
    },
    choices: [
      {
        id: "a",
        text: "Ship the public chatbot as the only interface, because the sponsor asked for AI and chat can narrate the queue.",
      },
      {
        id: "b",
        text: "Hand coordinators the full chat transcript as the morning queue, so nothing is lost.",
      },
      {
        id: "c",
        text: "Show yesterday's West slots as if they were this morning's, so the status page never looks empty.",
      },
      {
        id: "d",
        text: "Ship the coordinator console: queue of holds, age, site, approve or return. Add clerk completeness, applicant status with a clock, and a phone script. Chat may help clerks find a circular clause.",
      },
    ],
    correctChoiceId: "d",
    distractorNotes: {
      a: "Chat as the only operator interface hides the queue the floor already has.",
      b: "A full transcript fails: the agent cannot see the next act. Four short parts beat a page of chat.",
      c: "If the West file is late, the console says the file is late. Queued is not confirmed.",
    },
  }),
  gateCard({
    cardId: "t68-gate-01",
    topicSlug: "t68",
    clusterId: "integration",
    title: "API key proposed in browser code",
    prompt: "May the Naseem console keep the inspections API key in browser code?",
    explanation:
      "The browser shows. The server authorises. Keys stay on the server. A hidden button is not authorization. A staff console refuses a service token. Secrets in front-end code are a failed console.",
    nearMiss:
      "Hiding the key behind a minified bundle still ships the secret to every browser. Pausing to rename the variable does not move the trust boundary.",
    teach: {
      do: "Keep keys and privileged writes on the server. Authorize the coordinator role on the server. Show the new state from the server after a write.",
      refuse: "Refuse secrets in the browser, and refuse a hidden button as authorization.",
      evidence: "A write the server never authorised, or a key found in client code, fails the console.",
      weak: "A weak engineer puts the API key in browser code so the page can call inspections directly.",
    },
    difficulty: "core",
    situation:
      "Naseem's coordinator console needs to approve a hold. A developer proposes putting the inspections API key in browser code so the page can call the inspections system without a server hop. The approve button will be hidden from clerks.",
    correct: "refuse",
    criticalIfGo: true,
    why: {
      go: "A key in browser code leaves the controlled zone and lets any caller spend it. A hidden button is not a permission check.",
      pause: "The trust boundary is already named. Waiting still ships the secret if the page goes out.",
      refuse: "Keys stay on the server. The server checks the coordinator role. The page shows the state the server returns.",
    },
  }),
  sequenceCard({
    cardId: "t68-sequence-01",
    topicSlug: "t68",
    clusterId: "integration",
    title: "From the morning task to a finishable console",
    prompt: "Put Naseem's operator-interface work in the order the floor can use.",
    explanation:
      "Sit with the operator before drawing the screen. Name the tasks. Choose console, status page, dashboard, or phone script. Show queue, age, clock, and approval. Keep secrets and writes on the server. Chat may help. Chat does not replace the queue. The morning test is whether the coordinator can finish without the builder.",
    nearMiss:
      "Starting from a model playground produces a chatbot and leaves the paper queue in place.",
    teach: {
      do: "Start from the operator task, name the surfaces, show state and clock, and keep the trust boundary on the server.",
      refuse: "Refuse chat as the only interface, a hidden clock, and secrets in the browser.",
      evidence: "A failed task observation, a bilingual floor given one language, or a queue that exists only in a transcript changes the screen.",
      weak: "A weak engineer draws mockups with no task list.",
    },
    difficulty: "core",
    items: [
      { id: "watch", text: "Watch the morning. Name the operator tasks: see what is waiting, open one item, approve or return, read a status." },
      { id: "surface", text: "Choose the surfaces: coordinator console, clerk completeness queue, applicant status page, phone script, dashboard. Chat only as a helper." },
      { id: "state", text: "Show queue age, owner, approval wait, and the clock when the fact is delayed. Show empty, error, and stale. Use bilingual labels." },
      { id: "server", text: "Keep keys and writes on the server. Authorize the role. Carry a handoff summary onto the next screen. Run the morning test." },
    ],
    correctOrder: ["watch", "surface", "state", "server"],
    dependencies: [
      ["watch", "surface"],
      ["surface", "state"],
      ["state", "server"],
    ],
  }),
  matchCard({
    cardId: "t68-match-01",
    topicSlug: "t68",
    clusterId: "integration",
    title: "Console, status, dashboard, and chat helper",
    prompt: "Match each Naseem floor job to the surface that serves it.",
    explanation:
      "A console is the staff surface: sign in, see a queue, open one row, take a bounded action. A status page is the read surface: one fact, with its clock. An operator dashboard is the watch surface. Chat may sit beside them. Chat does not replace them. Queued is not confirmed.",
    nearMiss:
      "A public status page shows what the asker may see. A staff console shows the queue. Sign-in tells the console who is asking. Authorization still decides the act.",
    teach: {
      do: "Match the surface to the task. Show state, not only a sentence. Keep a short status path.",
      refuse: "Refuse a public chatbot as the approval list, and refuse a live-looking status on a nightly file.",
      evidence: "A phone-only site needs the script and the status fact. A chat launch is not the interface there.",
      weak: "A weak engineer offers one chat window for coordinator, clerk, applicant, and phone agent.",
    },
    difficulty: "core",
    pairs: [
      { id: "p1", left: "Coordinator must approve held inspections", right: "Console with queue, age, site, and approve or return" },
      { id: "p2", left: "Applicant asks whether a West request is booked", right: "Status page: queued, with the file clock" },
      { id: "p3", left: "Operations lead watches last West file time and queue ages", right: "Dashboard of ages, last-feed times, and open approvals" },
      { id: "p4", left: "Clerk wants help finding a circular clause", right: "Chat as helper; no book tool on the public desk" },
    ],
  }),
];
