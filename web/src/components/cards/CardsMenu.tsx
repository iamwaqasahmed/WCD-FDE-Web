"use client";

import Link from "next/link";
import {
  cardsBinderPath,
  cardsHowPath,
  cardsMapPath,
  cardsMatchPath,
  cardsPath,
  cardsStillPath,
} from "@/content/cards/routes";

const links = [
  { href: cardsPath, label: "Table", detail: "Deal the next hand" },
  { href: cardsMapPath, label: "Progress map", detail: "See mastery by topic" },
  { href: cardsBinderPath, label: "Binders", detail: "Open a cluster deck" },
  { href: cardsStillPath, label: "Repair misses", detail: "Replay cards still learning" },
  { href: cardsMatchPath, label: "Match warm-up", detail: "A short pairing round" },
  { href: cardsHowPath, label: "How Cards works", detail: "The sitting rules" },
];

export function CardsMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  if (!open) return null;
  return (
    <div className="cards-menu" role="dialog" aria-modal="true" aria-label="Cards menu">
      <button type="button" className="absolute inset-0 cursor-pointer" aria-label="Close menu" onClick={onClose} />
      <div className="cards-menu-panel relative">
        <div className="flex items-center justify-between gap-3">
          <p className="text-xs font-semibold tracking-[0.14em] text-gold uppercase">Cards menu</p>
          <button type="button" className="focus-ring min-h-11 rounded-full border border-line px-3 text-sm font-semibold" onClick={onClose}>
            Close
          </button>
        </div>
        <p className="mt-3 text-sm text-ink-soft">Progress stays here. The table stays for play.</p>
        <nav className="mt-5 grid gap-2">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={onClose}
              className="focus-ring rounded-2xl border border-line px-4 py-3 hover:bg-paper-2"
            >
              <span className="block font-semibold text-ink">{link.label}</span>
              <span className="mt-1 block text-sm text-ink-soft">{link.detail}</span>
            </Link>
          ))}
        </nav>
      </div>
    </div>
  );
}
