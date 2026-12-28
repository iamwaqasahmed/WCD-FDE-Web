import { RecordSection, RecordText } from "./RecordSection";

export function CauseRecord() {
  return (
    <>
      <RecordSection id="problems" title="Claims, then causes">
        <RecordText>
          Leaders open with claims. The work is to find the operational causes those claims come from. This page does not
          rank the problems, name a fitting method, or print a measured rate. Day 2 is where the extracts and samples
          arrive.
        </RecordText>
      </RecordSection>

      <RecordSection id="systems" title="Systems the cluster believes it runs">
        <RecordText>
          The participant pack gets an interface note that describes the interface the cluster believes it runs. A defect,
          when one exists, is visible in the rows, the messages, or the log. Travel minutes are a reference table. They
          are not a system of record.
        </RecordText>
      </RecordSection>

      <RecordSection id="personas" title="The people a learner can interview">
        <RecordText>
          Day 1 opens twelve interview cards. The interview prints the answer to the question that was asked and does not
          print a score. Twelve questions is the budget. People do not volunteer the constraint that would change the
          design.
        </RecordText>
        <RecordText>
          The Day 1 pack names those people. This page does not print what a person will reveal if asked.
        </RecordText>
      </RecordSection>
    </>
  );
}
