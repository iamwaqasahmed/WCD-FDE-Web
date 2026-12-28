"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { SiteMenu } from "@/components/course/SiteMenu";
import { cardsPath } from "@/content/cards/routes";
import { CardsMenu } from "./CardsMenu";

export function CardsTableShell({
  hud,
  children,
  dock,
  scroll = false,
}: {
  hud?: ReactNode;
  children: ReactNode;
  dock?: ReactNode;
  scroll?: boolean;
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <div className="min-h-dvh bg-[#081410]">
      <SiteMenu current="cards" />
      <div className="cards-arena">
        <div className="cards-arena-bar">
          <Link href={cardsPath} className="focus-ring serif text-xl text-[#f6f3ea]">
            Cards table
          </Link>
          <div className="flex flex-wrap items-center gap-2">
            {hud}
            <button type="button" className="cards-hud-chip focus-ring" onClick={() => setMenuOpen(true)}>
              Menu
            </button>
          </div>
        </div>
        <div className={`flex min-h-0 flex-1 flex-col ${scroll ? "overflow-auto" : "overflow-hidden"}`}>{children}</div>
        {dock}
        <CardsMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
      </div>
    </div>
  );
}
