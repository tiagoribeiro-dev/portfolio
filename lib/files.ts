// Reads the Markdown files in /content at build time and turns them into
// (1) the explorer tree and (2) rendered documents, one per URL.
//
//   content/tiago-ribeiro/README.md        ->  /
//   content/projects/<slug>/README.md      ->  /projects/<slug>

import fs from "node:fs";
import path from "node:path";
import { Marked } from "marked";

const CONTENT = path.join(process.cwd(), "content");
const CV_HREF = "/Tiago_Ribeiro_CV.pdf";

// Projects listed first, in this order; any other folder follows alphabetically.
const PROJECT_ORDER = [
  "the-park-operations-platform",
  "needer",
  "mybody",
  "getout",
  "autoluzes",
  "loop",
  "smaller-builds",
];

export type Doc = {
  href: string;
  /** Path shown in tabs and breadcrumbs, e.g. ["projects", "needer", "README.md"] */
  crumbs: string[];
  title: string;
  description: string;
  html: string;
};

export type TreeNode =
  | { kind: "folder"; name: string; children: TreeNode[] }
  | { kind: "file"; name: string; href: string; download?: boolean };

const marked = new Marked({
  gfm: true,
  renderer: {
    link({ href, tokens }) {
      const text = this.parser.parseInline(tokens);
      const external = /^(https?:|mailto:)/.test(href) || href.endsWith(".pdf");
      const attrs = external && !href.startsWith("mailto:") ? ' target="_blank" rel="noopener noreferrer"' : "";
      return `<a href="${href}"${attrs}>${text}</a>`;
    },
  },
});

function plain(markdown: string) {
  return markdown
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/[*_`>#]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function readDoc(file: string, href: string, crumbs: string[]): Doc {
  const source = fs.readFileSync(file, "utf8");
  const title = source.match(/^#\s+(.+)$/m)?.[1].trim() ?? crumbs[crumbs.length - 2];
  const firstParagraph =
    source
      .split(/\n\s*\n/)
      .map((block) => block.trim())
      .find((block) => block && !block.startsWith("#")) ?? "";
  return {
    href,
    crumbs,
    title,
    description: plain(firstParagraph),
    html: marked.parse(source, { async: false }),
  };
}

function projectSlugs() {
  const dir = path.join(CONTENT, "projects");
  const found = fs
    .readdirSync(dir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && fs.existsSync(path.join(dir, entry.name, "README.md")))
    .map((entry) => entry.name);
  const known = PROJECT_ORDER.filter((slug) => found.includes(slug));
  const rest = found.filter((slug) => !PROJECT_ORDER.includes(slug)).sort();
  return [...known, ...rest];
}

// Read everything once, at module load (build time).
const slugs = projectSlugs();

const home = readDoc(path.join(CONTENT, "tiago-ribeiro", "README.md"), "/", ["tiago-ribeiro", "README.md"]);

const projects = slugs.map((slug) =>
  readDoc(path.join(CONTENT, "projects", slug, "README.md"), `/projects/${slug}`, ["projects", slug, "README.md"]),
);

export const docs: Doc[] = [home, ...projects];

export const tree: TreeNode[] = [
  {
    kind: "folder",
    name: "tiago-ribeiro",
    children: [
      { kind: "file", name: "README.md", href: "/" },
      { kind: "file", name: "Tiago_Ribeiro_CV.pdf", href: CV_HREF, download: true },
    ],
  },
  {
    kind: "folder",
    name: "projects",
    children: slugs.map((slug) => ({
      kind: "folder" as const,
      name: slug,
      children: [{ kind: "file" as const, name: "README.md", href: `/projects/${slug}` }],
    })),
  },
];

export const projectSlugList = slugs;

export function getDoc(href: string) {
  return docs.find((doc) => doc.href === href);
}
