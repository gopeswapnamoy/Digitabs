# DIGITABS — Digital Experiences That Move People

Premium web design and development for brands that need their digital presence to feel built, not assembled.

This is the Digitabs studio portfolio: a Next.js 15 site where design, code, and motion are treated as one system. The project gallery is data-driven — every card supports three preview modes (a live sandboxed iframe, local video, or a still image) behind one typed model, so the card structure never changes.

## Features

- **Three preview modes** — live iframe, video, or image per project, each rendered in a shared browser frame with a graceful fallback to the project image
- **Motion with a reason** — Framer Motion + Lenis smooth scrolling, scroll reveals, text reveals, magnetic buttons, a custom cursor, and a loading experience
- **Data-driven content** — projects, services, and process steps live in `data/`; add a project without touching components
- **Full case-study surface** — every project opens a modal with an idea / design / experience / technology narrative and outcome metrics
- **SEO-ready** — `app/robots.ts` and `app/sitemap.ts` included

## Tech Stack

Next.js 15 · React 19 · TypeScript · Tailwind CSS · Framer Motion · Lenis · Lucide icons

## Getting Started

Requirements: Node.js 18.18+ (or 20+).

```bash
npm install
npm run dev
```

Open http://localhost:3000.

### Scripts

| Script | Description |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run typecheck` | Typecheck with `tsc --noEmit` |
| `npm run lint` | Run ESLint |

## Project Structure

```
app/          Next.js App Router — pages, layout, robots, sitemap
components/   UI sections and building blocks (Hero, Portfolio, Process, ...)
data/         Typed content — projects, services, process steps
hooks/        Shared hooks (e.g. useMediaQuery)
lib/          Site config (siteConfig)
public/       Static assets and project previews (videos, SVGs, live-preview.html)
```

## Adding a Project

Open `data/projects.ts` and add an entry to the `projects` array:

```ts
{
  slug: "my-project",
  title: "My Project",
  category: "Brand Website",
  year: "2026",
  previewType: "image",              // "live" | "video" | "image"
  liveUrl: "/projects/live.html",    // when previewType === "live"
  videoUrl: "/projects/my.mp4",      // when previewType === "video"
  imageUrl: "/projects/my.svg",      // image or fallback poster
  posterUrl: "/projects/my.svg",
  description: "One line about the work.",
  technologies: ["Next.js", "React"],
  featured: true,
  accent: "#B7FF5E",
  outcome: "What the engagement delivered.",
  metrics: ["Metric one", "Metric two"],
  narrative: {
    idea: "...",
    design: "...",
    experience: "...",
    technology: "...",
  },
}
```

Cards, modals, and case studies pick up the new project automatically. The sample projects are marked `sample: true` — replace them with real Digitabs work.

## Deployment

Standard Next.js deployment — works with Vercel out of the box:

```bash
npm run build
```

Set the production URL in `lib/site.ts` (`siteConfig.url`) so the sitemap is accurate.
