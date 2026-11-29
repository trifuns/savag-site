import type { Metadata } from "next";
import ServicePage from "@/components/services/ServicePage";
import { HLADJENJE_MOTORA } from "@/data/services-content";

export const metadata: Metadata = {
  title: "Engine cooling — thermostat, water pump, radiator — Auto Servis Savić",
  description: "Overheating and leak diagnosis, thermostats and thermal management modules, water pumps, radiators, fans and coolant for VW, Audi, Škoda, SEAT and Cupra.",
};

export default function Page() {
  return <ServicePage lang="en" content={HLADJENJE_MOTORA.en} related={/^(?!.*\bA\/C\b).*\b(?:cooling|coolant|thermostat|water pump|radiator|overheating|heater support pump)\b/i} relatedLimit={6} />;
}
