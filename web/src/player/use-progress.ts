"use client";

import { useEffect, useState } from "react";
import { loadProgress, progressReady, progressSnapshot, subscribeProgress } from "./progress-store";

export function useProgress() {
  const [ready, setReady] = useState(progressReady());
  const [, setTick] = useState(0);

  useEffect(() => subscribeProgress(() => setTick((value) => value + 1)), []);

  useEffect(() => {
    let alive = true;
    loadProgress()
      .catch(() => undefined)
      .finally(() => {
        if (alive) setReady(true);
      });
    return () => {
      alive = false;
    };
  }, []);

  return { ready, progress: progressSnapshot() };
}
