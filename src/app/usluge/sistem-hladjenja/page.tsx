import Link from "next/link";

export default function Page() {
  const base = process.env.NEXT_PUBLIC_BASE_PATH || "";

  return (
    <div className="mx-auto max-w-4xl space-y-10">
      <header className="space-y-4">
        <div className="text-xs uppercase tracking-widest text-white/60">Usluge</div>

        <h1 className="text-3xl font-semibold leading-tight tracking-tight md:text-4xl">
          Klima uređaj (A/C) — servis i popravka
        </h1>

        <p className="max-w-3xl text-sm leading-relaxed text-white/70">
          Dopuna i zamjena gasa, zamjena kompresora, otklanjanje curenja i dijagnostika — da klima ponovo hladi kako treba.
        </p>

        <div className="flex flex-wrap gap-3 pt-2">
          <Link
            href="/#usluge"
            className="inline-flex items-center justify-center rounded-2xl border border-white/15 bg-white/10 px-5 py-2.5 text-sm font-medium hover:bg-white/15"
          >
            Sve usluge
          </Link>
          <Link
            href="/kontakt"
            className="inline-flex items-center justify-center rounded-2xl bg-brand-red px-5 py-2.5 text-sm font-medium hover:opacity-90"
          >
            Zakaži termin
          </Link>
        </div>
      </header>

      <section className="overflow-hidden rounded-3xl border border-white/10 bg-black/20">
        <img
          src={`${base}/services/hero-cooling.jpg`}
          alt="Šema klima sistema u vozilu"
          className="h-full w-full object-cover"
        />
      </section>

      <section className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-[2px] md:p-8">
        <h2 className="text-xl font-semibold">Šta uključuje</h2>
        <ul className="mt-4 space-y-3 text-sm text-white/75">
          {[
            "Provjera rada klime: temperatura na ventilacijama, radni pritisci i dijagnostika grešaka",
            "Vakumiranje, test nepropusnosti i punjenje gasa R134a po fabričkoj količini",
            "Pronalaženje curenja UV bojom i detektorom — zamjena O-ringova, cijevi i ventila",
            "Zamjena kompresora klime i magnetne spojnice",
            "Zamjena kondenzatora, isparivača, sušača (filter-dehidratora) i ekspanzionog ventila",
            "Provjera ventilatora kondenzatora, senzora pritiska i elektrike klime",
            "Zamjena kabinskog filtera i dezinfekcija klime (neprijatni mirisi, vlaga)",
          ].map((b, i) => (
            <li key={i} className="flex gap-3">
              <span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-white/50" />
              <span>{b}</span>
            </li>
          ))}
        </ul>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a
            href="tel:+38269976007"
            className="rounded-2xl bg-brand-red px-6 py-3 text-center text-sm font-medium hover:opacity-90"
          >
            Pozovi +382 69 976 007
          </a>
          <Link
            href="/kontakt"
            className="rounded-2xl bg-white/10 px-6 py-3 text-center text-sm font-medium hover:bg-white/15"
          >
            Pošalji upit
          </Link>
        </div>
      </section>

      <figure className="mx-auto max-w-sm overflow-hidden rounded-3xl border border-white/10 bg-black/20">
        <img
          src={`${base}/galerija/radionica/16.jpg`}
          alt="Naša mašina za servis klime u radionici"
          loading="lazy"
          className="w-full object-cover"
        />
        <figcaption className="px-5 py-4 text-sm text-white/70">Naša mašina za servis klime — vakumiranje, test nepropusnosti i punjenje gasa po fabričkoj količini.</figcaption>
      </figure>
    </div>
  );
}
