import type { Metadata } from "next";
import ServicePage from "@/components/services/ServicePage";
import { DPF_EGR } from "@/data/services-content";

export const metadata: Metadata = {
  title: "DPF, EGR i AdBlue — dijagnostika i popravka — Auto Servis Savić",
  description: "Filter čestica (DPF) i regeneracija, EGR ventil, AdBlue/SCR i NOx senzori, lambda sonde — dijagnostika i popravka bez uklanjanja sistema, u Podgorici.",
};

export default function Page() {
  return <ServicePage lang="sr" content={DPF_EGR.sr} related={/\b(?:dpf|egr|adblue|scr|nox|o2 sensor)\b/i} relatedLimit={6} />;
}
