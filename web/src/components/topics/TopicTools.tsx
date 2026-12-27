"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/Button";

export function TopicTools({ slug }: { slug: string }) {
  useEffect(() => {
    void fetch("/api/library-progress", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ slug }),
    });
  }, [slug]);

  return (
    <div className="mt-5">
      <Button
        type="button"
        variant="quiet"
        onClick={() =>
          void fetch("/api/library-progress", {
            method: "POST",
            headers: { "content-type": "application/json" },
            body: JSON.stringify({ slug, studied: true }),
          })
        }
      >
        Mark topic studied
      </Button>
    </div>
  );
}
