import type { Metadata } from "next";
import { CardsHome } from "@/components/cards/CardsHome";

export const metadata: Metadata = {
  title: "Cards — Forward Deployed Engineering",
  description: "Play the decisions a forward deployed engineer must make, one card at a time.",
};

export default function CardsPage() {
  return <CardsHome />;
}
