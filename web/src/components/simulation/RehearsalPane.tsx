"use client";

import { RehearsalDays } from "./RehearsalDays";

export function RehearsalPane({ activeId }: { activeId?: string }) {
  return <RehearsalDays activeId={activeId} />;
}
