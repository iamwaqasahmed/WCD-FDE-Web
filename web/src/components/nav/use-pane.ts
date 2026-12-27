"use client";

import { useCallback, useEffect, useState } from "react";

const key = "fde-nav-pane";

export function usePane() {
  const [open, setOpen] = useState(true);
  const [sheet, setSheet] = useState(false);

  useEffect(() => {
    const closed = window.localStorage.getItem(key) === "closed";
    setOpen(!closed);
    document.documentElement.dataset.navPane = closed ? "closed" : "open";
  }, []);

  const persist = useCallback((next: boolean) => {
    setOpen(next);
    window.localStorage.setItem(key, next ? "open" : "closed");
    document.documentElement.dataset.navPane = next ? "open" : "closed";
  }, []);

  const close = useCallback(() => persist(false), [persist]);
  const expand = useCallback(() => persist(true), [persist]);
  const openSheet = useCallback(() => setSheet(true), []);
  const closeSheet = useCallback(() => setSheet(false), []);

  return { open, sheet, close, expand, openSheet, closeSheet };
}
