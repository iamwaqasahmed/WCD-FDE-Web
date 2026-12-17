import { simulationParts } from "@/content/simulation";
import { CauseRecord } from "./CauseRecord";
import { type ChapterId } from "./chapters";
import { GradeRecord } from "./GradeRecord";
import { MorningRecord } from "./MorningRecord";
import { Overview } from "./Overview";
import { Pipeline } from "./Pipeline";
import { SimulationPart } from "./SimulationPart";
import { WorldRecord } from "./WorldRecord";

export function SimulationRecord({
  chapter,
  onOpen,
}: {
  chapter: ChapterId;
  onOpen: (id: ChapterId) => void;
}) {
  return (
    <article className="world-record mx-auto min-w-0 max-w-5xl px-6 lg:px-10">
      <div id={`panel-${chapter}`} className="sim-panel min-w-0 pt-8">
        {chapter === "overview" ? <Overview onOpen={onOpen} /> : null}
        {chapter === "client"
          ? simulationParts.map((part) => <SimulationPart key={part.id} part={part} />)
          : null}
        {chapter === "world" ? (
          <>
            <WorldRecord />
            <CauseRecord />
          </>
        ) : null}
        {chapter === "morning" ? <Pipeline part="morning" /> : null}
        {chapter === "mornings" ? <MorningRecord /> : null}
        {chapter === "checks" ? <GradeRecord /> : null}
        {chapter === "next" ? <Pipeline part="next" /> : null}
      </div>
    </article>
  );
}
