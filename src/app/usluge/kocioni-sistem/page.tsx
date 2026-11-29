import type { Metadata } from "next";
import ServicePage from "@/components/services/ServicePage";
import { KOCNICE } from "@/data/services-content";

export const metadata: Metadata = {
  title: "Kočioni sistem — servis i popravka — Auto Servis Savić",
  description: "Diskovi i pločice, čeljusti, kočiona tečnost, elektronska parkirna kočnica (EPB) i ABS/ESP dijagnostika u Podgorici.",
};

export default function Page() {
  return <ServicePage lang="sr" content={KOCNICE.sr} related={/\b(?:brake|brakes|epb|abs|caliper)\b/i} />;
}
