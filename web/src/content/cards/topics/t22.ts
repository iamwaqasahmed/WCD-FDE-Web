import { matchCard, recallCard, sequenceCard, vignetteCard } from "../card-helpers";
import type { CardFile } from "../types";

export const t22Cards: CardFile[] = [
  vignetteCard({
    cardId: "t22-vignette-01",
    topicSlug: "t22",
    clusterId: "data",
    title: "Open cases on the Qasr Mutual pack",
    prompt: "What should Tuesday's pack print for the director's open-cases request?",
    packet: {
      setting:
        "Qasr Mutual is an invented regulated insurer. Deskline is the contact center. Adjura holds claims. Conduct holds complaint files. Coverly administers a health-benefits book. The warehouse mart unions open rows.",
      facts: [
        "The weekly pack prints open cases: 3,180. The union is 2,714 Deskline tickets, 46 Conduct files, and 220 Coverly authorizations.",
        "Adjura's open-claim count is 1,142. Claims never entered the union, because Adjura's extract used claim_id rather than case_id.",
        "Deskline defines case as one conversation ticket. Conduct defines case as one conduct file. Coverly defines case as an authorization request.",
        "A warehouse analyst offers to union the four extracts on customer_id and deduplicate.",
        "One motor loss produced four Deskline tickets and one Adjura claim.",
      ],
      ask: "The operations director asks for one number of open cases by Tuesday.",
    },
    choices: [
      {
        id: "a",
        text: "Keep 3,180, because the warehouse already unioned the open rows and the director asked for one operational picture.",
      },
      {
        id: "b",
        text: "Print 1,142 open claims as the only figure, because a claim is the only object that can honestly be called a case.",
      },
      {
        id: "c",
        text: "Join Deskline, Conduct, Coverly, and Adjura on customer_id, collapse to one row per customer, and print the distinct-customer count as open cases.",
      },
      {
        id: "d",
        text: "Print four named figures: open claims, open conversations, open conduct files, and open authorizations. Each figure carries unit, owner, clock, and window. Leave 3,180 labeled as a warehouse union of unlike rows.",
      },
    ],
    correctChoiceId: "d",
    distractorNotes: {
      a: "The printed 3,180 counted source rows of unlike grain. A shared label is a collision until the definitions agree.",
      b: "Open claims are one honest figure. Conversations, conduct files, and authorizations remain real open work with their own units. The pack may show all four.",
      c: "customer_id is a warehouse key copied from whichever extract loaded last. A join on that key treats unlike objects as one person.",
    },
    explanation:
      "Purpose comes first. The Tuesday decision needs named counts, each with a unit. Deskline case, Conduct case, Coverly case, and Adjura claim are different objects. The pack may show a small table of named counts. It adds none of them into one open-cases tile. Identity matching waits until the unit is written.",
    nearMiss:
      "Replacing 3,180 with the claims count looks like a grain repair. It hides three other open-work objects the director still needs to see.",
    teach: {
      do: "Write local definitions beside the systems that hold them, name the grain of every count, and print unlike units on separate lines.",
      refuse: "Refuse a summed tile of unlike units, a join on a shared label, and a person count invented from contact rows.",
      evidence: "A written definition, in force, that two local words name the same object at the same grain, plus a sample of rows that obeys that definition, would reopen a join.",
      weak: "A weak engineer unions every extract named case and publishes the fluent total.",
    },
  }),
  matchCard({
    cardId: "t22-match-01",
    topicSlug: "t22",
    clusterId: "data",
    title: "Local words and engagement objects",
    prompt: "Match each local word at Qasr Mutual to the engagement object the mapping note would write.",
    pairs: [
      {
        id: "p1",
        left: "Deskline case: one conversation ticket.",
        right: "Conversation. A ticket is not a claim and is not a conduct file.",
      },
      {
        id: "p2",
        left: "Polis customer: the policyholder named on the policy.",
        right: "Policyholder. A party role on one policy, owned by Polis.",
      },
      {
        id: "p3",
        left: "Coverly invoice patient: the member named on a provider invoice.",
        right: "Member, after the member number is confirmed. The invoice person is not the Deskline caller.",
      },
      {
        id: "p4",
        left: "Mart customer_id: identifier copied from whichever extract loaded last.",
        right: "Maps to nothing until the source system is named. The warehouse key is not Person.",
      },
    ],
    explanation:
      "A mapping names source object, engagement object, grain, allowed join, and forbidden join. Local words stay in the mapping table. Engagement words serve the metric and the new store. Mart customer_id stays a warehouse key until lineage names the source.",
    nearMiss:
      "Mapping Coverly patient to Person looks tidy. The invoice names a member. The Deskline ticket may have been opened by the subscriber. Those objects stay apart.",
    teach: {
      do: "Keep local aliases, write the engagement object, and name the forbidden translation beside the allowed one.",
      refuse: "Refuse a glossary that never writes grain, and refuse a warehouse key treated as a person.",
      evidence: "An owner definition that Coverly invoice patient means the subscriber would change that mapping, after a sample of rows agrees.",
      weak: "A weak engineer joins every table that carries customer_id and calls the result a customer master.",
    },
  }),
  sequenceCard({
    cardId: "t22-sequence-01",
    topicSlug: "t22",
    clusterId: "data",
    title: "Purpose, then mapping, then join",
    prompt: "Order the domain-modeling steps for a colliding noun.",
    items: [
      { id: "purpose", text: "Name the decision the model must support, and leave objects that decision does not need as non-goals." },
      { id: "collect", text: "Collect nouns from the floor and from each system of record, and write each local definition beside its owner." },
      { id: "grain", text: "Name the grain of every extract the outcome will count or join, and name the system of record for each object." },
      { id: "map", text: "Write mappings, allowed traversals, and refused joins, including the harm each refusal avoids." },
      { id: "count", text: "Print counts that name the unit, and start identity matching only inside one object type." },
    ],
    correctOrder: ["purpose", "collect", "grain", "map", "count"],
    dependencies: [
      ["purpose", "collect"],
      ["collect", "grain"],
      ["grain", "map"],
      ["map", "count"],
    ],
    explanation:
      "A domain model is a decision artifact. Purpose first. Local definition second. Grain and owner third. Mapping fourth. Join and count last. Matching two rows is honest only after the model has said what kind of thing those rows claim to be.",
    nearMiss:
      "Starting from the warehouse union, or starting identity matching before the unit is written, manufactures overlays and fluent totals.",
    teach: {
      do: "Write purpose, local definitions, grain, owner, mapping, refused join, and named counts, in that order.",
      refuse: "Refuse an enterprise rename that leaves source systems unchanged, and refuse a vendor load as a substitute for definitions.",
      evidence: "A sample of rows that breaks a shared label, or an owner who writes a new definition in force, would change the model.",
      weak: "A weak engineer models every table in the estate and still cannot name the unit of the Tuesday figure.",
    },
  }),
  recallCard({
    cardId: "t22-recall-01",
    topicSlug: "t22",
    clusterId: "data",
    title: "A shared label is a collision",
    prompt:
      "When two systems both say customer, case, or patient, what does the engineer write before any join, count, or assistant answer treats those words as one object?",
    answer:
      "The engineer writes the object, the grain, the identifier, the owner of the fact, and the mapping if the objects differ. A shared label stays a collision until the definitions agree. Local words may stay local. The engagement writes the translation. A join that treats two definitions as one object is refused, with the harm named and the evidence that would allow a later join.",
    explanation:
      "Customer, case, and patient travel across estates. The grain does not. A CRM customer can be anyone who called. A policy customer can be the party who signed. A contact-center case can be a conversation. A claims file can be a loss. Until those sentences are written, a count of customers or open cases is a claim.",
    nearMiss:
      "Writing a glossary of the three words without grain, owner, and refused joins leaves the warehouse free to union unlike extracts.",
    teach: {
      do: "Treat a shared label as a collision, write local definitions, and map before joining.",
      refuse: "Refuse a join, a count, a retrieval index, or an assistant answer that treats a shared label as a shared object.",
      evidence: "A signed mapping, plus a sample of rows that obeys it, would let a later join proceed.",
      weak: "A weak engineer assumes that matching column names name matching objects.",
    },
  }),
];

export const cards = t22Cards;

