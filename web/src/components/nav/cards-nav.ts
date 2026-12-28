import type { ProductMenu } from "./nav-types";
import {
  cardsBinderPath,
  cardsHowPath,
  cardsMapPath,
  cardsPath,
} from "@/content/cards/routes";

export function cardsMenu(place: string): ProductMenu {
  return {
    label: "Cards",
    caption: place,
    items: [
      { id: "table", href: cardsPath, label: "Table", current: place === "Table" },
      { id: "binder", href: cardsBinderPath, label: "Binder", current: place === "Binder" },
      { id: "map", href: cardsMapPath, label: "Map", current: place === "Map" },
      { id: "how", href: cardsHowPath, label: "How", current: place === "How it works" },
    ],
  };
}
