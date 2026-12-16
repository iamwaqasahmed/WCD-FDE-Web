"use client";

import { useEffect, type RefObject } from "react";
import { Skeleton } from "@/components/ui/Skeleton";
import { MarkdownView } from "../MarkdownView";
import { isMarkdown } from "./kinds";
import { readingList, type ReadingItem } from "./reading-list";
import { useFileText } from "./use-file-text";

function Preface({ cue }: { cue: string }) {
  const parts = cue.split(/`([^`]+)`/);
  return (
    <p className="reading-preface">
      {parts.map((part, index) => (index % 2 === 1 ? <code key={index}>{part}</code> : <span key={index}>{part}</span>))}
    </p>
  );
}

export function FileView({
  file,
  chapterPath,
  expandIndex,
  onIndex,
  onReady,
  bodyRef,
}: {
  file: ReadingItem;
  chapterPath: string | null;
  expandIndex: boolean;
  onIndex: (indexPath: string, items: ReadingItem[]) => void;
  onReady: (ready: boolean) => void;
  bodyRef: RefObject<HTMLDivElement | null>;
}) {
  const { text, error, loading } = useFileText(file.path);
  const ready = !expandIndex && !loading && !error;

  useEffect(() => {
    onReady(ready);
  }, [ready, onReady]);

  useEffect(() => {
    if (!expandIndex || !text) return;
    onIndex(file.path, readingList(text, file.path, chapterPath, true));
  }, [expandIndex, text, file.path, chapterPath, onIndex]);

  if (expandIndex) {
    return (
      <div className="grid flex-1 content-start gap-3 px-8 py-10">
        <Skeleton className="h-4 w-2/3" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-5/6" />
      </div>
    );
  }

  return (
    <div ref={bodyRef} className="min-h-0 flex-1 overflow-y-auto px-6 py-8 sm:px-10">
      {loading ? (
        <div className="reference-read grid gap-3">
          <Skeleton className="h-7 w-2/3" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-5/6" />
        </div>
      ) : null}
      {error ? <p className="reference-read text-sm text-clay" role="alert">{error}</p> : null}
      {!loading && !error && file.cue ? <Preface cue={file.cue} /> : null}
      {!loading && !error && isMarkdown(file.path) ? (
        <div className="reference-read">
          <MarkdownView text={text} from={file.path} origin="pane" />
        </div>
      ) : null}
      {!loading && !error && !isMarkdown(file.path) ? (
        <pre className="reference-code">
          <code>{text}</code>
        </pre>
      ) : null}
    </div>
  );
}
