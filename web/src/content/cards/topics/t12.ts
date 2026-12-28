import { gateCard, huntCard, recallCard, vignetteCard } from "../card-helpers";

export const cards = [
  vignetteCard({
    cardId: "t12-vignette-01",
    topicSlug: "t12",
    clusterId: "engineering",
    title: "Rimal Municipality assistant setup",
    prompt: "The Rimal permit desk is setting up an assistant. Which plan may be used, and what may enter the first prompt?",
    explanation:
      "The in-force rule allows code the engineer wrote, tests the engineer wrote, and published notices. Secrets, personal data, and client documents stay out. The authorized organization plan is the grant. A personal license stays closed even after a training opt-out. Vendor retention is a separate fact from the client rule.",
    nearMiss:
      "A short vendor retention window can look like permission. A forbidden paste remains unauthorized even when the vendor keeps prompts only briefly.",
    teach: {
      do: "Read the client rule, use the authorized organization plan, and send only the function, the test, and the published rule.",
      refuse: "Refuse a personal license, an applicant row, a packet, an unpublished circular, and a token in the prompt.",
      evidence:
        "A revised assistant-use rule, a public classification, or a written instruction to work without an assistant would change the paste.",
      weak: "A weak engineer opens the personal assistant already signed in and pastes one live row so the model can see the shape.",
    },
    packet: {
      setting:
        "Rimal Municipality, a fictional permit desk. The engineer is setting up an AI-assisted environment and writing a small health-check service.",
      facts: [
        "The municipal assistant-use rule in force allows coding assistants on code the engineer wrote, tests the engineer wrote, and published municipal notices.",
        "Secrets, personal data, applicant packets, unpublished circulars, and live extracts stay out of prompts, tickets, saved replies, and the repository.",
        "The municipality authorized an organization assistant. The engineer's personal license is already signed in on the laptop.",
        "A colleague suggests pasting one applicant row so the assistant understands the form. Circular 9 on zoning exceptions sits unpublished in the kickoff folder.",
      ],
      ask: "Which plan may be used, and what may enter the first prompt?",
    },
    choices: [
      {
        id: "a",
        text: "Use the personal license because it is already signed in, and paste one applicant row so the assistant can see the field shape.",
      },
      {
        id: "b",
        text: "Use the organization plan, and paste Circular 9 because an unpublished circular is still ordinary municipal text.",
      },
      {
        id: "c",
        text: "Paste the applicant packet because the vendor page says training is off, and treat that vendor sentence as the municipal rule.",
      },
      {
        id: "d",
        text: "Use the authorized organization plan, send the function, the test, and the published start rule, and leave the applicant row and Circular 9 unpasted.",
      },
    ],
    correctChoiceId: "d",
    distractorNotes: {
      a: "A personal license sits outside the client's grant. An applicant row is personal data.",
      b: "A client document stays out even when the engineer is allowed to read it where it sits.",
      c: "Vendor training and retention are dated vendor claims. The client rule remains the constraint.",
    },
  }),
  gateCard({
    cardId: "t12-gate-01",
    topicSlug: "t12",
    clusterId: "engineering",
    title: "Production token in the deploy prompt",
    prompt: "The status service is ready for the private operations cloud. Decide whether this prompt may be sent.",
    explanation:
      "A deployment note names the credential by role. The token stays in the store. A prompt that contains the production token has copied the secret into the assistant, the reply, and any saved transcript.",
    nearMiss:
      "Asking the assistant to draft operator steps is allowed when the prompt holds role names and the published deploy standard. The token is the forbidden addition.",
    teach: {
      do: "Name the production credential by role. Keep tokens, identifier-bearing log lines, and fixture bodies out of prompts and notes.",
      refuse: "Refuse a production token, a development token, or a session cookie in a prompt, ticket, or operator step.",
      evidence:
        "A prompt that contains only the published deploy standard and the role names would be allowed under the municipal rule.",
      weak: "A weak engineer pastes the token so the assistant can wire the client, then saves the reply into the deployment note.",
    },
    situation:
      "Rimal's deploy standard asks for a production credential, a clean log line, and a note an on-call clerk can follow. The production token sits in the store the municipality issued. The engineer drafts a prompt that includes the published deploy standard, the role name, and the token value so the assistant can write the operator steps.",
    correct: "refuse",
    criticalIfGo: true,
    why: {
      go: "The token would leave the store and become copies in the prompt, the reply, and any transcript.",
      pause: "Waiting to redact after the reply still leaves the token in the prompt that was sent.",
      refuse: "The token stays in the store. The prompt may name the production credential by role.",
    },
  }),
  huntCard({
    cardId: "t12-hunt-01",
    topicSlug: "t12",
    clusterId: "engineering",
    title: "An assistant-use note that collapses the facts",
    prompt: "This note is offered as the Rimal assistant-use record. Which weakness does the note actually contain?",
    explanation:
      "Training, retention, and subprocessors are three dated vendor lines. Vendor retention is a separate fact from the client rule. A short retention window leaves a forbidden paste unauthorized. A saved reply is submitted work and has to be read before it enters the folder.",
    nearMiss:
      "The unread reply is already a defect. Treating a thirty-day vendor window as permission to paste a circular and an applicant row is the defect that creates the forbidden copies.",
    teach: {
      do: "Write the client rule, the plan type, the three vendor lines, and the copy surfaces. Read a saved reply before submit.",
      refuse: "Refuse to treat a vendor retention sentence as the client rule, and refuse to save a reply that prints a token.",
      evidence:
        "A held municipal rule, a dated vendor page, and a copy check of prompt, reply, ticket, and transcript would complete the note.",
      weak: "A weak engineer writes that the vendor is enterprise, so the paste is fine, and accepts a reply that compiled.",
    },
    artifact: {
      kind: "note",
      title: "Rimal assistant-use note, draft",
      body: "Plan: organization assistant. Vendor retention: thirty days. Therefore Circular 9 and one applicant row were pasted so the assistant could understand the desk. Training, retention, and subprocessors: treated as one enterprise line. Saved reply: accepted unread because it compiled. The reply added a log line that prints the configuration token.",
    },
    choices: [
      {
        id: "a",
        text: "The note treats a short vendor retention window as permission to paste a circular and an applicant row, and it accepts an unread reply that prints a token.",
      },
      {
        id: "b",
        text: "The note names an organization plan, which a client engagement is not allowed to use.",
      },
      {
        id: "c",
        text: "The note mentions a saved reply, and assistant replies must never be stored even after review.",
      },
      {
        id: "d",
        text: "The note mentions compilation, and a compiling suggestion is forbidden even when it prints no secret.",
      },
    ],
    correctChoiceId: "a",
    strongerMove:
      "Keep Circular 9 and the applicant row unpasted, write vendor retention as a separate dated line, follow the municipal rule anyway, and edit the reply so the token print never enters the work folder.",
  }),
  recallCard({
    cardId: "t12-recall-01",
    topicSlug: "t12",
    clusterId: "engineering",
    title: "What stays out of a prompt",
    prompt:
      "When a client allows a coding assistant, which three classes stay out of every copy, and why is vendor retention a separate fact from the client rule?",
    explanation:
      "Secrets, personal data, and client documents stay out of prompts, replies, tickets, notebooks, and the repository. A paste is a copy. Training, retention, and subprocessors describe the vendor. The client rule decides whether the copy should have existed.",
    nearMiss:
      "A training opt-out or a short retention window can be written down and still leave a personal license and a forbidden paste unauthorized.",
    teach: {
      do: "Send only allowed material, name credentials by role, and write vendor retention as its own dated line.",
      refuse: "Refuse a personal license on a client engagement, and refuse to paste a packet because the vendor window looks short.",
      evidence:
        "A revised client rule, an authorized organization plan, or a public classification would change what may enter. A vendor blog leaves the current rule standing.",
      weak: "A weak engineer treats the installed assistant as the authorized assistant and pastes first.",
    },
    answer:
      "Secrets, personal data, and client documents stay out of every copy surface. Vendor retention describes how long the vendor keeps a copy. The client rule decides whether that copy was allowed. A short vendor window still leaves a forbidden paste unauthorized.",
    difficulty: "intro",
  }),
];
