import type { Metadata } from "next";
import ServicePage from "@/components/services/ServicePage";
import { UBRIZGAVANJE } from "@/data/services-content";

export const metadata: Metadata = {
  title: "Fuel injection and diesel systems — injectors, high-pressure pump — Auto Servis Savić",
  description: "Injector diagnosis and coding, back-leak tests, high-pressure pumps, fuel-pressure regulators and glow plugs for TDI and TSI/TFSI engines in Podgorica.",
};

export default function Page() {
  return <ServicePage lang="en" content={UBRIZGAVANJE.en} related={/\b(?:injector|fuel|high.pressure|common rail|stalling)/i} relatedLimit={6} />;
}
