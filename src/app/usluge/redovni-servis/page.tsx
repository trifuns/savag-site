import type { Metadata } from "next";
import ServicePage from "@/components/services/ServicePage";
import { REDOVNI_SERVIS } from "@/data/services-content";

export const metadata: Metadata = {
  title: "Redovni servis po fabričkim intervalima — Auto Servis Savić",
  description: "Mali i veliki servis, zupčasti kaiš, ulje DSG mjenjača i Haldex spojnice, kočiona tečnost — po fabričkim intervalima za VW, Audi, Škoda, SEAT i Cupra u Podgorici.",
};

export default function Page() {
  return <ServicePage lang="sr" content={REDOVNI_SERVIS.sr} related={/\b(?:oil change|oil pump belt|oil pressure|timing belt)\b/i} />;
}
