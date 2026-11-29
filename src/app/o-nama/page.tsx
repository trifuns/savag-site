import type { Metadata } from "next";
import AboutPage from "@/components/AboutPage";

export const metadata: Metadata = {
  title: "O nama — Auto Servis Savić, Podgorica",
  description: "Porodična radionica u Podgorici za VW, Audi, Škoda, SEAT i Cupra vozila — više od 30 godina iskustva, fabrička dijagnostika i VW Group licenca.",
};

export default function Page() {
  return <AboutPage lang="sr" />;
}
