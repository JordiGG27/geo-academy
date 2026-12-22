/* Simulador de búsqueda léxica, densa e híbrida — GEOmez Academy (simulación educativa).
   Léxica: BM25 real (k1 = 1,2; b = 0,75) sobre el corpus ficticio de ir-core.js.
   Densa: similitud coseno entre vectores de 7 dimensiones hechos a mano (simplificación: un embedding real
   tiene cientos o miles de dimensiones sin significado individual).
   Fusión: Reciprocal Rank Fusion (Cormack et al., 2009) o combinación lineal de puntuaciones normalizadas.
   Métricas: nDCG@3 y recall@3 frente a juicios de relevancia del autor. No guarda datos. */
(function () {
  "use strict";
  var mounts = document.querySelectorAll('.sim-mount[data-sim="recuperacion"]');
  if (!window.GeoIR) return;
  var G = window.GeoIR, esc = G.esc, fmt = G.fmt, C = G.CORPUS, N = C.length;
  var IX = G.bm25Index(C.map(function (d) { return d.t + ". " + d.x; }));

  function run(qi, method, k, alpha, depth) {
    var Q = G.QUERIES[qi];
    var lex = G.bm25Scores(IX, Q.q), den = C.map(function (d) { return G.cosine(Q.v, d.v); });
    var rl = G.results(lex, depth), rd = G.results(den, depth, -1);
    var fused, rf;
    if (method === "rrf") { fused = G.rrf([rl, rd], k, N); rf = G.results(fused, depth); }
    else {
      // combinación lineal sobre los candidatos que devuelve alguno de los dos sistemas
      var cand = {}; rl.concat(rd).forEach(function (i) { cand[i] = 1; });
      var lin = G.linear(lex, den, alpha);
      fused = lin.map(function (x, i) { return cand[i] ? x : -1; });
      rf = G.results(fused, depth, -0.5);
    }
    function m(r) { return { ndcg: G.ndcgAt(r, Q.rel, 3), rec: G.recallAt(r, Q.rel, 3) }; }
    return { Q: Q, lex: lex, den: den, fused: fused, rl: rl, rd: rd, rf: rf, ml: m(rl), md: m(rd), mf: m(rf) };
  }
  window.GeoHybrid = { run: run };
  if (!mounts.length) return;

  mounts.forEach(function (mount, mi) {
    var id = "hyb-" + mi;
    mount.innerHTML =
      '<div class="sim" role="region" aria-labelledby="' + id + '-title">' +
      '<div class="sim-head"><svg class="icon" aria-hidden="true"><use href="#i-flask-conical"></use></svg><p class="sim-title" id="' + id + '-title">Simulador de búsqueda híbrida: BM25 + densa + fusión</p><span class="sim-badge">Simulación educativa</span></div>' +
      '<div class="sim-body">' +
      '<p class="small">Corpus: 9 pasajes ficticios sobre válvulas industriales (dominios <code>.example</code>). Los vectores densos están hechos a mano para que puedas razonar sobre ellos.</p>' +
      '<div class="sim-grid">' +
      '<div class="sim-field span-all"><label for="' + id + '-q">Consulta de ejemplo</label><select class="input" id="' + id + '-q">' +
      G.QUERIES.map(function (Q, i) { return '<option value="' + i + '">' + esc(Q.q) + "</option>"; }).join("") + "</select></div>" +
      '<div class="sim-field"><label for="' + id + '-m">Método de fusión</label><select class="input" id="' + id + '-m"><option value="rrf">Reciprocal Rank Fusion (RRF)</option><option value="lin">Combinación lineal de puntuaciones</option></select></div>' +
      '<div class="sim-field"><label for="' + id + '-k">k de RRF = <output>60</output></label><input type="range" id="' + id + '-k" min="1" max="100" step="1" value="60"><p class="hint">Cormack et al. usaron k = 60. Con k pequeño pesan mucho las primeras posiciones.</p></div>' +
      '<div class="sim-field"><label for="' + id + '-a">Peso denso (α) = <output>0,50</output></label><input type="range" id="' + id + '-a" min="0" max="1" step="0.05" value="0.5"><p class="hint">Solo en combinación lineal: α·denso + (1 − α)·BM25, ambos normalizados de 0 a 1.</p></div>' +
      '<div class="sim-field"><label for="' + id + '-d">Resultados por sistema = <output>5</output></label><input type="range" id="' + id + '-d" min="3" max="9" step="1" value="5"><p class="hint">Profundidad de cada lista antes de fusionar.</p></div>' +
      '</div>' +
      '<div class="sim-results" aria-live="polite"></div>' +
      '<div class="sim-explain"></div>' +
      '</div></div>';

    var $ = function (s) { return mount.querySelector(s); };
    var qs = $("#" + id + "-q"), ms = $("#" + id + "-m"), ks = $("#" + id + "-k"), as = $("#" + id + "-a"), ds = $("#" + id + "-d");
    var results = $(".sim-results"), explain = $(".sim-explain");

    function col(title, list, scores, dec, metr, rel, main) {
      var items = list.length ? '<ol class="ir-list">' + list.map(function (i) {
        var g = rel[i] || 0;
        return "<li>" + C[i].id + ". " + esc(C[i].t) + ' <span class="ir-score">(' + fmt(scores[i], dec) + ")</span>" +
          '<span class="ir-rel' + (g ? "" : " is-zero") + '" title="Relevancia asignada (0–3)">rel ' + g + "</span></li>";
      }).join("") + "</ol>" : '<p class="ir-empty">Ningún documento comparte términos con la consulta.</p>';
      return '<div class="ir-col' + (main ? " is-main" : "") + '"><p class="ir-col-title">' + title + "</p>" + items +
        '<p class="ir-col-meta">nDCG@3 = ' + fmt(metr.ndcg, 3) + " · recall@3 = " + fmt(metr.rec * 100, 0) + " %</p></div>";
    }
    function compute() {
      var k = +ks.value, a = +as.value, d = +ds.value, method = ms.value;
      ks.previousElementSibling.querySelector("output").textContent = k;
      as.previousElementSibling.querySelector("output").textContent = fmt(a, 2);
      ds.previousElementSibling.querySelector("output").textContent = d;
      ks.disabled = method !== "rrf"; as.disabled = method === "rrf";
      var r = run(+qs.value, method, k, a, d);
      results.innerHTML = '<div class="ir-cols">' +
        col("Léxica (BM25)", r.rl, r.lex, 2, r.ml, r.Q.rel) +
        col("Densa (coseno)", r.rd, r.den, 3, r.md, r.Q.rel) +
        col(method === "rrf" ? "Híbrida (RRF, k = " + k + ")" : "Híbrida (lineal, α = " + fmt(a, 2) + ")", r.rf, r.fused, method === "rrf" ? 4 : 3, r.mf, r.Q.rel, true) + "</div>";
      var best = Math.max(r.ml.ndcg, r.md.ndcg);
      var verdict = r.mf.ndcg >= best - 1e-9 ? "La fusión iguala o mejora al mejor sistema individual en esta consulta." :
        "La fusión queda por debajo del mejor sistema individual: una lista de mala calidad también aporta votos.";
      explain.innerHTML = '<p><strong>Qué observar:</strong> ' + esc(r.Q.note) + "</p><p>" + verdict + ' Recuerda que esto es una sola consulta: un equipo de búsqueda evalúa la fusión sobre cientos o miles de consultas con juicios de relevancia.</p>';
    }
    [qs, ms, ks, as, ds].forEach(function (c) { c.addEventListener("input", compute); c.addEventListener("change", compute); });
    compute();
  });
})();
