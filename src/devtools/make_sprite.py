"""Genera static/assets/icons/sprite.svg a partir de iconos Lucide (ISC). Solo desarrollo."""
import re, sys, pathlib
src = pathlib.Path(sys.argv[1]); out = pathlib.Path(sys.argv[2])
names = sys.argv[3:]
parts = ['<svg xmlns="http://www.w3.org/2000/svg" class="icon-sprite" width="0" height="0" aria-hidden="true" focusable="false"><!-- Iconos Lucide (ISC License), ver LICENSE-lucide.txt -->']
for n in names:
    s = (src / f"{n}.svg").read_text()
    inner = re.search(r"<svg[^>]*>(.*)</svg>", s, re.S).group(1).strip()
    inner = re.sub(r"\s+", " ", inner)
    parts.append(f'<symbol id="i-{n}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">{inner}</symbol>')
parts.append("</svg>")
out.write_text("\n".join(parts))
print(len(names), "icons", out.stat().st_size, "bytes")
