import type { Metadata } from "next";
import ServicePage from "@/components/services/ServicePage";
import { KLIMA } from "@/data/services-content";

export const metadata: Metadata = {
  title: "Air conditioning (A/C) service and repair — Auto Servis Savić",
  description: "A/C service and R134a recharge, leak detection, compressor, condenser and evaporator replacement and A/C electronics diagnostics in Podgorica.",
};

export default function Page() {
  return <ServicePage lang="en" content={KLIMA.en} related={/(?:\ba\/c\b|air con|refrigerant)/i} relatedLimit={6} />;
}
