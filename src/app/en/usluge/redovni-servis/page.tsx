import type { Metadata } from "next";
import ServicePage from "@/components/services/ServicePage";
import { REDOVNI_SERVIS } from "@/data/services-content";

export const metadata: Metadata = {
  title: "Scheduled servicing to factory intervals — Auto Servis Savić",
  description: "Minor and major services, timing belts, DSG and Haldex oil, brake fluid — to factory intervals for VW, Audi, Škoda, SEAT and Cupra in Podgorica.",
};

export default function Page() {
  return <ServicePage lang="en" content={REDOVNI_SERVIS.en} related={/\b(?:oil change|oil pump belt|oil pressure|timing belt)\b/i} />;
}
