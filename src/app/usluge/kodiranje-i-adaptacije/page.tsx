import type { Metadata } from "next";
import ServicePage from "@/components/services/ServicePage";
import { KODIRANJE } from "@/data/services-content";

export const metadata: Metadata = {
  title: "Kodiranje i adaptacije (ODIS, GRP) — Auto Servis Savić",
  description: "Kodiranje modula, aktiviranje funkcija, adaptacije nakon popravke, kalibracije i registracija akumulatora za VW, Audi, Škoda, SEAT i Cupra.",
};

export default function Page() {
  return <ServicePage lang="sr" content={KODIRANJE.sr} related={/\b(?:coding|adaptation|adapting|programming|calibration)\b/i} />;
}
