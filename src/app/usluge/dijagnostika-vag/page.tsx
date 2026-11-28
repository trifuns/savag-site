import type { Metadata } from "next";
import VagDiagnosticsPage from "@/components/services/VagDiagnosticsPage";

export const metadata: Metadata = {
  title: "Fabrička dijagnostika VAG (ODIS, online) — Auto Servis Savić",
  description:
    "ODIS sa GRP nalogom u Podgorici: vođena dijagnostika, online ažuriranje softvera, Component Protection, SFD, kodiranje modula i ključevi za VW, Audi, Seat i Škoda.",
};

export default function Page() {
  return <VagDiagnosticsPage lang="sr" />;
}
