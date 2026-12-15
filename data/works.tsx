import type { ReactNode } from "react";
import EventHorizon from "@/components/event-horizon";
import GoldIceWorkItem from "@/components/gold-ice/gold-ice";
import RepowerSolutionsWorkItem from "@/components/repower-solutions/repower-solutions";
import AdrenalineSpikeWorkItem from "@/components/adrenaline-spike/adrenaline-spike";
import AgoraMcpWorkItem from "@/components/agora-mcp/agora-mcp";
import DemetraWorkItem from "@/components/demetra/demetra";
import GrideyeWorkItem from "@/components/grideye/grideye";

export const WORK_CATEGORIES = [
  "Web Design",
  "Brand Identity",
  "System Design",
] as const;

export type WorkCategory = (typeof WORK_CATEGORIES)[number];

export type WorkMedia =
  | { type: "image"; src: string }
  | { type: "video"; src: string }
  | { type: "component"; render: () => ReactNode };

export interface Work {
  id: number;
  title: string;
  description: string;
  categories: WorkCategory[];
  url?: string;
  media: WorkMedia;
}

const workItems: Omit<Work, "id">[] = [
  {
    title: "Vidavo S.A.",
    description: "NDA",
    categories: [],
    media: {
      type: "image",
      src: "https://5ios91bhrgnfxlta.public.blob.vercel-storage.com/vidavo/vidavo-nda.png",
    },
  },
  {
    title: "Repower Solutions",
    description: "Web Design",
    categories: ["Web Design"],
    url: "/repower-solutions",
    media: {
      type: "component",
      render: () => <RepowerSolutionsWorkItem />,
    },
  },
  {
    title: "Gold Ice",
    description: "Web Design",
    categories: ["Web Design"],
    url: "/gold-ice",
    media: {
      type: "component",
      render: () => <GoldIceWorkItem />,
    },
  },
  {
    title: "Bloom AI",
    description: "System Design, Web Design",
    categories: ["System Design", "Web Design"],
    url: "/bloom-ai",
    media: {
      type: "component",
      render: () => (
        <EventHorizon
          rotate={0.1}
          rotationSpeed={0.1}
          diskIntensity={0.8}
          tilt={0.05}
          className="rotate-y-180"
          color="#d9d9d9"
        />
      ),
    },
  },
  {
    title: "Flow Lounge",
    description: "Web Design, Brand Identity",
    categories: ["Web Design", "Brand Identity"],
    url: "/flow-lounge",
    media: {
      type: "video",
      src: "https://5ios91bhrgnfxlta.public.blob.vercel-storage.com/flow-lounge/flow-lounge.mp4",
    },
  },
  {
    title: "Adrenaline Spike",
    description: "Web Design, Brand Identity",
    categories: ["Web Design", "Brand Identity"],
    url: "/adrenaline-spike",
    media: {
      type: "component",
      render: () => <AdrenalineSpikeWorkItem />,
    },
  },
  {
    title: "Agora MCP",
    description: "System Design, Web Design",
    categories: ["System Design", "Web Design"],
    url: "/agora-mcp",
    media: {
      type: "component",
      render: () => <AgoraMcpWorkItem />,
    },
  },
  {
    title: "Demetra",
    description: "System Design",
    categories: ["System Design"],
    url: "/demetra",
    media: {
      type: "component",
      render: () => <DemetraWorkItem />,
    },
  },
  {
    title: "GRIDEYE",
    description: "System Design, Web Design",
    categories: ["System Design", "Web Design"],
    url: "/grideye",
    media: {
      type: "component",
      render: () => <GrideyeWorkItem />,
    },
  },
  // {
  //   title: "GDD Digital",
  //   description: "Web Design",
  //   categories: ["Web Design", "Branding / Digital Media"],
  //   url: "/gdd-digital",
  //   media: {
  //     type: "image",
  //     src: "https://5ios91bhrgnfxlta.public.blob.vercel-storage.com/flow-lounge/flow-1.png",
  //   },
  // },
];

export const works: Work[] = workItems.map((item, index) => ({
  ...item,
  id: index + 1,
}));
