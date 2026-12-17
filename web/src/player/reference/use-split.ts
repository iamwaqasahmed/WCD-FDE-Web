"use client";

import { useCallback, useLayoutEffect, useRef, useState } from "react";

const KEY = "fde-reference-split";
const DEFAULT_FRACTION = 0.4;
const SPLITTER = 12;
const PANE_MIN = 260;
const READ_MIN = 400;
const BENCH_MIN = 768;
const OUTLINE = 256;

type Box = { width: number; min: number; max: number; total: number };

function storedFraction(): number {
  try {
    const value = Number(localStorage.getItem(KEY));
    if (Number.isFinite(value) && value >= 0.18 && value <= 0.72) return value;
  } catch {
    /* private mode */
  }
  return DEFAULT_FRACTION;
}

function limits(total: number, outlined: boolean, wide: boolean) {
  const room = Math.max(0, Math.round(total) - SPLITTER);
  const wanted = (outlined ? OUTLINE : 0) + (wide ? BENCH_MIN : READ_MIN);
  const lessonFloor = Math.min(wanted, Math.round(room * 0.62));
  const max = Math.max(0, room - lessonFloor);
  const min = Math.min(PANE_MIN, max);
  return { min, max };
}

function fit(total: number, fraction: number, outlined: boolean, wide: boolean): Box {
  const { min, max } = limits(total, outlined, wide);
  const width = Math.round(Math.min(max, Math.max(min, total * fraction)));
  return { width, min, max, total };
}

export function usePaneSplit(active: boolean, outlined: boolean, wide: boolean) {
  const ref = useRef<HTMLDivElement>(null);
  const fraction = useRef(DEFAULT_FRACTION);
  const live = useRef(false);
  const [box, setBox] = useState<Box>({ width: 0, min: PANE_MIN, max: PANE_MIN, total: 0 });

  const apply = useCallback(
    (nextFraction: number) => {
      const node = ref.current;
      if (!node) return;
      const total = node.getBoundingClientRect().width;
      const next = fit(total, nextFraction, outlined, wide);
      fraction.current = total > 0 ? next.width / total : nextFraction;
      setBox((prev) =>
        prev.width === next.width && prev.min === next.min && prev.max === next.max && prev.total === next.total
          ? prev
          : next,
      );
    },
    [outlined, wide],
  );

  useLayoutEffect(() => {
    if (!active) {
      live.current = false;
      return;
    }
    if (!live.current) {
      fraction.current = storedFraction();
      live.current = true;
    }
    apply(fraction.current);
    const node = ref.current;
    if (!node) return;
    const observer = new ResizeObserver(() => apply(fraction.current));
    observer.observe(node);
    return () => observer.disconnect();
  }, [active, apply]);

  const move = useCallback(
    (clientX: number) => {
      const node = ref.current;
      if (!node) return;
      const rect = node.getBoundingClientRect();
      const { min, max } = limits(rect.width, outlined, wide);
      const width = Math.round(Math.min(max, Math.max(min, rect.right - clientX)));
      fraction.current = rect.width > 0 ? width / rect.width : fraction.current;
      setBox({ width, min, max, total: rect.width });
    },
    [outlined, wide],
  );

  const commit = useCallback(() => {
    try {
      localStorage.setItem(KEY, String(fraction.current));
    } catch {
      /* private mode */
    }
  }, []);

  const reset = useCallback(() => {
    fraction.current = DEFAULT_FRACTION;
    apply(DEFAULT_FRACTION);
    commit();
  }, [apply, commit]);

  const nudge = useCallback(
    (direction: "wider" | "narrower" | "min" | "max") => {
      const node = ref.current;
      if (!node) return;
      const total = node.getBoundingClientRect().width;
      const { min, max } = limits(total, outlined, wide);
      const step = Math.max(24, Math.round(total * 0.04));
      const current = box.width || total * fraction.current;
      const target =
        direction === "min" ? min : direction === "max" ? max : direction === "wider" ? current + step : current - step;
      const width = Math.round(Math.min(max, Math.max(min, target)));
      fraction.current = total > 0 ? width / total : fraction.current;
      setBox({ width, min, max, total });
      commit();
    },
    [outlined, wide, box.width, commit],
  );

  return {
    ref,
    width: box.width || null,
    min: box.min,
    max: box.max,
    total: box.total,
    move,
    commit,
    reset,
    nudge,
  };
}
