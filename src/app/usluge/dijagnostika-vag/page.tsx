import type { Metadata } from "next";
import VagDiagnosticsPage from "@/components/services/VagDiagnosticsPage";

export const metadata: Metadata = {
  title: "Fabrička dijagnostika VW Group (ODIS, GRP, ELSA) — Auto Servis Savić",
  description:
    "Prva nezavisna radionica u Crnoj Gori sa zvaničnom VW Group licencom: ODIS sa GRP nalogom za VW, Audi, Škoda, SEAT i Cupra — online ažuriranje softvera, Component Protection, SFD, kodiranje i ključevi.",
};

export default function Page() {
  return <VagDiagnosticsPage lang="sr" />;
}
