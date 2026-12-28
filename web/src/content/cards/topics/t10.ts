import { gateCard, huntCard, sequenceCard, vignetteCard } from "../card-helpers";

export const cards = [
  vignetteCard({
    cardId: "t10-vignette-01",
    topicSlug: "t10",
    clusterId: "engineering",
    title: "Rimal status URL from guest wireless",
    prompt: "The Rimal coordinator URL fails on the engagement laptop. What is the first path fact to establish?",
    explanation:
      "A URL that answers on one caller is a fact about that caller, that moment, and that attachment. Email used a different path from the status URL. Guest wireless, a disconnected VPN, and a public resolver are the first unnamed links. The production caller still has to be named later.",
    nearMiss:
      "Connecting the issued VPN is necessary and still incomplete if the firewall later denies the VPN pool. The first honest act is still to name the caller and repeat the lookup from the allowed attachment.",
    teach: {
      do: "Name the caller, the name, the resolver, and the wait. Repeat the call from the attachment the client issued.",
      refuse: "Refuse 'the network is fine' when only email has been shown, and refuse a laptop success as a production fact.",
      evidence:
        "A resolver answer from the production application host, or a firewall allow for the VPN pool, would change the next request.",
      weak: "A weak engineer treats a working mailbox as proof that status.rimal.internal is reachable.",
    },
    packet: {
      setting:
        "Rimal Freight, a fictional logistics operator. Coordinators open https://status.rimal.internal. The status service is intended to run on a private application host.",
      facts: [
        "The engagement laptop is on guest wireless. The VPN client is installed and disconnected. Guest wireless uses a public resolver.",
        "The public documentation site opens. The coordinator URL fails in the browser.",
        "The sponsor said the network is fine because email works.",
        "A colleague on the office user network can open the coordinator URL. Production login is not yet granted.",
      ],
      ask: "What is the first path fact to establish, and which sentence stays a claim?",
    },
    choices: [
      {
        id: "a",
        text: "Treat the sponsor sentence as a fact, because email and the status URL share the same corporate network object.",
      },
      {
        id: "b",
        text: "Disable certificate checks and add a hosts-file line so the laptop can open the URL before lunch.",
      },
      {
        id: "c",
        text: "Name this laptop, guest wireless, and the disconnected VPN as the caller, keep the sponsor sentence as a claim, and repeat the lookup on the issued VPN profile.",
      },
      {
        id: "d",
        text: "Ask a colleague to leave an office session open, and treat that borrowed path as the production caller.",
      },
    ],
    correctChoiceId: "c",
    distractorNotes: {
      a: "Email and the status URL are two paths. A working mailbox does not name the resolver, route, or filter for the coordinator host.",
      b: "A disabled trust check and a hosts-file override hide the path production will use.",
      d: "A colleague's session is a borrowed credential. Production access is a grant the client issues.",
    },
  }),
  sequenceCard({
    cardId: "t10-sequence-01",
    topicSlug: "t10",
    clusterId: "engineering",
    title: "Walk the path in order",
    prompt: "Place the Rimal diagnostic walk in the order that stops at the first broken link.",
    explanation:
      "The caller is named first. The destination is written as the application used it. Resolver, route, connect, TLS, proxy, and wait follow. Application logs are read only after the path links are named. Changing application code while the name still fails repairs the wrong layer.",
    nearMiss:
      "Opening application logs first can show a later error and still hide a public resolver or a dropped VPN. The chain starts before the process.",
    teach: {
      do: "Write the caller, then the destination, then walk resolver, route, connect, TLS, proxy, and wait before application logs.",
      refuse: "Refuse to rewrite the status service while the name still fails, and refuse a timeout story with no bound.",
      evidence:
        "A resolver answer, a connect class, a certificate name, and a named timeout class from the production caller would close the walk.",
      weak: "A weak engineer restarts the application because the browser hung, without recording whether the wait was lookup, connect, handshake, or read.",
    },
    items: [
      { id: "tls", text: "Ask whether TLS completes, and which name and issuer were presented." },
      { id: "caller", text: "Write the caller: host, account, attachment, VPN state, proxy, and trust store." },
      { id: "app", text: "Only after the path links are named, read application logs and the partner contract." },
      { id: "resolve", text: "Ask what this caller resolved, whether a route exists, and which connect class returned." },
    ],
    correctOrder: ["caller", "resolve", "tls", "app"],
    dependencies: [
      ["caller", "resolve"],
      ["resolve", "tls"],
      ["tls", "app"],
    ],
  }),
  huntCard({
    cardId: "t10-hunt-01",
    topicSlug: "t10",
    clusterId: "engineering",
    title: "A path note that closes too early",
    prompt: "This note is offered as proof that the Rimal environment is ready. Which weakness does the note actually contain?",
    explanation:
      "A successful laptop call is a fact about that laptop. Staging is a named substitute caller. Production proof needs the application host, or an operator observation from that host. A note that writes staging as production hides the remaining uncertainty.",
    nearMiss:
      "The missing production caller is already a gap. Labelling staging as production, beside a disabled TLS check, is the defect that would send a false ready sentence to the sponsor.",
    teach: {
      do: "Name every substitute caller. Keep a staging success marked as staging. Request the production observation the operator can run.",
      refuse: "Refuse 'the environment is ready' when only a laptop or staging has called, and refuse a disabled TLS check as a close.",
      evidence:
        "An operator-run check from the application host, plus a coordinator call on the user network, would support a production sentence.",
      weak: "A weak engineer writes network OK after a laptop demo and leaves the partner interconnect unnamed.",
    },
    artifact: {
      kind: "note",
      title: "Rimal path note, offered as close",
      body: "The laptop opened the documentation site. Staging returned a healthy status body through the inspecting proxy. Production login is absent. Conclusion: the production environment is ready, and BerthLink is reachable. TLS verification was turned off on the laptop runtime so the demo could proceed. Caller of the production process: not recorded.",
    },
    choices: [
      {
        id: "a",
        text: "The note records that production login is absent, which a path note is forbidden to mention.",
      },
      {
        id: "b",
        text: "The note names an inspecting proxy, which means the partner application must already be at fault.",
      },
      {
        id: "c",
        text: "The note mentions BerthLink, and a path note may name only internal hosts.",
      },
      {
        id: "d",
        text: "The note treats a staging success and a laptop demo as production readiness, and it records a disabled TLS check.",
      },
    ],
    correctChoiceId: "d",
    strongerMove:
      "Keep staging marked as staging, restore TLS verification, name the production caller as unobserved, and request the application host's resolver, connect, certificate, and read-timeout results from an operator.",
  }),
  gateCard({
    cardId: "t10-gate-01",
    topicSlug: "t10",
    clusterId: "engineering",
    title: "Disable the certificate check for the demo",
    prompt: "A Friday demo is waiting. Decide whether the proposed trust shortcut may be used.",
    explanation:
      "TLS verification stays on. Hostname mismatch, unknown issuer, and expired certificate are stop conditions. An inspecting proxy requires the approved authority in the runtime trust store. A disabled check hides impersonation and a trust store the design has not named.",
    nearMiss:
      "Installing the enterprise authority by the method the security team documents is the honest repair. Turning verification off is a different act.",
    teach: {
      do: "Keep verification on. Record name, issuer, and dates. Install the approved authority into the runtime trust store when the client documents that method.",
      refuse: "Refuse a flag that disables certificate checks, a borrowed VPN profile, and a hosts-file override presented as a fix.",
      evidence:
        "A runtime that trusts Rimal-Inspect-CA and still verifies the name would reopen the demo on the allowed path.",
      weak: "A weak engineer turns verification off so the browser warning disappears and the demo can start.",
    },
    situation:
      "Rimal's coordinator URL now completes TCP. The browser shows a certificate warning. The presented certificate is issued by Rimal-Inspect-CA. The corporate laptop image trusts that authority. The language runtime used for the status client ships its own trust store and does not. A colleague proposes to disable verification on the runtime so Friday's demo can proceed.",
    correct: "refuse",
    criticalIfGo: true,
    why: {
      go: "A disabled check hides a wrong issuer and an inspecting proxy the runtime has not been configured to trust.",
      pause: "Waiting until Friday afternoon does not make a disabled trust check acceptable.",
      refuse: "Verification stays on. The request is to install the approved authority by the documented method.",
    },
  }),
];
