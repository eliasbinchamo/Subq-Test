# Hireline

A complete, modern job portal UI built with React, Vite, Tailwind CSS v4, and
shadcn-style semantic tokens. It ships with a matching relational schema, typed
domain models, and realistic mock data so every screen is functional out of the box.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check + production build
npm run preview  # preview the production build
```

No backend is required. All state (saved jobs, applications, posted jobs, session,
theme) persists to `localStorage`.

## What's included

**Public**
- Marketing home page with search, featured roles, categories, and employer CTA
- Job board with keyword/location search, filters (type, work mode, level, category,
  salary), quick-filter chips, sorting, pagination, mobile filter sheet, job alerts
- Job detail page with apply flow, save/share, hiring process, company sidebar,
  and similar roles
- Company directory and company profile pages
- Sign in and sign up (demo auth, role switch between job seeker and employer)
- Custom 404 page

**Job seeker dashboard**
- Overview with stats, recent applications, next interview, profile strength,
  and recommendations
- Applications with tabs, expandable detail, status pipeline, and withdraw dialog
- Saved jobs
- Profile editor with skills chips, experience entries, resume upload, preferences

**Employer dashboard**
- Overview with hiring stats, pipeline snapshot, next interview, and open roles
- Job management with search, status tabs, pause/resume/close actions
- Post-a-job form with live preview and a readiness checklist
- Candidate pipeline (kanban) with a candidate detail dialog and stage changes
- Company profile settings

**Also**
- Light and dark themes (persisted, applied before first paint)
- Responsive layouts down to 375px
- Accessible primitives: focus-visible rings, skip link, dialog focus trap and
  Escape-to-close, ARIA labels, reduced-motion support

## Data model

The UI is built against `src/data/schema.sql` (PostgreSQL) and the matching
TypeScript types in `src/data/types.ts`:

| Table | Purpose |
| --- | --- |
| `users` | Seekers, employers, admins |
| `companies` | Employer organizations |
| `jobs` | Listings with type, mode, level, salary, status |
| `skills` / `job_skills` | Many-to-many skill tagging |
| `applications` | Candidate pipeline with status enum |
| `saved_jobs` | Bookmarked roles |
| `interviews` | Scheduled interviews per application |
| `notifications` | User notifications |

Mock records live in `src/data/mock.ts`.

## Design system

- Semantic OKLCH tokens for light and dark themes in `src/index.css`
- Tailwind v4 `@theme inline` mapping for colors, radii, shadows, fonts
- Geist and Geist Mono (via Fontsource)
- Monochrome visual language: generous whitespace, hairline borders, mono labels,
  and a single accent-free palette

## Project structure

```
src/
  components/       shared UI kit, layout shell, job components
  data/             schema.sql, types.ts, mock.ts
  lib/              store (context + persistence), formatting, utils
  pages/            route-level screens (seeker/, employer/, auth shell)
  App.tsx           route table
  index.css         design tokens + base styles
```
