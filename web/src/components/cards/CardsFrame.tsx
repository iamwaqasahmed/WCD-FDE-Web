import type { ReactNode } from "react";
import { CourseFooter } from "@/components/course/CourseFooter";
import { CourseFrame } from "@/components/nav/CourseFrame";
import { cardsMenu } from "@/components/nav/cards-nav";
import { CardsPane } from "./CardsPane";
import "@/app/cards/cards.css";

export function CardsFrame({
  place,
  activeDeck,
  sitting = false,
  children,
}: {
  place: string;
  activeDeck?: string;
  sitting?: boolean;
  children: ReactNode;
}) {
  if (sitting) {
    return (
      <div className="cards-shell min-h-screen bg-paper">
        {children}
      </div>
    );
  }
  return (
    <CourseFrame
      section="cards"
      place={place}
      menu={cardsMenu(place)}
      pane={<CardsPane active={activeDeck} />}
      paneLabel="Binders"
      paneRailLabel="Cards"
      footer={<CourseFooter href="/cards" label="Cards" />}
    >
      <div className="cards-shell">{children}</div>
    </CourseFrame>
  );
}
