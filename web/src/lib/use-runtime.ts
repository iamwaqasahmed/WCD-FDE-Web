"use client";

import { useEffect, useState } from "react";

export type RuntimeState = {
  hosted: boolean;
  checksAvailable: boolean;
  pythonVersion: string | null;
};

export function useRuntime(): RuntimeState | null {
  const [runtime, setRuntime] = useState<RuntimeState | null>(null);

  useEffect(() => {
    void fetch("/api/runtime")
      .then((response) => response.json())
      .then((body: RuntimeState) => setRuntime(body))
      .catch(() => setRuntime({ hosted: false, checksAvailable: false, pythonVersion: null }));
  }, []);

  return runtime;
}
