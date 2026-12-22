#!/usr/bin/env python3
"""
Generador estático de GEOmez Academy (solo se ejecuta en desarrollo).

Uso:  python3 src/build.py            -> genera dist/
Requisitos de desarrollo: Python 3.10+, Jinja2, Markdown, PyYAML, Pygments.
El resultado (dist/) es HTML/CSS/JS/JSON estático y no necesita nada en el servidor.
"""
from __future__ import annotations

import hashlib
import html
import json
import os
import re
import shutil
import sys
import unicodedata
from pathlib import Path

import markdown
import yaml
from markupsafe import Markup
from jinja2 import Environment, FileSystemLoader, select_autoescape
from pygments.formatters import HtmlFormatter

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "src"
DATA = ROOT / "data"
STATIC = ROOT / "static"
DIST = Path(os.environ.get("GEO_DIST", ROOT / "dist"))   # GEO_DIST: salida alternativa (pruebas)

WARNINGS: list[str] = []
SIMS: list[dict] = json.loads((DATA / "simulators.json").read_text(encoding="utf-8"))


def warn(msg: str) -> None:
    WARNINGS.append(msg)


# ---------------------------------------------------------------- utilidades
def slugify(text: str, max_words: int = 7) -> str:
    t = unicodedata.normalize("NFKD", text).encode("ascii", "ignore").decode()
    t = re.sub(r"[^a-zA-Z0-9\s-]", " ", t).lower()
    stop = {"y", "de", "la", "el", "los", "las", "del", "en", "a", "un", "una", "por", "para", "con", "frente", "al", "o", "que", "es", "no", "se", "su", "sus", "lo"}
    words = [w for w in t.split() if w and w not in stop]
    return "-".join(words[:max_words]) or "pagina"


def load_json(name: str):
    return json.loads((DATA / name).read_text(encoding="utf-8"))


def fmt_minutes(m: int) -> str:
    if m >= 60:
        h, r = divmod(m, 60)
        return f"{h} h {r:02d} min" if r else f"{h} h"
    return f"{m} min"


def hours(m: int) -> str:
    return f"{m / 60:.1f}".replace(".", ",")


# ------------------------------------------------------------- markdown ext.
BLOCK_TYPES = {
    "concepto": ("Concepto fundamental", "lightbulb"),
    "ejemplo": ("Ejemplo", "file-code"),
    "advertencia": ("Advertencia", "triangle-alert"),
    "evidencia": ("Evidencia", "microscope"),
    "error": ("Error habitual", "circle-x"),
    "hipotesis": ("Hipótesis", "circle-help"),
    "aplicacion": ("Aplicación profesional", "briefcase"),
    "ejercicio": ("Ejercicio", "pencil"),
    "mito": ("Mito o afirmación no demostrada", "triangle-alert"),
    "sencillo": ("Explicación sencilla", "lightbulb"),
    "tecnico": ("Explicación técnica avanzada", "gauge"),
    "analogia": ("Analogía", "lightbulb"),
    "simulacion": ("Simulación educativa", "flask-conical"),
    "info": ("Nota", "info"),
}
DETAILS_TYPES = {
    "solucion": ("Solución razonada", "circle-check"),
    "pista": ("Pista", "circle-help"),
    "alternativa": ("Otra forma de explicarlo", "lightbulb"),
    "faq": ("Pregunta frecuente", "circle-help"),
}

OPEN_RE = re.compile(r"^(:{3,})\s*([a-z]+)\s*(.*)$")
CLOSE_RE = re.compile(r"^(:{3,})\s*$")


def icon(name: str, cls: str = "icon") -> str:
    return f'<svg class="{cls}" aria-hidden="true" focusable="false"><use href="#i-{name}"></use></svg>'


def preprocess_blocks(text: str) -> str:
    """Convierte bloques ':::tipo Título' ... ':::' en HTML con markdown="1"."""
    out: list[str] = []
    stack: list[tuple[int, str]] = []
    for line in text.split("\n"):
        m_close = CLOSE_RE.match(line)
        if m_close and stack and len(m_close.group(1)) == stack[-1][0]:
            _, closing = stack.pop()
            out.append("")
            out.append(closing)
            out.append("")
            continue
        m = OPEN_RE.match(line)
        if m and (m.group(2) in BLOCK_TYPES or m.group(2) in DETAILS_TYPES or m.group(2) in {"pregunta"}):
            colons, kind, rest = len(m.group(1)), m.group(2), m.group(3).strip()
            out.append("")
            if kind in BLOCK_TYPES:
                label, ic = BLOCK_TYPES[kind]
                level = ""
                if kind == "evidencia":
                    lm = re.match(r"^([ABCD])\b\s*(.*)$", rest)
                    if lm:
                        level, rest = lm.group(1), lm.group(2)
                title = html.escape(rest) if rest else ""
                badge = f'<span class="evidence-badge ev-{level}" title="Nivel de evidencia {level}">Evidencia {level}</span>' if level else ""
                head = f'<p class="callout-label">{icon(ic)}<span>{label}</span>{badge}</p>'
                if title:
                    head += f'<p class="callout-title">{title}</p>'
                out.append(f'<aside class="callout callout-{kind}" markdown="1">\n{head}\n')
                stack.append((colons, "</aside>"))
            elif kind in DETAILS_TYPES:
                label, ic = DETAILS_TYPES[kind]
                title = html.escape(rest) if rest else label
                out.append(f'<details class="reveal reveal-{kind}" markdown="1">\n<summary>{icon(ic)}<span>{title}</span></summary>\n')
                stack.append((colons, "</details>"))
            elif kind == "pregunta":
                title = html.escape(rest) if rest else "Antes de seguir, piensa"
                out.append(f'<aside class="callout callout-pregunta" markdown="1">\n<p class="callout-label">{icon("circle-help")}<span>Pregunta para reflexionar</span></p>\n<p class="callout-title">{title}</p>\n')
                stack.append((colons, "</aside>"))
            out.append("")
            continue
        if line.strip() == "?>>" and stack and stack[-1][1] == "</aside>":
            out.append("")
            out.append(f'<details class="reveal reveal-respuesta" markdown="1">\n<summary>{icon("circle-check")}<span>Ver respuesta razonada</span></summary>\n')
            # se cierra junto con el aside
            colons, closing = stack.pop()
            stack.append((colons, "</details>\n</aside>"))
            continue
        out.append(line)
    if stack:
        warn(f"Bloque sin cerrar: {stack}")
    return "\n".join(out)


TERM_RE = re.compile(r"\[\[([^\]|]+)(?:\|([^\]]+))?\]\]")
EMBED_RE = re.compile(r"\{\{\s*(sim|svg|ia|quiz|widget)(?::([a-z0-9\-]+))?\s*\}\}")


class Renderer:
    def __init__(self, glossary: dict, root: str, sources: dict | None = None):
        self.glossary = glossary
        self.root = root
        self.sources = sources or {}
        self.used_terms: set[str] = set()
        self.sims: list[str] = []
        self.flags: set[str] = set()

    def sim_note(self, sim_id: str) -> str:
        """Leyenda con las fuentes que el simulador cita por su código."""
        deps = next((x.get("deps", []) for x in SIMS if x["id"] == sim_id), [])
        srcs = sim_sources([d for d in deps if not d.startswith("vendor/")] + [sim_id], self.sources)
        if not srcs:
            return ""
        items = " · ".join(f'<code>{x["id"]}</code> <a href="{self.root}biblioteca/#{x["id"]}">{html.escape(x["short"])}</a>' for x in srcs)
        return f'\n<p class="sim-sources">Fuentes citadas en el simulador: {items}.</p>\n'

    def terms(self, text: str) -> str:
        def rep(m):
            tid, label = m.group(1).strip(), m.group(2)
            if tid not in self.glossary:
                warn(f"Término de glosario inexistente: {tid}")
                return label or tid
            self.used_terms.add(tid)
            lab = label or self.glossary[tid]["term"]
            return f'<a class="term" href="{self.root}glosario/#{tid}" data-term="{tid}">{lab}</a>'
        return TERM_RE.sub(rep, text)

    def embeds(self, text: str) -> str:
        def rep(m):
            kind, arg = m.group(1), m.group(2)
            if kind == "sim":
                self.sims.append(arg)
                return f'\n<div class="sim-mount" data-sim="{arg}"><p class="noscript-note">Este simulador necesita JavaScript.</p></div>\n' + self.sim_note(arg)
            if kind == "svg":
                p = SRC / "content" / "diagrams" / f"{arg}.svg"
                if not p.exists():
                    warn(f"Diagrama inexistente: {arg}")
                    return ""
                return f'\n<figure class="diagram" tabindex="0" role="group" aria-label="Diagrama">{p.read_text(encoding="utf-8")}</figure>\n'
            if kind == "widget":
                p = SRC / "content" / "widgets" / f"{arg}.json"
                if not p.exists():
                    warn(f"Widget inexistente: {arg}")
                    return ""
                self.flags.add("widgets")
                data = json.loads(p.read_text(encoding="utf-8"))
                data = render_widget_text(data, self)
                js = json.dumps(data, ensure_ascii=False).replace("</", "<\\/")
                return (f'\n<div class="widget-mount" data-widget="{arg}"><p class="noscript-note">Este ejercicio interactivo necesita JavaScript.</p></div>\n'
                        f'<script type="application/json" id="wdata-{arg}">{js}</script>\n')
            if kind == "ia":
                self.flags.add("ia")
                return '\n<div class="ia-mount"></div>\n'
            if kind == "quiz":
                self.flags.add("quiz")
                return '\n<div class="quiz-mount" data-quiz="page"></div>\n'
            return ""
        return EMBED_RE.sub(rep, text)

    def md(self, text: str, toc: bool = False):
        check_raw_html(text)
        text = self.embeds(text)
        text = self.terms(text)
        text = preprocess_blocks(text)
        exts = ["tables", "fenced_code", "codehilite", "attr_list", "md_in_html", "sane_lists", "def_list", "abbr"]
        cfg = {"codehilite": {"css_class": "hl", "guess_lang": False}}
        if toc:
            exts.append("toc")
            cfg["toc"] = {"slugify": lambda v, sep: slugify(v, 10), "toc_depth": "2-3", "permalink": False}
        mdp = markdown.Markdown(extensions=exts, extension_configs=cfg, output_format="html")
        out = mdp.convert(text)
        out = wrap_code(out)
        out = wrap_tables(out)
        out = out.replace("<pre>", '<pre tabindex="0">')
        # La CSP prohíbe estilos en línea: la alineación de columnas de las tablas Markdown pasa a clases.
        out = re.sub(r' style="text-align: (left|right|center);"', r' class="ta-\1"', out)
        if self.sources:
            out = link_cites(out, self.sources, self.root)
        return out, (getattr(mdp, "toc_tokens", []) if toc else [])

    def inline(self, text: str) -> str:
        html_out, _ = self.md(text)
        m = re.fullmatch(r"<p>(.*)</p>", html_out.strip(), re.S)
        return m.group(1) if m else html_out


# Etiquetas HTML que el contenido puede escribir en bruto (fórmulas). Cualquier otra etiqueta fuera de
# código (`…` o bloques ```) se interpreta como HTML real: hay que escribirla entre comillas invertidas.
RAW_HTML_OK = {"div", "sub", "sup"}
RAW_TAG_RE = re.compile(r"<(/?)([a-zA-Z][a-zA-Z0-9-]*)(\s[^>\n]*)?>")


def check_raw_html(text: str) -> None:
    plain = re.sub(r"```.*?```", "", text, flags=re.S)
    plain = re.sub(r"`[^`\n]*`", "", plain)
    for m in RAW_TAG_RE.finditer(plain):
        if m.group(2).lower() not in RAW_HTML_OK:
            warn(f"Etiqueta HTML en bruto fuera de código (usa `…`): {m.group(0)[:40]} en «{text[:50]}…»")


WIDGET_MD_KEYS = {"intro", "text", "why", "note", "a", "b", "detail", "caveat"}


def render_widget_text(obj, r: "Renderer"):
    """Convierte a HTML en línea los campos de texto de un widget (Markdown y enlaces al glosario)."""
    if isinstance(obj, dict):
        return {k: (r.inline(v) if k in WIDGET_MD_KEYS and isinstance(v, str) else render_widget_text(v, r)) for k, v in obj.items()}
    if isinstance(obj, list):
        return [render_widget_text(x, r) for x in obj]
    return obj


def wrap_code(h: str) -> str:
    # bloque de código con botón de copiar y etiqueta de lenguaje
    def rep(m):
        lang = m.group(1) or ""
        inner = m.group(2)
        label = f'<span class="code-lang">{lang}</span>' if lang else ""
        return (f'<div class="code-block">{label}<button type="button" class="copy-btn" aria-label="Copiar código">'
                f'{icon("copy")}<span>Copiar</span></button><div class="hl">{inner}</div></div>')
    h = re.sub(r'<div class="hl"><pre><span></span><code(?: class="language-([\w-]+)")?>', lambda m: f'<div class="hl" data-lang="{m.group(1) or ""}"><pre><code>', h)
    h = re.sub(r'<div class="hl" data-lang="([\w-]*)">(<pre><code>.*?</code></pre>)</div>', rep, h, flags=re.S)
    return h


CITE_RE = re.compile(r"\bS\d{3}\b")
TAG_SPLIT_RE = re.compile(r"(<script\b.*?</script>|<[^>]+>)", re.S)


def link_cites(h: str, sources: dict, root: str) -> str:
    """Convierte los códigos internos de fuente (S001) del texto en enlaces legibles a la biblioteca.
    No toca atributos, código ni texto que ya está dentro de un enlace."""
    out, skip = [], 0
    for part in TAG_SPLIT_RE.split(h):
        if part.startswith("<"):
            if part.startswith("<script"):
                out.append(part)
                continue
            m = re.match(r"<(/?)(a|code|pre|svg|summary|button)\b", part)
            if m:
                skip += -1 if m.group(1) else 1
            out.append(part)
            continue
        if skip <= 0:
            def rep(m):
                src = sources.get(m.group(0))
                if not src:
                    warn(f"Fuente citada inexistente: {m.group(0)}")
                    return m.group(0)
                return (f'<a class="cite" href="{root}biblioteca/#{src["id"]}" '
                        f'title="{html.escape(src["title"], quote=True)}">{html.escape(src["short"])}</a>')
            part = CITE_RE.sub(rep, part)
        out.append(part)
    return "".join(out)


def sim_sources(ids: list, sources: dict) -> list:
    """Fuentes (S001…) citadas en los textos de los simuladores indicados, para enlazarlas junto a ellos."""
    found: list[str] = []
    for i in ids:
        js = (STATIC / "assets" / "js" / "sim" / f"{i}.js").read_text(encoding="utf-8")
        js = re.sub(r"/\*.*?\*/", "", js, flags=re.S)
        for c in CITE_RE.findall(js):
            if c in sources and c not in found:
                found.append(c)
    return [sources[c] for c in sorted(found)]


def wrap_tables(h: str) -> str:
    return re.sub(r"(<table>.*?</table>)", r'<div class="table-wrap" tabindex="0">\1</div>', h, flags=re.S)


# ------------------------------------------------------------------ modelo
class Site:
    def __init__(self):
        self.site = load_json("site.json")
        self.cur = load_json("curriculum.json")
        self.glossary = {g["id"]: g for g in load_json("glossary.json")}
        self.sources = {s["id"]: s for s in load_json("sources.json")}
        self.sims = {s["id"]: s for s in load_json("simulators.json")}
        self.pages: list[dict] = []          # para el índice de búsqueda
        self.lessons: list[dict] = []        # lineal, en orden
        self.modules: list[dict] = []
        self.blocks = self.cur["blocks"]
        self.marca = load_json("marca.json")   # piezas del símbolo: src/devtools/marca.py
        nav_labels = {"B1": "Fundamentos", "B2": "Optimización técnica y semántica", "B3": "Estrategia y aplicación sectorial",
                      "B4": "Medición e investigación", "B5": "Aplicación profesional"}
        for b in self.blocks:
            b["nav"] = nav_labels.get(b["id"], b["title"])
            b["num"] = int(b["id"][1:])
            b["url"] = f"bloques/{b['id'].lower()}-{slugify(b['title'], 4)}/"
            b["minutes"] = sum(m["theory"] + m["practice"] + m["evalMinutes"] for m in b["modules"])
            for m in b["modules"]:
                m["block"] = b
                m["url"] = f"modulos/m{m['id']:02d}-{slugify(m['title'], 5)}/"
                m["minutes"] = m["theory"] + m["practice"] + m["evalMinutes"]
                self.modules.append(m)
                for l in m["lessons"]:
                    l["module"] = m
                    l["block"] = b
                    l["minutes"] = l["theoryMinutes"] + l["practiceMinutes"]
                    l["slug"] = l["code"].replace(".", "-") + "-" + slugify(l["title"], 5)
                    l["url"] = m["url"] + l["slug"] + "/"
                    src = SRC / "content" / "lessons" / f"m{m['id']:02d}" / f"{l['code']}.md"
                    l["src"] = src if src.exists() else None
                    l["available"] = l["src"] is not None
                    self.lessons.append(l)
                m["available_count"] = sum(1 for l in m["lessons"] if l["available"])
        self.assign_ids()
        self.project = load_json("project.json")
        avail = [l for l in self.lessons if l["available"]]
        for i, l in enumerate(avail):
            l["prev"] = avail[i - 1] if i > 0 else None
            l["next"] = avail[i + 1] if i + 1 < len(avail) else None
        self.total_minutes = sum(b["minutes"] for b in self.blocks) + sum(c["minutes"] for c in self.cur["cumulative"])
        self.avail_count = len(avail)
        # Exámenes (módulo, bloque, inicial, final): src/quizzes/exams/<id>.json
        self.exams = {}
        for p in sorted((SRC / "quizzes" / "exams").glob("*.json")):
            ex = json.loads(p.read_text(encoding="utf-8"))
            ex["url"] = f"evaluaciones/{ex['id']}/"
            ex["n"] = len(ex["questions"])
            self.exams[ex["id"]] = ex
        # Orden de presentación: inicial, módulos, bloques, final
        rank = {"initial": 0, "module": 1, "block": 2, "final": 3}
        self.exams = dict(sorted(self.exams.items(), key=lambda kv: (rank.get(kv[1].get("kind"), 1), kv[0])))
        for m in self.modules:
            m["exam"] = self.exams.get(f"modulo-{m['id']:02d}")
        for b in self.blocks:
            b["exam"] = self.exams.get(f"bloque-{b['num']:02d}")
        self.initial_exam = self.exams.get("inicial")
        self.final_exam = self.exams.get("final")


    def assign_ids(self) -> None:
        """Asigna a cada lección el identificador estable de data/ids.json (clave del progreso de los alumnos)."""
        reg = load_json("ids.json")
        by_code = {r["code"]: r for r in reg["lessons"]}
        all_ids = [r["id"] for r in reg["lessons"]] + [r["id"] for r in reg["retired"]]
        if len(set(all_ids)) != len(all_ids) or len(by_code) != len(reg["lessons"]):
            raise SystemExit("data/ids.json: hay identificadores o códigos repetidos")
        for l in self.lessons:
            r = by_code.pop(l["code"], None)
            if not r:
                raise SystemExit(f"data/ids.json: la lección {l['code']} no tiene id. Añade uno nuevo, sin reutilizar ninguno.")
            if r["title"] != l["title"]:
                warn(f"data/ids.json: la lección {l['code']} ha cambiado de título. Comprueba que {r['id']} sigue siendo la misma lección y actualiza su título.")
            l["id"] = r["id"]
        if by_code:
            raise SystemExit(f"data/ids.json: códigos sin lección {sorted(by_code)}. Si se han retirado, pásalos a 'retired'.")


# ----------------------------------------------------------------- render
# Política de seguridad de todas las páginas: solo archivos y peticiones (API de cuentas) del propio sitio
CSP = ("default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; font-src 'self'; "
       "connect-src 'self'; form-action 'none'; base-uri 'none'; object-src 'none'")


def assets_version() -> str:
    """Huella de los CSS y JS: se añade a sus URL para que el navegador no mezcle versiones tras una publicación."""
    h = hashlib.sha256()
    for f in sorted([*(STATIC / "assets").rglob("*.css"), *(STATIC / "assets").rglob("*.js"), *DATA.glob("*.json"), *SRC.rglob("*.md"), *SRC.rglob("*.json")]):
        h.update(f.read_bytes())
    return h.hexdigest()[:10]


def rel_root(url: str) -> str:
    depth = url.strip("/").count("/") + 1 if url.strip("/") else 0
    return "../" * depth


def main() -> int:
    s = Site()
    if DIST.exists():
        shutil.rmtree(DIST)
    shutil.copytree(STATIC, DIST)

    env = Environment(loader=FileSystemLoader(SRC / "templates"), autoescape=select_autoescape(["html"]),
                      trim_blocks=True, lstrip_blocks=True)
    env.globals.update(fmt_minutes=fmt_minutes, hours=hours, icon=icon)
    env.filters["md"] = lambda t: t
    env.filters["cites"] = lambda t, root: Markup(link_cites(html.escape(t or ""), s.sources, root))
    sprite = (STATIC / "assets" / "icons" / "sprite.svg").read_text(encoding="utf-8")

    version = assets_version()

    # CSS de resaltado de código (claro + oscuro). Estilos elegidos por contraste ≥ 4,5:1 sobre el fondo de código
    light = HtmlFormatter(style="xcode").get_style_defs(":root .hl")
    dark = HtmlFormatter(style="lightbulb").get_style_defs('[data-theme="dark"] .hl')
    (DIST / "assets" / "css" / "highlight.css").write_text("/* Generado con Pygments (BSD) */\n" + light + "\n" + dark, encoding="utf-8")

    def render(url: str, template: str, title: str, section: str, search: dict | None = None, **ctx) -> None:
        root = rel_root(url)
        tpl = env.get_template(template)
        page = tpl.render(site=s.site, S=s, root=root, url=url, title=title, section=section, sprite=sprite, csp=CSP, v=version, **ctx)
        out = DIST / url / "index.html" if url else DIST / "index.html"
        out.parent.mkdir(parents=True, exist_ok=True)
        out.write_text(page, encoding="utf-8")
        if search:
            search["url"] = url
            s.pages.append(search)

    def plain(h: str) -> str:
        return re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", " ", h))).strip()

    # --- lecciones disponibles
    for l in s.lessons:
        if not l["available"]:
            continue
        raw = l["src"].read_text(encoding="utf-8")
        fm_m = re.match(r"^---\n(.*?)\n---\n(.*)$", raw, re.S)
        if not fm_m:
            warn(f"Lección sin front matter: {l['code']}")
            continue
        fm = yaml.safe_load(fm_m.group(1))
        body = fm_m.group(2)
        r = Renderer(s.glossary, rel_root(l["url"]), s.sources)
        body_html, toc = r.md(body, toc=True)
        # comprobación de secciones obligatorias del cuerpo
        required = fm_required_sections()
        ids = set(re.findall(r'<h2 id="([^"]+)"', body_html))
        missing = [x for x in required if x not in ids]
        if missing:
            warn(f"Lección {l['code']}: faltan secciones {missing}")
        quiz = None
        if fm.get("quiz"):
            quiz = load_quiz(fm["quiz"], r, s)
        objectives = [r.inline(o) for o in fm.get("objetivos", [])]
        summary_intro = r.inline(fm.get("entradilla", ""))
        evidence = [{"claim": r.inline(e["afirmacion"]), "level": e["nivel"], "kind": e.get("tipo", ""),
                     "src": [s.sources[x] for x in e.get("fuentes", []) if x in s.sources]} for e in fm.get("evidencia", [])]
        for e in fm.get("evidencia", []):
            for x in e.get("fuentes", []):
                if x not in s.sources:
                    warn(f"Fuente inexistente {x} en {l['code']}")
            if e["nivel"] in ("A", "B") and not e.get("fuentes"):
                warn(f"Lección {l['code']}: afirmación de nivel {e['nivel']} sin fuente: {e['afirmacion'][:60]}")
        srcs = []
        for x in fm.get("fuentes", []):
            if x in s.sources:
                srcs.append(s.sources[x])
            else:
                warn(f"Fuente inexistente {x} en {l['code']}")
        undeclared = sorted((set(CITE_RE.findall(body)) | {x for e in fm.get("evidencia", []) for x in e.get("fuentes", [])}) - set(fm.get("fuentes", [])))
        if undeclared:
            warn(f"Lección {l['code']}: cita fuentes que no declara en 'fuentes': {undeclared}")
        for block in ("::::pista", ":::pregunta"):
            if block not in body:
                warn(f"Lección {l['code']}: falta el bloque obligatorio {block}")
        concepts = [s.glossary[c] for c in fm.get("conceptos", []) if c in s.glossary]
        for c in fm.get("conceptos", []):
            r.used_terms.add(c)
            if c not in s.glossary:
                warn(f"Concepto sin glosario {c} en {l['code']}")
        prereq = [x for x in s.lessons if x["code"] in fm.get("previos", [])]
        related = [x for x in s.lessons if x["code"] in fm.get("relacionadas", [])]
        term_data = {t: {"term": s.glossary[t]["term"], "def": s.glossary[t]["simple"]} for t in sorted(r.used_terms)}
        ia_ctx = {"course": s.site["name"], "block": l["block"]["title"], "module": f"Módulo {l['module']['id']}. {l['module']['title']}",
                  "lesson": f"Lección {l['code']}. {l['title']}", "objectives": [plain(o) for o in objectives],
                  "concepts": [c["term"] for c in concepts]}
        sims = [s.sims[x] for x in r.sims if x in s.sims]
        sim_scripts = []
        for sm in sims:
            for dep in sm.get("deps", []) + [sm["id"]]:
                if dep not in sim_scripts:
                    sim_scripts.append(dep)
        render(l["url"], "lesson.html", l["title"], "lesson", lesson=l, fm=fm, body=body_html, toc=toc, quiz=quiz,
               objectives=objectives, intro=summary_intro, evidence=evidence, sources=srcs, concepts=concepts,
               prereq=prereq, related=related, term_data=term_data, ia_ctx=ia_ctx, sims=sims, sim_scripts=sim_scripts, flags=r.flags,
               search={"t": l["title"], "k": "Lección " + l["code"], "x": plain(body_html)[:4000]})

    # --- módulos y bloques
    for m in s.modules:
        render(m["url"], "module.html", m["title"], "module", module=m,
               search={"t": f"Módulo {m['id']}. {m['title']}", "k": "Módulo", "x": m["goal"] + " " + " ".join(l["title"] + " " + " ".join(l["topics"]) for l in m["lessons"])})
    for b in s.blocks:
        render(b["url"], "block.html", b["title"], "block", block=b,
               search={"t": f"Bloque {b['num']}. {b['title']}", "k": "Bloque", "x": " ".join(m["title"] for m in b["modules"])})

    load_diplomas(s)

    # --- páginas generales
    render("", "home.html", s.site["name"], "home", search={"t": "Inicio", "k": "Página", "x": s.site["subtitle"]})
    render("programa/", "program.html", "Programa formativo", "program", search={"t": "Programa formativo", "k": "Página", "x": "programa horas módulos lecciones itinerario"})
    gl_sorted = sorted(s.glossary.values(), key=lambda g: unicodedata.normalize("NFKD", g["term"].lower()))
    rg = Renderer(s.glossary, rel_root("glosario/"), s.sources)
    gl_view = []
    for g in gl_sorted:
        gl_view.append({**g, "simple_h": rg.inline(g["simple"]), "technical_h": rg.md(g["technical"])[0],
                        "example_h": rg.inline(g["example"]), "application_h": rg.inline(g["application"]),
                        "letter": unicodedata.normalize("NFKD", g["term"][0]).encode("ascii", "ignore").decode().upper() or g["term"][0].upper(),
                        "related_l": [s.glossary[x] for x in g.get("related", []) if x in s.glossary],
                        "lessons_l": [x for x in s.lessons if x["code"] in g.get("lessons", [])],
                        "sources_l": [s.sources[x] for x in g.get("sources", []) if x in s.sources]})
        s.pages.append({"t": g["term"], "k": "Glosario", "x": g["simple"], "url": f"glosario/#{g['id']}"})
    render("glosario/", "glossary.html", "Glosario técnico", "glossary", terms=gl_view)
    lib = sorted(s.sources.values(), key=lambda x: (x["category"], x["title"]))
    for x in lib:
        s.pages.append({"t": x["title"], "k": "Biblioteca", "x": x["summary"] + " " + x.get("organization", ""), "url": f"biblioteca/#{x['id']}"})
    modules_by_code = {f"M{m['id']:02d}": m for m in s.modules}
    render("biblioteca/", "library.html", "Biblioteca", "library", items=lib, mods=modules_by_code)
    render("simuladores/", "simulators.html", "Simuladores", "simulators", sims=list(s.sims.values()),
           search={"t": "Simuladores", "k": "Página", "x": " ".join(x["title"] + " " + x["summary"] for x in s.sims.values())})
    for sim in s.sims.values():
        if sim.get("available"):
            rs = Renderer(s.glossary, rel_root(f"simuladores/{sim['id']}/"), s.sources)
            intro_h = rs.md(sim.get("intro", ""))[0]
            render(f"simuladores/{sim['id']}/", "simulator.html", sim["title"], "simulators", sim=sim, intro=intro_h, sim_note=rs.sim_note(sim["id"]),
                   lessons_l=[x for x in s.lessons if x["code"] in sim.get("lessons", [])],
                   search={"t": sim["title"], "k": "Simulador", "x": sim["summary"]})
    for ex in s.exams.values():
        rx = Renderer(s.glossary, rel_root(ex["url"]), s.sources)
        quiz = load_quiz_data(json.loads(json.dumps(ex)), rx, s)
        dip = next((d for d in s.diplomas if ex["id"] in d["examenes"]), None)
        if dip:   # el resultado indica si se alcanza la nota del diploma
            quiz["dip"] = {"min": s.dip_minimo, "t": "el Diploma de Finalización" if dip["proyecto"] else "el diploma del " + dip["id"].replace("bloque-", "Bloque ")}
        mod = next((m for m in s.modules if m.get("exam") is ex), None)
        blk = next((b for b in s.blocks if b.get("exam") is ex), None)
        render(ex["url"], "exam.html", ex["title"], "evaluations", exam=ex, quiz=quiz, module=mod, exam_block=blk,
               intro=rx.md(ex.get("intro", ""))[0],
               search={"t": ex["title"], "k": "Evaluación", "x": ex.get("intro", "")})
    render("evaluaciones/", "evaluations.html", "Evaluaciones", "evaluations",
           search={"t": "Evaluaciones", "k": "Página", "x": "exámenes evaluación inicial módulo bloque acumulativa examen final"})
    render("plantillas/", "templates.html", "Plantillas", "templates", search={"t": "Plantillas", "k": "Página", "x": "plantillas descargables auditoría csv"})
    render("proyecto-final/", "project.html", "Proyecto final", "project", search={"t": "Proyecto final", "k": "Página", "x": "proyecto final rúbrica entregables"})
    render("acerca/", "about.html", "Metodología y evidencia", "about", search={"t": "Metodología y evidencia", "k": "Página", "x": "privacidad noindex evidencia metodología"})

    render("sobre-mi/", "author.html", "Sobre mí", "author", author=load_json("author.json"), search={"t": "Sobre mí: Jordi Gómez García", "k": "Página", "x": "autor Jordi Gómez García consultor SEO GEO contacto experiencia"})
    render("diplomas/", "diplomas.html", "Diplomas", "diplomas", search={"t": "Diplomas", "k": "Página", "x": "diploma certificado requisitos verificar código"})
    render("diplomas/ver/", "diploma.html", "Tu diploma", "diplomas")
    render("diplomas/verificar/", "verify.html", "Verificar un diploma", "diplomas", search={"t": "Verificar un diploma", "k": "Página", "x": "comprobar código diploma certificado"})
    render("mi-aprendizaje/", "dashboard.html", "Mi aprendizaje", "dashboard")
    render("cuenta/", "account.html", "Cuenta y ajustes", "account")
    render("privacidad/", "privacy.html", "Privacidad", "privacy", search={"t": "Privacidad", "k": "Página", "x": "privacidad datos personales cuenta borrar exportar cookies"})

    # --- catálogo compacto del curso (lo usa el seguimiento del progreso)
    course = {
        "blocks": [{"n": b["num"], "t": b["title"], "u": b["url"]} for b in s.blocks],
        "modules": [{"n": m["id"], "b": m["block"]["num"], "t": m["title"], "u": m["url"], "min": m["minutes"], "e": m["exam"]["id"] if m["exam"] else None} for m in s.modules],
        "lessons": [{"id": l["id"], "c": l["code"], "t": l["title"], "u": l["url"], "m": l["module"]["id"], "min": l["minutes"]} for l in s.lessons if l["available"]],
        "exams": [{"id": e["id"], "t": e["title"], "u": e["url"]} for e in s.exams.values()],
        "terms": {g["id"]: g["term"] for g in s.glossary.values()},
        "sources": {x["id"]: x["title"] for x in s.sources.values()},
        "project": s.project,
        "dipMinimo": s.dip_minimo,
        "diplomas": [{k: d[k] for k in ("id", "nombre", "horas", "examenes", "lecciones", "proyecto")} for d in s.diplomas],
    }
    js = DIST / "assets" / "js"
    (js / "course.js").write_text("window.GEO_CURSO=" + json.dumps(course, ensure_ascii=False, separators=(",", ":")) + ";\n", encoding="utf-8")

    # --- API de cuentas (PHP): se publica junto a la web; sus credenciales nunca pasan por aquí
    shutil.copytree(ROOT / "server" / "api", DIST / "api")
    req = {"minimo": s.dip_minimo, "diplomas": {d["id"]: {"titulo": d["nombre"], "horas": d["horas"], "lecciones": d["lecciones"], "examenes": d["examenes"],
                                                           "proyecto": [x["id"] for x in s.project] if d["proyecto"] else []} for d in s.diplomas}}
    def solucion(q):   # con esto corrige el servidor: ids correctos, número de elementos en orden o null si es abierta
        if q["type"] == "open":
            return None
        return sorted(o["id"] for o in q["options"] if o.get("correct")) if q.get("options") else len(q.get("pairs") or q["items"])
    soluciones = {e["id"]: [solucion(q) for q in e["questions"]] for e in s.exams.values()}
    (DIST / "api" / "examenes.php").write_text("<?php\n// Generado por src/build.py a partir de src/quizzes/exams/\nreturn " + php(soluciones) + ";\n", encoding="utf-8")
    (DIST / "api" / "diplomas.php").write_text("<?php\n// Generado por src/build.py a partir de data/diplomas.json\nreturn " + php(req) + ";\n", encoding="utf-8")

    # --- índice de búsqueda (JS, para que funcione también abriendo los archivos en local)
    for p in s.pages:
        p.setdefault("x", "")
    idx = json.dumps(s.pages, ensure_ascii=False, separators=(",", ":"))
    (DIST / "assets" / "js" / "search-index.js").write_text("window.GEO_SEARCH_INDEX=" + idx + ";\n", encoding="utf-8")

    # robots.txt (permitir rastreo para que se vea el noindex)
    robots = "# GEOmez Academy\n# El rastreo se permite para que los buscadores puedan leer la etiqueta noindex.\nUser-agent: *\nAllow: /\n"
    (DIST / "robots.txt").write_text(robots, encoding="utf-8")
    if not s.site.get("noindex"):
        ht = DIST / ".htaccess"
        ht.write_text(re.sub(r"  # noindex:.*\n.*X-Robots-Tag.*\n", "", ht.read_text(encoding="utf-8")), encoding="utf-8")

    for w in WARNINGS:
        print("AVISO:", w)
    print(f"Construido: {len(s.pages)} entradas de búsqueda, {s.avail_count} lecciones disponibles, {len(WARNINGS)} avisos.")
    return 1 if WARNINGS and "--strict" in sys.argv else 0


def php(v) -> str:
    """Literal PHP de un valor JSON sencillo."""
    if isinstance(v, dict):
        return "[" + ", ".join(f"{php(k)} => {php(x)}" for k, x in v.items()) + "]"
    if isinstance(v, list):
        return "[" + ", ".join(php(x) for x in v) + "]"
    if v is None:
        return "null"
    return str(v) if isinstance(v, int) else "'" + str(v).replace("\\", "\\\\").replace("'", "\\'") + "'"


def load_diplomas(s) -> None:
    """Requisitos de cada diploma: lecciones, exámenes y, en el del curso, los entregables."""
    data = load_json("diplomas.json")
    s.dip_minimo = data["minimo"]
    s.diplomas = []
    for d in data["diplomas"]:
        b = next((b for b in s.blocks if b["num"] == d.get("bloque")), None)
        ls = [l for l in s.lessons if l["available"] and (b is None or l["block"] is b)]
        for e in d["examenes"]:
            if e not in s.exams:
                warn(f"Diploma {d['id']}: no existe el examen {e}")
            elif b and s.exams[e].get("kind") != "block" and not any(m["exam"] is s.exams[e] for m in b["modules"]):
                warn(f"Diploma {d['id']}: el examen {e} es de otro bloque")
        n = len(d["examenes"])
        s.diplomas.append({"id": d["id"], "nombre": d.get("titulo") or b["title"], "lecciones": [l["id"] for l in ls], "examenes": d["examenes"],
                           "horas": round((b["minutes"] if b else s.total_minutes) / 60), "proyecto": bool(d.get("proyecto")),
                           "prueba": "el examen final" if "final" in d["examenes"] else "la evaluación del bloque" if n == 1 else f"los {n} exámenes de sus módulos"})


def fm_required_sections() -> list[str]:
    return ["introduccion", "desarrollo-teorico", "explicacion-tecnica-avanzada", "diagramas-visualizaciones",
            "ejemplos", "aplicaciones-profesionales", "ejemplos-implementacion", "fragmentos-codigo", "comparativas",
            "errores-habituales", "mitos-afirmaciones-demostradas", "ejercicio-practico", "resumen"]


def load_quiz(qid: str, r: Renderer, s: Site) -> dict | None:
    p = SRC / "quizzes" / f"{qid}.json"
    if not p.exists():
        warn(f"Quiz inexistente: {qid}")
        return None
    return load_quiz_data(json.loads(p.read_text(encoding="utf-8")), r, s)


MIN_EXPLANATION_WORDS = 12


def check_question(quiz_id: str, item: dict) -> None:
    """Avisa de preguntas sin explicación suficiente o con la respuesta correcta delatada por su longitud."""
    if item["type"] == "open":
        return
    where = f"Pregunta {quiz_id}/{item['id']}"
    if len(item.get("explanation", "").split()) < MIN_EXPLANATION_WORDS:
        warn(f"{where}: explicación de menos de {MIN_EXPLANATION_WORDS} palabras")
    if item["type"] == "single":
        right = max(len(o["text"]) for o in item["options"] if o.get("correct"))
        wrong = max(len(o["text"]) for o in item["options"] if not o.get("correct"))
        if right > 1.25 * wrong + 6:
            warn(f"{where}: la opción correcta destaca por su longitud ({right} frente a {wrong} caracteres)")


def load_quiz_data(q: dict, r: Renderer, s: Site) -> dict:
    for item in q["questions"]:
        check_question(q["id"], item)
        for c in item.get("concepts", []):
            if c not in s.glossary:
                warn(f"Concepto sin glosario en pregunta {q['id']}/{item['id']}: {c}")
    lessons_by_code = {l["code"]: l for l in s.lessons}

    def h(t):
        return r.md(t)[0] if t else ""

    for item in q["questions"]:
        item["prompt"] = h(item["prompt"])
        for k in ("explanation", "model", "data"):
            if item.get(k):
                item[k] = h(item[k])
        for o in item.get("options", []):
            o["text"] = r.inline(o["text"])
            if o.get("why"):
                o["why"] = r.inline(o["why"])
        for pair in item.get("pairs", []):
            pair["left"] = r.inline(pair["left"])
            pair["right"] = r.inline(pair["right"])
        if item.get("items"):
            item["items"] = [r.inline(x) for x in item["items"]]
        if item.get("rubric"):
            item["rubric"] = [r.inline(x) for x in item["rubric"]]
        item["review"] = [{"term": s.glossary[c]["term"], "url": f"{r.root}glosario/#{c}"} for c in item.get("concepts", []) if c in s.glossary]
        item["lessonLinks"] = [{"title": f"{c} {lessons_by_code[c]['title']}", "url": r.root + lessons_by_code[c]["url"], "available": lessons_by_code[c]["available"]}
                               for c in item.get("lessons", []) if c in lessons_by_code]
    return q


if __name__ == "__main__":
    sys.exit(main())
