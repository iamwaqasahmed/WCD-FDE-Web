"use client";

import type { ReactNode } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { resolveHref } from "./chapter";
import { useOpenFile } from "./open-file";

function textOf(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(textOf).join("");
  if (node && typeof node === "object" && "props" in node) {
    const props = node.props as { children?: ReactNode };
    return textOf(props.children);
  }
  return "";
}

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
          blockquote: ({ children }) => {
            const later = /^\s*later\b/i.test(textOf(children));
            return <blockquote className={later ? "callout" : undefined}>{children}</blockquote>;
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
