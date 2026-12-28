import { gateCard, huntCard, recallCard, vignetteCard } from "../card-helpers";

export const cards = [
  vignetteCard({
    cardId: "t15-vignette-01",
    topicSlug: "t15",
    clusterId: "discovery",
    title: "Mira Mutual hypothesis and four tests",
    prompt: "Mira Mutual's director asked for an AI claims desk that decides fraud. How should completeness, status, and fraud be treated after this morning's evidence?",
    explanation:
      "The sponsor sentence is a hypothesis and a claim. Completeness and status are real pains whose requested form is the wrong job, so they reshape. A named fraud officer owns the referral decision, so automating that decision stops. Value, feasibility, data, and harm are scored before ranking.",
    nearMiss:
      "Building the requested chatbot because the sponsor will recognize it skips reshape. Ranking fraud first because the director said so copies the sponsor's ranking into the decision.",
    teach: {
      do: "Write the hypothesis, place the observed problem beside the stated request, score the four tests, and record go, reshape, or stop with a reopener.",
      refuse: "Refuse to treat the sponsor sentence as the problem, and refuse a use case that takes a decision a named person already owns.",
      evidence:
        "A written fraud rule that moves a narrow specified class by a query, leaving residual judgment with the officer, would reopen the stop. A counted bounce extract would firm the completeness reshape.",
      weak: "A weak engineer copies the director's sentence into the problem line and asks a model to flag fraud.",
    },
    packet: {
      setting:
        "Mira Mutual, a fictional regulated insurer. Renewal season is nine weeks away. You have watched intake and read the claims rule in force.",
      facts: [
        "Director Hana Qureshi said: an AI claims desk, live before the renewal window, that reads every file, answers every policyholder, and decides which claims are fraudulent.",
        "Last Tuesday's first ten packets included missing repair invoices and policy numbers that failed the register match. Policyholders call to ask where a claim stands and which papers are still missing.",
        "The fraud officer and the claims rule in force leave the referral decision with a named officer. Investigation papers are outside today's grant.",
        "A vendor offered 68 percent containment from a national insurer pilot and stated that the pilot is not Mira Mutual. The board pack prints a median of 14 days and names logged_at.",
      ],
      ask: "How should the opening sentence be treated, and what happens to completeness, status, and fraud?",
    },
    choices: [
      {
        id: "a",
        text: "Copy the director's sentence into the problem line, rank fraud first, and treat the vendor percent as Mira Mutual's expected result.",
      },
      {
        id: "b",
        text: "Hide the director's sentence so the page stays focused, and build the requested desk because the sponsor will recognize it.",
      },
      {
        id: "c",
        text: "Treat Tuesday's ten packets as a measured baseline, quote the board median without a clock, and go on every listed job.",
      },
      {
        id: "d",
        text: "Keep the director's sentence as a hypothesis, reshape completeness and status onto the observed jobs, and stop the requested fraud decision.",
      },
    ],
    correctChoiceId: "d",
    distractorNotes: {
      a: "The sponsor ranking stays marked as theirs. A vendor figure stays attached to the site that produced it.",
      b: "The stated request stays visible. Reshape keeps the pain and changes the hire.",
      c: "Ten packets are a watched slice. A board median remains a said number until the clock is named.",
    },
  }),
  gateCard({
    cardId: "t15-gate-01",
    topicSlug: "t15",
    clusterId: "discovery",
    title: "Workshop vote to automate fraud",
    prompt: "A workshop ranked the opening wish first. Decide whether fraud decisioning may enter the build list.",
    explanation:
      "A workshop vote is a claim about preference. The claims rule in force leaves referral with a named officer. Stop is a complete professional result. Residual work may later prepare the file the officer reads, with no grade and no referral write, and that reshape is still unapproved.",
    nearMiss:
      "Pausing to collect more fraud examples still leaves the owned decision in the requested form. The vote does not move the rule.",
    teach: {
      do: "Mark the owned decision blocked. Keep the stop on the page as refused work, with the reopener.",
      refuse: "Refuse to automate a decision a named person already owns, even after a workshop vote.",
      evidence:
        "A document in force that transfers a narrow specified class to a query, with residual judgment left with the officer, would reopen the choice.",
      weak: "A weak engineer keeps the fraud model alive to protect the relationship.",
    },
    situation:
      "At Mira Mutual, a workshop votes to build the director's fraud-deciding desk first. The claims rule in force still leaves referral with a named fraud officer. Today's grant excludes investigation papers. No written rule has moved any fraud class to an automatic query.",
    correct: "refuse",
    criticalIfGo: true,
    why: {
      go: "The requested use case would take a decision a named person already owns.",
      pause: "More examples do not change the ownership constraint in the rule in force.",
      refuse: "Fraud decisioning stays stopped. The vote is recorded as preference.",
    },
  }),
  huntCard({
    cardId: "t15-hunt-01",
    topicSlug: "t15",
    clusterId: "discovery",
    title: "A framing note that copies the wish",
    prompt: "This note is offered as the Mira Mutual framing record. Which weakness does the note actually contain?",
    explanation:
      "A framing note keeps the hypothesis visible, writes the observed problem beside it, scores the four tests, and records go, reshape, or stop. A copied sponsor sentence, a vendor percent localized to this desk, and a board median with no clock skip that work.",
    nearMiss:
      "The missing reopener already weakens the note. Copying the wish into the problem line, beside localized vendor and board figures, is the defect that would send later measurement after the wrong job.",
    teach: {
      do: "Keep the stated request visible as a claim. Write the observed problem from files and watches. Score value with a denominator and harm with an owner.",
      refuse: "Refuse a leader's money figure as a measurement, and refuse a person-owned decision as an assistant job.",
      evidence:
        "A counted bounce extract, a named settlement clock, and the claims rule in force would support the observed-problem lines.",
      weak: "A weak engineer ranks use cases by the sponsor's annual impact figure alone.",
    },
    artifact: {
      kind: "note",
      title: "Mira Mutual framing note, offered as complete",
      body: "Problem: an AI claims desk, live before the renewal window, that reads every file, answers every policyholder, and decides which claims are fraudulent. Value: 3.2 million riyals. Containment: 68 percent, now Mira Mutual's result. Settlement: 14 days, measured. Fraud: in scope because the workshop voted. Reopener: none. Gate: treated as closed because the note felt complete.",
    },
    choices: [
      {
        id: "a",
        text: "The note copies the sponsor sentence into the problem line, treats vendor and board figures as this desk's measurements, and puts the owned fraud decision in scope.",
      },
      {
        id: "b",
        text: "The note names a renewal window, which a framing note must omit because dates are never claims.",
      },
      {
        id: "c",
        text: "The note mentions a workshop, and a framing note may record only interviews with clerks.",
      },
      {
        id: "d",
        text: "The note mentions a gate, which framing is forbidden to name until go-live.",
      },
    ],
    correctChoiceId: "a",
    strongerMove:
      "Keep the director's sentence as a hypothesis, write the observed completeness, status, clock, and ownership problems beside it, keep 3.2 million and 68 percent in the claims table, name the settlement clock, stop fraud decisioning, and leave the open gate open.",
  }),
  recallCard({
    cardId: "t15-recall-01",
    topicSlug: "t15",
    clusterId: "discovery",
    title: "Four tests, then go, reshape, or stop",
    prompt:
      "Name the four tests that decide a use case, and say what go, reshape, and stop each require on the page.",
    explanation:
      "Value needs a denominator and the current process as rival. Feasibility sits inside calendar, zones, gates, and operators. Data names system of record, grain, clock, quality, and access. Harm names who is hurt, reversibility, and accountability. Go, reshape, and stop are written with the refused option and the reopener.",
    nearMiss:
      "Scoring attractiveness of a fluent reply before harm is the usual inversion. A human-in-the-loop slogan is not a control until the write path is named.",
    teach: {
      do: "Score value, feasibility, data, and harm of a wrong answer, then write go, reshape, or stop with reopeners and non-goals.",
      refuse: "Refuse a value rank with no denominator, a go on data you do not hold, and a hidden stop.",
      evidence:
        "A missing denominator blocks value. An owned decision blocks automation of that decision. A later circular or measurement can reopen today's choice.",
      weak: "A weak engineer lists features, starts a demo, and treats today's decision as permanent because the workshop voted.",
    },
    answer:
      "Score value with a denominator, feasibility inside the client's constraints, data by system of record, grain, clock, quality, and access, and the harm of a wrong answer with an owner. Go means the four tests can be answered well enough for the next movement the open gate allows. Reshape keeps a real pain and changes the hire. Stop means the engagement will not pursue this use case now. Each decision writes the refused option and the evidence that would reopen it.",
  }),
];
