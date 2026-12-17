"use client";

import { useRef, type ReactNode } from "react";
import { Button } from "@/components/ui/Button";
import { useDismiss } from "./useDismiss";

export function StepsSheet({ onClose, children }: { onClose: () => void; children: ReactNode }) {
  const panelRef = useRef<HTMLElement>(null);
  useDismiss(true, onClose, panelRef);

  return (
    <div className="fixed inset-0 z-40 lg:hidden">
      <button type="button" className="fade-in absolute inset-0 bg-ink/50" aria-label="Close outline" onClick={onClose} />
      <aside
        ref={panelRef}
        className="course-menu sheet-in absolute inset-y-0 left-0 flex w-[min(20rem,88vw)] flex-col text-ink shadow-quiet"
        role="dialog"
        aria-modal="true"
        aria-label="Course outline"
      >
        <div className="flex items-center justify-between border-b border-line bg-paper-raised px-4 py-3">
          <p className="font-semibold text-ink">Outline</p>
          <Button type="button" variant="quiet" onClick={onClose}>
            Close
          </Button>
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto px-2 py-3">{children}</div>
      </aside>
    </div>
  );
}
