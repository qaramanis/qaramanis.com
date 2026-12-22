import type { Metadata } from "next";
import JsonLd from "@/components/json-ld";
import { getProjectMetadata, getProjectStructuredData } from "@/lib/seo";
import GrideyeContent from "./grideye-content";

export const metadata: Metadata = getProjectMetadata("grideye");
const structuredData = getProjectStructuredData("grideye");

export default function GrideyePage() {
  return (
    <>
      <JsonLd data={structuredData} />
      <GrideyeContent />
    </>
  );
}
