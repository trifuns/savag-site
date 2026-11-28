import Link from "next/link";
import RelatedTopdonPosts from "@/components/topdon/RelatedTopdonPosts";

export default function Page() {
  const base = process.env.NEXT_PUBLIC_BASE_PATH || "";

  return (
    <div className="mx-auto max-w-4xl space-y-10">
      <header className="space-y-4">
        <div className="text-xs uppercase tracking-widest text-white/60">Usluge</div>

        <h1 className="text-3xl font-semibold leading-tight tracking-tight md:text-4xl">
          Servis mjenjača — DSG, CVT i automatski
        </h1>

        <p className="max-w-3xl text-sm leading-relaxed text-white/70">
          Automatski mjenjači na VW, Audi, Seat i Škoda vozilima — servis ulja, adaptacije, dijagnostika i popravke po fabričkim procedurama.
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

      <figure className="overflow-hidden rounded-3xl border border-white/10 bg-black/20">
        <img
          src={`${base}/services/hero-gearbox.jpg`}
          alt="DSG ručica mjenjača u Volkswagen Passatu B8"
          className="h-full w-full object-cover"
        />
        <figcaption className="px-4 py-2 text-right text-[11px] text-white/40">
          Foto: <a href="https://unsplash.com/photos/vswPt6nDr2w" target="_blank" rel="noopener noreferrer" className="hover:text-white/70">ACG Komis / Unsplash</a>
        </figcaption>
      </figure>

      <section className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-[2px] md:p-8">
        <h2 className="text-xl font-semibold">Šta uključuje</h2>
        <ul className="mt-4 space-y-3 text-sm text-white/75">
          {[
            "Dijagnostika mjenjača: greške, živi podaci, temperatura ulja i adaptacione vrijednosti",
            "Zamjena ulja i filtera po fabričkoj proceduri, uz kontrolu nivoa na propisanoj temperaturi",
            "DSG / S tronic (DQ200, DQ250, DQ381, DQ500, DL382): servis ulja, adaptacija kvačila i osnovna podešavanja",
            "Zamjena kvačila i zamajca (dvomase) na DSG, CVT/Multitronic i automatskim mjenjačima — uz podešavanje i adaptaciju nakon ugradnje",
            "Dijagnostika i zamjena mehatronike",
            "Klasični automatski mjenjači (Tiptronic — Aisin, ZF): zamjena ulja, adaptacije, otklanjanje trzaja pri promjeni brzina",
            "CVT / Multitronic: dijagnostika, servis ulja i adaptacije",
            "Ažuriranje softvera upravljačke jedinice mjenjača (TCU) i završna probna vožnja",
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

      <figure className="overflow-hidden rounded-3xl border border-white/10 bg-black/20">
        <img
          src={`${base}/services/gearbox-cutaway.jpg`}
          alt="Presjek automatskog mjenjača — zupčanici i lamele kvačila"
          loading="lazy"
          className="h-full w-full object-cover"
        />
        <figcaption className="px-4 py-2 text-right text-[11px] text-white/40">
          Foto: <a href="https://unsplash.com/photos/kRp5woiVDaY" target="_blank" rel="noopener noreferrer" className="hover:text-white/70">Kirill Prikhodko / Unsplash</a>
        </figcaption>
      </figure>

      <RelatedTopdonPosts pattern={/\b(?:dq\d{3}|dl\d{3}|s tronic|mechatronic|tcu|multitronic|tiptronic|cvt)\b/i} lang="sr" />
    </div>
  );
}
