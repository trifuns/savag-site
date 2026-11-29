import type { Metadata } from "next";
import VagDiagnosticsPage from "@/components/services/VagDiagnosticsPage";

export const metadata: Metadata = {
  title: "VW Group factory diagnostics (ODIS, GRP, ELSA) — Auto Servis Savić",
  description:
    "The first independent workshop in Montenegro with an official VW Group licence: ODIS with a GRP account for VW, Audi, Škoda, SEAT and Cupra — online software updates, Component Protection, SFD, coding and keys.",
};

export default function Page() {
  return <VagDiagnosticsPage lang="en" />;
}
