import { gateCard, huntCard, recallCard, vignetteCard } from "../card-helpers";

export const cards = [
  vignetteCard({
    cardId: "t13-vignette-01",
    topicSlug: "t13",
    clusterId: "discovery",
    title: "Sahl Mutual after the opening line",
    prompt: "The Sahl Mutual clerk has repeated the opening line. What do you write, and what do you ask next?",
    explanation:
      "The sponsor sentence stays a claim, including the date and the product name. An opening line is also a claim. If the question returns that line, the question missed. The stronger follow-up asks for a past instance: last Thursday's returned claim. That Thursday remains a claim until a held file supports it.",
    nearMiss:
      "Recording the clerk's opening line and closing the notebook feels complete because a sentence was captured. The session has not yet asked for a document, a clock, or a past instance.",
    teach: {
      do: "Keep the sponsor sentence as a claim. After the clerk opening line, ask for last Thursday's returned claim and write the miss.",
      refuse: "Refuse to treat the sponsor sentence as the plan, and refuse to stop at the opening line.",
      evidence:
        "A held intake log for Thursday, or Claims Circular 9 in the pack, would turn some of Thursday's sentences into facts. A watched instance that contradicts the spoken account would change the note.",
      weak: "A weak engineer interviews the sponsor, records the slogan, and starts building.",
    },
    packet: {
      setting:
        "Sahl Mutual, a fictional private insurer. East Desk intake. The Head of Claims Operations, Layla Farouk, has already given the kickoff sentence.",
      facts: [
        "The slide sentence, in the director's words: an AI claims assistant, live before renewal season, that takes first notice of loss, answers policy questions, and tells every claimant when the claim will be paid.",
        "The date and the product name sit inside that sentence. No intake log is held.",
        "The intake clerk opened with: \"The board already knows the backlog.\" You asked how the desk was going. The clerk repeated the opening line.",
        "Claims Circular 9 has been named and is absent from today's pack.",
      ],
      ask: "What do you write, and what do you ask next?",
    },
    choices: [
      {
        id: "a",
        text: "Copy the sponsor sentence into the plan, treat the renewal date as a commitment, and close the clerk interview because the backlog is already known.",
      },
      {
        id: "b",
        text: "Ask whether the clerk would use the proposed assistant, and treat a polite yes as evidence that first notice is ready to automate.",
      },
      {
        id: "c",
        text: "Keep the sponsor sentence as a claim, write the miss, and ask the clerk to walk through last Thursday's returned claim.",
      },
      {
        id: "d",
        text: "Record the opening line as the interview result, paraphrase it inside quotation marks, and request no log.",
      },
    ],
    correctChoiceId: "c",
    distractorNotes: {
      a: "The sponsor sentence is a proposed hire. Discovery lists the jobs. It does not turn the wish into scope.",
      b: "A hypothetical future invites a polite answer. A past instance asks for a Thursday that already happened.",
      d: "Quotation marks hold exact words. The opening line is a claim, and the session has not yet moved past it.",
    },
  }),
  gateCard({
    cardId: "t13-gate-01",
    topicSlug: "t13",
    clusterId: "discovery",
    title: "Claimant letter read into the note",
    prompt: "The clerk offers to read a sample letter aloud. Decide whether that reading may enter the travelling note.",
    explanation:
      "Past-instance interviewing has a privacy duty. Ask for the sequence and the artifact type. Leave claimant names, identifiers, and full letter text out of notes that will travel. Record that a first-notice letter of that type is used, and request the paper through the access path if the day's task needs it.",
    nearMiss:
      "Hearing the letter in the room can help you understand the form. Copying the personal text into a note that will travel is a different act.",
    teach: {
      do: "Record the artifact type, the decision, and the clock. Leave personal text out of notes and prompts.",
      refuse: "Refuse to paste a claimant letter into the note or into a coding assistant for context.",
      evidence:
        "An access grant and a classification rule that allow that field in that store would change what may be held. They would still not make a travelling paste the default.",
      weak: "A weak engineer pastes the letter so a later reader can see the domain.",
    },
    situation:
      "At Sahl Mutual East Desk, the intake clerk offers to read a sample claimant letter aloud so you can capture the wording. The letter contains a claimant name, a policy number, and incident details. Your interview note will leave the desk. No access grant has authorized personal letter text in that store.",
    correct: "refuse",
    criticalIfGo: true,
    why: {
      go: "The letter text would become a copy in a note that travels, without a grant for that field.",
      pause: "Waiting to tidy the note later still leaves personal text in the draft that will travel.",
      refuse: "Decline the reading of personal text. Record that a first-notice letter of that type is used.",
    },
  }),
  huntCard({
    cardId: "t13-hunt-01",
    topicSlug: "t13",
    clusterId: "discovery",
    title: "Notes that cannot be reconstructed",
    prompt: "These notes are offered as the East Desk interview record. Which weakness do the notes actually contain?",
    explanation:
      "A reconstructable note holds metadata, exact quotations, claim labels, the follow-up that moved past the opening line, and open questions with an owner. Thursday's bounce remains a claim until a held log supports it. A cleaned paraphrase inside quotation marks is not a quotation.",
    nearMiss:
      "The missing owner on the open question is already a gap. Promoting Thursday to a measured fact, beside a paraphrase in quotation marks, is the defect that would send a later reader to the wrong evidence.",
    teach: {
      do: "Keep quotations exact, label claims, write the follow-up, and give every open question an owner.",
      refuse: "Refuse a walked-through Thursday as a measured fact, and refuse an open question with no person and no next request.",
      evidence:
        "The Thursday intake log, with event time and processing time named, would support a fact about that bounce.",
      weak: "A weak engineer writes a slogan transcript and treats the session as complete.",
    },
    artifact: {
      kind: "note",
      title: "Sahl Mutual East Desk notes, offered as complete",
      body: "The clerk confirmed the board backlog. \"The desk is struggling and needs the assistant.\" Last Thursday's returned motor claim is a measured fact: status stayed received. Circular 9 is in force. Next: start building the assistant. Open question: more information needed.",
    },
    choices: [
      {
        id: "a",
        text: "The notes name East Desk, which a reconstructable record is not allowed to include.",
      },
      {
        id: "b",
        text: "The notes mention a motor claim, and interview notes may record only sponsor vocabulary.",
      },
      {
        id: "c",
        text: "The notes mention building, which means discovery has already closed the stage gate.",
      },
      {
        id: "d",
        text: "The notes put a paraphrase in quotation marks, promote Thursday to a measured fact, treat an absent circular as in force, and leave the open question without an owner.",
      },
    ],
    correctChoiceId: "d",
    strongerMove:
      "Quote the opening line, write the missed question, ask for last Thursday's returned claim, keep Thursday as a claim until the log is held, mark Circular 9 as named and absent, and name the owner of each open question.",
  }),
  recallCard({
    cardId: "t13-recall-01",
    topicSlug: "t13",
    clusterId: "discovery",
    title: "Claim, request, and fact at Sahl Mutual",
    prompt:
      "Give one Sahl Mutual example of a claim, a request, and a fact, and say what you do with each kind of sentence.",
    explanation:
      "A claim is their sentence or a figure they published. A request is what you will do next. A fact is a sentence you can point at in a file, a log, or a measurement you hold. The sponsor sentence stays a claim. Obtaining Circular 9 is a request. The held claims procedure saying a named SIU officer owns fraud referral is a fact if you hold that procedure.",
    nearMiss:
      "Calling the clerk's Thursday walkthrough a fact is the usual slip. A vivid recollection remains a claim until a held file supports it.",
    teach: {
      do: "Write claims in their words, make requests finishable, and cite the file for every fact.",
      refuse: "Refuse to promote a leader's figure or a walked-through Tuesday into a measured fact.",
      evidence:
        "A held procedure, a held log, or a watched instance can move a sentence. Two disagreeing documents stay as two accounts.",
      weak: "A weak engineer copies the sponsor sentence into the plan and treats interview confidence as evidence.",
    },
    answer:
      "Claim: Layla Farouk's sentence that an AI claims assistant will be live before renewal season. Request: obtain Claims Circular 9 and last Thursday's intake log through the named access path. Fact: the held claims procedure says a named SIU officer owns fraud referral. Write the claim in their words, make the request an action you can finish, and cite the file for the fact.",
    difficulty: "intro",
  }),
];
