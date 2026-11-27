"use client";

import { useRouter } from "next/navigation";
import type { MouseEvent } from "react";

// Renders pre-built HTML from our own Markdown files, and turns internal
// links (e.g. /projects/needer) into client-side navigation so tabs persist.
export function MarkdownView({ html }: { html: string }) {
  const router = useRouter();

  function onClick(event: MouseEvent<HTMLElement>) {
    const anchor = (event.target as HTMLElement).closest("a");
    if (!anchor || event.metaKey || event.ctrlKey || event.shiftKey) return;
    const href = anchor.getAttribute("href") ?? "";
    if (href.startsWith("/") && !href.endsWith(".pdf") && !anchor.target) {
      event.preventDefault();
      router.push(href);
    }
  }

  return (
    <article
      className="md mx-auto max-w-[820px] px-6 py-8 sm:px-12 sm:py-10"
      onClick={onClick}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
