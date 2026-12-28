import type { Metadata } from "next";
import { CardsBinder } from "@/components/cards/CardsBinder";

export const metadata: Metadata = { title: "Binder — Cards" };

export default function CardsBinderPage() {
  return <CardsBinder />;
}
