import type { Metadata } from "next";
import AboutPage from "@/components/AboutPage";

export const metadata: Metadata = {
  title: "About us — Auto Servis Savić, Podgorica",
  description: "A family workshop in Podgorica for VW, Audi, Škoda, SEAT and Cupra — over 30 years of experience, factory diagnostics and a VW Group licence.",
};

export default function Page() {
  return <AboutPage lang="en" />;
}
