import type { Metadata } from "next";
import ServicePage from "@/components/services/ServicePage";
import { DPF_EGR } from "@/data/services-content";

export const metadata: Metadata = {
  title: "DPF, EGR and AdBlue — diagnosis and repair — Auto Servis Savić",
  description: "Particulate filter (DPF) and regeneration, EGR valves, AdBlue/SCR and NOx sensors, lambda sensors — diagnosis and repair without removing systems, in Podgorica.",
};

export default function Page() {
  return <ServicePage lang="en" content={DPF_EGR.en} related={/\b(?:dpf|egr|adblue|scr|nox|o2 sensor)\b/i} relatedLimit={6} />;
}
