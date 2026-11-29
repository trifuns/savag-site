import Link from "next/link";
import TopdonPostGrid from "@/components/topdon/TopdonPostGrid";
import { getAllPostMeta } from "@/lib/topdon";


export default function Page() {
  const base = process.env.NEXT_PUBLIC_BASE_PATH || "";

  return (
    <div className="mx-auto max-w-6xl space-y-10">
      {/* Header (kao novosti) */}
      <header className="grid gap-8 md:grid-cols-2 md:items-center">
        <div className="space-y-4">
          <h1 className="text-3xl font-semibold leading-tight tracking-tight md:text-4xl">
            Topdon Master — ekspertski tekstovi
          </h1>

          <p className="max-w-xl text-sm leading-relaxed text-white/70">
            Petar Savić je Topdon Master Technician: piše stručne članke za Topdon Community forum i
            beta testira nove Topdon dijagnostičke uređaje. Ovdje su svi njegovi članci, prevedeni na
            crnogorski — čitanje bez naloga na forumu.
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href="https://community.topdon.com/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center rounded-2xl border border-white/15 bg-white/10 px-5 py-2.5 text-sm font-medium hover:bg-white/15"
            >
              Topdon Master website→
            </a>

          </div>
        </div>

        {/* Hero slika desno */}
        <div className="relative overflow-hidden rounded-3xl bg-black/20">
		  <img
			src={`${base}/hero/topdon-master.jpg`}
			alt="Topdon Master"
			className="h-[320px] w-full object-contain p-6 md:h-[380px]"
		  />
		  {/* suptilan overlay da se uklopi u dizajn */}
		  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
		</div>

      </header>

      {/* “Galerija” postova */}
      <section className="space-y-6">
        <div className="flex items-end justify-between gap-4">
          <div>
            <div className="text-xs uppercase tracking-widest text-white/60">Tekstovi</div>
            <h2 className="mt-2 text-2xl font-semibold md:text-3xl">Svi objavljeni članci</h2>
          </div>
        </div>

        <TopdonPostGrid posts={getAllPostMeta("sr")} lang="sr" />


        {/* Mobile CTA */}
        <div className="md:hidden">
          <a
            href="https://community.topdon.com/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex w-full items-center justify-center rounded-2xl border border-white/15 bg-white/10 px-5 py-3 text-sm font-medium text-white hover:bg-white/15"
          >
            Otvori Topdon Master →
          </a>
        </div>
      </section>
    </div>
  );
}
