"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { ChevronIcon, CloseIcon, MarkdownIcon } from "./icons";

export type DocInfo = { href: string; title: string; crumbs: string[] };

function label(doc: DocInfo | undefined) {
  if (!doc) return "untitled";
  // "README.md" alone is ambiguous between projects, so prefix the folder.
  return doc.href === "/" ? "README.md" : `${doc.crumbs[doc.crumbs.length - 2]}/README.md`;
}

export function Tabs({ docs }: { docs: DocInfo[] }) {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState<string[]>([pathname]);

  // Opening a file from anywhere adds it as a tab (adjusting state during render).
  if (!open.includes(pathname)) setOpen([...open, pathname]);

  const byHref = new Map(docs.map((doc) => [doc.href, doc]));

  function close(href: string) {
    const next = open.filter((h) => h !== href);
    if (href !== pathname) {
      setOpen(next);
      return;
    }
    const target = next[next.length - 1] ?? "/";
    setOpen(next.length ? next : ["/"]);
    router.push(target);
  }

  const active = byHref.get(pathname);

  return (
    <div className="shrink-0 border-b border-ide-border bg-ide-side">
      <div role="tablist" aria-label="Open files" className="flex overflow-x-auto [scrollbar-width:none]">
        {open.map((href) => {
          const doc = byHref.get(href);
          const isActive = href === pathname;
          return (
            <div
              key={href}
              role="tab"
              aria-selected={isActive}
              className={`group flex h-9 shrink-0 items-center gap-1.5 border-r border-ide-border pr-1.5 pl-3 text-[13px] ${
                isActive
                  ? "border-t-2 border-t-ide-accent bg-ide-bg text-ide-fg-strong"
                  : "border-t-2 border-t-transparent text-ide-muted hover:text-ide-fg"
              }`}
            >
              <Link href={href} className="flex items-center gap-1.5 outline-none focus-visible:underline">
                <MarkdownIcon size={14} className="text-ide-md" />
                <span>{label(doc)}</span>
              </Link>
              <button
                type="button"
                onClick={() => close(href)}
                aria-label={`Close ${label(doc)}`}
                className={`rounded p-0.5 hover:bg-ide-hover ${isActive ? "opacity-100" : "opacity-0 group-hover:opacity-100 focus:opacity-100"}`}
              >
                <CloseIcon size={14} />
              </button>
            </div>
          );
        })}
      </div>
      {active && (
        <div className="flex h-[22px] items-center gap-1 bg-ide-bg px-4 text-[12px] text-ide-muted">
          {active.crumbs.map((crumb, i) => (
            <span key={`${crumb}-${i}`} className="flex items-center gap-1">
              {i > 0 && <ChevronIcon size={12} />}
              {crumb}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
