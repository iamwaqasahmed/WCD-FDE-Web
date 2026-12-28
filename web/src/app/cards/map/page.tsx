import type { Metadata } from "next";
import { CardsMap } from "@/components/cards/CardsMap";

export const metadata: Metadata = { title: "Map — Cards" };

export default function CardsMapPage() {
  return <CardsMap />;
}
