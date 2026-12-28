"use client";

import { useState, type PointerEvent, type ReactNode } from "react";

export function TableScene({ children }: { children: ReactNode }) {
  const [light, setLight] = useState({ x: 50, y: 28 });

  function onPointerMove(event: PointerEvent<HTMLDivElement>) {
    const box = event.currentTarget.getBoundingClientRect();
    setLight({
      x: ((event.clientX - box.left) / box.width) * 100,
      y: ((event.clientY - box.top) / box.height) * 100,
    });
  }

  return (
    <div
      className="cards-table-scene"
      onPointerMove={onPointerMove}
      style={{ ["--light-x" as string]: `${light.x}%`, ["--light-y" as string]: `${light.y}%` }}
    >
      <div className="cards-table-rail" />
      <div className="cards-felt-ring" />
      <div className="cards-table-light" />
      {children}
    </div>
  );
}
