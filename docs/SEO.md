# SEO Conventions

This document describes the SEO architecture of qaramanis.com and the checklist for keeping new pages indexable, shareable, and rich-result-eligible.

## Where metadata lives

- **Root metadata** - `app/layout.tsx` exports the site-wide `Metadata` object: default title/description, OpenGraph defaults, Twitter card defaults, `robots`, `alternates.canonical` for the home, Google verification, and a `metadataBase` of `https://qaramanis.com`. The root also injects a `Person` JSON-LD blob describing the site owner.
- **Centralized project SEO** - `lib/seo.ts` is the **single source of truth** for all per-project SEO inputs. It exports:
  - `PROJECTS_SEO` - a record keyed by slug containing each project's `name`, `metaTitle`, `description`, hero image (URL + dimensions + alt), optional `externalUrl`, `about` tags, and `keywords`.
  - `getProjectMetadata(slug)` - returns a fully-formed Next.js `Metadata` object for that project (title, description, canonical, OpenGraph, Twitter card).
  - `getProjectStructuredData(slug)` - returns the JSON-LD array (`CreativeWork` + `BreadcrumbList`) for that project.
- **Project page structure** - Every project route follows the same two-file pattern:
  - `app/<slug>/page.tsx` - server component shell. Exports `metadata` and `structuredData`, renders `<JsonLd>` and the content component. Around ~15 lines.
  - `app/<slug>/<slug>-content.tsx` - the actual page body (images, copy, links). **Stays a server component by default**. Add `"use client"` only when the file actually needs client-only React features (`useState`, `useEffect`, event handlers on built-in elements). Example: `app/bloom-ai/bloom-ai-content.tsx` uses `"use client"` because its video modal needs `useState`. It is the only content file that does.
- **The server shell looks like this** - the explicit `: Metadata` annotation is required by Next.js's metadata validator, otherwise you'll see *"The Next.js 'metadata' export should be type of 'Metadata' from 'next'."*:
  ```tsx
  import type { Metadata } from "next";
  import JsonLd from "@/components/json-ld";
  import { getProjectMetadata, getProjectStructuredData } from "@/lib/seo";
  import FlowLoungeContent from "./flow-lounge-content";

  export const metadata: Metadata = getProjectMetadata("flow-lounge");
  const structuredData = getProjectStructuredData("flow-lounge");

  export default function FlowLoungePage() {
    return (
      <>
        <JsonLd data={structuredData} />
        <FlowLoungeContent />
      </>
    );
  }
  ```

## Sitemap & robots

- **`app/sitemap.ts`** generates `/sitemap.xml` at build time and **derives project URLs from `PROJECTS_SEO`** - so adding a new project to `lib/seo.ts` automatically adds it to the sitemap. The home URL is added manually.
- **`app/robots.ts`** generates `/robots.txt`. One `User-agent: *` block that allows the site and disallows `/fonts/` (licensed font file), plus the sitemap reference.
- Do **not** add static `public/sitemap.xml` or `public/robots.txt` files - they will shadow the App Router routes.

## Structured data (JSON-LD)

- **Root** - `Person` schema (Apostolos Karamanis) lives in `app/layout.tsx`.
- **Project pages** - Each exports a `structuredData` array with a `CreativeWork` (the project) and a `BreadcrumbList` (Home > Project Name), rendered via `<JsonLd data={structuredData} />` from `components/json-ld.tsx`.
- The `JsonLd` component accepts a single object or an array of objects, serializes to a `<script type="application/ld+json">` tag.
- Validate any changes with [Google's Rich Results Test](https://search.google.com/test/rich-results) and [Schema.org validator](https://validator.schema.org/).

## Checklist: adding a new project page

When you ship a project at `/new-project`:

1. **Add a `PROJECTS_SEO` entry** in `lib/seo.ts` keyed by the slug (`"new-project"`). Provide `name`, `metaTitle`, `description` (~150–160 chars), hero image URL with width/height/alt, optional `externalUrl`, `about` tags, and `keywords`. This is the only place SEO copy is defined.
2. **Create the route as a server shell** - `app/new-project/page.tsx` exports `metadata` + `structuredData` and renders `<JsonLd>` + `<NewProjectContent />`. Follow the scaffold shown in the "Project page structure" section above.
3. **Create the content component** - `app/new-project/new-project-content.tsx` with the page body, default export named `NewProjectContent`. Add `"use client"` only if the file needs state or browser-only APIs.
4. **Image `alt` text** - every `<Image>` must have a unique, descriptive `alt`. No `alt="Project Name"` repeated across the page.
5. **Sitemap** - nothing to do; `app/sitemap.ts` reads from `PROJECTS_SEO` and adds the new entry automatically.
6. **`public/llms.txt`** - add a section with the role, the page URL, the live URL and a short, factual description.
7. **Works grid** - add an entry to `data/works.tsx` so the project shows up on the homepage. `/digital-gallery` is the exception: it is in the sitemap, but it is not in the grid.

## OpenGraph images

- Each project page references its hero image as the OG image. Dimensions are declared in the metadata so social platforms render the card without cropping.
- The site-wide default OG image is `/public/apostolos-karamanis-creative-developer.jpg` (used for the homepage and any page without a page-specific image).
- If you decide to programmatically generate branded OG cards, use Next.js's `app/<route>/opengraph-image.tsx` convention with `ImageResponse`.

## Verification & analytics

- **Google Search Console** - verified via the `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` env var, which renders a `<meta name="google-site-verification">` tag through `app/layout.tsx`. Without it, the meta is empty and Search Console can't access traffic data, indexing reports, or URL submission. Alternative methods: DNS TXT record at the domain registrar, or a verification HTML file in `public/`.
- **Analytics** - Vercel Analytics is wired through `@vercel/analytics/next` in `app/layout.tsx`.

## llms.txt

`public/llms.txt` is a plain, factual summary of the site for LLMs. State only facts, with no promotional text. Keep it updated when:
- A new project ships (add a project section).
- Your role, your capabilities (`lib/capabilities.ts`), or the tech stack of the site change.
- Contact information or external profile URLs change.

## Common pitfalls

- **Client components can't export `metadata`** - the metadata export must live on the server shell (`page.tsx`). Don't move `metadata` into a `"use client"` content file.
- **Don't add `"use client"` to content files unless they need it** - server components render once on the server, ship no JS for their body, and stream faster. Only add `"use client"` when the file uses `useState`, `useEffect`, refs, or DOM event handlers.
- **Don't re-add `public/sitemap.xml` or `public/robots.txt`** - they shadow the generated routes.
- **Don't duplicate `alt` text** - search engines and screen readers rely on uniqueness.
- **Use absolute URLs for images in JSON-LD** - `metadataBase` resolves relative paths only in the `Metadata` object. `heroImage` feeds both, so build it with `SITE_URL`.
