/* Simulador de reranking en dos fases — GEOmez Academy (simulación educativa).
   Fase 1: búsqueda híbrida real (BM25 + coseno + RRF con k = 60) sobre el corpus ficticio de ir-core.js.
   Fase 2: un «cross-encoder» simulado. Las puntuaciones de relevancia consulta-documento están asignadas a mano
   por el autor para imitar lo que hace un modelo que lee consulta y pasaje juntos (Nogueira y Cho, 2019);
   no las calcula ningún modelo. Se pueden combinar con una señal de frescura y con un límite por dominio.
   Fecha de referencia para la frescura: 2026-12-21. No guarda datos. */
(function () {
  "use strict";
  var mounts = document.querySelectorAll('.sim-mount[data-sim="reranking"]');
  if (!window.GeoIR) return;
  var G = window.GeoIR, esc = G.esc, fmt = G.fmt, C = G.CORPUS, N = C.length;
  var IX = G.bm25Index(C.map(function (d) { return d.t + ". " + d.x; }));
  var REF = Date.UTC(2026, 11, 21);

  // Puntuaciones simuladas del cross-encoder (0–1), por consulta y documento D1…D9.
  var CE = {
    q2: [0.80, 0.95, 0.35, 0.05, 0.30, 0.45, 0.25, 0.01, 0.20],
    q4: [0.35, 0.10, 0.10, 0.05, 0.97, 0.02, 0.05, 0.01, 0.05],
    q5: [0.55, 0.10, 0.30, 0.10, 0.05, 0.02, 0.91, 0.01, 0.93]
  };
  var QS = G.QUERIES.filter(function (q) { return CE[q.id]; });

  function ageYears(d) { var p = d.split("-"); return (REF - Date.UTC(+p[0], +p[1] - 1, +p[2])) / (365.25 * 864e5); }
  function freshness(d) { return Math.max(0, 1 - ageYears(d) / 4); } // lineal: 1 hoy, 0 a los 4 años

  function run(qid, n, wf, perSite, k) {
    var Q = G.QUERIES.filter(function (q) { return q.id === qid; })[0];
    var lex = G.bm25Scores(IX, Q.q), den = C.map(function (d) { return G.cosine(Q.v, d.v); });
    var first = G.results(G.rrf([G.results(lex, 9), G.results(den, 9, -1)], 60, N), n);
    var rows = first.map(function (i, pos) {
      var ce = CE[qid][i], fr = freshness(C[i].date);
      return { i: i, pos1: pos + 1, ce: ce, fr: fr, score: (1 - wf) * ce + wf * fr };
    });
    var sorted = rows.slice().sort(function (a, b) { return b.score - a.score || a.pos1 - b.pos1; });
    var seen = {}, final = [];
    sorted.forEach(function (r) {
      var site = C[r.i].site;
      if (perSite && seen[site]) { r.dropped = true; return; }
      seen[site] = 1; final.push(r);
    });
    final.forEach(function (r, j) { r.pos2 = j + 1; });
    var ctx = final.slice(0, k).map(function (r) { return r.i; });
    return { Q: Q, first: first, rows: rows, sorted: sorted, final: final, ctx: ctx,
      ndcg1: G.ndcgAt(first, Q.rel, 3), ndcg2: G.ndcgAt(final.map(function (r) { return r.i; }), Q.rel, 3) };
  }
  window.GeoRerank = { run: run, CE: CE, freshness: freshness };
  if (!mounts.length) return;

  mounts.forEach(function (mount, mi) {
    var id = "rr-" + mi;
    mount.innerHTML =
      '<div class="sim" role="region" aria-labelledby="' + id + '-title">' +
      '<div class="sim-head"><svg class="icon" aria-hidden="true"><use href="#i-flask-conical"></use></svg><p class="sim-title" id="' + id + '-title">Simulador de reranking en dos fases</p><span class="sim-badge">Simulación educativa</span></div>' +
      '<div class="sim-body">' +
      '<div class="sim-grid">' +
      '<div class="sim-field span-all"><label for="' + id + '-q">Consulta</label><select class="input" id="' + id + '-q">' +
      QS.map(function (q) { return '<option value="' + q.id + '"' + (q.id === "q5" ? " selected" : "") + ">" + esc(q.q) + "</option>"; }).join("") + "</select></div>" +
      '<div class="sim-field"><label for="' + id + '-n">Candidatos de la primera fase = <output>6</output></label><input type="range" id="' + id + '-n" min="2" max="9" step="1" value="6"><p class="hint">El reranker solo puede reordenar lo que la primera fase le entrega.</p></div>' +
      '<div class="sim-field"><label for="' + id + '-f">Peso de la frescura = <output>0,00</output></label><input type="range" id="' + id + '-f" min="0" max="0.6" step="0.05" value="0"><p class="hint">Puntuación final = (1 − w)·relevancia + w·frescura.</p></div>' +
      '<div class="sim-field"><label for="' + id + '-k">Pasajes que entran en el contexto = <output>3</output></label><input type="range" id="' + id + '-k" min="1" max="5" step="1" value="3"></div>' +
      '<div class="sim-field"><span class="lbl">Diversidad</span><label class="sim-check"><input type="checkbox" id="' + id + '-d"> Máximo un pasaje por dominio</label></div>' +
      '</div>' +
      '<div class="sim-results" aria-live="polite"></div>' +
      '<div class="sim-explain"></div>' +
      '</div></div>';

    var $ = function (s) { return mount.querySelector(s); };
    var qs = $("#" + id + "-q"), ns = $("#" + id + "-n"), fs = $("#" + id + "-f"), ks = $("#" + id + "-k"), ds = $("#" + id + "-d");
    var results = $(".sim-results"), explain = $(".sim-explain");

    function compute() {
      var n = +ns.value, wf = +fs.value, k = +ks.value;
      ns.previousElementSibling.querySelector("output").textContent = n;
      fs.previousElementSibling.querySelector("output").textContent = fmt(wf, 2);
      ks.previousElementSibling.querySelector("output").textContent = k;
      var r = run(qs.value, n, wf, ds.checked, k);
      var c1 = '<div class="ir-col"><p class="ir-col-title">Fase 1: híbrida (RRF)</p><ol class="ir-list">' + r.first.map(function (i) {
        return "<li>" + C[i].id + ". " + esc(C[i].t) + '<span class="ir-rel' + (r.Q.rel[i] ? "" : " is-zero") + '">rel ' + (r.Q.rel[i] || 0) + "</span></li>";
      }).join("") + '</ol><p class="ir-col-meta">nDCG@3 = ' + fmt(r.ndcg1, 3) + "</p></div>";
      var c2 = '<div class="ir-col is-main"><p class="ir-col-title">Fase 2: reranking</p><ol class="ir-list">' + r.final.map(function (x) {
        var mv = x.pos1 - x.pos2, arrow = mv > 0 ? "↑" + mv : mv < 0 ? "↓" + (-mv) : "=";
        return "<li>" + C[x.i].id + ". " + esc(C[x.i].t) + ' <span class="ir-score">(relev. ' + fmt(x.ce, 2) + " · fresc. " + fmt(x.fr, 2) + " · final " + fmt(x.score, 3) + " · " + arrow + ")</span>" +
          '<span class="ir-rel' + (r.Q.rel[x.i] ? "" : " is-zero") + '">rel ' + (r.Q.rel[x.i] || 0) + "</span>" + (r.ctx.indexOf(x.i) >= 0 ? ' <strong>→ contexto</strong>' : "") + "</li>";
      }).join("") + '</ol><p class="ir-col-meta">nDCG@3 = ' + fmt(r.ndcg2, 3) + "</p></div>";
      var dropped = r.sorted.filter(function (x) { return x.dropped; });
      var c3 = dropped.length ? '<div class="ir-col"><p class="ir-col-title">Descartados por diversidad</p><ul class="ir-list">' + dropped.map(function (x) { return "<li>" + C[x.i].id + " (" + esc(C[x.i].site) + ")</li>"; }).join("") + "</ul></div>" : "";
      results.innerHTML = '<div class="ir-cols">' + c1 + c2 + c3 + "</div>";
      var first = r.final[0] ? C[r.final[0].i] : null;
      explain.innerHTML = first ? "<p>El primer pasaje tras el reranking es <strong>" + first.id + " (" + esc(first.t) + ", " + first.date + ")</strong>. " +
        (qs.value === "q5" ? (r.final[0].i === 8 ? "Es la tarifa de 2023: el reranker mide cuánto responde el texto a la consulta, no si está vigente, y la tarifa antigua responde igual de bien. Sube el peso de la frescura." : "La tarifa vigente queda primera. Activa la diversidad por dominio: la tarifa antigua desaparece porque comparte dominio con la nueva.") :
          "Compara las posiciones: el reranker no busca nada nuevo, solo reordena los candidatos de la primera fase.") + "</p>" : "";
    }
    [qs, ns, fs, ks, ds].forEach(function (c) { c.addEventListener("input", compute); c.addEventListener("change", compute); });
    compute();
  });
})();
