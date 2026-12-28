import { gateCard, huntCard, sequenceCard, vignetteCard } from "../card-helpers";
import type { CardFile } from "../types";

export const t20Cards: CardFile[] = [
  vignetteCard({
    cardId: "t20-vignette-01",
    topicSlug: "t20",
    clusterId: "data",
    title: "North Quay renamed a required field",
    prompt: "What should happen to North Quay's delivery this morning?",
    packet: {
      setting:
        "Harban Port Authority is an invented port with three container terminals. The interface note in force pins schema version 4. Required fields include berth_id. Last complete file wins. Extra keys are ignored.",
      facts: [
        "North Quay's complete file arrived at 05:41. The header reads vessel_call_id, terminal_id, arrived_at, berthed_at, berth_code, tos_debug.",
        "Version 4 required berth_id. The producer emitted berth_code. The extra key tos_debug is unlisted.",
        "A vendor says berth_code is the same field and asks the consumer to alias it in the loader.",
        "East Mole's file matches version 4. Outer Basin's complete file is still outstanding.",
        "The morning board currently shows a Harban-wide median of 14 hours and the word live.",
      ],
      ask: "The warehouse lead wants North Quay loaded so the combined median can stay on the board.",
    },
    choices: [
      {
        id: "a",
        text: "Alias berth_code onto berth_id in the loader, ignore tos_debug, and publish North Quay so the combined median can stay live.",
      },
      {
        id: "b",
        text: "Load North Quay because the file arrived complete and on time, and treat the rename as a documentation tidy-up for next week's contract draft.",
      },
      {
        id: "c",
        text: "Hold the previous North Quay picture, record the renamed required field as a schema break, and ask the contract owner. Leave the Harban-wide median unpublished while terminals sit on mixed holds.",
      },
      {
        id: "d",
        text: "Drop tos_debug and berth_code, impute berth_id from yesterday's berth for each vessel call, and load the repaired rows.",
      },
    ],
    correctChoiceId: "c",
    distractorNotes: {
      a: "A renamed required field is a schema break until the contract owner confirms a new pin. Silent aliasing invents a synonym the producer never published.",
      b: "Arrival and completeness sit in front of schema. A complete on-time file can still fail the pin. Publication waits on the contract in force.",
      d: "Imputing yesterday's berth invents a fact the producer never emitted. The forensic record names the observed headers and stops.",
    },
    explanation:
      "Schema forensics compares the delivery actually received with the pinned contract. North Quay emitted berth_code where version 4 required berth_id. The consumer does not guess that the two names are the same field. The previous North Quay picture stays, labeled with the hold reason. A combined median across a held picture and other terminals would mix grains and clocks.",
    nearMiss:
      "Loading because the file was complete and on time treats arrival as the whole gate. The pin still has to match. Completeness without schema agreement is an unfinished publication.",
    teach: {
      do: "Profile the delivery, compare it with the pinned contract, hold the previous picture on a schema break, and wait for a contract revision or an owner confirmation.",
      refuse: "Refuse a silent alias, an invented field dictionary, and a combined live median across mixed holds.",
      evidence: "A version-5 contract that adopts berth_code and names the upgrade order would change what the consumer may store.",
      weak: "A weak engineer maps yesterday's sample onto today's headers and keeps the green board.",
    },
  }),
  gateCard({
    cardId: "t20-gate-01",
    topicSlug: "t20",
    clusterId: "data",
    title: "A late complete file outside the window",
    prompt: "May Outer Basin's late file replace yesterday's picture?",
    situation:
      "Harban's contract allows two hours of lateness after the 06:00 due time. After 08:00, a missing complete file holds yesterday's picture and pages the terminal owner. Outer Basin's drop folder showed berth_events_20261226.csv.tmp at 07:10 and no renamed complete file. At 08:05 the complete file appeared, two hours and five minutes late. The loader proposes replacing yesterday's Outer Basin picture because the file is now complete and matches version 4.",
    correct: "refuse",
    criticalIfGo: true,
    why: {
      go: "A complete on-schema file can still sit outside the lateness window. The contract holds yesterday's picture after 08:00. Loading now invents a window the contract omitted.",
      pause: "A pause would fit if the window or the completeness of the file were still unknown. Arrival at 08:05 is outside the written window, and the hold rule is already named.",
      refuse: "Apply the lateness rule the contract wrote. Hold yesterday's Outer Basin picture, label the board with the age and the hold reason, and page the terminal owner.",
    },
    explanation:
      "Lateness is a delivery fact. Completeness sits in front of lateness, and the temporary name at 07:10 was an unfinished transfer. The complete file arrived outside the two-hour window. Last complete file wins only inside the rule the contract wrote. Clearing or replacing the picture after that window needs a newly agreed window, which this morning does not have.",
    nearMiss:
      "Waiting for a quality score looks cautious. The contract already named the hold. The remaining work is to apply that hold and label the tile.",
    teach: {
      do: "Name the late-file event, apply the contract window, keep the previous complete picture, and label the published view with its clocks.",
      refuse: "Refuse an invented lateness window, a load of a temporary name, and a cleared picture on a missed or late night.",
      evidence: "A complete Outer Basin file inside a newly agreed window would change the hold.",
      weak: "A weak engineer loads any complete file that eventually appears, then calls the board current.",
    },
  }),
  huntCard({
    cardId: "t20-hunt-01",
    topicSlug: "t20",
    clusterId: "data",
    title: "A green loader and a quiet median",
    prompt: "Which failure in this validation note is the one that changed the published grain?",
    artifact: {
      kind: "note",
      title: "East Mole load, warehouse habit",
      body: "East Mole file arrived 05:52 and matched schema version 4. Completeness check: 7 null berth_id values. Loader skipped unreadable rows, wrote the remaining rows, and exited 0. Median wait on the loaded table: 11 hours. Job status: success. No quarantine table was written. Empty strings and the sentinel UNKNOWN were counted as present berth identifiers.",
    },
    choices: [
      {
        id: "a",
        text: "The note used hours as the wait unit, which is always weaker than minutes for a berth figure.",
      },
      {
        id: "b",
        text: "The note recorded arrival at 05:52, which is later than North Quay, so East Mole should have been held for lateness.",
      },
      {
        id: "c",
        text: "The note named schema version 4, which is a draft pin and cannot govern a morning load.",
      },
      {
        id: "d",
        text: "The loader dropped failed rows, exited zero, and left no report, so the median moved because the hard rows disappeared.",
      },
    ],
    correctChoiceId: "d",
    strongerMove:
      "Count absent keys, nulls, empty strings, and UNKNOWN sentinels separately. Quarantine the failed rows with the missing-field state on each row. Publish the accepted grain beside the quarantine count. A green exit code is a job status. The validation report is the quality record.",
    explanation:
      "Validation that reports writes pass, fail, counts, slices, and unexpected examples before a load is called successful. East Mole had 7 nulls, 4 empty strings, and 19 UNKNOWN sentinels. A completeness check that counted only nulls reported 7. Silent drop changed the grain of the published table. The median on accepted rows is a different figure from a median that silently omitted the failed calls.",
    nearMiss:
      "Questioning the wait unit is a measurement habit from a neighboring topic. This note's load defect is the silent drop and the collapsed missing-field states.",
    teach: {
      do: "Run the contract checks, keep the report, quarantine failed rows when the contract allows a partial load, and cite the quarantine count beside the figure.",
      refuse: "Refuse a green job as proof of quality, a silent drop as a repair, and a completeness score that treats sentinels as present.",
      evidence: "A producer repair that fills the true berth identifiers, or a contract revision that makes the field optional, would change the hold.",
      weak: "A weak engineer keeps the job green, drops the hard rows, and publishes the quieter median.",
    },
  }),
  sequenceCard({
    cardId: "t20-sequence-01",
    topicSlug: "t20",
    clusterId: "data",
    title: "Honest hops before a published wait",
    prompt: "Order the pipeline hops so a later reader can defend this morning's figure.",
    items: [
      { id: "contract", text: "Read the contract in force: owner, schema pin, required fields, clocks, freshness, lateness, and break action." },
      { id: "forensics", text: "Run schema forensics on the delivery actually received and compare the observed shape with the pin." },
      { id: "missing", text: "Count absent, null, empty, sentinel, and policy-dropped states separately, then apply the late-file and completeness rule." },
      { id: "validate", text: "Run validation that writes a report, quarantine or hold by contract, measure freshness, and write lineage." },
      { id: "publish", text: "Publish only after the report, the freshness check, and the lineage hop exist, or keep the previous complete picture labeled." },
    ],
    correctOrder: ["contract", "forensics", "missing", "validate", "publish"],
    dependencies: [
      ["contract", "forensics"],
      ["forensics", "missing"],
      ["missing", "validate"],
      ["validate", "publish"],
    ],
    explanation:
      "The contract is the rule the next delivery must still meet. A sample illustrates one delivery. Forensics then records what this morning's producer actually emitted. Missing-field states and lateness decide quarantine or hold. Validation, freshness, and lineage come before publication. A consumer that needs a figure today can receive the previous complete picture, labeled with its age and its hold reason.",
    nearMiss:
      "Opening the sample before the contract, or publishing after a green job tick, skips the hops that make the figure defensible.",
    teach: {
      do: "Walk contract, forensics, missing-field counts, late-file rule, validation report, freshness, and lineage before a figure is published.",
      refuse: "Refuse a sample as the contract, a folder path as lineage, and a stale held picture labeled live.",
      evidence: "A complete on-contract delivery, a contract revision in force, or a freshness measurement inside the threshold can reopen publication.",
      weak: "A weak engineer lands, repairs, loads, and publishes in one job with one exit code.",
    },
  }),
];

export const cards = t20Cards;

