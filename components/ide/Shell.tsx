"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";
import type { TreeNode } from "@/lib/files";
import { Explorer } from "./Explorer";
import {
  BranchIcon,
  CloseIcon,
  DownloadIcon,
  FilesIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
  MenuIcon,
  SearchIcon,
  TerminalIcon,
} from "./icons";
import { Tabs, type DocInfo } from "./Tabs";
import { TerminalPanel } from "./TerminalPanel";

const links = [
  { label: "GitHub", href: "https://github.com/tiagoribeiro-dev", Icon: GitHubIcon },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/tiago-dos-santos-ribeiro-4b8572200/", Icon: LinkedInIcon },
  { label: "Download CV", href: "/Tiago_Ribeiro_CV.pdf", Icon: DownloadIcon },
  { label: "Email", href: "mailto:tiago.dos.santos.ribeiro@gmail.com", Icon: MailIcon },
];

function ExternalLink({ href, label, children, className }: { href: string; label: string; children: ReactNode; className: string }) {
  const newTab = !href.startsWith("mailto:");
  return (
    <a
      href={href}
      aria-label={label}
      title={label}
      className={className}
      {...(newTab ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
    </a>
  );
}

export function Shell({ tree, docs, children }: { tree: TreeNode[]; docs: DocInfo[]; children: ReactNode }) {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [panelOpen, setPanelOpen] = useState(true);
  const editorRef = useRef<HTMLElement>(null);

  // New file opened: start reading from the top.
  useEffect(() => {
    editorRef.current?.scrollTo({ top: 0 });
  }, [pathname]);

  // Editor shortcuts:
  //   Ctrl+` (US/UK), Ctrl+Ç (PT), Ctrl+J  -> show / hide terminal
  //   Ctrl+B                               -> show / hide explorer
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!(e.ctrlKey || e.metaKey) || e.altKey || e.shiftKey) return;
      const key = e.key.toLowerCase();
      const isTerminal =
        e.code === "Backquote" || key === "`" || key === "ç" || e.code === "Semicolon" || key === "j";
      if (isTerminal) {
        e.preventDefault();
        setPanelOpen((open) => !open);
      } else if (key === "b") {
        e.preventDefault();
        setSidebarOpen((open) => !open);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setDrawerOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [drawerOpen]);

  const iconButton =
    "flex h-12 w-12 items-center justify-center text-ide-muted outline-none hover:text-ide-fg-strong focus-visible:ring-1 focus-visible:ring-inset focus-visible:ring-ide-accent";

  return (
    <div className="flex h-dvh flex-col overflow-hidden bg-ide-bg text-ide-fg">
      {/* Title bar */}
      <header className="flex h-9 shrink-0 items-center gap-2 border-b border-ide-border bg-ide-chrome px-2 text-[12px]">
        <button
          type="button"
          onClick={() => setDrawerOpen(true)}
          aria-label="Open file explorer"
          className="rounded p-1.5 text-ide-fg hover:bg-ide-hover md:hidden"
        >
          <MenuIcon size={18} />
        </button>
        <span className="flex size-5 items-center justify-center rounded-[4px] bg-ide-status text-[10px] font-bold text-white">
          TR
        </span>
        <div className="mx-auto flex h-6 w-full max-w-[420px] items-center justify-center gap-2 rounded-md border border-ide-border bg-ide-input px-3 text-ide-muted">
          <SearchIcon size={13} />
          <span className="truncate">tiago-ribeiro — portfolio</span>
        </div>
        <span className="w-5 md:w-[60px]" />
      </header>

      <div className="flex min-h-0 flex-1">
        {/* Activity bar */}
        <nav aria-label="Shortcuts" className="hidden w-12 shrink-0 flex-col border-r border-ide-border bg-ide-chrome md:flex">
          <button
            type="button"
            onClick={() => setSidebarOpen((open) => !open)}
            aria-label="Toggle file explorer"
            aria-pressed={sidebarOpen}
            title="Explorer (Ctrl+B)"
            className={`${iconButton} border-l-2 ${sidebarOpen ? "border-ide-accent text-ide-fg-strong" : "border-transparent"}`}
          >
            <FilesIcon size={22} />
          </button>
          {links.map(({ label, href, Icon }) => (
            <ExternalLink key={label} href={href} label={label} className={`${iconButton} border-l-2 border-transparent`}>
              <Icon size={21} />
            </ExternalLink>
          ))}
          <button
            type="button"
            onClick={() => setPanelOpen((open) => !open)}
            aria-label="Toggle terminal"
            aria-pressed={panelOpen}
            title="Terminal (Ctrl+Ç / Ctrl+` / Ctrl+J)"
            className={`${iconButton} mt-auto border-l-2 border-transparent`}
          >
            <TerminalIcon size={21} />
          </button>
        </nav>

        {/* Sidebar (desktop) */}
        {sidebarOpen && (
          <aside className="hidden w-64 shrink-0 overflow-y-auto border-r border-ide-border bg-ide-side md:block">
            <Explorer tree={tree} />
          </aside>
        )}

        {/* Drawer (mobile) */}
        {drawerOpen && (
          <div className="fixed inset-0 z-40 md:hidden">
            <button
              type="button"
              aria-label="Close file explorer"
              className="absolute inset-0 bg-black/50"
              onClick={() => setDrawerOpen(false)}
            />
            <aside className="absolute inset-y-0 left-0 flex w-[80%] max-w-[300px] flex-col border-r border-ide-border bg-ide-side">
              <div className="flex justify-end p-1">
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close file explorer"
                  className="rounded p-1.5 text-ide-muted hover:bg-ide-hover"
                >
                  <CloseIcon size={18} />
                </button>
              </div>
              <div className="min-h-0 flex-1 overflow-y-auto">
                <Explorer tree={tree} onNavigate={() => setDrawerOpen(false)} />
              </div>
              <div className="flex justify-around border-t border-ide-border">
                {links.map(({ label, href, Icon }) => (
                  <ExternalLink key={label} href={href} label={label} className={iconButton}>
                    <Icon size={20} />
                  </ExternalLink>
                ))}
              </div>
            </aside>
          </div>
        )}

        {/* Editor group + panel */}
        <div className="flex min-w-0 flex-1 flex-col">
          <Tabs docs={docs} />
          <main ref={editorRef} className="min-h-0 flex-1 overflow-y-auto">
            {children}
          </main>
          {panelOpen && (
            <div className="hidden h-[260px] shrink-0 md:block">
              <TerminalPanel onClose={() => setPanelOpen(false)} />
            </div>
          )}
        </div>
      </div>

      {/* Status bar */}
      <footer className="flex h-6 shrink-0 items-center justify-between bg-ide-status px-2 text-[12px] text-white">
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1">
            <BranchIcon size={13} />
            main
          </span>
          <span className="flex items-center gap-1.5">
            <span className="size-2 rounded-full bg-ide-ok" aria-hidden="true" />
            open to internships
          </span>
        </div>
        <div className="hidden items-center gap-4 sm:flex">
          <span>Porto, PT</span>
          <span>UTF-8</span>
          <span>Markdown</span>
        </div>
      </footer>
    </div>
  );
}
