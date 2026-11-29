import Link from "next/link";
import { articleHref, formatDate, getAllPosts, getPostBySlug, type Lang } from "@/lib/topdon";

const T = {
  sr: { kicker: "Iz naše radionice", title: "Članci na ovu temu", all: "Svi članci →" },
  en: { kicker: "From our workshop", title: "Related case studies", all: "All articles →" },
};

/** Shows the newest Topdon Master articles whose title matches `pattern`. */
export default function RelatedTopdonPosts({
  pattern,
  lang,
  limit = 4,
}: {
  pattern: RegExp;
  lang: Lang;
  limit?: number;
}) {
  const posts = getAllPosts()
    .filter((p) => pattern.test(p.title))
    .slice(0, limit)
    .map((p) => getPostBySlug(p.slug, lang) ?? p);
  if (posts.length === 0) return null;
  const t = T[lang];

  return (
    <section className="space-y-4">
      <div className="flex items-end justify-between gap-4">
        <div>
          <div className="text-xs uppercase tracking-widest text-white/60">{t.kicker}</div>
          <h2 className="mt-2 text-xl font-semibold">{t.title}</h2>
        </div>
        <Link href={`${lang === "en" ? "/en" : ""}/topdon-master`} className="text-sm text-white/60 hover:text-white">
          {t.all}
        </Link>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        {posts.map((p) => (
          <Link
            key={p.id}
            href={articleHref(p.slug, lang)}
            className="flex gap-4 overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] p-4 transition hover:border-white/20 hover:bg-white/[0.07]"
          >
            {p.cover ? (
              <img src={p.cover} alt="" loading="lazy" decoding="async" className="h-20 w-28 flex-none rounded-2xl object-cover" />
            ) : null}
            <div className="min-w-0">
              <div className="text-xs text-white/55">{formatDate(p.date)}</div>
              <div className="mt-1 line-clamp-3 text-sm font-medium leading-snug">{p.title}</div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
