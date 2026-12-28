import { CardsFrame } from "@/components/cards/CardsFrame";
import { SittingPlayer } from "@/components/cards/SittingPlayer";

export default function CardsSessionPage() {
  return (
    <CardsFrame place="Table" sitting>
      <SittingPlayer />
    </CardsFrame>
  );
}
