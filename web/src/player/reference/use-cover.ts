"use client";

import { useEffect, useState } from "react";

export function useCover(): boolean {
  const query = "(min-width: 1280px)";
  const [cover, setCover] = useState(() => (
    typeof window === "undefined" ? true : !window.matchMedia(query).matches
  ));

  useEffect(() => {
    const media = window.matchMedia(query);
    const apply = () => setCover(!media.matches);
    apply();
    media.addEventListener("change", apply);
    return () => media.removeEventListener("change", apply);
  }, []);

  return cover;
}
