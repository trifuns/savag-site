import type { Metadata } from "next";
import ServicePage from "@/components/services/ServicePage";
import { KOCNICE } from "@/data/services-content";

export const metadata: Metadata = {
  title: "Brake system service and repair — Auto Servis Savić",
  description: "Discs and pads, calipers, brake fluid, electronic parking brake (EPB) and ABS/ESP diagnostics in Podgorica.",
};

export default function Page() {
  return <ServicePage lang="en" content={KOCNICE.en} related={/\b(?:brake|brakes|epb|abs|caliper)\b/i} />;
}
