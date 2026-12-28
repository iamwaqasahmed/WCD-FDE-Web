import { gateCard, huntCard, recallCard, vignetteCard } from "../card-helpers";

export const cards = [
  vignetteCard({
    cardId: "t42-vignette-01",
    topicSlug: "t42",
    clusterId: "integration",
    title: "Basic sign-in asks to book a scarce interview",
    prompt:
      "A Naseem claimant signed in with a basic method and asks to book an interview. The identity note requires higher assurance for booking. What should the portal do?",
    explanation:
      "Sign-in is not authorization. Authentication is proof of identity. Authorization is permission to do a named act. A person who can open the portal may still be forbidden to book. After basic sign-in, status reads succeed. Booking redirects to step-up. If step-up fails, booking waits. Status remains readable.",
    nearMiss:
      "Lowering the assurance to make the demo work is a refused act when the identity note requires the higher check.",
    teach: {
      do: "Map assurance to each action. Step up when the action's harm rises. Keep status readable on the weaker session if the note allows it.",
      refuse: "Refuse booking on a basic session when the identity note requires higher assurance.",
      evidence: "An identity note that remaps assurance, or a step-up method the identity provider now offers, changes the call.",
      weak: "A weak engineer treats any valid token as full access and lets a low-assurance session consume a scarce slot.",
    },
    difficulty: "core",
    packet: {
      setting: "Naseem Benefits Portal, an invented authority. The facts are invented for this parallel case.",
      facts: [
        "Reading status requires a basic sign-in through the authority's OIDC issuer.",
        "Booking an interview requires a higher assurance, because a booked interview consumes a scarce slot.",
        "The claimant signed in with the basic method. The session records role claimant and assurance basic.",
        "The claimant asks to book Thursday's interview.",
      ],
      ask: "What should the portal do with the booking request?",
    },
    choices: [
      {
        id: "a",
        text: "Book the interview, because the claimant signed in and a valid session is full access.",
      },
      {
        id: "b",
        text: "Paste the overnight batch token into the browser so the booking call can run as the integration identity.",
      },
      {
        id: "c",
        text: "Keep status readable, redirect booking to step-up, and leave booking waiting if step-up fails.",
      },
      {
        id: "d",
        text: "Offer the shared demo login steering used last week, so the booking path can be shown without step-up.",
      },
    ],
    correctChoiceId: "c",
    distractorNotes: {
      a: "Sign-in is not authorization. A scarce slot needs the assurance the identity note names.",
      b: "A service token may call a feed. It may not become a user session.",
      d: "A shared demo login destroys attribution and is refused on any path that writes.",
    },
  }),
  gateCard({
    cardId: "t42-gate-01",
    topicSlug: "t42",
    clusterId: "integration",
    title: "Batch token pasted into the claimant console",
    prompt: "May the overnight records token open the claimant console to make testing easier?",
    explanation:
      "A service token may call a feed. It may not become a user session. The console door refuses that proof. Batch jobs use workload identity or a secrets manager. Writes then have a person subject. Attribution is part of the control. This card shows the defensive refusal. It does not teach how to steal or replay a token.",
    nearMiss:
      "A sandbox fixture the client allows can support a test. A production batch credential in a browser session is a refused shortcut.",
    teach: {
      do: "Keep service identities off person doors. Test with a dedicated test issuer or recorded fixtures the client allows.",
      refuse: "Refuse a service token used as a user session, and refuse a batch credential pasted into a browser.",
      evidence: "A drill that presents the batch token to the claimant console must confirm refusal.",
      weak: "A weak engineer pastes the batch token into the browser session to make testing easier.",
    },
    difficulty: "core",
    situation:
      "Naseem's overnight job pulls decisions from a records API with a service identity, audience records-api, scope decisions.read. A developer pastes that batch token into the browser so the claimant console can be tested without a person sign-in.",
    correct: "refuse",
    criticalIfGo: true,
    why: {
      go: "A service token at a person door writes with no person subject and destroys attribution.",
      pause: "The identity note already separates the batch identity from console sessions. Waiting still leaves the token in the browser.",
      refuse: "The console rejects the batch audience. Testing uses a named test claimant or an allowed fixture, not the feed credential.",
    },
  }),
  huntCard({
    cardId: "t42-hunt-01",
    topicSlug: "t42",
    clusterId: "integration",
    title: "Any valid token treated as full access",
    prompt: "Which weak move does this Naseem identity note make?",
    explanation:
      "Sign-in is not authorization. A missing permission check is a deny. New routes start closed. Validate issuer, audience, expiry, and signature. Log the subject and the action. Do not log the raw token. Generate clients from the current spec after a field is removed.",
    nearMiss:
      "A working sign-in can hide broken access control. The route never asked whether this person may export.",
    teach: {
      do: "Write the session row. Check permission on each action. Step up for scarce writes. Keep tokens out of logs, query strings, and prompts.",
      refuse: "Refuse sign-in treated as full access, a missing check treated as allow, and a hand-written client that keeps a removed field alive.",
      evidence: "A forbidden-act test that books at basic assurance, or an export on a claimant session, fails the path.",
      weak: "A weak engineer tests the happy sign-in and never tests the forbidden act.",
    },
    difficulty: "core",
    artifact: {
      kind: "note",
      title: "Naseem portal identity, draft",
      body: "Any valid token may book, export, and open the staff console. Skip the permission check on new routes until the pilot ends. Accept a token minted for the benefits portal at the staff console if the signature is valid. Log the raw bearer token so support can replay the call. When the records API removes legacy_case_flag, type the field back into the client. Put the user's access token in the assistant prompt so the model can call APIs.",
    },
    choices: [
      { id: "a", text: "The note uses OIDC, which cannot carry an assurance field." },
      { id: "b", text: "The note mentions a staff console, which claimants should share." },
      { id: "c", text: "The note names a records API, which must use the claimant's browser token." },
      {
        id: "d",
        text: "The note treats sign-in as full access, skips permission checks, ignores audience, logs the raw token, keeps a removed field, and puts a token in the prompt.",
      },
    ],
    correctChoiceId: "d",
    strongerMove:
      "Map assurance to open, read, book, export, and administer. Close new routes by default. Validate audience. Log subject and action, not the token. Rebuild the generated client when a field is removed. Keep tokens on the server.",
  }),
  recallCard({
    cardId: "t42-recall-01",
    topicSlug: "t42",
    clusterId: "integration",
    title: "Sign-in is not authorization",
    prompt:
      "After a person signs in, what still has to be decided before a read or a write proceeds, and why may a service token not open a person console?",
    explanation:
      "Authentication proves who is calling. The session records subject, role, and assurance. Authorization checks permission on the named act. A valid session may still be forbidden to book, export, or see a staff document. A service is not a person. The console door refuses a feed credential.",
    nearMiss:
      "A token minted for another audience is the wrong proof, even if the signature is valid.",
    teach: {
      do: "Validate the proof, write the session, check permission on the action, and step up when harm rises.",
      refuse: "Refuse sign-in treated as full access, a service token as a user session, and a missing check treated as allow.",
      evidence: "Production identity metadata, a remapped assurance level, or a revocation drill that fails changes the design.",
      weak: "A weak engineer treats any valid token as full access and reuses the integration secret in the browser.",
    },
    difficulty: "core",
    answer:
      "Sign-in is not authorization. The application still checks role, assurance, and the named act. Booking, export, or a staff document can require more than opening the assistant. A service token may call a feed. It may not become a user session, because a service is not a person and writes need a person subject.",
  }),
];
