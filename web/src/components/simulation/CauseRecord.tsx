import { exportTable, personaTable, platformTable } from "@/content/simulation/cast";
import { openingClaims, problemTable } from "@/content/simulation/problems";
import { FactTable } from "./FactTable";
import { RecordSection, RecordText } from "./RecordSection";

export function CauseRecord() {
  return (
    <>
      <RecordSection id="problems" title="The nine problems">
        <RecordText>
          Leaders open with claims. The nine problems are the causes those claims come from. Rates below are practice-profile targets. Gold stores the seed&apos;s measured rate, so a lesson should cite the problem id and let the team measure the figure. There is no single correct ranking. Gold is the value range, the dependency edges, and the facts a defensible ranking must cite. A ranking that puts a blocked problem first, with the block unaddressed, fails <code>chk-w1-brief</code>.
        </RecordText>
        <RecordText>
          <code>p-triage</code> can show the largest gross saving and still have a blocker no design removes. <code>p-clock</code> is cheap and changes the value of every other problem, because it fixes the baseline. Identity resolution and a patient-visible referral status unlock the waitlist, the missed appointments, and the status calls. The Week 1 approach check reads <code>approach.md</code>. The columns are id, family, measured, citation, system, and reason. A family cell may join names with a plus. Every required family has to be present, and a forbidden family has to be absent. The allowed names are <code>no-model</code>, <code>classical-ml</code>, <code>extract</code>, <code>retrieve</code>, <code>agent</code>, <code>forecast</code>, and <code>blocked</code>. The miss does not name the fitting family.
        </RecordText>
        <FactTable table={problemTable} />
        <FactTable table={openingClaims} />
        <RecordText>
          Interviews can surface the blockers early: the DPO&apos;s unsigned ruling, and the v4 draft. A team that records those facts meets the later files as confirmation. Everyone else meets them as news. The reward is preparation. There is no hidden score bonus.
        </RecordText>
      </RecordSection>

      <RecordSection id="systems" title="Systems the cluster believes it runs">
        <RecordText>
          Twenty-one exports each expose <code>fault()</code>. Worldbuild writes that record under <code>systems/</code>. The participant pack gets an interface note that describes the interface the cluster believes it runs. The defect is visible in the rows, the messages, or the log, and it traces to one cause in truth. Travel minutes are a reference table, <code>ref-travel</code>, keyed by primary care center and hospital. They are not a system of record.
        </RecordText>
        <FactTable table={exportTable} />
        <FactTable table={platformTable} />
        <RecordText>
          Cost keys are shared by truth and the finance export: a missed slot, a return cycle, a coordinator hour, a contact-center minute, SMS, a WhatsApp template, a label, a rented GPU hour, a purchased GPU, the external and local token prices, and a teaching harm weight for a week of waiting. Values are seed-generated. Renting GPUs is available in days. Buying them takes the 16 weeks on the procurement route, which misses 8 February 2027.
        </RecordText>
        <RecordText>
          Event topics the schema registry publishes are <code>referral.submitted</code>, <code>referral.decided</code>, <code>appointment.booked</code>, <code>appointment.cancelled</code>, <code>session.cancelled</code>, <code>message.receipt</code>, <code>document.changed</code>, and <code>slot.held</code>. <code>referral.submitted</code> is owned by <code>eref</code>. <code>session.cancelled</code> is owned by the hospital that holds the session. <code>document.changed</code> is owned by <code>dms</code>. A consumer that assumes unknown fields are absent survives the Week 2 field additions.
        </RecordText>
      </RecordSection>

      <RecordSection id="personas" title="The people a learner can interview">
        <RecordText>
          Twelve cards. The interview command prints the answer to the question that was asked and does not print a score. A follow-up opens after its parent. Twelve questions is the budget. The check scores the share of must-surface facts the transcript reached. People do not volunteer the constraint that would change the design. Transcripts, mail, and a board paper are generated from the same facts, so a team that skips a persona can still find a paper trail.
        </RecordText>
        <FactTable table={personaTable} />
        <RecordText>
          The discovery workshop <code>ws-access</code> seats the digital leader, the access director, the primary-care lead, and the data protection officer. A dot-vote export ranks triage and the vendor bot first. The value model does not. The steering committee is the digital leader, the medical director, the data protection officer, the security officer, and finance. It meets on each Day 5. Question banks are <code>steer-w1</code> through <code>steer-w4</code>. The committee can issue a change request. <code>cr-ain</code> on <code>rel-w2d5</code> brings Ain into scope.
        </RecordText>
        <RecordText>
          The most common complaint in the surveys is the phone line. It is not the largest cost. Patient groups by digital literacy are comfortable in the app, caregiver-mediated, and phone-only. Rim skews to phone-only. An adoption plan has to cite the readiness survey and name a channel for that group.
        </RecordText>
      </RecordSection>
    </>
  );
}
