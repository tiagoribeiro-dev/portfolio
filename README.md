# Tiago Ribeiro — Portfolio

Personal portfolio designed as a code editor: a file explorer with a folder for me and one per project, each holding a `README.md` that opens in a tab, plus a terminal panel that types out who I am.

Software Engineer · Backend & Cloud · Applied AI, based in Porto, Portugal.

Built with **Next.js (App Router)**, **TypeScript** and **Tailwind CSS**. Fully static (every file is prerendered at build time), no database or backend, deployed on **Vercel**.

## Editing content

Everything you read on the site is plain Markdown in [`content/`](./content). The folder structure *is* the explorer:

```
content/
  tiago-ribeiro/README.md          ->  /
  projects/<project>/README.md     ->  /projects/<project>
```

- Edit a `README.md` and push. That's it.
- Add a project: create `content/projects/<name>/README.md`. It shows up in the explorer automatically (order is set in `PROJECT_ORDER` in `lib/files.ts`).
- The first `# Heading` is the page title; the first paragraph is the SEO description.
- The CV is served from `public/Tiago_Ribeiro_CV.pdf`.

## Running locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Project structure

```
content/                   # Markdown files (the "repository" shown in the explorer)
lib/files.ts               # reads content/, builds the explorer tree, renders Markdown
app/
  layout.tsx               # editor shell around every page, metadata / SEO
  page.tsx                 # tiago-ribeiro/README.md
  projects/[slug]/page.tsx # one page per project README
  globals.css              # editor theme (dark / light), Markdown preview styles, terminal animation
  icon.svg                 # "TR" favicon
  opengraph-image.tsx      # generated Open Graph image
components/ide/            # Shell, Explorer, Tabs, TerminalPanel, MarkdownView, icons
public/                    # CV PDF
```

## Design

- Editor layout: title bar, activity bar (GitHub, LinkedIn, CV, email), explorer, tabs with breadcrumbs, terminal panel, status bar
- One typeface (JetBrains Mono); dark theme by default, light theme when the OS prefers it
- Terminal intro typed with pure CSS; respects `prefers-reduced-motion`
- On mobile the explorer becomes a drawer behind the ☰ button
- Each file has its own URL, title and description, so projects can be linked and indexed

## Deploy

Pushed to GitHub and imported into Vercel. Every push to `main` triggers a production deploy.
