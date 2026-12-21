"""Genera los diagramas SVG de la lección 3.2 (solo desarrollo)."""
from pathlib import Path
OUT = Path(__file__).resolve().parent.parent / "content" / "diagrams"

# ---- curva de saturación
W, H, L, R, T, B = 720, 380, 70, 30, 30, 60
def x(tf): return L + tf / 20 * (W - L - R)
def y(v): return H - B - v / 3.2 * (H - T - B)
curves = [(0.5, "dg-c1", "k1 = 0,5"), (1.2, "dg-c2", "k1 = 1,2 (por defecto)"), (2.0, "dg-c3", "k1 = 2,0")]
parts = [f'<svg viewBox="0 0 {W} {H}" role="img" aria-labelledby="sat-t sat-d" xmlns="http://www.w3.org/2000/svg">',
         '<title id="sat-t">Saturación de la frecuencia de término en BM25</title>',
         '<desc id="sat-d">Gráfico de la contribución tf·(k1+1)/(tf+k1) frente a la frecuencia de término, de 0 a 20 apariciones, para k1 = 0,5, 1,2 y 2,0, con longitud de documento igual a la media. Las tres curvas crecen rápido al principio y se aplanan: cada aparición adicional aporta menos. La línea discontinua muestra un crecimiento lineal, como el de un TF-IDF sin saturación, que no se aplana.</desc>']
for v in [0, 1, 2, 3]:
    parts.append(f'<line class="dg-grid" x1="{L}" y1="{y(v):.1f}" x2="{W-R}" y2="{y(v):.1f}"/><text class="dg-axis" x="{L-10}" y="{y(v)+5:.1f}" text-anchor="end">{v}</text>')
for t in [0, 5, 10, 15, 20]:
    parts.append(f'<text class="dg-axis" x="{x(t):.1f}" y="{H-B+22}" text-anchor="middle">{t}</text>')
parts.append(f'<line class="dg-axisline" x1="{L}" y1="{H-B}" x2="{W-R}" y2="{H-B}"/><line class="dg-axisline" x1="{L}" y1="{T}" x2="{L}" y2="{H-B}"/>')
parts.append(f'<text class="dg-label" x="{(L+W-R)/2}" y="{H-12}" text-anchor="middle">Frecuencia del término en el documento (tf)</text>')
parts.append(f'<text class="dg-label" transform="translate(18 {(T+H-B)/2}) rotate(-90)" text-anchor="middle">Contribución (sin IDF)</text>')
lin = " ".join(f"{x(t):.1f},{y(min(t*0.16,3.2)):.1f}" for t in [0, 20])
parts.append(f'<polyline class="dg-lin" points="{lin}"/><text class="dg-small" x="{x(13.6):.1f}" y="{y(1.74):.1f}">lineal (sin saturación)</text>')
for k1, cls, lab in curves:
    pts = " ".join(f"{x(t/4):.1f},{y((t/4)*(k1+1)/((t/4)+k1)):.1f}" for t in range(0, 81))
    parts.append(f'<polyline class="dg-curve {cls}" points="{pts}"/>')
    vy = y(20 * (k1 + 1) / (20 + k1))
    parts.append(f'<text class="dg-small {cls}-t" x="{x(20)-4:.1f}" y="{vy-8:.1f}" text-anchor="end">{lab}</text>')
parts.append("</svg>")
(OUT / "bm25-saturacion.svg").write_text("\n".join(parts) + '\n', encoding="utf-8")

# ---- pipeline
boxes = [("Consulta", "«certificación EN 1090»"), ("Análisis", "minúsculas, tokens, stemming"), ("Índice invertido", "documentos con cada término"),
         ("Puntuación", "IDF × TF saturada ÷ longitud"), ("Ranking", "documentos ordenados")]
W2, H2 = 780, 200
bw, gap = 128, 30
s = [f'<svg viewBox="0 0 {W2} {H2}" role="img" aria-labelledby="pipe-t pipe-d" xmlns="http://www.w3.org/2000/svg">',
     '<title id="pipe-t">Flujo de una búsqueda léxica con BM25</title>',
     '<desc id="pipe-d">Cinco pasos en secuencia: la consulta se analiza (minúsculas, división en términos, stemming), se buscan en el índice invertido los documentos que contienen cada término, se calcula la puntuación BM25 combinando IDF, frecuencia saturada y longitud del documento, y se obtiene un ranking de documentos.</desc>',
     '<defs><marker id="arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="dg-arrowhead"/></marker></defs>']
for i, (a, b) in enumerate(boxes):
    bx = 10 + i * (bw + gap)
    s.append(f'<rect class="dg-box{" dg-box-hl" if i == 3 else ""}" x="{bx}" y="50" width="{bw}" height="96" rx="10"/>')
    s.append(f'<text class="dg-step" x="{bx+bw/2}" y="76" text-anchor="middle">{i+1}</text>')
    s.append(f'<text class="dg-title" x="{bx+bw/2}" y="100" text-anchor="middle">{a}</text>')
    words = b.split(" "); l1, l2 = [], []
    for w in words:
        (l1 if len(" ".join(l1 + [w])) <= 18 and not l2 else l2).append(w)
    s.append(f'<text class="dg-small" x="{bx+bw/2}" y="120" text-anchor="middle">{" ".join(l1)}</text>')
    if l2: s.append(f'<text class="dg-small" x="{bx+bw/2}" y="136" text-anchor="middle">{" ".join(l2)}</text>')
    if i < len(boxes) - 1:
        s.append(f'<line class="dg-arrow" x1="{bx+bw+2}" y1="98" x2="{bx+bw+gap-3}" y2="98" marker-end="url(#arr)"/>')
s.append(f'<text class="dg-small" x="{10+3*(bw+gap)+bw/2}" y="172" text-anchor="middle">Lo explica esta lección</text>')
s.append(f'<text class="dg-small" x="{10+1*(bw+gap)+bw/2}" y="30" text-anchor="middle">Simplificado en el simulador</text>')
s.append("</svg>")
(OUT / "bm25-pipeline.svg").write_text("\n".join(s) + "\n", encoding="utf-8")
print("ok")
