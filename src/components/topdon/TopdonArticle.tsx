import Link from "next/link";
import {
  articleHref,
  brandLabel,
  formatDate,
  getAdjacentPosts,
  isTranslated,
  type Lang,
  type TopdonPost,
} from "@/lib/topdon";

const T = {
  sr: {
    back: "Svi članci",
    by: "Petar Savić · Auto Servis Savić",
    original: "Članak je originalno objavljen na engleskom jeziku na TOPDON Community forumu, u okviru programa Topdon Master.",
    openOriginal: "Pogledaj original na forumu",
    newer: "Noviji članak",
    older: "Stariji članak",
    ctaTitle: "Imate sličan problem sa vozilom?",
    ctaText: "Dijagnostika na fabričkom nivou za VW, Audi, Seat i Škodu — bez nagađanja.",
    cta: "Zakaži termin",
  },
  en: {
    back: "All articles",
    by: "Petar Savić · Auto Servis Savić",
    original: "This article was originally published on the TOPDON Community forum as part of the Topdon Master program.",
    openOriginal: "View the original on the forum",
    newer: "Newer article",
    older: "Older article",
    ctaTitle: "Having a similar problem with your car?",
    ctaText: "Dealer-level diagnostics for VW, Audi, Seat and Škoda — no guesswork.",
    cta: "Book an appointment",
  },
};

export default function TopdonArticle({ post, lang }: { post: TopdonPost; lang: Lang }) {
  const t = T[lang];
  const prefix = lang === "en" ? "/en" : "";
  const { newer, older } = getAdjacentPosts(post.slug, lang);

  return (
    <article className="mx-auto max-w-3xl space-y-8">
      <header className="space-y-4">
        <Link href={`${prefix}/topdon-master`} className="text-sm text-white/60 hover:text-white">
          ← {t.back}
        </Link>
        <div className="flex flex-wrap items-center gap-3 text-xs text-white/60">
          <span>{formatDate(post.date)}</span>
          <span className="rounded-full border border-white/15 bg-black/20 px-3 py-1 text-white/75">
            {brandLabel(post.brand, lang)}
          </span>
          <span>Topdon Master</span>
        </div>
        <h1 className="text-3xl font-semibold leading-tight tracking-tight md:text-4xl">{post.title}</h1>
        <div className="text-sm text-white/60">{t.by}</div>
      </header>

      {/* Content is the author's own forum post, sanitized at import time (scripts/import_topdon.py). */}
      <div
        lang={isTranslated(post.slug, lang) ? (lang === "sr" ? "sr-Latn-ME" : "en") : "en"}
        className="topdon-article rounded-3xl border border-white/10 bg-white/[0.03] p-5 md:p-8"
        dangerouslySetInnerHTML={{ __html: post.content }}
      />

      <aside className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 text-sm text-white/70">
        <p>{t.original}</p>
        <a
          href={post.sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 inline-flex text-white/85 underline decoration-white/30 underline-offset-4 hover:decoration-white"
        >
          {t.openOriginal} →
        </a>
      </aside>

      <section className="flex flex-col gap-4 rounded-3xl border border-white/10 bg-gradient-to-br from-brand-red/20 to-transparent p-6 sm:flex-row sm:items-center sm:justify-between md:p-8">
        <div>
          <h2 className="text-lg font-semibold">{t.ctaTitle}</h2>
          <p className="mt-1 text-sm text-white/70">{t.ctaText}</p>
        </div>
        <Link
          href={`${prefix}/kontakt`}
          className="inline-flex flex-none items-center justify-center rounded-2xl bg-brand-red px-5 py-2.5 text-sm font-medium hover:opacity-90"
        >
          {t.cta}
        </Link>
      </section>

      <nav className="grid gap-4 sm:grid-cols-2">
        {newer ? (
          <Link
            href={articleHref(newer.slug, lang)}
            className="rounded-3xl border border-white/10 bg-white/[0.04] p-5 hover:border-white/20 hover:bg-white/[0.07]"
          >
            <div className="text-xs text-white/55">← {t.newer}</div>
            <div className="mt-2 text-sm font-medium leading-snug">{newer.title}</div>
          </Link>
        ) : (
          <div />
        )}
        {older ? (
          <Link
            href={articleHref(older.slug, lang)}
            className="rounded-3xl border border-white/10 bg-white/[0.04] p-5 text-right hover:border-white/20 hover:bg-white/[0.07]"
          >
            <div className="text-xs text-white/55">{t.older} →</div>
            <div className="mt-2 text-sm font-medium leading-snug">{older.title}</div>
          </Link>
        ) : null}
      </nav>
    </article>
  );
}
