import type { Metadata } from "next";
import ServicePage from "@/components/services/ServicePage";
import { TRAP } from "@/data/services-content";

export const metadata: Metadata = {
  title: "Trap i ogibljenje — Auto Servis Savić",
  description: "Dijagnostika lufta i kuckanja, amortizeri, ramena, seleni, spone, ležajevi i vazdušno ogibljenje u Podgorici.",
};

export default function Page() {
  return <ServicePage lang="sr" content={TRAP.sr} related={/\b(?:air spring|suspension|shock|strut|wheel bearing|steering rack|tie rod|control arm)\b/i} />;
}
