import type { Metadata } from "next";
import ServicePage from "@/components/services/ServicePage";
import { ELEKTRIKA } from "@/data/services-content";

export const metadata: Metadata = {
  title: "Auto electrics and electronics — Auto Servis Savić",
  description: "Electrical fault diagnosis: CAN communication, airbag and clock spring, wiring and connectors, battery and charging, lights and sensors for VW, Audi, Škoda, SEAT and Cupra.",
};

export default function Page() {
  return <ServicePage lang="en" content={ELEKTRIKA.en} related={/^(?!.*fuel).*\b(?:airbag|clock spring|can.?bus|communication|wiring|connector|ground|parking sensors?|brake lights?|main beam|ecall|abs and esp)\b/i} relatedLimit={6} />;
}
