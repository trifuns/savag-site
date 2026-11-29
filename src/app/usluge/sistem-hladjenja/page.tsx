import type { Metadata } from "next";
import ServicePage from "@/components/services/ServicePage";
import { KLIMA } from "@/data/services-content";

export const metadata: Metadata = {
  title: "Klima uređaj (A/C) — servis i popravka — Auto Servis Savić",
  description: "Servis klime i punjenje gasa R134a, pronalaženje curenja, zamjena kompresora, kondenzatora i isparivača i dijagnostika elektronike klime u Podgorici.",
};

export default function Page() {
  return <ServicePage lang="sr" content={KLIMA.sr} related={/(?:\ba\/c\b|air con|refrigerant)/i} relatedLimit={6} />;
}
