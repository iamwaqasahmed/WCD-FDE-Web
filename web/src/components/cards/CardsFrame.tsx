import type { ReactNode } from "react";
import { CardsTableShell } from "./CardsTableShell";
import "@/app/cards/cards.css";

export function CardsFrame({
  place,
  sitting = false,
  children,
}: {
  place: string;
  activeDeck?: string;
  sitting?: boolean;
  children: ReactNode;
}) {
  if (sitting) {
    return <>{children}</>;
  }
  return (
    <CardsTableShell hud={<span className="cards-hud-chip">{place}</span>} scroll>
      <div className="mx-auto w-full max-w-3xl px-4 pb-16">
        <div className="rounded-[1.35rem] border border-[#f2c56a44] bg-paper-raised p-5 shadow-xl">{children}</div>
      </div>
    </CardsTableShell>
  );
}
