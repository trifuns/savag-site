import type { Metadata } from "next";
import ServicePage from "@/components/services/ServicePage";
import { ELEKTRIKA } from "@/data/services-content";

export const metadata: Metadata = {
  title: "Auto elektrika i elektronika — Auto Servis Savić",
  description: "Dijagnostika električnih kvarova: CAN komunikacija, airbag i spiralni kabl, kablovi i konektori, akumulator i punjenje, svjetla i senzori za VW, Audi, Škoda, SEAT i Cupra.",
};

export default function Page() {
  return <ServicePage lang="sr" content={ELEKTRIKA.sr} related={/^(?!.*fuel).*\b(?:airbag|clock spring|can.?bus|communication|wiring|connector|ground|parking sensors?|brake lights?|main beam|ecall|abs and esp)\b/i} relatedLimit={6} />;
}
