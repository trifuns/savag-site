import type { Metadata } from "next";
import Link from "next/link";

// Old URL (shared on social media) — same service as /en/usluge/dijagnostika-vag/. Static export has no server
// redirects, so the page forwards the browser and tells search engines where the content lives.
const TARGET = "/en/usluge/dijagnostika-vag/";

export const metadata: Metadata = {
  title: "Fabrička dijagnostika — Auto Servis Savić",
  alternates: { canonical: `https://www.savag.me${TARGET}` },
  robots: { index: false, follow: true },
};

export default function Page() {
  const base = process.env.NEXT_PUBLIC_BASE_PATH || "";
  return (
    <div className="mx-auto max-w-4xl py-10 text-sm text-white/75">
      <meta httpEquiv="refresh" content={`0; url=${base}${TARGET}`} />
      This page has moved to 
      <Link href={TARGET} className="text-white underline underline-offset-4">
        {TARGET}
      </Link>
    </div>
  );
}
