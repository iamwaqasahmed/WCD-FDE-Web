import { CardsFrame } from "@/components/cards/CardsFrame";
import { SittingPlayer } from "@/components/cards/SittingPlayer";

export default function CardsStillPage() {
  return (
    <CardsFrame place="Table" sitting>
      <SittingPlayer start={{ mode: "still_learning" }} />
    </CardsFrame>
  );
}
