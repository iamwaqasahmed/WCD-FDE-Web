"use client";

import { useEffect, useState } from "react";

const key = "fde-type-step";

export function useTypeSize() {
  const [step, setStep] = useState(1);

  useEffect(() => {
    const saved = window.localStorage.getItem(key);
    if (saved === "0" || saved === "1" || saved === "2") setStep(Number(saved));
  }, []);

  function set(next: number) {
    const value = Math.min(2, Math.max(0, next));
    setStep(value);
    window.localStorage.setItem(key, String(value));
  }

  return {
    step,
    smaller: () => set(step - 1),
    larger: () => set(step + 1),
  };
}
