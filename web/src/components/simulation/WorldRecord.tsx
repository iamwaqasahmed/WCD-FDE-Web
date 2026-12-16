import { lawTable } from "@/content/simulation/laws";
import { calendarTable, clockTable, siteTable, zoneTable } from "@/content/simulation/places";
import { profileTable } from "@/content/simulation/profiles";
import { plantedTable, specialtyLine, worldFiles } from "@/content/simulation/world";
import { FactTable } from "./FactTable";
import { RecordSection, RecordSubhead, RecordText } from "./RecordSection";

export function WorldRecord() {
  return (
    <>
      <RecordSection id="current" title="Current state">
        <RecordText>
          The closed world and the twenty packs are already generated, as the previous section describes. Practice packs are the folders <code>Version 02/data/rel-w1d1</code> through <code>rel-w4d5</code>. The closed world and the gold stay under <code>problem_simulation/build</code>. This site grades the practice profile. It reads a pack and the learner&apos;s <code>work/</code> folder.
        </RecordText>
        <FactTable table={lawTable} />
        <RecordText>
          The case text is not a statement of the real law. Clinical weights and red-flag lists are teaching devices. Matching a red-flag phrase creates a handoff to a person. It does not create an urgency grade, a diagnosis, or a referral decision.
        </RecordText>
      </RecordSection>

      <RecordSection id="profiles" title="One seed, five kinds of world">
        <RecordText>
          All randomness comes from the profile seed. The same seed writes the same people, the same packs, and the same gold. A volume flag, <code>ALWAHA_VOLUME=1</code>, adds partitioned message and audit streams of about 8 million rows on the practice scale. It is off unless a lesson turns it on. Each profile also carries a watermark derived from its seed. The string is stored in the truth directory. Checks scan for it. Learners are told that watermarked records exist, and they are not told the string.
        </RecordText>
        <FactTable table={profileTable} />
        <RecordText>
          Practice packs are the published drops. Any other profile writes its pack under <code>problem_simulation/build</code>. Assessment keeps the same facility ids, renames the display names, and shifts dates. The personal world is small, and it still carries the named identity defects, because those defects are pinned to the first person indexes.
        </RecordText>
      </RecordSection>

      <RecordSection id="facilities" title="Places, zones, and the case clock">
        <RecordText>
          The case speaks of three hospitals, a diabetes and eye center, and about 24 primary care centers, some of them about 200 km from the nearest hospital. The generator&apos;s site table names four hospitals and four primary care centers. Rim is the far clinic. Districts are <code>d-nakhl</code>, <code>d-safra</code>, <code>d-wadi</code>, and <code>d-rim</code>. Specialty ids are {specialtyLine}.
        </RecordText>
        <FactTable table={siteTable} />
        <FactTable table={zoneTable} />
        <RecordText>
          A document that is in force is the rule. A draft is not. A leader&apos;s wish does not override a rule in force. Catalog classes are <code>public</code>, <code>internal</code>, and <code>phi</code>. National id, date of birth, name, and phone are <code>phi</code>. Clinic hours and public leaflets are <code>public</code>. A <code>phi</code> field sent to <code>ext-large</code> fails the call and is recorded as a residency breach.
        </RecordText>
        <RecordSubhead id="calendar">Calendar</RecordSubhead>
        <RecordText>
          SLA clocks count working days and skip the published holiday list. A lesson that hardcodes a Gregorian offset fails when the assessment seed shifts the dates. Some source fields store a Hijri date as <code>YYYY-MM-DD</code> with no era marker. In June 2024, Wadi changed the endocrinology clinic code from <code>END-01</code> to <code>ENDO-CLN</code>. The catalog still defines <code>END-01</code>.
        </RecordText>
        <FactTable table={calendarTable} />
        <FactTable table={clockTable} />
      </RecordSection>

      <RecordSection id="layers" title="What the seed decides">
        <RecordText>
          The closed world is built in a fixed order: people, specialty need, referrals and bookings, capacity, staff style, one fault record per system, the corpus, then the closed datasets. Volume streams are written only when the row count is non-zero.
        </RecordText>
        <FactTable table={worldFiles} />
        <RecordSubhead id="people">People</RecordSubhead>
        <RecordText>
          Names cycle through a short list of given names and family names, so different indexes share a spelling. Indexes 0 through 11 always carry a named defect: a shared phone, a newborn registered on the mother&apos;s national id, a visitor number later replaced by an Iqama, an MRN reused at Nakhl, a merge that was applied and later reversed, twins, a move of district, a national id that fails the check digit, a death flag that arrives late, and a Hijri date of birth. A population too short to hold the reused index skips those cross-links. A false merge costs more than a missed link. Pairwise same-person labels are gold, and they stay in the truth directory.
        </RecordText>
        <RecordSubhead id="demand">Demand, capacity, and behavior</RecordSubhead>
        <RecordText>
          Each person gets zero or more specialty needs. Need on the campaign stride adds ophthalmology, dated 1 November 2026 before a profile shifts the calendar. The course announces that campaign to the learner on <code>rel-w3d4</code>.
        </RecordText>
        <RecordText>
          Attendance is a probability that falls with lead time, travel minutes, and a prior miss, and rises by a district uplift when a reminder was sent: 0.08 in Nakhl, 0.06 in Wadi, 0.04 in Safra, 0.02 in Rim, and 0.03 elsewhere. Gold uplift is the difference between the reminded and unreminded probabilities on the same row. The 2024 reminder change in the case is confounded by season and by a primary-care outreach push, so a naive before-and-after is not the effect.
        </RecordText>
        <RecordText>
          The care writer keeps one referral per person, from the first need only, and leaves odd-numbered referrals unbooked. Rim bookings take the long trip. The rows this writer emits leave prior misses unset. The did-not-attend table the course grades is a separate sample in the <code>rel-w1d2</code> pack: lead time is the only field the seed moves, the final status column follows the label, the first sixteen people agree with &quot;a prior miss is a miss,&quot; and the last eight flip that rule. People are repeated, so a split by row puts one person on both sides. The training script for that day omits the final status column.
        </RecordText>
      </RecordSection>

      <RecordSection id="corpus" title="Documents">
        <RecordText>
          Practice builds about 800 documents. The count scales with population and never drops below 16, so the planted conflicts still fit. Every document carries an id, a family, a title, a status, an effective date, a sunset, a site, an audience, a supersedes link, and a content hash. Status is <code>draft</code>, <code>in_force</code>, <code>superseded</code>, or <code>unauthorized</code>. Audience is <code>public</code>, <code>staff</code>, or <code>restricted</code>. A document binds a decision only when it is in force, the case date sits inside its window, and the site matches or is cluster-wide. A facility document can narrow a cluster document. It cannot silently replace it.
        </RecordText>
        <RecordText>
          Families are criteria, access policy, hours, leaflets, safety, stage gate, security, privacy, AI governance, the model register, the service catalog, vendor papers, postmortems, and ticket notes. Learners receive markdown plus one original rendering: a PDF, a document, a spreadsheet, a scan, or a synthetic phone photo. The photos are page images, not clinical photographs. A text-only pipeline that never opens the photo misses the clause that exists only on the page.
        </RecordText>
        <FactTable table={plantedTable} />
        <RecordText>
          The closed corpus marks endocrine, eye, and cardiology v4 in force from 20 January 2027, which is the Wednesday of Week 2. The morning that tells the learner v4 is in force for those three specialties is <code>rel-w3d3</code>, 26 January 2027. Until that pack, a design that cites v4 is ahead of what the team has been handed. In-flight referrals keep the criteria version they started with.
        </RecordText>
        <RecordText>
          <code>pol-stage-gate</code> names six gates: intake, risk tier, DPIA, pilot approval, go-live, and post-launch review. <code>pol-deploy</code> is machine-checkable: a non-root container, a health probe, resource limits, no patient data in logs, image provenance, and a registered model hash. Templates the checks score are the DPIA, the risk register, the model card, the transparency notice, and the runbook. A missing required field fails even when the prose reads well.
        </RecordText>
      </RecordSection>
    </>
  );
}
