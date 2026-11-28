import Link from "next/link";
import RelatedTopdonPosts from "@/components/topdon/RelatedTopdonPosts";

export default function Page() {
  const base = process.env.NEXT_PUBLIC_BASE_PATH || "";

  return (
    <div className="mx-auto max-w-4xl space-y-10">
      <header className="space-y-4">
        <div className="text-xs uppercase tracking-widest text-white/60">Services</div>

        <h1 className="text-3xl font-semibold leading-tight tracking-tight md:text-4xl">
          Gearbox service — DSG, CVT and automatic
        </h1>

        <p className="max-w-3xl text-sm leading-relaxed text-white/70">
          Automatic transmissions on VW, Audi, Seat and Škoda — oil service, adaptations, diagnostics and repairs to factory procedures.
        </p>

        <div className="flex flex-wrap gap-3 pt-2">
          <Link
            href="/en/#usluge"
            className="inline-flex items-center justify-center rounded-2xl border border-white/15 bg-white/10 px-5 py-2.5 text-sm font-medium hover:bg-white/15"
          >
            All services
          </Link>
          <Link
            href="/en/kontakt"
            className="inline-flex items-center justify-center rounded-2xl bg-brand-red px-5 py-2.5 text-sm font-medium hover:opacity-90"
          >
            Book an appointment
          </Link>
        </div>
      </header>

      <figure className="overflow-hidden rounded-3xl border border-white/10 bg-black/20">
        <img
          src={`${base}/services/hero-gearbox.jpg`}
          alt="DSG gear selector in a Volkswagen Passat B8"
          className="h-full w-full object-cover"
        />
        <figcaption className="px-4 py-2 text-right text-[11px] text-white/40">
          Photo: <a href="https://unsplash.com/photos/vswPt6nDr2w" target="_blank" rel="noopener noreferrer" className="hover:text-white/70">ACG Komis / Unsplash</a>
        </figcaption>
      </figure>

      <section className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-[2px] md:p-8">
        <h2 className="text-xl font-semibold">What’s included</h2>
        <ul className="mt-4 space-y-3 text-sm text-white/75">
          {[
            "Transmission diagnostics: fault codes, live data, oil temperature and adaptation values",
            "Oil and filter change to factory procedure, with level check at the specified temperature",
            "DSG / S tronic (DQ200, DQ250, DQ381, DQ500, DL382): oil service, clutch adaptation and basic settings",
            "Clutch and dual-mass flywheel replacement on DSG, CVT/Multitronic and automatic gearboxes — with adjustment and adaptation after fitting",
            "Mechatronic unit diagnosis and replacement",
            "Conventional automatics (Tiptronic — Aisin, ZF): oil change, adaptations, fixing harsh or jerky shifts",
            "CVT / Multitronic: diagnostics, oil service and adaptations",
            "Transmission control unit (TCU) software updates and a final road test",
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
            Call +382 69 976 007
          </a>
          <Link
            href="/en/kontakt"
            className="rounded-2xl bg-white/10 px-6 py-3 text-center text-sm font-medium hover:bg-white/15"
          >
            Send an inquiry
          </Link>
        </div>
      </section>

      <figure className="overflow-hidden rounded-3xl border border-white/10 bg-black/20">
        <img
          src={`${base}/services/gearbox-cutaway.jpg`}
          alt="Cutaway of an automatic gearbox — gear sets and clutch packs"
          loading="lazy"
          className="h-full w-full object-cover"
        />
        <figcaption className="px-4 py-2 text-right text-[11px] text-white/40">
          Photo: <a href="https://unsplash.com/photos/kRp5woiVDaY" target="_blank" rel="noopener noreferrer" className="hover:text-white/70">Kirill Prikhodko / Unsplash</a>
        </figcaption>
      </figure>

      <RelatedTopdonPosts pattern={/\b(?:dq\d{3}|dl\d{3}|s tronic|mechatronic|tcu|multitronic|tiptronic|cvt)\b/i} lang="en" />
    </div>
  );
}
