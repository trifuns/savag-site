import Link from "next/link";
import RelatedTopdonPosts from "@/components/topdon/RelatedTopdonPosts";
import type { Lang } from "@/lib/topdon";

export type ServiceCard = { title: string; text: string; items?: string[] };
export type ServiceFigure = { src: string; alt: string; caption?: string; portrait?: boolean };

export type ServiceContent = {
  title: string;
  lead: string;
  hero: { src: string; alt: string };
  cardsTitle: string;
  cards: ServiceCard[];
  /** Optional explainer block (e.g. what service intervals mean). */
  info?: { title: string; paragraphs: string[]; rows?: { label: string; value: string }[] };
  signsTitle?: string;
  signs?: string[];
  stepsTitle?: string;
  steps?: string[];
  note?: string;
  figures?: ServiceFigure[];
};

const UI = {
  sr: { kicker: "Usluge", all: "Sve usluge", book: "Zakaži termin", call: "Pozovi +382 69 976 007", ask: "Pošalji upit" },
  en: { kicker: "Services", all: "All services", book: "Book an appointment", call: "Call +382 69 976 007", ask: "Send an enquiry" },
};

const card = "rounded-3xl border border-white/10 bg-white/[0.04] p-5 md:p-6";

function Figure({ f, base, crop }: { f: ServiceFigure; base: string; crop?: boolean }) {
  return (
    <figure className="overflow-hidden rounded-3xl border border-white/10 bg-black/20">
      <img src={`${base}${f.src}`} alt={f.alt} loading="lazy" className={`w-full object-cover ${crop ? "aspect-[4/5]" : ""}`} />
      {f.caption ? <figcaption className="px-5 py-4 text-sm text-white/70">{f.caption}</figcaption> : null}
    </figure>
  );
}

/** Shared layout for the service detail pages (sr + en share the structure, content comes from each page). */
export default function ServicePage({
  lang,
  content: c,
  related,
  relatedLimit = 4,
}: {
  lang: Lang;
  content: ServiceContent;
  related?: RegExp;
  relatedLimit?: number;
}) {
  const ui = UI[lang];
  const prefix = lang === "en" ? "/en" : "";
  const base = process.env.NEXT_PUBLIC_BASE_PATH || "";

  return (
    <div className="mx-auto max-w-4xl space-y-10">
      <header className="space-y-4">
        <div className="text-xs uppercase tracking-widest text-white/60">{ui.kicker}</div>
        <h1 className="text-3xl font-semibold leading-tight tracking-tight md:text-4xl">{c.title}</h1>
        <p className="max-w-3xl text-sm leading-relaxed text-white/70">{c.lead}</p>
        <div className="flex flex-wrap gap-3 pt-2">
          <Link
            href={`${prefix}/#usluge`}
            className="inline-flex items-center justify-center rounded-2xl border border-white/15 bg-white/10 px-5 py-2.5 text-sm font-medium hover:bg-white/15"
          >
            {ui.all}
          </Link>
          <Link
            href={`${prefix}/kontakt`}
            className="inline-flex items-center justify-center rounded-2xl bg-brand-red px-5 py-2.5 text-sm font-medium hover:opacity-90"
          >
            {ui.book}
          </Link>
        </div>
      </header>

      <section className="overflow-hidden rounded-3xl border border-white/10 bg-black/20">
        <img src={`${base}${c.hero.src}`} alt={c.hero.alt} className="h-full w-full object-cover" />
      </section>

      <section className="space-y-5">
        <h2 className="text-xl font-semibold md:text-2xl">{c.cardsTitle}</h2>
        <div className="grid gap-4 md:grid-cols-2">
          {c.cards.map((k) => (
            <div key={k.title} className={card}>
              <div className="font-medium text-white">{k.title}</div>
              <p className="mt-2 text-sm leading-relaxed text-white/70">{k.text}</p>
              {k.items ? (
                <ul className="mt-3 space-y-1.5 text-sm text-white/65">
                  {k.items.map((i) => (
                    <li key={i} className="flex gap-2.5">
                      <span className="mt-2 h-1 w-1 flex-none rounded-full bg-white/45" />
                      <span>{i}</span>
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          ))}
        </div>
      </section>

      {c.info ? (
        <section className="rounded-3xl border border-white/10 bg-gradient-to-br from-brand-red/20 to-transparent p-6 md:p-8">
          <h2 className="text-xl font-semibold">{c.info.title}</h2>
          {c.info.paragraphs.length ? (
            <div className="mt-3 space-y-3 text-sm leading-relaxed text-white/75">
              {c.info.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          ) : null}
          {c.info.rows ? (
            <dl className="mt-5 divide-y divide-white/10 overflow-hidden rounded-2xl border border-white/10 bg-black/20 text-sm">
              {c.info.rows.map((r) => (
                <div key={r.label} className="grid gap-1 px-4 py-3 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] sm:gap-4">
                  <dt className="font-medium text-white">{r.label}</dt>
                  <dd className="text-white/70">{r.value}</dd>
                </div>
              ))}
            </dl>
          ) : null}
        </section>
      ) : null}

      {c.signs ? (
        <section className={card}>
          <h2 className="text-xl font-semibold">{c.signsTitle}</h2>
          <ul className="mt-4 grid gap-x-6 gap-y-2.5 text-sm text-white/75 sm:grid-cols-2">
            {c.signs.map((s) => (
              <li key={s} className="flex gap-3">
                <span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-brand-red" />
                <span>{s}</span>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <section className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-[2px] md:p-8">
        {c.steps ? (
          <>
            <h2 className="text-xl font-semibold">{c.stepsTitle}</h2>
            <ol className="mt-4 space-y-3 text-sm text-white/75">
              {c.steps.map((s, i) => (
                <li key={s} className="flex gap-3">
                  <span className="flex h-6 w-6 flex-none items-center justify-center rounded-full bg-white/10 text-xs font-medium text-white">
                    {i + 1}
                  </span>
                  <span className="pt-0.5">{s}</span>
                </li>
              ))}
            </ol>
          </>
        ) : null}

        <div className={`${c.steps ? "mt-8 " : ""}flex flex-col gap-3 sm:flex-row`}>
          <a href="tel:+38269976007" className="rounded-2xl bg-brand-red px-6 py-3 text-center text-sm font-medium hover:opacity-90">
            {ui.call}
          </a>
          <Link
            href={`${prefix}/kontakt`}
            className="rounded-2xl bg-white/10 px-6 py-3 text-center text-sm font-medium hover:bg-white/15"
          >
            {ui.ask}
          </Link>
        </div>
        {c.note ? <p className="mt-6 text-xs text-white/55">{c.note}</p> : null}
      </section>

      {/* Several photos sit in a 2-column grid; a single portrait photo is centred and narrower. */}
      {c.figures?.length ? (
        <div
          className={
            c.figures.length === 3
              ? "grid gap-4 sm:grid-cols-3"
              : c.figures.length > 1
                ? "grid gap-4 sm:grid-cols-2"
              : c.figures[0].portrait
                ? "mx-auto max-w-sm"
                : ""
          }
        >
          {c.figures.map((f) => (
            <Figure key={f.src} f={f} base={base} crop={c.figures!.length > 1} />
          ))}
        </div>
      ) : null}

      {related ? <RelatedTopdonPosts pattern={related} lang={lang} limit={relatedLimit} /> : null}
    </div>
  );
}
