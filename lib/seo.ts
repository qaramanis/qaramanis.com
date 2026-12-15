import type { Metadata } from "next";

export const SITE_URL = "https://qaramanis.com";
export const SITE_AUTHOR = "Apostolos Karamanis";

export type ProjectSlug =
  | "flow-lounge"
  | "gold-ice"
  | "repower-solutions"
  | "adrenaline-spike"
  | "agora-mcp"
  | "demetra"
  | "grideye"
  | "bloom-ai"
  | "digital-gallery";

export type ProjectSeo = {
  name: string;
  metaTitle: string;
  description: string;
  heroImage: string;
  heroImageWidth: number;
  heroImageHeight: number;
  heroImageAlt: string;
  externalUrl?: string;
  about: string[];
  keywords: string;
};

export const PROJECTS_SEO: Record<ProjectSlug, ProjectSeo> = {
  "flow-lounge": {
    name: "Flow Lounge",
    metaTitle: "Flow Lounge - Hookah Lounge Brand & Website",
    description:
      "Web design, brand identity, and digital media for Flow Lounge - a hookah lounge brand curated by Titto Peronetti for restaurants, hotels, and private events.",
    heroImage: `${SITE_URL}/flow-lounge/screenshot1.webp`,
    heroImageWidth: 2844,
    heroImageHeight: 1528,
    heroImageAlt: "Flow Lounge - hookah lounge brand by Titto Peronetti",
    externalUrl: "https://flowlounge.gr",
    about: ["Hospitality", "Events", "Hookah Culture", "Brand Identity"],
    keywords:
      "Flow Lounge, hookah lounge, Titto Peronetti, hospitality branding, restaurant website, event brand",
  },
  "gold-ice": {
    name: "Gold Ice",
    metaTitle: "Gold Ice - Website Design for Northern Greece's Ice Supplier",
    description:
      "Web design for Gold Ice - producing and distributing food-grade drinking ice across northern Greece since 2000. Built around clarity, hygiene, and quiet precision.",
    heroImage:
      "https://5ios91bhrgnfxlta.public.blob.vercel-storage.com/gold-ice/gold-ice-1.png",
    heroImageWidth: 1920,
    heroImageHeight: 1027,
    heroImageAlt: "Gold Ice - food-grade ice supplier, northern Greece",
    externalUrl: "https://www.goldice.eu/",
    about: ["Food-grade Ice", "Distribution", "Northern Greece", "Web Design"],
    keywords:
      "Gold Ice, food-grade ice supplier, Thessaloniki, northern Greece, ice distribution, website design",
  },
  "repower-solutions": {
    name: "Repower Solutions",
    metaTitle: "Repower Solutions - Website Design for an Energy Engineering Firm",
    description:
      "Web design and brand identity for Repower Solutions - a Thessaloniki-based technical firm delivering energy upgrades, photovoltaic systems, heat pumps, and engineering studies.",
    heroImage:
      "https://5ios91bhrgnfxlta.public.blob.vercel-storage.com/repower-solutions/repower-1.png",
    heroImageWidth: 1920,
    heroImageHeight: 1027,
    heroImageAlt:
      "Repower Solutions - energy upgrades and photovoltaics, Thessaloniki",
    about: [
      "Energy Engineering",
      "Photovoltaic Systems",
      "Heat Pumps",
      "Web Design",
      "Brand Identity",
    ],
    keywords:
      "Repower Solutions, energy upgrades, photovoltaic systems, heat pumps, engineering studies, Thessaloniki",
  },
  "adrenaline-spike": {
    name: "Adrenaline Spike",
    metaTitle:
      "Adrenaline Spike - Brand & Website for an Off-Road Motorcycle Rental",
    description:
      "Web design and brand identity for Adrenaline Spike - an off-road motorcycle and equipment rental shop at the foot of Mount Chortiatis, Thessaloniki, with live fleet availability and booking.",
    heroImage: `${SITE_URL}/adrenaline-spike/screenshot1.png`,
    heroImageWidth: 2844,
    heroImageHeight: 1528,
    heroImageAlt:
      "Adrenaline Spike - off-road motorcycle rentals, Thessaloniki",
    externalUrl: "https://www.adrenalinespike.gr/",
    about: [
      "Motorcycle Rental",
      "Off-Road",
      "Enduro",
      "Web Design",
      "Brand Identity",
    ],
    keywords:
      "Adrenaline Spike, off-road motorcycle rental, enduro, adventure bikes, Mount Chortiatis, Thessaloniki, web design, brand identity",
  },
  "agora-mcp": {
    name: "Agora MCP",
    metaTitle: "Agora MCP - MCP Servers for Open Government Data",
    description:
      "System design and web design for Agora MCP - public registries exposed as MCP servers, so any AI assistant can query public spending, procurement, open data and public services.",
    heroImage: `${SITE_URL}/agora-mcp/screenshot3.png`,
    heroImageWidth: 2844,
    heroImageHeight: 1528,
    heroImageAlt:
      "Agora MCP - one prompt to your agent, the tools it calls and the registries that answer it",
    externalUrl: "https://agora.qaramanis.com",
    about: [
      "Open Government Data",
      "Model Context Protocol",
      "Artificial Intelligence",
      "System Design",
      "Web Design",
    ],
    keywords:
      "Agora MCP, agoramcp, Model Context Protocol, MCP server, open government data, Greece, Diavgeia, public spending, procurement, AI assistant",
  },
  demetra: {
    name: "Demetra",
    metaTitle: "Demetra - Map Dashboard for California Cropland",
    description:
      "System design and web design for Demetra - a map of California cropland with the crops, estimated revenue, soil and climate of each 990 m block, a 2023 crop prediction and a data-aware AI assistant. Built for the NASA Space Apps Challenge 2026.",
    heroImage: `${SITE_URL}/demetra/screenshot1.webp`,
    heroImageWidth: 2844,
    heroImageHeight: 1528,
    heroImageAlt:
      "Demetra - the main crop of each 990 m block in the Central Valley of California",
    externalUrl: "https://demetra.qaramanis.com",
    about: [
      "Agriculture",
      "Geospatial Data",
      "Artificial Intelligence",
      "System Design",
      "Web Design",
    ],
    keywords:
      "Demetra, California cropland, crop map, map dashboard, USDA Cropland Data Layer, gSSURGO soil, NASA POWER climate, crop rotation, crop prediction, AI assistant, NASA Space Apps Challenge",
  },
  grideye: {
    name: "GRIDEYE",
    metaTitle: "GRIDEYE - Security Risk Intelligence for the Elia Group Grid",
    description:
      "System design and web design for GRIDEYE - a map of the Elia and 50Hertz transmission grid that links news, weather and outage signals to the assets they put at risk, with grid scenarios and their cost. Built for the UltraHack Grid Infrastructure AI Hackathon 2026.",
    heroImage: `${SITE_URL}/grideye/screenshot1.webp`,
    heroImageWidth: 2844,
    heroImageHeight: 1528,
    heroImageAlt:
      "GRIDEYE - an Emergency alert for an arson attack on a 380 kV pylon near Brussels, on the live grid map",
    externalUrl: "https://grideye.qaramanis.com",
    about: [
      "Energy Infrastructure",
      "Security Risk Intelligence",
      "Geospatial Data",
      "Artificial Intelligence",
      "System Design",
      "Web Design",
    ],
    keywords:
      "GRIDEYE, Elia Group, Elia, 50Hertz, transmission grid, security risk intelligence, grid map, load flow, N-1, PyPSA, extreme weather, outages, AI, UltraHack, Grid Infrastructure AI Hackathon",
  },
  "bloom-ai": {
    name: "Bloom AI",
    metaTitle: "Bloom AI - AI-Powered World News Platform",
    description:
      "System design and web design for Bloom AI - a personalized live news monitor with AI chat, insights, predictions, interactive components, and live trackers.",
    heroImage:
      "https://5ios91bhrgnfxlta.public.blob.vercel-storage.com/bloom-ai/bloom-ai-1.png",
    heroImageWidth: 2842,
    heroImageHeight: 1526,
    heroImageAlt: "Bloom AI - live personalized news monitor interface",
    externalUrl: "https://bloom.qaramanis.com",
    about: [
      "Artificial Intelligence",
      "News Platform",
      "System Design",
      "Web Design",
      "Personalization",
    ],
    keywords:
      "Bloom AI, AI news platform, personalized news monitor, AI chat, predictions, interactive trackers",
  },
  "digital-gallery": {
    name: "Digital Gallery",
    metaTitle: "Digital Gallery - Personal Works",
    description:
      "A curated collection of personal works exploring the intersection of design, photography, and digital media - visual storytelling with modern aesthetics.",
    heroImage:
      "https://5ios91bhrgnfxlta.public.blob.vercel-storage.com/gallery/digital-gallery-image-1.png",
    heroImageWidth: 2842,
    heroImageHeight: 1526,
    heroImageAlt: "Digital Gallery - personal works by Apostolos Karamanis",
    externalUrl: "https://gallery.qaramanis.com",
    about: [
      "Personal Works",
      "Design",
      "Photography",
      "Digital Media",
      "Visual Storytelling",
    ],
    keywords:
      "Digital Gallery, personal works, photography, digital media, visual design, Apostolos Karamanis",
  },
};

export function getProjectMetadata(slug: ProjectSlug): Metadata {
  const p = PROJECTS_SEO[slug];
  const fullTitle = `${p.metaTitle} | ${SITE_AUTHOR}`;

  return {
    title: fullTitle,
    description: p.description,
    alternates: {
      canonical: `/${slug}`,
    },
    openGraph: {
      title: p.metaTitle,
      description: p.description,
      url: `${SITE_URL}/${slug}`,
      type: "article",
      images: [
        {
          url: p.heroImage,
          width: p.heroImageWidth,
          height: p.heroImageHeight,
          alt: p.heroImageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: p.metaTitle,
      description: p.description,
      images: [p.heroImage],
    },
  };
}

export function getProjectStructuredData(slug: ProjectSlug) {
  const p = PROJECTS_SEO[slug];
  const canonicalUrl = `${SITE_URL}/${slug}`;

  return [
    {
      "@context": "https://schema.org",
      "@type": "CreativeWork",
      name: p.name,
      description: p.description,
      url: p.externalUrl ?? canonicalUrl,
      image: p.heroImage,
      creator: {
        "@type": "Person",
        name: SITE_AUTHOR,
        url: SITE_URL,
      },
      about: p.about,
      keywords: p.keywords,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: `${SITE_URL}/`,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: p.name,
          item: canonicalUrl,
        },
      ],
    },
  ];
}
