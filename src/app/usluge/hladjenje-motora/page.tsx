import type { Metadata } from "next";
import ServicePage from "@/components/services/ServicePage";
import { HLADJENJE_MOTORA } from "@/data/services-content";

export const metadata: Metadata = {
  title: "Hlađenje motora — termostat, pumpa vode, hladnjak — Auto Servis Savić",
  description: "Dijagnostika pregrijavanja i curenja, termostat i modul za upravljanje temperaturom, pumpa vode, hladnjak, ventilator i antifriz za VW, Audi, Škoda, SEAT i Cupra.",
};

export default function Page() {
  return <ServicePage lang="sr" content={HLADJENJE_MOTORA.sr} related={/^(?!.*\bA\/C\b).*\b(?:cooling|coolant|thermostat|water pump|radiator|overheating|heater support pump)\b/i} relatedLimit={6} />;
}
