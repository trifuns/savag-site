import type { Metadata } from "next";
import ServicePage from "@/components/services/ServicePage";
import { TRAP } from "@/data/services-content";

export const metadata: Metadata = {
  title: "Suspension and steering — Auto Servis Savić",
  description: "Diagnosing play and knocks, shock absorbers, control arms, bushes, track rods, wheel bearings and air suspension in Podgorica.",
};

export default function Page() {
  return <ServicePage lang="en" content={TRAP.en} related={/\b(?:air spring|suspension|shock|strut|wheel bearing|steering rack|tie rod|control arm)\b/i} />;
}
