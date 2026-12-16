import { ButtonLink } from "@/components/ui/Button";
import { simulationParts } from "@/content/simulation";
import { coursePath } from "@/content/routes";
import { CauseRecord } from "./CauseRecord";
import { type ChapterId } from "./chapters";
import { GradeRecord } from "./GradeRecord";
import { MorningRecord } from "./MorningRecord";
import { Overview } from "./Overview";
import { Pipeline } from "./Pipeline";
import { SimulationPart } from "./SimulationPart";
import { WorldRecord } from "./WorldRecord";

export function SimulationRecord({
  begun,
  chapter,
  onOpen,
}: {
  begun: boolean;
  chapter: ChapterId;
  onOpen: (id: ChapterId) => void;
}) {
  return (
    <article className="world-record mx-auto min-w-0 max-w-6xl px-6 pb-16 lg:px-8">
      <div
        role="tabpanel"
        id={`panel-${chapter}`}
        aria-labelledby={`tab-${chapter}`}
        className="sim-panel min-w-0 pt-8"
      >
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
      <ButtonLink href={coursePath} className="mt-14">
        {begun ? "Continue the course" : "Start the course"}
      </ButtonLink>
    </article>
  );
}
