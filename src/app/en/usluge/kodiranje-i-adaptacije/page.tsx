import type { Metadata } from "next";
import ServicePage from "@/components/services/ServicePage";
import { KODIRANJE } from "@/data/services-content";

export const metadata: Metadata = {
  title: "Coding and adaptations (ODIS, GRP) — Auto Servis Savić",
  description: "Module coding, enabling functions, adaptations after repairs, calibrations and battery registration for VW, Audi, Škoda, SEAT and Cupra.",
};

export default function Page() {
  return <ServicePage lang="en" content={KODIRANJE.en} related={/\b(?:coding|adaptation|adapting|programming|calibration)\b/i} />;
}
