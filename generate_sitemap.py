import json
from datetime import date
from xml.sax.saxutils import escape

BASE = "https://rawafed-alkhaleej.com"
TODAY = date.today().isoformat()

static_pages = [
    ("/", "weekly", "1.0"),
    ("/products", "weekly", "0.9"),
    ("/company-profile", "monthly", "0.8"),
    ("/contact", "monthly", "0.8"),
    ("/faq", "monthly", "0.7"),
    ("/careers", "monthly", "0.5"),
    ("/privacy-policy", "yearly", "0.3"),
    ("/terms", "yearly", "0.3"),
]

with open("data/products.json", "r", encoding="utf-8") as f:
    products = json.load(f)

lines = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
]

for path, freq, prio in static_pages:
    url = escape(f"{BASE}{path}")
    lines.append(
        f"  <url><loc>{url}</loc><lastmod>{TODAY}</lastmod>"
        f"<changefreq>{freq}</changefreq><priority>{prio}</priority></url>"
    )

for item in products:
    pid = item.get("id")
    if not pid:
        continue
    url = escape(f"{BASE}/product?id={pid}")
    lines.append(
        f"  <url><loc>{url}</loc><lastmod>{TODAY}</lastmod>"
        f"<changefreq>monthly</changefreq><priority>0.7</priority></url>"
    )

lines.append("</urlset>")

with open("sitemap.xml", "w", encoding="utf-8") as f:
    f.write("\n".join(lines) + "\n")

print(f"Generated sitemap.xml with {len(static_pages) + len(products)} URLs.")