import { calendarTable, siteTable, zoneTable } from "@/content/simulation/places";
import { specialtyLine } from "@/content/simulation/world";
import { FactTable } from "./FactTable";
import { RecordSection, RecordSubhead, RecordText } from "./RecordSection";

export function WorldRecord() {
  return (
    <>
      <RecordSection id="current" title="Current state">
        <RecordText>
          The rehearsal invents one health cluster. Practice packs arrive one morning at a time. The closed world stays
          out of the student folders. This site can show the mornings. Checks run only where Python 3.12 is installed.
        </RecordText>
        <RecordText>
          The case text is not a statement of the real law. Clinical weights and red-flag lists are teaching devices.
          Matching a red-flag phrase creates a handoff to a person. It does not create an urgency grade, a diagnosis, or a
          referral decision.
        </RecordText>
      </RecordSection>

      <RecordSection id="facilities" title="Places, zones, and the case clock">
        <RecordText>
          The case speaks of three hospitals, a diabetes and eye center, and about 24 primary care centers, some of them
          about 200 km from the nearest hospital. Rim is the far clinic. Specialty ids are {specialtyLine}.
        </RecordText>
        <FactTable table={siteTable} />
        <FactTable table={zoneTable} />
        <RecordText>
          A document that is in force is the rule. A draft is not. A leader&apos;s wish does not override a rule in force.
          National id, date of birth, name, and phone stay inside the allowed zone.
        </RecordText>
        <RecordSubhead id="calendar">Calendar</RecordSubhead>
        <RecordText>
          SLA clocks count working days and skip the published holiday list. Some source fields store a Hijri date. The
          morning that needs a clock names the clock.
        </RecordText>
        <FactTable table={calendarTable} />
      </RecordSection>

      <RecordSection id="people" title="People and documents">
        <RecordText>
          The cluster holds invented people, referrals, bookings, and documents. Two rows can name the same person. A
          document binds a decision only when it is in force, the case date sits inside its window, and the site matches
          or is cluster-wide.
        </RecordText>
        <RecordText>
          Day 1 does not hand over the history. Later mornings add files. Measure from the pack you have, not from this
          page.
        </RecordText>
      </RecordSection>
    </>
  );
}
