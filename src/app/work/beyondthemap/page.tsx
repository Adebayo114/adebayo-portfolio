
import type { Metadata } from "next";

import BeyondTheMapCaseStudy from "@/components/case-studies/beyondthemap/BeyondTheMapCaseStudy";

export const metadata: Metadata = {
  title: "Beyond the Map — Case Study",
  description:
    "Discover the creative and technical development behind Beyond the Map, an interactive 3D geography and cultural storytelling platform.",
};

export default function BeyondTheMapPage() {
  return <BeyondTheMapCaseStudy />;
}
