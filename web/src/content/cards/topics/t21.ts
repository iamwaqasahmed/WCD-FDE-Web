import { gateCard, huntCard, matchCard, vignetteCard } from "../card-helpers";
import type { CardFile } from "../types";

export const t21Cards: CardFile[] = [
  vignetteCard({
    cardId: "t21-vignette-01",
    topicSlug: "t21",
    clusterId: "data",
    title: "A shared phone on the Qamar portal",
    prompt: "What identity disposition should the written rule assign to this pair?",
    packet: {
      setting:
        "The invented Qamar Housing Support Office runs a municipal benefits portal. The board wants a count of people currently receiving housing support. One person is one human being. A row is one line in the extract.",
      facts: [
        "A parent and an adult child share a phone, an address, and a household number.",
        "The intake desk collapsed them into one portal line because the desk treated the household as the unit.",
        "The two rows carry different names, different dates of birth, and different local case numbers.",
        "A reminder path could still use the shared phone as a contact, with consent recorded separately.",
        "A vendor offers to merge on any shared civil identifier or phone and return a single beneficiary view.",
      ],
      ask: "The caseworker asks whether the two rows should be merged so Monday's reminder list is shorter.",
    },
    choices: [
      {
        id: "a",
        text: "Keep the two people apart. The shared phone opens an inspection. Remaining fields disagree, so the merge is refused. The household number stays available for household-income work, and the phone may remain a contact path.",
      },
      {
        id: "b",
        text: "Merge the rows, because a shared phone, address, and household number are enough identity evidence for one beneficiary.",
      },
      {
        id: "c",
        text: "Drop both rows from the caseload until a referential lookup confirms which person owns the phone.",
      },
      {
        id: "d",
        text: "Count the collapsed portal line as one person, because the extract currently stores one row and the board asked for a cleaned caseload.",
      },
    ],
    correctChoiceId: "a",
    distractorNotes: {
      b: "A shared phone, address, or household number is inspection evidence. Households share those fields. Agreement on them leaves the merge open until remaining fields are compared.",
      c: "Dropping weak-evidence rows removes people from the operation. The pair stays in the caseload as two people after the refuse rule.",
      d: "One person is not one row. The collapsed line is one row and two people. A row count is a property of the file.",
    },
    explanation:
      "One person is not one row. A shared identifier opens inspection and leaves the merge open. The parent and the adult child remain two people when names, dates of birth, and local case numbers disagree. A false merge can attach one person's payment, letter, or status answer to the other person. Contact and identity stay separate objects. The board figure is a person count after the rule, with the row count beside it.",
    nearMiss:
      "Merging to shorten the reminder list treats a contact path as identity. The list can stay shorter by sending to a consented shared phone while the two people remain two clusters.",
    teach: {
      do: "Name the unit, open the pair on the shared phone, compare remaining fields, and write link, refuse, or review.",
      refuse: "Refuse a merge on a shared phone, a shared household number, or a reused local identifier without remaining-field evidence.",
      evidence: "A source statement that the two rows name the same issued identifier, or a reviewed sample that shows the refuse rule is splitting one person, would reopen the pair.",
      weak: "A weak engineer merges on the first shared field that looks unique, then reports the shorter list as a cleaned caseload.",
    },
  }),
  gateCard({
    cardId: "t21-gate-01",
    topicSlug: "t21",
    clusterId: "data",
    title: "A reused case number after migration",
    prompt: "Should these two Qamar rows be merged on the shared local case number?",
    situation:
      "After the portal migration, two people carry the same local case number in different years. The names differ. The dates of birth differ. A case-number block proposed the pair. The catalog states that local case numbers were unique only inside each neighborhood office before the merger, and that numbers were recycled. No replacement field names an earlier identifier. The vendor asks to auto-merge on the shared case number so the caseload count falls.",
    correct: "refuse",
    criticalIfGo: true,
    why: {
      go: "A reused local case number is weak identity evidence. Auto-merge would collapse two people into one cluster and can send a payment or a letter to the wrong person.",
      pause: "A pause fits when remaining fields mostly agree and the catalog window is still unread. Here the names and dates of birth already disagree, and the catalog already states reuse.",
      refuse: "Refuse the merge. Keep the two people apart, store the refused link, and leave the shared number as a proposal that the written rule declined.",
    },
    explanation:
      "One person is not one row, and one reused identifier is not one person. A local case number is unique only inside the window the catalog states. After recycling, the same number can sit on two people. The refuse rule sits above a deterministic-looking key. False merge is the error this payment path refuses first.",
    nearMiss:
      "Sending the pair to review is the right band when demographics mostly agree. Disagreeing names and dates of birth, plus a catalog that states reuse, close the merge as a refuse.",
    teach: {
      do: "Treat the shared case number as a blocking proposal, compare remaining fields, and store the refused link.",
      refuse: "Refuse a merge on a reused id without evidence that the catalog window still makes that number unique to one person.",
      evidence: "A catalog window that shows the number was never recycled, plus agreeing demographics, would reopen the pair.",
      weak: "A weak engineer treats any repeated case number as a duplicate row and deletes one of the people.",
    },
  }),
  huntCard({
    cardId: "t21-hunt-01",
    topicSlug: "t21",
    clusterId: "data",
    title: "A caseload slide that counted the file",
    prompt: "Which defect in this board note is the identity failure?",
    artifact: {
      kind: "dashboard",
      title: "Qamar Monday caseload, first slide",
      body: "People currently receiving housing support: 12,408. Method: COUNT of rows on the Monday extract. Shared phones were merged so each household appears once. Visitor numbers and later residency numbers were left as separate rows because the case numbers differ. Default date of birth 1900-01-01 was treated as a matching date. Identifying names were pasted into the slide notes.",
    },
    choices: [
      {
        id: "a",
        text: "The slide used a Monday extract, which is always the wrong weekday for a caseload figure.",
      },
      {
        id: "b",
        text: "The slide named housing support, which is a household benefit, so the only honest unit is the household and the person count should be dropped.",
      },
      {
        id: "c",
        text: "The slide reported a row count as a person count, merged households on shared phones, split a recorded replacement, and treated a default birth date as identity.",
      },
      {
        id: "d",
        text: "The slide kept visitor rows, which should have been deleted because a visitor number is never a person.",
      },
    ],
    correctChoiceId: "c",
    strongerMove:
      "Write the unit as one person. Report the extract row count beside the cluster person count. Keep parent and child apart after a shared-phone inspection. Accept a visitor-to-residency replacement when the residency row names the visitor number it replaces. Treat 1900-01-01 as missingness wearing a value. Keep identifying names in the allowed zone. The board receives counts, the unit, and the identity rule.",
    explanation:
      "A row count is a property of a file. A person count waits until the identity rule has linked rows that belong to one person and kept people apart. Shared phones open inspection. A replacement field that names an earlier identifier is deterministic evidence of one person. A default date of birth agrees across unrelated rows. Identifying fields stay in the zone allowed to hold them.",
    nearMiss:
      "Switching the unit to household can be right for an income rule. The caseload the director asked for is still a person count, because a payment, a letter, and a status answer attach to a person.",
    teach: {
      do: "Name the unit, write accepted links and refused links, and report person count beside row count.",
      refuse: "Refuse a row total as a population, a shared-phone merge, a split replacement, and a default value treated as identity.",
      evidence: "A cluster job that applied the written rule, plus a reviewed sample of false merges and missed links, would let the board figure move from claim toward counted.",
      weak: "A weak engineer totals the spreadsheet, merges households, and pastes names onto the slide.",
    },
  }),
  matchCard({
    cardId: "t21-match-01",
    topicSlug: "t21",
    clusterId: "data",
    title: "Qamar pairs and the written disposition",
    prompt: "Match each candidate pair to the disposition the identity note would write.",
    pairs: [
      {
        id: "p1",
        left: "A parent and an adult child share a phone, an address, and a household number, with different names and dates of birth.",
        right: "Refuse the merge. Shared household fields open inspection. The two people stay apart.",
      },
      {
        id: "p2",
        left: "A residency row names the visitor number it replaces, and the remaining demographics agree.",
        right: "Accept the link as deterministic evidence. Keep both source rows in one cluster.",
      },
      {
        id: "p3",
        left: "Two people carry the same local case number after recycling, with different names and dates of birth.",
        right: "Refuse the merge. A reused id is a proposal. Remaining fields keep the people apart.",
      },
      {
        id: "p4",
        left: "Two unrelated rows share the registration default date of birth 1900-01-01 and little else.",
        right: "Treat the default as weak evidence. Open inspection. Leave the merge open until remaining fields close it.",
      },
    ],
    explanation:
      "Shared phones, household numbers, reused case numbers, and default values open inspection. They do not close a merge. A replacement field that names an earlier identifier is a different class of evidence. The identity note stores refused links so a later audit can see that a shared phone was inspected and declined.",
    nearMiss:
      "Linking the visitor and residency rows is easy to miss if the matcher keys only on the current case number. Leaving those two rows unlinked would be a missed link.",
    teach: {
      do: "Apply the written rule to each pair: link a named replacement, refuse a shared phone or reused id without remaining-field agreement, and keep defaults weak.",
      refuse: "Refuse a vendor auto-merge on any shared field, and refuse a language model as the cluster job.",
      evidence: "A blank replacement field, or a transliteration pair whose remaining fields mostly agree, would send the pair to the residual review band.",
      weak: "A weak engineer uses one shared-field rule for every pair and stores only the accepted links.",
    },
  }),
];

export const cards = t21Cards;

