# Aaryava Gupta — Portfolio

A personal portfolio built with React, Vite, TypeScript, Tailwind CSS v4, and Framer Motion.

## Quick start

```bash
npm install
npm run dev       # local dev server
npm run build     # production build -> dist/
npm run preview   # preview the production build locally
```

## Structure

```
src/
  components/
    layout/     Navbar, Footer, ScrollProgress
    sections/   Hero, About, Skills, Projects, Journey, Growth, Contact
    ui/         Reusable primitives: Button, Card, Badge, SectionHeading, Eyebrow, BrandIcons
    effects/    LoadingScreen, BlueprintCanvas (hero signature animation)
  data/         All real content lives here - profile.ts, skills.ts, projects.ts, journey.ts
  hooks/        useGithubStats, useScrollProgress
  lib/          utils.ts (className merging)
```

## Customizing

- **Text content** - edit the files in `src/data/`. Nothing is hardcoded in components.
- **Colors / fonts / spacing** - edit the `@theme` block at the top of `src/index.css`.
- **Resume** - drop your PDF at `public/resume.pdf`, then set `resumeUrl: "/resume.pdf"` in `src/data/profile.ts`.
- **Adding a project** - add a new entry to the `projects` array in `src/data/projects.ts` and drop screenshots in `public/images/`.

## Deploying to Vercel

1. Push this project to a GitHub repository.
2. Go to vercel.com/new and import the repo.
3. Framework preset: Vite. Build command: `npm run build`. Output directory: `dist`.
4. Deploy - Vercel handles the rest.

Redeploys happen automatically on every push to your main branch.
