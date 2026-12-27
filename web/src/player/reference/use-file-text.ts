"use client";

import { useEffect, useState } from "react";
import { useInstructorTick } from "@/components/course/InstructorToggle";

export function useFileText(path: string) {
  const [loaded, setLoaded] = useState<{ path: string; text: string; error: string } | null>(null);
  const instructorTick = useInstructorTick();

  useEffect(() => {
    let alive = true;
    fetch(`/api/files?path=${encodeURIComponent(path)}`)
      .then(async (response) => {
        const body = await response.json();
        if (!response.ok) throw new Error(body.error ?? "That file stays closed.");
        return body.text as string;
      })
      .then((text) => {
        if (alive) setLoaded({ path, text, error: "" });
      })
      .catch((reason: Error) => {
        if (alive) setLoaded({ path, text: "", error: reason.message });
      });
    return () => {
      alive = false;
    };
  }, [path, instructorTick]);

  const current = loaded?.path === path ? loaded : null;
  return {
    text: current?.text ?? "",
    error: current?.error ?? "",
    loading: !current,
  };
}
