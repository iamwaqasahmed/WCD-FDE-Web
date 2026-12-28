import type { Metadata } from "next";
import { CardsHow } from "@/components/cards/CardsHow";

export const metadata: Metadata = { title: "How Cards works — Forward Deployed Engineering" };

export default function CardsHowPage() {
  return <CardsHow />;
}
