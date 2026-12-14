"use client";

import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { resolveHref } from "./chapter";
import { useOpenFile } from "./open-file";

export function MarkdownView({ text, from }: { text: string; from: string }) {
  const openFile = useOpenFile();
  return (
    <div className="chapter">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          a: ({ href, children }) => {
            const target = href ? resolveHref(from, href) : null;
            if (!target) {
              return <span>{children}</span>;
            }
            return (
              <button type="button" className="focus-ring" onClick={() => openFile(target)}>
                {children}
              </button>
            );
          },
          table: ({ children }) => (
            <div className="my-4 overflow-x-auto overflow-y-hidden rounded-xl border border-line">
              <table>{children}</table>
            </div>
          ),
        }}
      >
        {text}
      </ReactMarkdown>
    </div>
  );
}
