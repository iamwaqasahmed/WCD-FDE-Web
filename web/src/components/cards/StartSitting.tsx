"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { cardsSessionPath } from "@/content/cards/routes";
import { timezone } from "./card-client";

export function StartSitting({
  label,
  body,
  variant = "primary",
}: {
  label: string;
  body: Record<string, unknown>;
  variant?: "primary" | "quiet";
}) {
  const router = useRouter();
  return (
    <Button
      type="button"
      variant={variant}
      onClick={async () => {
        const response = await fetch("/api/cards-session", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...body, timezone: timezone() }),
        });
        if (!response.ok) return;
        router.push(cardsSessionPath);
      }}
    >
      {label}
    </Button>
  );
}
