"""Comprueba enlaces internos, anclas y recursos de dist/ (solo desarrollo)."""
import re, sys
from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urlparse, unquote
DIST = Path(__file__).resolve().parent.parent / "dist"
class P(HTMLParser):
    def __init__(self): super().__init__(); self.links=[]; self.ids=set()
    def handle_starttag(self, tag, attrs):
        a=dict(attrs)
        if "id" in a: self.ids.add(a["id"])
        for k in ("href","src"):
            if k in a and a[k] is not None: self.links.append((tag,k,a[k]))
pages={}
for f in DIST.rglob("*.html"):
    p=P(); p.feed(f.read_text(encoding="utf-8")); pages[f.resolve()]=p
errors=[]; external=set(); n=0
for f,p in pages.items():
    for tag,k,href in p.links:
        if href.startswith(("mailto:","data:")): continue
        u=urlparse(href)
        if u.scheme in ("http","https"):
            if tag!="a": errors.append(f"{f.relative_to(DIST)}: recurso externo {href}")
            external.add(u.netloc); continue
        if href.startswith("#i-") and tag=="use": continue
        n+=1
        path,frag=unquote(u.path),u.fragment
        target=(f.parent/path).resolve() if path else f
        if target.is_dir() or path.endswith("/"): target=target/"index.html"
        if not target.exists(): errors.append(f"{f.relative_to(DIST)}: enlace roto {href}"); continue
        if frag and target.suffix==".html":
            tp=pages.get(target.resolve())
            if tp and frag not in tp.ids: errors.append(f"{f.relative_to(DIST)}: ancla inexistente {href}")
print(f"Páginas: {len(pages)} · enlaces internos comprobados: {n} · dominios externos enlazados (solo <a>): {sorted(external)}")
for e in errors: print("ERROR", e)
sys.exit(1 if errors else 0)
