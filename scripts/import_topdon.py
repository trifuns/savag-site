"""Convert raw Topdon Community post exports into src/data/topdon-posts.json.

Usage:  python scripts/import_topdon.py <export-dir>
<export-dir>/html/<id>.json holds the `content` object from each post's
__NEXT_DATA__ (https://community.topdon.com/detail?id=<id>&type=1).

Only public, display-relevant fields are kept (no email, IP, user ids).
Images and videos stay hosted on Topdon's S3 and are referenced by URL.
"""
import glob
import html
import json
import os
import re
import sys
import unicodedata

SRC = sys.argv[1]
OUT = os.path.join(os.path.dirname(__file__), "..", "src", "data", "topdon-posts.json")

BRANDS = [
    ("Škoda", r"\b(?:škoda|skoda|octavia|fabia|superb|kodiaq|karoq|rapid|yeti|scala|kamiq|roomster|enyaq)\b"),
    ("Audi", r"\b(?:audi|a[1-8]|q[2-8]|tt)\b"),
    ("Seat", r"\b(?:seat|cupra|leon|ibiza|alhambra|ateca|arona|altea|toledo)\b"),
    ("VW", r"\b(?:vw|volkswagen|golf|passat|polo|touran|tiguan|caddy|transporter|jetta|sharan|touareg|amarok|crafter|arteon|t-roc|up!?|scirocco|beetle|bora|eos|phaeton|multivan|id\.\d)\b"),
    ("BMW", r"\b(?:bmw|mini)\b"),
    ("Mercedes", r"\b(?:mercedes|benz|sprinter|vito)\b"),
    ("Renault", r"\b(?:renault|kangoo|megane|mégane|clio|dacia|duster|logan|sandero|trafic|master)\b"),
    ("PSA", r"\b(?:citro[eë]n|peugeot|ds\d?|berlingo|partner)\b"),
    ("Opel", r"\b(?:opel|vauxhall|astra|corsa|insignia|vectra|zafira)\b"),
    ("Ford", r"\b(?:ford|focus|fiesta|mondeo|transit|kuga)\b"),
    ("Fiat", r"\b(?:fiat|alfa|lancia|ducato|doblo)\b"),
    ("Toyota", r"\b(?:toyota|lexus|yaris|corolla|auris|rav4)\b"),
    ("Porsche", r"\b(?:porsche|cayenne|macan|panamera)\b"),
    ("Volvo", r"\b(?:volvo)\b"),
    # Engine/gearbox codes specific to the VW group.
    ("VAG", r"\b(?:vag|ea\d{3}|tfsi|tsi|dsg|dq\d{3})\b"),
]


def brand_of(title: str) -> str:
    t = title.lower()
    for name, rx in BRANDS:
        if re.search(rx, t):
            return name
    return "Other"


def slugify(s: str) -> str:
    s = s.replace("Š", "S").replace("š", "s").replace("Ž", "Z").replace("ž", "z")
    s = s.replace("Đ", "Dj").replace("đ", "dj").replace("Č", "C").replace("č", "c").replace("Ć", "C").replace("ć", "c")
    s = unicodedata.normalize("NFKD", s).encode("ascii", "ignore").decode()
    s = re.sub(r"[^a-zA-Z0-9]+", "-", s).strip("-").lower()
    return s[:80].rstrip("-")


def clean_html(c: str) -> str:
    c = re.sub(r"<(script|style)\b.*?</\1>", "", c, flags=re.S | re.I)
    c = re.sub(r"\s+on[a-z]+\s*=\s*(\"[^\"]*\"|'[^']*'|[^\s>]+)", "", c, flags=re.I)
    c = re.sub(r"\s(?:href|src)\s*=\s*([\"'])\s*javascript:[^\"']*\1", "", c, flags=re.I)
    # Inline colours/sizes from the forum editor clash with the dark theme.
    c = re.sub(r"\s(?:style|class|width|height|color|bgcolor|face|size)\s*=\s*(\"[^\"]*\"|'[^']*')", "", c, flags=re.I)
    c = re.sub(r"<img\b", '<img loading="lazy" decoding="async" alt=""', c, flags=re.I)
    c = re.sub(r'(<img[^>]*?)\salt=""([^>]*\salt=)', r"\1\2", c, flags=re.I)  # keep original alt if present
    c = re.sub(r"<iframe\b", '<iframe loading="lazy" allowfullscreen', c, flags=re.I)
    c = re.sub(r"<video\b(?![^>]*\bcontrols)", "<video controls", c, flags=re.I)
    c = re.sub(r"<video\b", '<video preload="metadata" playsinline', c, flags=re.I)
    c = re.sub(r"<a\b", '<a target="_blank" rel="noopener noreferrer"', c, flags=re.I)
    # Leftover writing-tool note at the end of one post (Audi Q5 A/C, id 2914) — not part of the article.
    c = re.sub(r"<p>\s*This version is written in a professional workshop case-study style[^<]*</p>", "", c, flags=re.I)
    # The forum editor uses empty paragraphs as spacers; our CSS handles spacing.
    c = re.sub(r"<p>(?:\s|&nbsp;|<br\s*/?>)*</p>", "", c, flags=re.I)
    return c.strip()


def excerpt_of(c: str, n: int = 200) -> str:
    text = re.sub(r"<(?:br|/p|/h\d|/li)[^>]*>", " ", c, flags=re.I)
    text = html.unescape(re.sub(r"<[^>]+>", "", text))
    text = re.sub(r"\s+", " ", text).strip()
    if len(text) <= n:
        return text
    return text[:n].rsplit(" ", 1)[0].rstrip(",.;:–-") + "…"


posts, slugs = [], set()
for f in glob.glob(os.path.join(SRC, "html", "*.json")):
    p = json.load(open(f, encoding="utf-8"))
    title = html.unescape(p["title"]).strip()
    slug = slugify(title) or p["id"]
    if slug in slugs:
        slug = f"{slug}-{p['id']}"
    slugs.add(slug)
    content = clean_html(p.get("content") or "")
    first_img = re.search(r'<img[^>]+src="([^"]+)"', content)
    posts.append({
        "id": p["id"],
        "slug": slug,
        "title": title,
        "date": p["postTime"][:10],
        "brand": brand_of(title),
        "category": p.get("tagName") or "Diagnostic Tools",
        "excerpt": excerpt_of(content),
        "cover": first_img.group(1) if first_img else None,
        "sourceUrl": f"https://community.topdon.com/detail?id={p['id']}&type=1",
        "content": content,
    })

posts.sort(key=lambda x: (x["date"], int(x["id"])), reverse=True)
os.makedirs(os.path.dirname(OUT), exist_ok=True)
json.dump(posts, open(OUT, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print(len(posts), "posts ->", os.path.normpath(OUT))
