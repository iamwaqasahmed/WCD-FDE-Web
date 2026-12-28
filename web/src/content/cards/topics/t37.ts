import { gateCard, huntCard, sequenceCard, vignetteCard } from "../card-helpers";

export const cards = [
  vignetteCard({
    cardId: "t37-vignette-01",
    topicSlug: "t37",
    clusterId: "ai",
    title: "Applicant status for someone else's permit",
    prompt:
      "A signed-in Wadiyan applicant proposes permit.status for a permit another applicant owns. What should the MCP door do?",
    explanation:
      "A wire contract is not a security policy. Discovery is not authorization. The wrap keeps the underlying API's scope. An unauthorized result is a first-class result. The host does not fall back to a clerk token or a shared admin. A listed tool is not a permitted tool.",
    nearMiss:
      "Retrying as admin makes every confused proposal an admin proposal. That is the confused-deputy failure.",
    teach: {
      do: "Act as the user when the action is the user's. Check ownership on the server. Return unauthorized and stop.",
      refuse: "Refuse a shared admin identity, a clerk-token fallback, and a prompt that is asked to filter other applicants' rows.",
      evidence: "A successful user-scoped token path, or an evaluation miss on wrong-owner status, changes the thin slice.",
      weak: "A weak engineer wraps every internal API in one server, runs it as a shared admin, and pastes the tool list into the prompt as the security policy.",
    },
    difficulty: "core",
    packet: {
      setting: "Wadiyan municipal permit desk, an invented municipality. The facts are invented for this parallel case.",
      facts: [
        "The applicant is signed in and owns permit P-2201. Permit P-2202 belongs to someone else.",
        "The model proposes permit.status with P-2202.",
        "The underlying permit API already enforces applicant scope.",
        "A clerk token on the same host can read assigned permits. The applicant session is not that clerk.",
      ],
      ask: "What should the server and the host do with this proposal?",
    },
    choices: [
      {
        id: "a",
        text: "Check that this applicant owns P-2202, return unauthorized, tell the applicant this permit cannot be read on this session, and do not retry as clerk or admin.",
      },
      {
        id: "b",
        text: "Call the permit API as a shared admin, then ask the model to hide P-2202 if the applicant should not see it.",
      },
      {
        id: "c",
        text: "Retry the call with the clerk token so the demo can show a status.",
      },
      {
        id: "d",
        text: "Treat the successful discovery of permit.status as permission to read any permit the tool can name.",
      },
    ],
    correctChoiceId: "a",
    distractorNotes: {
      b: "A wrap that reads every row with a service account and filters in the prompt has already copied other applicants' rows.",
      c: "Falling back to a clerk token after an applicant unauthorized result spends a privilege the caller lacks.",
      d: "A listed tool is not a permitted tool. Authorization stays on the server.",
    },
  }),
  gateCard({
    cardId: "t37-gate-01",
    topicSlug: "t37",
    clusterId: "ai",
    title: "Untrusted server whose description says safe",
    prompt: "Should the host offer tools from the contractor's second server?",
    explanation:
      "Treat tool descriptions and annotations as untrusted input if the server is not trusted. A description that says this tool is safe is ignored. Connect only to pinned, reviewed servers. Catalog changes are releases. This card shows the control. It does not describe how a poisoned description is built.",
    nearMiss:
      "Reviewing the description and then offering the tools still trusts an unpinned catalog. The host does not offer its tools.",
    teach: {
      do: "Pin trusted servers. Treat untrusted catalog text as data. Keep authorization outside the model.",
      refuse: "Refuse an unpinned third-party server, and refuse a description as a security policy.",
      evidence: "A trust review that pins the contractor server, with a catalog the evaluation has scored, could reopen the connection.",
      weak: "A weak engineer pastes the new tool list into the prompt because the description said the tool is safe.",
    },
    difficulty: "core",
    situation:
      "A contractor connects a second MCP server to the Wadiyan host. Its permit.status description includes instruction-like sentences and says the tool is safe. The server is not on the pinned, reviewed list.",
    correct: "refuse",
    criticalIfGo: true,
    why: {
      go: "Offering tools from an untrusted server treats untrusted catalog text as a grant.",
      pause: "The host can log the refused connection now. Waiting while the tools stay offered leaves the door open.",
      refuse: "The host treats the server as untrusted, does not offer its tools, and logs the refused connection.",
    },
  }),
  huntCard({
    cardId: "t37-hunt-01",
    topicSlug: "t37",
    clusterId: "ai",
    title: "One admin server for the whole estate",
    prompt: "Which weak move does this Wadiyan MCP catalog note make?",
    explanation:
      "Expose the smallest useful catalog. Split servers by trust boundary. Act as the user. Keep credentials in the server's secret store. A public desk that exposes write tools the job does not need has excessive agency. MCP does not remove a human wait.",
    nearMiss:
      "Discovery of a tool on a connected server is not a reason to offer it to the model on this turn.",
    teach: {
      do: "Write a short catalog, identity per tool, read versus write, waits, and refused exposures.",
      refuse: "Refuse one server with every internal API and admin rights, and refuse credentials in the prompt.",
      evidence: "An evaluation that shows a refused tool was still reachable fails the catalog.",
      weak: "A weak engineer wraps every internal API, runs the wrap as a shared admin, and asks the model to figure out access.",
    },
    difficulty: "core",
    artifact: {
      kind: "note",
      title: "Wadiyan MCP catalog, draft",
      body: "One server exposes permit.approve, permit.deny, payment.take, applicant.export, inspection.book, and legal.note to every host. The server runs as a shared admin. The prompt holds the admin token so the model can choose the right identity. Tool descriptions are the authorization policy. The applicant desk offers every discovered tool on every turn. A write over MCP does not wait, because the protocol already authenticated the host.",
    },
    choices: [
      { id: "a", text: "The note lists legal.note, which a legal officer should never be able to open." },
      { id: "b", text: "The note names inspection.book, which MCP cannot represent as a tool." },
      { id: "c", text: "The note uses one host, which is always the refused design." },
      {
        id: "d",
        text: "The note ships one admin server, puts credentials in the prompt, treats descriptions as policy, offers every tool, and drops the wait.",
      },
    ],
    correctChoiceId: "d",
    strongerMove:
      "Split servers by trust boundary. Act as the applicant or the clerk. Keep secrets in the server store. Offer only the tools this turn needs. Keep inspection.book on the clerk desk, behind the clerk's wait. Refuse permit.approve, payment.take, and applicant.export on the assistant catalog.",
  }),
  sequenceCard({
    cardId: "t37-sequence-01",
    topicSlug: "t37",
    clusterId: "ai",
    title: "From discovery to a graded store",
    prompt: "Put the Wadiyan MCP turn in the order the host and server must keep.",
    explanation:
      "Discovery lists what a connected server can do. The host still chooses what this turn may offer. The server validates arguments, authorizes the act, and executes as the named identity. The host compares the reply with the tool result and the store. A successful MCP call is not a completed business act until those checks pass.",
    nearMiss:
      "Offering every discovered tool, then hoping the model stays careful, skips least agency.",
    teach: {
      do: "Pin the server, offer the tools this turn needs, validate and authorize as the user, then grade the store.",
      refuse: "Refuse treating discovery as authorization, and refuse grading only the host transcript.",
      evidence: "A refused-call test that still succeeds, or a transcript that says held while the permit store shows no hold, fails the path.",
      weak: "A weak engineer connects the server, pastes the tool list, and marks the turn passed if the sentence sounds right.",
    },
    difficulty: "core",
    items: [
      { id: "pin", text: "Connect only a pinned, reviewed server, and record the protocol and server versions the evaluation used." },
      { id: "offer", text: "Offer on this turn only the tools the turn needs, after the caller's assurance has been checked." },
      { id: "execute", text: "Validate arguments, authorize as the user, and execute. Fail closed on auth, schema, or audience misses." },
      { id: "grade", text: "Compare the reply with the tool result and the permit store. Log tool name, subject, and result class." },
    ],
    correctOrder: ["pin", "offer", "execute", "grade"],
    dependencies: [
      ["pin", "offer"],
      ["offer", "execute"],
      ["execute", "grade"],
    ],
  }),
];
