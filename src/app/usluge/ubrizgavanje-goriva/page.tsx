import type { Metadata } from "next";
import ServicePage from "@/components/services/ServicePage";
import { UBRIZGAVANJE } from "@/data/services-content";

export const metadata: Metadata = {
  title: "Ubrizgavanje goriva i dizel sistemi — brizgaljke, pumpa visokog pritiska — Auto Servis Savić",
  description: "Dijagnostika i kodiranje brizgaljki, test povrata, pumpa visokog pritiska, regulator pritiska goriva i grijači za TDI i TSI/TFSI motore u Podgorici.",
};

export default function Page() {
  return <ServicePage lang="sr" content={UBRIZGAVANJE.sr} related={/\b(?:injector|fuel|high.pressure|common rail|stalling)/i} relatedLimit={6} />;
}
