"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Skeleton } from "@/components/ui/Skeleton";
import { MarkdownView } from "./MarkdownView";
import { useDismiss } from "./shell/useDismiss";

export function FileDrawer({ path, onClose }: { path: string | null; onClose: () => void }) {
  const panelRef = useRef<HTMLElement>(null);
  const [text, setText] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  useDismiss(Boolean(path), onClose, panelRef);

  useEffect(() => {
    if (!path) return;
    let alive = true;
    setLoading(true);
    setText("");
    setError("");
    fetch(`/api/files?path=${encodeURIComponent(path)}`)
      .then(async (response) => {
        const body = await response.json();
        if (!response.ok) throw new Error(body.error ?? "That file stays closed.");
        return body.text as string;
      })
      .then((body) => {
        if (!alive) return;
        setText(body);
        setError("");
        setLoading(false);
      })
      .catch((reason: Error) => {
        if (!alive) return;
        setError(reason.message);
        setLoading(false);
      });
    return () => {
      alive = false;
    };
  }, [path]);

  if (!path) return null;
  const name = path.split("/").pop() || path;

  return (
    <div className="fixed inset-0 z-50">
      <button type="button" className="fade-in absolute inset-0 bg-pine-deep/45" aria-label="Close file" onClick={onClose} />
      <aside
        ref={panelRef}
        className="drawer-in absolute inset-y-0 right-0 flex w-full max-w-xl flex-col bg-paper-raised shadow-quiet"
        role="dialog"
        aria-modal="true"
        aria-label={name}
      >
        <div className="flex items-start justify-between gap-3 border-b border-line px-4 py-3">
          <div className="min-w-0">
            <p className="truncate font-semibold">{name}</p>
            <p className="truncate text-xs text-ink-soft">{path}</p>
          </div>
          <Button type="button" variant="quiet" onClick={onClose}>
            Close
          </Button>
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto px-5 py-5">
          {loading ? (
            <div className="grid gap-3">
              <Skeleton className="h-4 w-2/3" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-5/6" />
            </div>
          ) : null}
          {error ? <p className="text-sm text-clay" role="alert">{error}</p> : null}
          {!loading && !error ? <MarkdownView text={text} from={path} /> : null}
        </div>
      </aside>
    </div>
  );
}
