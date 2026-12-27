"use client";

import { Button } from "@/components/ui/Button";

export function OutlineButton({ onClick }: { onClick: () => void }) {
  return (
    <Button type="button" variant="quiet" className="lg:hidden" onClick={onClick}>
      Contents
    </Button>
  );
}
