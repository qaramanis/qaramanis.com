# qaramanis.com

Personal portfolio site of Apostolos Karamanis: https://qaramanis.com

Static pages, no backend. Built with Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4 and Framer Motion.

## Commands

```bash
pnpm install --frozen-lockfile
pnpm dev
pnpm lint
pnpm exec tsc --noEmit
pnpm build
```

The project has no tests.

## Structure

- `app/<slug>/` - one route for each project
- `components/` - shared components and the media of the works grid
- `data/works.tsx` - the list of works on the home page
- `lib/seo.ts` - project metadata, structured data and the source of the sitemap
- `public/` - media, CV and `llms.txt`
- `docs/SEO.md` - SEO conventions

© 2026 Apostolos Karamanis
