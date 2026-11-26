# Tiago Ribeiro — Portfolio

Personal one-page portfolio. Software Engineer · Backend & Cloud · Applied AI, based in Porto, Portugal.

Built with **Next.js (App Router)**, **TypeScript** and **Tailwind CSS**. It is fully static, with no database or backend, and is deployed on **Vercel**.

## Editing content

All copy (header, about, experience, projects, contact) lives in [`content.ts`](./content.ts). Edit that file and the page updates. No component changes needed.

The CV is served from `public/Tiago_Ribeiro_CV.pdf`.

## Running locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Project structure

```
content.ts                 # all site content
app/
  layout.tsx               # font, metadata / SEO
  page.tsx                 # page sections
  globals.css              # colour tokens, automatic dark mode
  icon.svg                 # "TR" favicon
  opengraph-image.tsx      # generated Open Graph image
components/                # AzulejoBand, Header, Section, Experience, Projects
lib/azulejo.ts             # the azulejo tile drawing
public/                    # CV PDF
```

## Design

- Single column, max width ~680px, generous white space
- One typeface (JetBrains Mono) and one accent colour (azulejo blue `#234e9c`)
- One memorable element: a hand-drawn Porto azulejo tile (SVG, `lib/azulejo.ts`) used for the top band and the Open Graph image
- Automatic dark mode via `prefers-color-scheme`
- No animations, charts or decorative effects

## Deploy

Pushed to GitHub and imported into Vercel. Every push to `main` triggers a production deploy.
