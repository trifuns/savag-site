"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  articleHref,
  brandLabel,
  formatDate,
  type Lang,
  type TopdonPostMeta,
} from "@/lib/topdon";

const PAGE_SIZE = 24;

const T = {
  sr: {
    search: "Pretraži članke (npr. Golf, DSG, P0299)…",
    all: "Sve",
    found: (n: number) => `${n} ${n === 1 ? "članak" : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14) ? "članka" : "članaka"}`,
    empty: "Nema članaka za izabrani filter.",
    more: "Prikaži još",
    read: "Pročitaj članak",
  },
  en: {
    search: "Search articles (e.g. Golf, DSG, P0299)…",
    all: "All",
    found: (n: number) => `${n} ${n === 1 ? "article" : "articles"}`,
    empty: "No articles match this filter.",
    more: "Show more",
    read: "Read article",
  },
};

function normalize(s: string) {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "");
}

export default function TopdonPostGrid({ posts, lang }: { posts: TopdonPostMeta[]; lang: Lang }) {
  const t = T[lang];
  const [query, setQuery] = useState("");
  const [brand, setBrand] = useState<string | null>(null);
  const [limit, setLimit] = useState(PAGE_SIZE);

  // Brand chips ordered by number of articles, "Other" always last.
  const brands = useMemo(() => {
    const counts = new Map<string, number>();
    posts.forEach((p) => counts.set(p.brand, (counts.get(p.brand) ?? 0) + 1));
    return [...counts.entries()].sort((a, b) =>
      a[0] === "Other" ? 1 : b[0] === "Other" ? -1 : b[1] - a[1],
    );
  }, [posts]);

  const filtered = useMemo(() => {
    const q = normalize(query.trim());
    return posts.filter(
      (p) =>
        (!brand || p.brand === brand) &&
        (!q || normalize(`${p.title} ${p.excerpt}`).includes(q)),
    );
  }, [posts, query, brand]);

  const chip = (active: boolean) =>
    `rounded-full border px-3 py-1.5 text-xs transition ${
      active
        ? "border-white/40 bg-white/15 text-white"
        : "border-white/10 bg-black/20 text-white/70 hover:border-white/25 hover:text-white"
    }`;

  return (
    <div className="space-y-6">
      <div className="space-y-4">
        <input
          type="search"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setLimit(PAGE_SIZE);
          }}
          placeholder={t.search}
          aria-label={t.search}
          className="w-full rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-white/40 focus:border-white/30 focus:outline-none"
        />
        <div className="flex flex-wrap gap-2">
          <button type="button" className={chip(brand === null)} onClick={() => { setBrand(null); setLimit(PAGE_SIZE); }}>
            {t.all} <span className="text-white/45">{posts.length}</span>
          </button>
          {brands.map(([b, n]) => (
            <button
              key={b}
              type="button"
              className={chip(brand === b)}
              onClick={() => { setBrand(brand === b ? null : b); setLimit(PAGE_SIZE); }}
            >
              {brandLabel(b, lang)} <span className="text-white/45">{n}</span>
            </button>
          ))}
        </div>
        <div className="text-xs text-white/50">{t.found(filtered.length)}</div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-8 text-white/70">{t.empty}</div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filtered.slice(0, limit).map((p) => (
            <Link
              key={p.id}
              href={articleHref(p.slug, lang)}
              className="group relative flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] transition hover:border-white/20 hover:bg-white/[0.07]"
            >
              {p.cover ? (
                <div className="aspect-[16/9] overflow-hidden bg-black/30">
                  <img
                    src={p.cover}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover opacity-90 transition duration-300 group-hover:scale-[1.03] group-hover:opacity-100"
                  />
                </div>
              ) : null}

              <div className="flex flex-1 flex-col gap-3 p-6">
                <div className="flex items-center justify-between gap-3">
                  <div className="text-xs text-white/60">{formatDate(p.date)}</div>
                  <div className="rounded-full border border-white/15 bg-black/20 px-3 py-1 text-xs text-white/75">
                    {brandLabel(p.brand, lang)}
                  </div>
                </div>
                <div className="text-lg font-semibold leading-snug tracking-tight">{p.title}</div>
                <p className="line-clamp-3 text-sm leading-relaxed text-white/65">{p.excerpt}</p>
                <div className="mt-auto flex items-center justify-between pt-2">
                  <div className="text-xs text-white/55">{t.read}</div>
                  <div className="text-sm text-white/85 transition group-hover:translate-x-0.5">→</div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}

      {filtered.length > limit ? (
        <div className="flex justify-center">
          <button
            type="button"
            onClick={() => setLimit((l) => l + PAGE_SIZE)}
            className="rounded-2xl border border-white/15 bg-white/10 px-6 py-2.5 text-sm font-medium hover:bg-white/15"
          >
            {t.more} ({filtered.length - limit})
          </button>
        </div>
      ) : null}
    </div>
  );
}
