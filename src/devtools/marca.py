#!/usr/bin/env python3
"""Genera la marca de GEOmez Academy: logotipos SVG, favicon, plantilla del símbolo y datos del diploma.

Uso: python3 src/devtools/marca.py   (necesita fonttools; ver docs/MARCA.md)

El símbolo es la G de Jordi Gómez en cinco piezas, una por bloque del programa. Cuatro forman el
anillo y la quinta, la aplicación profesional, es el cursor de su logotipo.
"""
import json
import math
from pathlib import Path

from fontTools import subset
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

R = Path(__file__).resolve().parents[2]
FUENTE = R / "src/devtools/fuentes/Outfit[wght].ttf"
MARINO, TURQUESA, BLANCO, NEGRO = "#002144", "#12b5b5", "#ffffff", "#000000"
TURQUESA_CLARO = "#1fcfcd"   # sobre fondo oscuro

C, RE, RI, HUECO = 32, 29, 18, 3.0   # centro, radios y separación constante entre piezas (viewBox 64)
INICIO, FIN = 40, 270
CURSOR = "M28 29H61L48.5 41.5L42 59Z"


def n(v):
    return f"{v:.2f}".rstrip("0").rstrip(".")


def arco(a0, a1, r, mover=True):
    """Arco como curvas cúbicas (sin comando A, para poder dibujarlo también en PDF)."""
    pasos = max(1, math.ceil(abs(a1 - a0) / 45))
    d, s = "", math.radians((a1 - a0) / pasos)
    k = 4 / 3 * math.tan(s / 4)
    for i in range(pasos):
        t0 = math.radians(a0) + i * s
        t1 = t0 + s
        p = lambda t: (C + r * math.cos(t), C - r * math.sin(t))
        x0, y0 = p(t0)
        x1, y1 = p(t1)
        if i == 0:
            d += ("M" if mover else "L") + f"{n(x0)} {n(y0)}"
        d += (f"C{n(x0 - k * r * math.sin(t0))} {n(y0 - k * r * math.cos(t0))} "
              f"{n(x1 + k * r * math.sin(t1))} {n(y1 + k * r * math.cos(t1))} {n(x1)} {n(y1)}")
    return d


def piezas(hueco=HUECO, ri=RI):
    paso = (FIN - INICIO) / 4
    out = []
    for i in range(4):
        a0, a1 = INICIO + i * paso, INICIO + (i + 1) * paso
        m = lambda r, lado: math.degrees(math.asin(hueco / 2 / r)) if lado else 0   # bordes paralelos
        d = arco(a0 + m(RE, i > 0), a1 - m(RE, i < 3), RE) + arco(a1 - m(ri, i < 3), a0 + m(ri, i > 0), ri, False) + "Z"
        out.append(d)
    return out + [CURSOR]


def ejes():
    """Recorrido de cada pieza, para rellenarla según el progreso."""
    paso, r = (FIN - INICIO) / 4, (RE + RI) / 2
    return [arco(INICIO + i * paso, INICIO + (i + 1) * paso, r) for i in range(4)] + ["M45 29V59"]


_f = {}


def fuente(w):
    if w not in _f:
        _f[w] = instantiateVariableFont(TTFont(FUENTE), {"wght": w})
    return _f[w]


def texto(t, w, tam, x, y, pista=0.0):
    f = fuente(w)
    gs, cm, k = f.getGlyphSet(), f.getBestCmap(), tam / f["head"].unitsPerEm
    pluma = SVGPathPen(gs, n)
    for ch in t:
        g = cm[ord(ch)]
        gs[g].draw(TransformPen(pluma, (k, 0, 0, -k, x, y)))
        x += gs[g].width * k + pista
    return pluma.getCommands(), x - pista


def rotulo(x, y, tam, compacto=False):
    p = -tam * .018
    a, e = texto("GEO", 700, tam, x, y, p)
    b, e = texto("mez", 400, tam, e + p, y, p)
    if compacto:
        c, e2 = texto("Academy", 400, tam, x, y + tam * .98, p)
        return [a, b, c], max(e, e2)
    c, e = texto("Academy", 400, tam, e + tam * .25, y, p)
    return [a, b, c], e


def simbolo(c1, c2, tr=""):
    p = piezas()
    return f'<g{tr}><path fill="{c1}" d="{"".join(p[:4])}"/><path fill="{c2}" d="{p[4]}"/></g>'


def svg(w, h, cuerpo, titulo="GEOmez Academy"):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {n(w)} {n(h)}" role="img" aria-labelledby="t">'
            f'<title id="t">{titulo}</title>{cuerpo}</svg>\n')


def main():
    dst = R / "static/assets/marca"
    dst.mkdir(parents=True, exist_ok=True)
    for f in dst.glob("*.svg"):
        f.unlink()
    colores = {"": (MARINO, TURQUESA), "-oscuro": (BLANCO, TURQUESA_CLARO), "-negro": (NEGRO, NEGRO), "-blanco": (BLANCO, BLANCO)}
    for suf, (c1, c2) in colores.items():
        # margen de seguridad = 8 unidades (una pieza del anillo)
        t, fin = rotulo(80, 45.6, 40)
        (dst / f"geomez-academy-horizontal{suf}.svg").write_text(svg(fin + 8, 64, simbolo(c1, c2) + f'<path fill="{c1}" d="{"".join(t)}"/>'), "utf-8")
        t, fin = rotulo(76, 29, 31, True)
        (dst / f"geomez-academy-compacto{suf}.svg").write_text(svg(fin + 6, 64, simbolo(c1, c2) + f'<path fill="{c1}" d="{"".join(t)}"/>'), "utf-8")
        (dst / f"geomez-academy-isotipo{suf}.svg").write_text(svg(64, 64, simbolo(c1, c2)), "utf-8")

    # favicon: piezas más gruesas y huecos mayores, para que se lea a 16 px
    p = piezas(4.4, 16.5)
    (R / "static/assets/images/favicon.svg").write_text(
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="13" fill="{MARINO}"/>'
        f'<g transform="translate(6.6 6.4) scale(.8)"><path fill="#fff" d="{"".join(p[:4])}"/><path fill="{TURQUESA_CLARO}" d="{CURSOR}"/></g></svg>\n', "utf-8")

    p = piezas()
    (R / "src/templates/_logo.html").write_text(
        '<svg class="brand-mark" viewBox="2 2 60 60" aria-hidden="true" focusable="false">'
        f'<path class="lg-a" d="{"".join(p[:4])}"/><path class="lg-b" d="{p[4]}"/></svg>', "utf-8")
    (R / "data/marca.json").write_text(json.dumps({"piezas": p, "ejes": ejes()}, indent=1) + "\n", "utf-8")

    # diploma: tres pesos fijos con letras latinas, sus medidas y los trazos de la marca
    fd = R / "static/assets/fonts"
    med = {}
    cars = [*range(0x20, 0x7f), *range(0xa0, 0x180), 0x218, 0x219, 0x21a, 0x21b, 0x1e9e, 0x2013, 0x2014, 0x2018, 0x2019, 0x201c, 0x201d, 0x2026]
    for w in (400, 500, 700):
        f = instantiateVariableFont(TTFont(FUENTE), {"wght": w})
        o = subset.Options(layout_features=["kern", "mark", "ccmp"], hinting=False, name_IDs=[0, 1, 2, 3, 4, 6, 13, 14], notdef_outline=True)
        s = subset.Subsetter(o)
        s.populate(unicodes=cars)
        s.subset(f)
        ruta = fd / f"outfit-diploma-{w}.ttf"
        f.save(ruta)
        f = TTFont(ruta)
        cm, h, u = f.getBestCmap(), f["hmtx"], 1000 / f["head"].unitsPerEm
        head = f["head"]
        med[w] = {"g": {chr(c): [f.getGlyphID(g), round(h[g][0] * u, 2)] for c, g in cm.items()},
                  "asc": round(f["hhea"].ascent * u), "desc": round(f["hhea"].descent * u),
                  "caja": [round(v * u) for v in (head.xMin, head.yMin, head.xMax, head.yMax)], "cap": round(f["OS/2"].sCapHeight * u)}
    t, fin = rotulo(80, 45.6, 40)
    datos = {"piezas": p, "rotulo": "".join(t), "ancho": round(fin, 1), "fuentes": med}
    (R / "static/assets/js/diploma-datos.json").write_text(json.dumps(datos, ensure_ascii=False, separators=(",", ":")) + "\n", "utf-8")
    print("Marca generada:", ", ".join(sorted(f.name for f in dst.glob("*.svg"))))


if __name__ == "__main__":
    main()
