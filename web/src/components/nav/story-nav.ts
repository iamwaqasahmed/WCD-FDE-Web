import { storyNavShort } from "@/content/product-nav";
import { storyMovements, storyPath } from "@/content/story";
import type { ProductNavItem } from "./nav-types";

export function storyNavItems(active?: string): ProductNavItem[] {
  return [
    { id: "opening", href: "/story", label: "Opening", current: !active },
    ...storyMovements.map((movement, index) => ({
      id: movement.slug,
      href: storyPath(movement.slug),
      label: `${String(index + 1).padStart(2, "0")} ${storyNavShort[movement.slug] ?? movement.title}`,
      current: movement.slug === active,
    })),
  ];
}
