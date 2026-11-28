import type { Metadata } from "next";
import VagDiagnosticsPage from "@/components/services/VagDiagnosticsPage";

export const metadata: Metadata = {
  title: "VAG factory diagnostics (ODIS, online) — Auto Servis Savić",
  description:
    "ODIS with a GRP account in Podgorica: guided fault finding, online software updates, Component Protection, SFD, module coding and keys for VW, Audi, Seat and Škoda.",
};

export default function Page() {
  return <VagDiagnosticsPage lang="en" />;
}
