"use client";

import type { ReactNode } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { resolveHref } from "./chapter";
import { CopyBlock } from "./CopyBlock";
import { useCitation, useOpenFile } from "./reference/context";

function textOf(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(textOf).join("");
  if (node && typeof node === "object" && "props" in node) {
    const props = node.props as { children?: ReactNode };
    return textOf(props.children);
  }
  return "";
}

function decodeHref(href: string): string {
  const clean = href.split("#")[0];
  try {
    return decodeURI(clean);
  } catch {
    return clean;
  }
}

export function MarkdownView({
  text,
  from,
  origin = "chapter",
}: {
  text: string;
  from: string;
  origin?: "chapter" | "pane";
}) {
  const openFile = useOpenFile();
  const citation = useCitation();
  return (
    <div className="chapter">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          a: ({ href, children }) => {
            const link = href ?? "";
            if (/^https?:\/\//i.test(link)) {
              return (
                <a href={link} className="focus-ring" target="_blank" rel="noreferrer">
                  {children}
                </a>
              );
            }
            const target = link ? resolveHref(from, decodeHref(link)) : null;
            if (!target) {
              return <span>{children}</span>;
            }
            const open = origin === "chapter" && citation === target;
            return (
              <button
                type="button"
                className={`focus-ring${open ? " is-open rounded-sm bg-pine-mist" : ""}`}
                aria-current={open ? "true" : undefined}
                onClick={() => openFile(target, { href: link, markdown: text, from, origin, label: textOf(children) })}
              >
                {children}
              </button>
            );
          },
          blockquote: ({ children }) => {
            const later = /^\s*later\b/i.test(textOf(children));
            return <blockquote className={later ? "callout" : undefined}>{children}</blockquote>;
          },
          pre: ({ children }) => <CopyBlock>{children}</CopyBlock>,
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
