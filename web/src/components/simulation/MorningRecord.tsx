import { RecordSection, RecordText } from "./RecordSection";

export function MorningRecord() {
  return (
    <RecordSection id="mornings" title="The twenty mornings">
      <RecordText>
        Each course day is one morning. That morning adds a pack. It does not rewrite a file a previous day already
        graded. A design that was reasonable on Monday can be incomplete by Thursday, because a later pack brings a file
        the team does not have yet.
      </RecordText>
      <RecordText>
        This page does not list later packs, later defects, or the design a later file is meant to overturn. Open the
        morning when it arrives. Day 1 is the first pack.
      </RecordText>
    </RecordSection>
  );
}
