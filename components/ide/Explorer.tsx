"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { TreeNode } from "@/lib/files";
import { ChevronIcon, FolderIcon, MarkdownIcon, PdfIcon } from "./icons";

function containsActive(node: TreeNode, pathname: string): boolean {
  if (node.kind === "file") return node.href === pathname;
  return node.children.some((child) => containsActive(child, pathname));
}

function Row({
  node,
  depth,
  pathname,
  onNavigate,
}: {
  node: TreeNode;
  depth: number;
  pathname: string;
  onNavigate?: () => void;
}) {
  const indent = { paddingLeft: `${8 + depth * 12}px` };

  if (node.kind === "file") {
    const active = node.href === pathname;
    const Icon = node.name.endsWith(".pdf") ? PdfIcon : MarkdownIcon;
    const className = `flex h-[26px] items-center gap-1.5 pr-2 text-[13px] outline-none hover:bg-ide-hover focus-visible:ring-1 focus-visible:ring-inset focus-visible:ring-ide-accent ${
      active ? "bg-ide-selected text-ide-fg-strong" : "text-ide-fg"
    }`;
    const content = (
      <>
        <span className="w-4 shrink-0" />
        <Icon size={15} className={node.name.endsWith(".pdf") ? "text-ide-pdf" : "text-ide-md"} />
        <span className="truncate">{node.name}</span>
      </>
    );
    return (
      <li>
        {node.download ? (
          <a href={node.href} target="_blank" rel="noopener noreferrer" className={className} style={indent}>
            {content}
          </a>
        ) : (
          <Link
            href={node.href}
            aria-current={active ? "page" : undefined}
            className={className}
            style={indent}
            onClick={onNavigate}
          >
            {content}
          </Link>
        )}
      </li>
    );
  }

  const open = depth === 0 || containsActive(node, pathname);
  return (
    <li>
      <details open={open}>
        <summary
          className="flex h-[26px] cursor-pointer list-none items-center gap-1.5 pr-2 text-[13px] text-ide-fg outline-none hover:bg-ide-hover focus-visible:ring-1 focus-visible:ring-inset focus-visible:ring-ide-accent [&::-webkit-details-marker]:hidden"
          style={indent}
        >
          <ChevronIcon size={14} className="folder-chevron shrink-0 text-ide-muted transition-transform" />
          <FolderIcon size={15} className="shrink-0 text-ide-folder" />
          <span className="truncate">{node.name}</span>
        </summary>
        <ul>
          {node.children.map((child) => (
            <Row key={child.name} node={child} depth={depth + 1} pathname={pathname} onNavigate={onNavigate} />
          ))}
        </ul>
      </details>
    </li>
  );
}

export function Explorer({ tree, onNavigate }: { tree: TreeNode[]; onNavigate?: () => void }) {
  const pathname = usePathname();
  return (
    <nav aria-label="Files" className="select-none">
      <p className="px-4 pt-2.5 pb-1.5 text-[11px] tracking-wide text-ide-muted">EXPLORER</p>
      <p className="px-3 pb-1 text-[11px] font-bold text-ide-fg">PORTFOLIO</p>
      <ul>
        {tree.map((node) => (
          <Row key={node.name} node={node} depth={0} pathname={pathname} onNavigate={onNavigate} />
        ))}
      </ul>
    </nav>
  );
}
