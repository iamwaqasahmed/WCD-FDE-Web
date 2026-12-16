import { weekMornings } from "@/content/simulation/mornings";
import { FactTable } from "./FactTable";
import { RecordSection, RecordSubhead, RecordText } from "./RecordSection";

export function MorningRecord() {
  return (
    <RecordSection id="mornings" title="The twenty mornings">
      <RecordText>
        Each course day is one release. That release is the pack the cluster hands over that morning. A release may add files and may change a mock&apos;s advertised version. It appends. It does not rewrite a file a previous day already graded. A design that was reasonable on Monday can be incomplete by Thursday, because a later pack brings a file the team does not have yet. Teams that surfaced the fact in an earlier interview meet the document as confirmation.
      </RecordText>
      <RecordText>
        The generator writes a one-page note per release: the sender, the case date, and the file list. The &quot;what a prior design loses&quot; column stays in the design note and in the table below. Lesson prose should quote the release id. It should not copy a count out of a practice-seed file into a chapter.
      </RecordText>
      {weekMornings.map((week) => (
        <div key={week.id} className="rounded-2xl border border-line bg-paper-raised p-4 shadow-quiet sm:p-5">
          <RecordSubhead id={week.id}>{week.title}</RecordSubhead>
          <RecordText>{week.intent}</RecordText>
          <FactTable table={week.table} />
        </div>
      ))}
    </RecordSection>
  );
}
