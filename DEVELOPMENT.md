# Portfolio site — development notes

Personal portfolio built with Next.js 16 (App Router, Cache Components), React 19, TypeScript, Tailwind CSS 4, Motion, Lenis and Lucide.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm run lint
```

## Where to edit content

| What | File |
| --- | --- |
| Name, email, links, resume path, site URL | `src/lib/site.ts` |
| Interface copy (EN/ES) | `src/data/translations.ts` |
| Projects and case studies | `src/data/projects.ts` |
| Experience and education | `src/data/experience.ts` |
| Skills constellation | `src/data/skills.ts` (layout coordinates in `src/components/skills/Constellation.tsx`) |
| Images | `public/images/**` |
| Resume PDF | `public/documents/` |

Every user-facing string is `{ en, es }`; English is the default, and the visitor's choice is stored in `localStorage` (`jm.lang`).

## Deploy to Vercel

1. This repository is `Jose15z/Jose15z` (it doubles as the GitHub profile README).
2. In Vercel: **Add New → Project**, import the repository. The framework preset (Next.js) and defaults need no changes.
3. Optional, recommended once you have a custom domain: add the environment variable `NEXT_PUBLIC_SITE_URL=https://your-domain.com` so canonical URLs, the sitemap and Open Graph tags use it. Without it, Vercel's production URL is used automatically (`VERCEL_PROJECT_PRODUCTION_URL`).
4. Custom domain: **Project → Settings → Domains → Add**, then follow the DNS records Vercel shows.

Or from the CLI:

```bash
npx vercel        # preview
npx vercel --prod # production
```
