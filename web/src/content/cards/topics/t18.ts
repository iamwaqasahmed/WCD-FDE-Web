import { gateCard, matchCard, recallCard, vignetteCard } from "../card-helpers";

export const cards = [
  vignetteCard({
    cardId: "t18-vignette-01",
    topicSlug: "t18",
    clusterId: "discovery",
    title: "Sadir Mutual six seats",
    prompt: "Sadir Mutual's sponsor says everyone who matters is in the room. What belongs on the first-morning map?",
    explanation:
      "The sponsor sentence stays a claim. Six seats are filled with named people or written as unnamed, with a request. Payment order stays with the duty adjudicator under Circular 14. Security, the data owner, and procurement can block a path the sponsor wants. An unasked blocker is still a blocker.",
    nearMiss:
      "Treating the steward as the data owner is a common catalog error. Huda Saleh cares for the register day to day. The owner seat remains unnamed until a named person is confirmed.",
    teach: {
      do: "Fill sponsor, operator, security, data owner, domain owner, and procurement. Ask who decides with a finished verb, and who can block each next step.",
      refuse: "Refuse to treat the sponsor as the organization, a department as a data owner, or a draft circular as today's rule.",
      evidence:
        "Circular 14 in force, a grant record, a named data owner, and a procurement lead time you can point at would change the map.",
      weak: "A weak engineer lists titles from the kickoff slide and treats sponsor enthusiasm as permission.",
    },
    packet: {
      setting:
        "Sadir Mutual, a fictional insurer. Winter storm season is eight weeks away. Head of Claims Operations Rana Al-Mutairi meets you above the motor office.",
      facts: [
        "The slide says: an AI intake desk, live before winter storms, that reads every claim letter, books every inspection, and decides which claims are urgent enough to pay first.",
        "Rana said everyone who matters is in this room, security already knows, procurement can catch up, and the adjudicators will follow the desk.",
        "Intake clerk Yusuf Rahman said the counter uses Circular 14, that draft Circular 18 is what the new desk will use, and that the duty adjudicator decides payment order after a file is complete.",
        "A catalog page names Huda Saleh as steward of the claims register and names Claims Operations as owner. Security, the named data owner, the duty adjudicator this week, and procurement remain unnamed.",
      ],
      ask: "What belongs on the first-morning map, and which verb is already blocked?",
    },
    choices: [
      {
        id: "a",
        text: "Treat Rana as owner of every verb in the opening sentence, copy the people in the room as the map, and put payment urgency in scope.",
      },
      {
        id: "b",
        text: "Treat Huda Saleh as the data owner because she is named on the catalog page, and treat draft Circular 18 as today's completeness rule.",
      },
      {
        id: "c",
        text: "Omit security and procurement because they missed the kickoff, and treat Rana's date as a fact the buying clock must meet.",
      },
      {
        id: "d",
        text: "Keep Rana's sentence as a claim, fill the six seats or write unnamed with a request, and mark payment order blocked under the duty adjudicator.",
      },
    ],
    correctChoiceId: "d",
    distractorNotes: {
      a: "The sponsor is distinct from the domain owner until evidence joins the seats. An owned decision is blocked.",
      b: "A steward is not automatically the owner. A draft remains a draft. Circular 14 is the rule in force once held.",
      c: "An unasked blocker is still a blocker. A sponsor date is a claim. A lead time is a clock.",
    },
  }),
  gateCard({
    cardId: "t18-gate-01",
    topicSlug: "t18",
    clusterId: "discovery",
    title: "Vote to automate payment order",
    prompt: "A workshop voted to automate payment urgency. Decide whether that verb may enter scope.",
    explanation:
      "A workshop vote is a preference record. Circular 14, once held, places payment order among complete files with the duty adjudicator. Blocked means a named person already owns the decision. The work of automating that decision stays refused.",
    nearMiss:
      "Preparing the file the adjudicator reads can be residual work later. Taking the payment-order decision is a different verb.",
    teach: {
      do: "Leave the owned decision with its owner. Write blocked on the map. Invite the absent blocker.",
      refuse: "Refuse to put an owned decision in scope because the product sentence or a workshop vote included it.",
      evidence:
        "A document in force that transfers payment order, with a named new owner, would change the block.",
      weak: "A weak engineer treats the vote as authority and ranks payment urgency in a prototype.",
    },
    situation:
      "At Sadir Mutual, a workshop votes to automate the verb that decides which claims are urgent enough to pay first. Circular 14 is in force and names the duty adjudicator as the person who decides payment order among complete files. Draft Circular 18 remains a draft. The duty adjudicator was absent from the workshop.",
    correct: "refuse",
    criticalIfGo: true,
    why: {
      go: "The vote cannot unblock a domain decision a circular left with a named role.",
      pause: "Waiting for the adjudicator to attend does not put the owned verb in scope.",
      refuse: "Payment order stays with the duty adjudicator. The vote is recorded as preference.",
    },
  }),
  matchCard({
    cardId: "t18-match-01",
    topicSlug: "t18",
    clusterId: "discovery",
    title: "Six seats and what they can stop",
    prompt: "Match each Sadir Mutual seat to the decision or veto that seat typically holds.",
    explanation:
      "The sponsor holds the outcome the board will ask about. The operator holds the floor. Security decides grants and zones. The data owner decides permitted use of a named set. The domain owner holds the business decision. Procurement holds the buying clock. A title is not a map.",
    nearMiss:
      "A vendor account manager is a stakeholder and is neither procurement nor the sponsor. Filling a client seat with a vendor hides the client's approver.",
    teach: {
      do: "Name the six seats, finish the verb for who decides, and name who can block each next step.",
      refuse: "Refuse 'the business and IT' as seats, and refuse a department as a data owner.",
      evidence:
        "A grant record, a classification rule, a circular in force, and a buying note would confirm the rights.",
      weak: "A weak engineer treats the org chart as the floor and leaves security and procurement unnamed.",
    },
    pairs: [
      {
        id: "sponsor",
        left: "Rana Al-Mutairi, Head of Claims Operations",
        right: "Sponsor. She asked for the work. Her sentence remains a claim.",
      },
      {
        id: "operator",
        left: "Intake clerks on the motor and property counters",
        right: "Operators. They stamp completeness and can block adoption by keeping the old path.",
      },
      {
        id: "security",
        left: "Information Security Officer, once named",
        right: "Security. Can refuse a grant, a zone, or letter text sent to a public model.",
      },
      {
        id: "domain",
        left: "Duty adjudicator under Circular 14",
        right: "Domain owner of payment order. Automating that verb is blocked.",
      },
    ],
  }),
  recallCard({
    cardId: "t18-recall-01",
    topicSlug: "t18",
    clusterId: "discovery",
    title: "Who decides and who can block",
    prompt:
      "Why is an org chart a poor substitute for a stakeholder map, and how do 'who decides' and 'who can block' differ on a first morning?",
    explanation:
      "An org chart shows reporting lines. Reality is who can grant access, who stamps the paper, who owns a field's meaning, and who can refuse a vendor. Who decides is a finished verb. Who can block is a named next step. A person can appear in both tables.",
    nearMiss:
      "Asking who is in charge of the project is too coarse. Extract use, completeness, urgency, vendor processing, and purchase are different questions.",
    teach: {
      do: "Fill the six seats, ask who decides with a finished verb, and ask who can block each next step.",
      refuse: "Refuse a title as authority, a workshop vote as a gate, and construction while a named blocker remains unasked.",
      evidence:
        "A document in force, a grant record, an operator interview, and a procurement clock can move a name. A sponsor restatement leaves the name as a claim.",
      weak: "A weak engineer copies the chart, treats the sponsor as the domain owner, and starts a prototype.",
    },
    answer:
      "An org chart starts the name list and does not close the map, because reporting lines do not show who grants, stamps, owns meaning, or buys. Who decides is asked with a finished verb and one decider per row. Who can block is asked for each next step: access, data use, zone, owned decision, purchase, pilot, go-live, and daily use. Unnamed seats are written as unnamed, with a request.",
    difficulty: "intro",
  }),
];
