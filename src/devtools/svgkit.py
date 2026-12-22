"""Generador de diagramas SVG accesibles para GEOmez Academy (solo desarrollo).

Los SVG usan las clases .dg-* de main.css, así que se adaptan al tema claro y oscuro.
Uso desde un script de módulo:  from svgkit import flow, stack, save
"""
from __future__ import annotations

import html
import textwrap
from pathlib import Path

OUT = Path(__file__).resolve().parent.parent / "content" / "diagrams"
W = 780


def _e(s: str) -> str:
    return html.escape(s, quote=True)


def _wrap(text: str, chars: int) -> list[str]:
    return textwrap.wrap(text, chars, break_on_hyphens=False) or [""]


def _head(name: str, title: str, desc: str, h: int) -> list[str]:
    return [f'<svg viewBox="0 0 {W} {h}" role="img" aria-labelledby="{name}-t {name}-d" xmlns="http://www.w3.org/2000/svg">',
            f'<title id="{name}-t">{_e(title)}</title>',
            f'<desc id="{name}-d">{_e(desc)}</desc>',
            f'<defs><marker id="{name}-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">'
            f'<path d="M0 0L10 5L0 10z" class="dg-arrowhead"/></marker></defs>']


def flow(name: str, title: str, desc: str, steps: list[tuple[str, str]], hl: tuple[int, ...] = (), per_row: int = 5,
         caption_top: str | None = None) -> str:
    """Pasos en secuencia (izquierda a derecha, en filas de per_row)."""
    n = len(steps)
    gap = 30
    cols = min(per_row, n)
    bw = (W - 20 - gap * (cols - 1)) / cols
    chars = max(10, int(bw / 7.2))
    lines = [_wrap(b, chars) for _, b in steps]
    tchars = max(8, int(bw / 9.0))
    tlines = [_wrap(t, tchars) for t, _ in steps]
    tmax = max(len(x) for x in tlines)
    bh = 64 + 18 * (tmax - 1) + 16 * max(len(x) for x in lines)
    rows = (n + per_row - 1) // per_row
    top = 34 if caption_top else 14
    rh = bh + 40
    h = top + rows * rh
    s = _head(name, title, desc, h)
    if caption_top:
        s.append(f'<text class="dg-label" x="{W/2}" y="20" text-anchor="middle">{_e(caption_top)}</text>')
    for i, (t, _) in enumerate(steps):
        r, c = divmod(i, per_row)
        if r % 2 == 1:
            c = cols - 1 - c  # serpentina: la segunda fila va de derecha a izquierda
        x = 10 + c * (bw + gap)
        y = top + r * rh
        cls = "dg-box-hl" if i in hl else "dg-box"
        s.append(f'<rect class="{cls}" x="{x:.1f}" y="{y}" width="{bw:.1f}" height="{bh}" rx="10"/>')
        cx = x + bw / 2
        s.append(f'<text class="dg-step" x="{cx:.1f}" y="{y+22}" text-anchor="middle">{i+1}</text>')
        for k, tl in enumerate(tlines[i]):
            s.append(f'<text class="dg-title" x="{cx:.1f}" y="{y+44+18*k}" text-anchor="middle">{_e(tl)}</text>')
        off = 18 * (len(tlines[i]) - 1)
        for k, ln in enumerate(lines[i]):
            s.append(f'<text class="dg-small" x="{cx:.1f}" y="{y+64+off+16*k}" text-anchor="middle">{_e(ln)}</text>')
        if i < n - 1:
            r2, c2 = divmod(i + 1, per_row)
            if r2 == r:
                ay = y + bh / 2
                if r % 2 == 0:
                    s.append(f'<line class="dg-arrow" x1="{x+bw+2:.1f}" y1="{ay}" x2="{x+bw+gap-4:.1f}" y2="{ay}" marker-end="url(#{name}-arr)"/>')
                else:
                    s.append(f'<line class="dg-arrow" x1="{x-2:.1f}" y1="{ay}" x2="{x-gap+4:.1f}" y2="{ay}" marker-end="url(#{name}-arr)"/>')
            else:
                s.append(f'<line class="dg-arrow" x1="{cx:.1f}" y1="{y+bh+2}" x2="{cx:.1f}" y2="{y+rh-4}" marker-end="url(#{name}-arr)"/>')
    s.append("</svg>")
    return "\n".join(s)


def stack(name: str, title: str, desc: str, layers: list[tuple[str, str]], hl: tuple[int, ...] = (),
          side_top: str = "", side_bottom: str = "") -> str:
    """Capas apiladas: la primera es la base (abajo). Útil para dependencias."""
    n = len(layers)
    lh = 52
    gap = 8
    top = 16
    h = top + n * (lh + gap) + 10
    s = _head(name, title, desc, h)
    x0, bw = 40, W - 200
    for i, (t, d) in enumerate(reversed(layers)):
        idx = n - 1 - i
        y = top + i * (lh + gap)
        inset = idx * 14
        cls = "dg-box-hl" if idx in hl else "dg-box"
        s.append(f'<rect class="{cls}" x="{x0+inset}" y="{y}" width="{bw-2*inset}" height="{lh}" rx="8"/>')
        s.append(f'<text class="dg-title" x="{x0+bw/2:.1f}" y="{y+22}" text-anchor="middle">{_e(t)}</text>')
        s.append(f'<text class="dg-small" x="{x0+bw/2:.1f}" y="{y+40}" text-anchor="middle">{_e(d)}</text>')
    ax = W - 120
    s.append(f'<line class="dg-arrow" x1="{ax}" y1="{h-14}" x2="{ax}" y2="{top+4}" marker-end="url(#{name}-arr)"/>')
    if side_top:
        for k, ln in enumerate(_wrap(side_top, 11)):
            s.append(f'<text class="dg-label" x="{ax+10}" y="{top+16+16*k}">{_e(ln)}</text>')
    if side_bottom:
        lines = _wrap(side_bottom, 11)
        for k, ln in enumerate(lines):
            s.append(f'<text class="dg-label" x="{ax+10}" y="{h-14-16*(len(lines)-1-k)}">{_e(ln)}</text>')
    s.append("</svg>")
    return "\n".join(s)


def columns(name: str, title: str, desc: str, cols: list[tuple[str, list[str]]], hl: tuple[int, ...] = ()) -> str:
    """Columnas comparativas con una lista de puntos cada una."""
    n = len(cols)
    gap = 20
    bw = (W - 20 - gap * (n - 1)) / n
    chars = max(12, int(bw / 7.6))
    wrapped = [[_wrap(p, chars - 3) for p in pts] for _, pts in cols]
    lines_n = max(sum(len(w) for w in col) + len(col) * 0.5 for col in wrapped)
    bh = int(56 + 17 * lines_n + 10)
    h = bh + 20
    s = _head(name, title, desc, h)
    for i, (t, _) in enumerate(cols):
        x = 10 + i * (bw + gap)
        cls = "dg-box-hl" if i in hl else "dg-box"
        s.append(f'<rect class="{cls}" x="{x:.1f}" y="10" width="{bw:.1f}" height="{bh}" rx="10"/>')
        s.append(f'<text class="dg-title" x="{x+bw/2:.1f}" y="38" text-anchor="middle">{_e(t)}</text>')
        y = 64
        for pt in wrapped[i]:
            for k, ln in enumerate(pt):
                pre = "• " if k == 0 else "  "
                s.append(f'<text class="dg-small" x="{x+14:.1f}" y="{y}">{_e(pre + ln)}</text>')
                y += 17
            y += 8
    s.append("</svg>")
    return "\n".join(s)


def save(name: str, svg: str) -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    (OUT / f"{name}.svg").write_text(svg + "\n", encoding="utf-8")
    print("diagrama:", name)
