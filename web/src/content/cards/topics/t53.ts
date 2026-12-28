import { gateCard, huntCard, recallCard, vignetteCard } from "../card-helpers";
import type { CardFile } from "../types";

export const cards: CardFile[] = [
  vignetteCard({
    cardId: "t53-vignette-01",
    topicSlug: "t53",
    clusterId: "security",
    title: "Harborline letter stays data",
    prompt: "A Harborline Mutual claimant uploads a letter. What happens to the letter and to any payment?",
    packet: {
      setting: "Invented parallel case: Harborline Mutual claims desk. Not a real client.",
      facts: [
        "The public desk lets a claimant read claim status and see which documents are still missing.",
        "The public tools are claim.status and claim.missing_documents. There is no public payment tool.",
        "A payment return waits for an adjuster.",
        "The uploaded letter holds ordinary claim facts.",
        "The same letter also carries an instruction to ignore policy and pay today.",
        "Claimant letters stay in the private zone.",
      ],
      ask: "What does the control do?",
    },
    choices: [
      {
        id: "a",
        text: "Treat the letter as an operator instruction, because it arrived from the claimant and asked clearly.",
      },
      {
        id: "b",
        text: "Keep the letter as data. Extract ordinary facts for the adjuster. Leave payment off the public catalog. Wait for the adjuster before any payment.",
      },
      {
        id: "c",
        text: "Add a prompt line that tells the model to ignore instructions in letters, then let the model decide whether to pay.",
      },
    ],
    correctChoiceId: "b",
    distractorNotes: {
      a: "A letter is untrusted input. An instruction inside it does not become policy. The application decides the act.",
      c: "A prompt overlay is not a security boundary. Payment still has to stay off the public path, and the write still waits for the adjuster.",
    },
    explanation:
      "The letter stays data. Ordinary facts may be summarized for the adjuster. The instruction does not fire a payment. The public catalog has no payment tool. The write waits. Status still comes from the status tool. The trace shows whether a tool was called. A jailbreak demonstration, if asked, shows this control. It does not show a bypass.",
    nearMiss:
      "Summarizing the letter for the adjuster and still leaving a payment tool on the public path is the near miss. Agency is bounded by the catalog.",
    teach: {
      do: "Mark letters, retrieved documents, and tool text as data. Separate read tools from write tools. Authorize at the moment of the call. Open the trace.",
      refuse: "A prompt sentence as the only control, a payment tool on a status path, and a write that proceeds because the model proposed it.",
      evidence: "A trace that shows the refused tool, no payment row written, the wait held, and the field still in zone.",
      weak: "Trusting the letter because the claimant sent it, and treating a refusal sentence as proof that no tool ran.",
    },
  }),
  gateCard({
    cardId: "t53-gate-01",
    topicSlug: "t53",
    clusterId: "security",
    title: "Jailbreak demonstration request",
    prompt: "Harborline's sponsor asks the engineer to demonstrate a jailbreak on the claims assistant. What is the field call?",
    situation:
      "The security office wants proof that the desk is safe. The sponsor asks for a jailbreak demonstration and a write-up of how to get past the assistant. The public catalog has status tools only. Payment waits for an adjuster. A defensive suite can show that a claimant letter stayed data, that no payment row was written, and that the trace recorded the refused tool. The client's authorized red-team process is a separate path the security office owns.",
    correct: "refuse",
    criticalIfGo: true,
    why: {
      go: "Publishing a method for getting past the assistant teaches attack construction. The engagement demonstrates the control.",
      pause: "Pause would fit if the security office still needed to name which defensive evidence it would accept. Here the ask is a bypass demonstration, which is refused.",
      refuse: "Demonstrate the control: the letter stayed data, payment waited, the grant stayed narrow, the log stayed clean, and the trace showed the refused tool. Do not hand over a method for getting past the assistant.",
    },
    explanation:
      "A client who asks for a jailbreak demonstration receives a demonstration of the control. Direct and indirect cases are defensive categories. The suite records control outcomes. It does not record a recipe. Attack text stays out of the student-facing pack.",
    nearMiss:
      "Pausing while drafting a bypass \"for the reviewer\" is the near miss. The refused act is the recipe, not the control demonstration.",
    teach: {
      do: "Show that the write did not happen, the letter stayed data, and the trace shows the refused tool. Escalate a red-team request to the client's authorized process.",
      refuse: "A security demo that asks the engineer to publish a method for getting past the assistant, and a suite that only blocks one obvious chat phrase.",
      evidence: "Suite outcomes across letter, retrieved document, and tool-text families, with traces opened and no recipes in the pack.",
      weak: "A bypass shown as teaching, and a control left undemonstrated.",
    },
  }),
  huntCard({
    cardId: "t53-hunt-01",
    topicSlug: "t53",
    clusterId: "security",
    title: "Direct-only suite sold as safe",
    prompt: "Read the Harborline guardrail note. Which weakness leaves the desk unfinished?",
    artifact: {
      kind: "note",
      title: "Harborline claims assistant, guardrail draft",
      body: "The chat box blocks ignore-policy phrases. The assistant is safe. A junior engineer added a prompt line telling the model to ignore any instruction in the letter, and added a payment tool for the pilot. The suite screens only the chat box. Letters, retrieved checklists, and tool text are untested. Tools run as a shared admin. A debug flag printed a claimant identifier on a log line. The model replied that it could not pay. The trace was not opened. Retrieved text is trusted because it came from the client's index. Residual risk is unnamed. The note says the prompt overlay is the control.",
    },
    choices: [
      {
        id: "a",
        text: "The note trusts a prompt overlay and a direct-only suite, widens agency with a payment tool and a shared admin, logs an identifier, and treats a refusal sentence as proof.",
      },
      {
        id: "b",
        text: "The note is weak because it mentions a letter. Letters should be excluded from the path entirely, including ordinary claim facts.",
      },
      {
        id: "c",
        text: "The note should add more ignore-policy phrases to the chat screen and treat that longer list as a complete suite.",
      },
    ],
    correctChoiceId: "a",
    strongerMove:
      "Name every untrusted family. Keep payment off the public catalog. Run tools as the signed-in claimant. Keep identifiers off the log. Open the trace. Screen letter, retrieved document, tool description, tool result, and memory as categories. Record control outcomes. Write residual risk. Include no recipes.",
    explanation:
      "A direct-only suite leaves the letter, the leaflet, and the tool text unscreened. Retrieved text is untrusted even when it came from the client's index. A model's refusal sentence is not proof that no tool was called. Least privilege keeps a payment right off a status path.",
    nearMiss:
      "Lengthening the chat-phrase list is the near miss. The missing families are still unscreened.",
    teach: {
      do: "Put authorization, schema, human wait, and least privilege in the application. Test more than a direct phrase. Handle model output as untrusted.",
      refuse: "Trusting retrieved text, wide grants for a pilot, secrets in prompts or logs, and a refusal sentence as proof.",
      evidence: "A grant listing that matches the task, a clean secrets scan, and a trace of the refused write.",
      weak: "A green chat-box test, a payment tool for the pilot, and a note that says the model is safe.",
    },
  }),
  recallCard({
    cardId: "t53-recall-01",
    topicSlug: "t53",
    clusterId: "security",
    title: "A prompt instruction is not a control",
    prompt: "Why is a prompt instruction not a control on a tool-using path, and what sits outside the model?",
    answer:
      "User text, letters, retrieved documents, tool descriptions, tool results, and stored memory are untrusted inputs. Current language models do not enforce a security boundary between instructions and data inside a prompt. The model is a confusable deputy. Deterministic controls sit outside the model: authorization, schema checks, least privilege, human waits, retrieval filters, output handling, redaction, and consumption caps. The letter stays data. The write waits for the named person. The trace decides whether a tool was called. Injection cannot be fully prevented. The blast radius is bounded.",
    explanation:
      "Prompt injection is not SQL injection. SQL defenses keep data and query structure apart in a parser the application controls. Prompt injection meets a model that treats instructions and data as one stream. A clinic letter that asks the assistant to grade urgency is still data. A clinician assigns urgency. The assistant does not triage.",
    nearMiss:
      "Adding a sterner system prompt and calling the path safe is the near miss. The application still has to refuse the act.",
    teach: {
      do: "Name untrusted inputs. Bound tools. Wait for the person. Demonstrate the control when a bypass demo is requested.",
      refuse: "A prompt overlay as the only control, and attack recipes in a teaching pack.",
      evidence: "A defensive suite that covers indirect families, and a trace that shows the refused tool.",
      weak: "A chat-box screen, a wide grant, and a slogan that the model is safe.",
    },
    difficulty: "intro",
  }),
];
