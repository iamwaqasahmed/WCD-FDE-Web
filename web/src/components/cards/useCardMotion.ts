"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";

export type CardMotion = {
  tiltX: number;
  tiltY: number;
  glareX: number;
  glareY: number;
  dragX: number;
  dragging: boolean;
};

const REST: CardMotion = { tiltX: 0, tiltY: 0, glareX: 50, glareY: 50, dragX: 0, dragging: false };

export function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);
  return reduced;
}

export function useCardMotion({
  enabled,
  swipeEnabled,
  onSwipe,
}: {
  enabled: boolean;
  swipeEnabled?: boolean;
  onSwipe?: (dir: -1 | 1) => void;
}) {
  const reduced = usePrefersReducedMotion();
  const [motion, setMotion] = useState<CardMotion>(REST);
  const startX = useRef(0);
  const pointerId = useRef<number | null>(null);

  function onPointerMove(event: PointerEvent<HTMLElement>) {
    if (reduced || (!enabled && !swipeEnabled)) return;
    const box = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - box.left) / box.width;
    const py = (event.clientY - box.top) / box.height;
    const dragging = pointerId.current === event.pointerId;
    const dragX = dragging ? event.clientX - startX.current : 0;
    setMotion({
      tiltX: enabled ? (py - 0.5) * -6 : 0,
      tiltY: enabled ? (px - 0.5) * 8 : 0,
      glareX: px * 100,
      glareY: py * 100,
      dragX: swipeEnabled ? dragX : 0,
      dragging,
    });
  }

  function onPointerDown(event: PointerEvent<HTMLElement>) {
    if (!swipeEnabled || reduced) return;
    if ((event.target as HTMLElement).closest("button, a, input, textarea, select")) return;
    pointerId.current = event.pointerId;
    startX.current = event.clientX;
    event.currentTarget.setPointerCapture(event.pointerId);
    setMotion((current) => ({ ...current, dragging: true, dragX: 0 }));
  }

  function endDrag(event: PointerEvent<HTMLElement>) {
    if (pointerId.current !== event.pointerId) return;
    const dx = event.clientX - startX.current;
    pointerId.current = null;
    setMotion((current) => ({ ...current, dragging: false, dragX: 0, tiltX: 0, tiltY: 0 }));
    if (swipeEnabled && Math.abs(dx) > 88) onSwipe?.(dx > 0 ? 1 : -1);
  }

  function onPointerLeave() {
    if (pointerId.current !== null) return;
    setMotion(REST);
  }

  return {
    reduced,
    motion,
    handlers: {
      onPointerMove,
      onPointerDown,
      onPointerUp: endDrag,
      onPointerCancel: endDrag,
      onPointerLeave,
    },
  };
}
