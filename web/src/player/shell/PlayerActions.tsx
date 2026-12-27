"use client";

import { createContext, useContext, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { Button, ButtonLink } from "@/components/ui/Button";

export type PrimaryAction = {
  disabled?: boolean;
  label: string;
  href?: string;
  onClick?: () => void;
  note?: string;
};

const SetPrimary = createContext<(action: PrimaryAction | null) => void>(() => undefined);
const ReadPrimary = createContext<PrimaryAction | null>(null);
const ForwardLabel = createContext("Continue");

export function ForwardProvider({ label, children }: { label: string; children: ReactNode }) {
  return <ForwardLabel.Provider value={label}>{children}</ForwardLabel.Provider>;
}

export function PlayerActionProvider({ children }: { children: ReactNode }) {
  const [primary, setPrimary] = useState<PrimaryAction | null>(null);
  return (
    <SetPrimary.Provider value={setPrimary}>
      <ReadPrimary.Provider value={primary}>{children}</ReadPrimary.Provider>
    </SetPrimary.Provider>
  );
}

export function usePrimaryAction(action: PrimaryAction) {
  const setPrimary = useContext(SetPrimary);
  const latest = useRef(action);
  latest.current = action;
  const { disabled, label, href, note } = action;

  useLayoutEffect(() => {
    setPrimary({
      disabled,
      label,
      href,
      note,
      onClick: () => latest.current.onClick?.(),
    });
    return () => setPrimary(null);
  }, [setPrimary, disabled, label, href, note]);
}

export function PlayerActions({ onBack, backDisabled }: { onBack: () => void; backDisabled: boolean }) {
  const primary = useContext(ReadPrimary);
  const forward = useContext(ForwardLabel);
  return (
    <div className="sticky bottom-0 z-20 flex shrink-0 items-center justify-between gap-3 border-t border-line bg-paper px-4 py-3 sm:px-6 lg:px-10">
      <Button type="button" variant="quiet" disabled={backDisabled} onClick={onBack}>
        Back
      </Button>
      <PrimaryControl primary={primary} forward={forward} />
    </div>
  );
}

function PrimaryControl({ primary, forward }: { primary: PrimaryAction | null; forward: string }) {
  if (!primary) return null;
  const label = primary.label === "Continue" ? forward : primary.label;
  if (primary.note) return <p className="text-sm text-ink-soft">{primary.note}</p>;
  if (primary.href) return <ButtonLink href={primary.href}>{label}</ButtonLink>;
  return (
    <Button type="button" disabled={primary.disabled} onClick={primary.onClick}>
      {label}
    </Button>
  );
}
