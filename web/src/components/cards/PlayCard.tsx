"use client";

import { useEffect, useState, type ReactNode } from "react";
import { useCardMotion } from "./useCardMotion";

export function PlayCard({
  flipped,
  dealing,
  discarding,
  state,
  front,
  back,
  interactive,
  swipeEnabled,
  onSwipe,
}: {
  flipped: boolean;
  dealing?: boolean;
  discarding?: boolean;
  state?: "knew" | "miss" | "prompt";
  front: ReactNode;
  back: ReactNode;
  interactive?: boolean;
  swipeEnabled?: boolean;
  onSwipe?: (dir: -1 | 1) => void;
}) {
  const { reduced, motion, handlers } = useCardMotion({
    enabled: Boolean(interactive) && !flipped,
    swipeEnabled,
    onSwipe,
  });
  const [flipAnim, setFlipAnim] = useState<"idle" | "to-back">("idle");

  useEffect(() => {
    if (!flipped || reduced) {
      setFlipAnim("idle");
      return;
    }
    setFlipAnim("to-back");
    const timer = window.setTimeout(() => setFlipAnim("idle"), 760);
    return () => window.clearTimeout(timer);
  }, [flipped, reduced]);

  const tilt = interactive && !flipped && !reduced
    ? `rotateX(${motion.tiltX}deg) rotateY(${motion.tiltY}deg) translate3d(${motion.dragX * 0.35}px, ${motion.dragging ? -10 : 0}px, ${motion.dragging ? 28 : 12}px) rotateZ(${motion.dragX * 0.04}deg)`
    : swipeEnabled && motion.dragging
      ? `translate3d(${motion.dragX * 0.45}px, -8px, 24px) rotateZ(${motion.dragX * 0.05}deg)`
      : undefined;

  return (
    <div
      className="cards-play-scene"
      data-deal={dealing ? "true" : "false"}
      data-discard={discarding ? "true" : "false"}
    >
      <div className="cards-play-shadow" data-lift={motion.dragging || dealing ? "true" : "false"} />
      <article
        className="cards-play"
        data-flipped={flipped ? "true" : "false"}
        data-state={state ?? "prompt"}
        data-flip-anim={flipAnim}
        data-dragging={motion.dragging ? "true" : "false"}
        style={{
          transform: tilt,
          ["--glare-x" as string]: `${motion.glareX}%`,
          ["--glare-y" as string]: `${motion.glareY}%`,
        }}
        {...(interactive || swipeEnabled ? handlers : {})}
      >
        <div className="cards-play-lift">
          <span className="cards-edge cards-edge-top" />
          <span className="cards-edge cards-edge-right" />
          <span className="cards-edge cards-edge-bottom" />
          <span className="cards-edge cards-edge-left" />
          <div className="cards-play-inner">
            <div className="cards-play-face cards-play-front" aria-hidden={flipped} inert={flipped ? true : undefined}>
              {front}
              <span className="cards-glare" />
            </div>
            <div className="cards-play-face cards-play-back" aria-hidden={!flipped} inert={!flipped ? true : undefined}>
              {back}
              <span className="cards-glare" />
            </div>
          </div>
        </div>
      </article>
    </div>
  );
}
