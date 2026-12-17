"use client";

import { useRef, useState, type PointerEvent } from "react";

export function PaneSplit({
  width,
  min,
  max,
  total,
  onMove,
  onCommit,
  onReset,
  onNudge,
}: {
  width: number | null;
  min: number;
  max: number;
  total: number;
  onMove: (clientX: number) => void;
  onCommit: () => void;
  onReset: () => void;
  onNudge: (direction: "wider" | "narrower" | "min" | "max") => void;
}) {
  const dragging = useRef(false);
  const [drag, setDrag] = useState(false);
  const span = Math.max(total, 1);
  const now = width ?? Math.round(span * 0.4);
  const percent = (value: number) => Math.round((value / span) * 100);

  function hold(event: PointerEvent<HTMLDivElement>) {
    if (event.button !== 0) return;
    event.preventDefault();
    dragging.current = true;
    try {
      event.currentTarget.setPointerCapture(event.pointerId);
    } catch {
      /* Capture is unavailable for this pointer. The drag still tracks. */
    }
    document.body.style.cursor = "col-resize";
    document.body.style.userSelect = "none";
    setDrag(true);
    onMove(event.clientX);
  }

  function release(event: PointerEvent<HTMLDivElement>) {
    if (!dragging.current) return;
    dragging.current = false;
    onMove(event.clientX);
    onCommit();
    document.body.style.cursor = "";
    document.body.style.userSelect = "";
    setDrag(false);
  }

  return (
    <div
      role="separator"
      aria-orientation="vertical"
      aria-label="Resize the reference"
      aria-valuemin={percent(min)}
      aria-valuemax={percent(max)}
      aria-valuenow={percent(now)}
      aria-valuetext={`Reference width ${percent(now)} percent`}
      aria-describedby="reference-resize-help"
      tabIndex={0}
      title="Drag to resize the reference. Double-click restores the usual width."
      className={`group focus-ring relative z-10 flex w-4 shrink-0 cursor-col-resize touch-none items-center justify-center ${drag ? "bg-pine/10" : "hover:bg-pine/5"}`}
      onPointerDown={hold}
      onPointerMove={(event) => {
        if (dragging.current) onMove(event.clientX);
      }}
      onPointerUp={release}
      onPointerCancel={release}
      onDoubleClick={(event) => {
        event.preventDefault();
        onReset();
      }}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") onNudge("wider");
        else if (event.key === "ArrowRight") onNudge("narrower");
        else if (event.key === "Home") onNudge("min");
        else if (event.key === "End") onNudge("max");
        else return;
        event.preventDefault();
      }}
    >
      <span className={`h-16 w-1.5 rounded-full ${drag ? "bg-pine" : "bg-pine/40 group-hover:bg-pine"}`} />
      <span id="reference-resize-help" className="sr-only">
        Drag, or use the left and right arrow keys. Double-click restores the usual width.
      </span>
    </div>
  );
}
