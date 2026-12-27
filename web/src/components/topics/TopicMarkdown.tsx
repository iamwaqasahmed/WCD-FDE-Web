"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { headingId, topicLink } from "@/content/topic-links";

function textOf(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(textOf).join("");
  if (node && typeof node === "object" && "props" in node) {
    const props = node.props as { children?: ReactNode };
    return textOf(props.children);
  }
  return "";
}

export function TopicMarkdown({ text, from }: { text: string; from: string }) {
  return (
    <div className="chapter lecture-read">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          h1: () => null,
          h2: ({ children }) => <h2 id={headingId(textOf(children))}>{children}</h2>,
          h3: ({ children }) => <h3 id={headingId(textOf(children))}>{children}</h3>,
          a: ({ href, children }) => (
            <TopicAnchor href={href ?? ""} from={from}>
              {children}
            </TopicAnchor>
          ),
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

function TopicAnchor({ href, from, children }: { href: string; from: string; children: ReactNode }) {
  const link = topicLink(from, href);
  if (link.kind === "internal") {
    return (
      <Link href={link.href} className="focus-ring">
        {children}
      </Link>
    );
  }
  if (link.kind === "external") {
    return (
      <a href={link.href} className="focus-ring" target="_blank" rel="noreferrer">
        {children}
      </a>
    );
  }
  if (link.kind === "hash") {
    return (
      <a href={link.href} className="focus-ring">
        {children}
      </a>
    );
  }
  return <span>{children}</span>;
}
