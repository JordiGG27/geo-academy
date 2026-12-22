/* Simulador de pipeline RAG — GEOmez Academy (simulación educativa).
   Recuperación híbrida real (BM25 + coseno + RRF) sobre el corpus ficticio de ir-core.js, reranking opcional
   (puntuaciones simuladas de reranking.js, aquí replicadas, con frescura 0,2), ensamblado del contexto con un
   presupuesto de tokens (estimación: 1 token ≈ 4 caracteres, aproximación de OpenAI para inglés; en español suele
   haber más tokens) y una respuesta generada por plantillas a partir de las frases «claim» de los pasajes
   relevantes. Ningún modelo de lenguaje interviene. No guarda datos. */
(function () {
  "use strict";
  var mounts = document.querySelectorAll('.sim-mount[data-sim="rag"]');
  if (!window.GeoIR) return;
  var G = window.GeoIR, esc = G.esc, fmt = G.fmt, C = G.CORPUS, N = C.length;
  var IX = G.bm25Index(C.map(function (d) { return d.t + ". " + d.x; }));
  var REF = Date.UTC(2026, 11, 21);
  var CE = {
    q2: [0.80, 0.95, 0.35, 0.05, 0.30, 0.45, 0.25, 0.01, 0.20],
    q4: [0.35, 0.10, 0.10, 0.05, 0.97, 0.02, 0.05, 0.01, 0.05],
    q5: [0.55, 0.10, 0.30, 0.10, 0.05, 0.02, 0.91, 0.01, 0.93]
  };
  var SYSTEM = "Responde a la pregunta del usuario usando solo los pasajes numerados. Cita cada afirmación con [n]. Si los pasajes no bastan, dilo.";
  function tokens(s) { return Math.ceil(s.length / 4); }
  function fresh(d) { var p = d.split("-"); return Math.max(0, 1 - (REF - Date.UTC(+p[0], +p[1] - 1, +p[2])) / (365.25 * 864e5) / 4); }

  function run(qid, n, rerank, budget, strict) {
    var Q = G.QUERIES.filter(function (q) { return q.id === qid; })[0];
    var lex = G.bm25Scores(IX, Q.q), den = C.map(function (d) { return G.cosine(Q.v, d.v); });
    var cand = G.results(G.rrf([G.results(lex, 9), G.results(den, 9, -1)], 60, N), n);
    var ordered = cand.slice();
    if (rerank) {
      var sc = {}; cand.forEach(function (i) { sc[i] = 0.8 * CE[qid][i] + 0.2 * fresh(C[i].date); });
      ordered.sort(function (a, b) { return sc[b] - sc[a]; });
    }
    var used = tokens(SYSTEM) + tokens(Q.q), ctx = [], skipped = [];
    ordered.forEach(function (i) {
      var t = tokens(C[i].t + ". " + C[i].x) + 6; // + cabecera del pasaje ([n], URL)
      if (used + t <= budget) { ctx.push({ i: i, tok: t }); used += t; } else skipped.push({ i: i, tok: t });
    });
    // Generación por plantillas: se usan los pasajes con relevancia ≥ 1 para la consulta.
    var useful = ctx.map(function (c, j) { return { i: c.i, n: j + 1 }; }).filter(function (c) { return (Q.rel[c.i] || 0) >= 1; });
    var sentences = [], conflict = false;
    var p7 = useful.filter(function (c) { return c.i === 6; })[0], p9 = useful.filter(function (c) { return c.i === 8; })[0];
    if (p7 && p9) {
      conflict = true;
      sentences.push({ s: "Las fuentes dan dos precios distintos: desde 48 € en la tarifa de 2026 [" + p7.n + "] y desde 39 € en la de 2023 [" + p9.n + "]; la más reciente es la de 2026.", cites: [p7.n, p9.n] });
    }
    useful.forEach(function (c) {
      if (conflict && (c.i === 6 || c.i === 8)) return;
      sentences.push({ s: C[c.i].claim + " [" + c.n + "]", cites: [c.n] });
    });
    var mainOk = useful.some(function (c) { return Q.rel[c.i] >= 3; });
    var answer;
    if (!sentences.length) {
      answer = strict ? [{ s: "Los pasajes recuperados no contienen información suficiente para responder.", cites: [] }]
        : [{ s: "(El modelo respondería con su conocimiento paramétrico, sin ninguna cita: la respuesta no se puede verificar y puede contener una alucinación).", cites: [] }];
    } else answer = sentences;
    return { Q: Q, cand: cand, ordered: ordered, ctx: ctx, skipped: skipped, used: used, sys: tokens(SYSTEM), qt: tokens(Q.q),
      answer: answer, conflict: conflict, mainOk: mainOk, cited: useful.map(function (c) { return c.i; }) };
  }
  window.GeoRAG = { run: run, tokens: tokens };
  if (!mounts.length) return;

  mounts.forEach(function (mount, mi) {
    var id = "rag-" + mi;
    var QS = G.QUERIES.filter(function (q) { return CE[q.id]; });
    mount.innerHTML =
      '<div class="sim" role="region" aria-labelledby="' + id + '-title">' +
      '<div class="sim-head"><svg class="icon" aria-hidden="true"><use href="#i-flask-conical"></use></svg><p class="sim-title" id="' + id + '-title">Simulador de pipeline RAG: de la consulta a la respuesta citada</p><span class="sim-badge">Simulación educativa</span></div>' +
      '<div class="sim-body">' +
      '<div class="sim-grid">' +
      '<div class="sim-field span-all"><label for="' + id + '-q">Pregunta</label><select class="input" id="' + id + '-q">' +
      QS.map(function (q) { return '<option value="' + q.id + '"' + (q.id === "q5" ? " selected" : "") + ">" + esc(q.q) + "</option>"; }).join("") + "</select></div>" +
      '<div class="sim-field"><label for="' + id + '-n">Candidatos recuperados = <output>5</output></label><input type="range" id="' + id + '-n" min="1" max="9" step="1" value="5"></div>' +
      '<div class="sim-field"><label for="' + id + '-b">Presupuesto de contexto = <output>300</output> tokens</label><input type="range" id="' + id + '-b" min="100" max="600" step="10" value="300"><p class="hint">Incluye instrucciones, pregunta y pasajes. Los modelos reales admiten muchos más.</p></div>' +
      '<div class="sim-field"><span class="lbl">Opciones</span><label class="sim-check"><input type="checkbox" id="' + id + '-r"> Reranking con frescura</label><label class="sim-check"><input type="checkbox" id="' + id + '-s" checked> Responder solo con el contexto</label></div>' +
      '</div>' +
      '<div class="sim-results" aria-live="polite"></div>' +
      '</div></div>';

    var $ = function (s) { return mount.querySelector(s); };
    var qs = $("#" + id + "-q"), ns = $("#" + id + "-n"), bs = $("#" + id + "-b"), rs = $("#" + id + "-r"), ss = $("#" + id + "-s");
    var results = $(".sim-results");

    function compute() {
      var n = +ns.value, b = +bs.value;
      ns.previousElementSibling.querySelector("output").textContent = n;
      bs.previousElementSibling.querySelector("output").textContent = b;
      var r = run(qs.value, n, rs.checked, b, ss.checked);
      function rel(i) { var g = r.Q.rel[i] || 0; return '<span class="ir-rel' + (g ? "" : " is-zero") + '">rel ' + g + "</span>"; }
      var meter = '<div class="ctx-meter" aria-hidden="true"><span class="is-sys" data-w="' + (r.sys / b * 100).toFixed(1) + '"></span><span class="is-q" data-w="' + (r.qt / b * 100).toFixed(1) + '"></span>' +
        r.ctx.map(function (c) { return '<span data-w="' + (c.tok / b * 100).toFixed(1) + '"></span>'; }).join("") + "</div>";
      results.innerHTML = '<ol class="rag-steps">' +
        '<li class="rag-step"><p class="rag-step-title">1. Recuperación híbrida (BM25 + densa, RRF)</p><ol class="ir-list">' + r.cand.map(function (i) { return "<li>" + C[i].id + ". " + esc(C[i].t) + rel(i) + "</li>"; }).join("") + "</ol></li>" +
        '<li class="rag-step"><p class="rag-step-title">2. ' + (rs.checked ? "Reranking (relevancia simulada + frescura)" : "Sin reranking: se mantiene el orden de la fase 1") + '</p><p class="small">Orden: ' + r.ordered.map(function (i) { return C[i].id; }).join(" → ") + "</p></li>" +
        '<li class="rag-step"><p class="rag-step-title">3. Ensamblado del contexto: ' + r.used + " de " + b + " tokens</p>" + meter +
        '<p class="small">Instrucciones (' + r.sys + " tokens) · pregunta (" + r.qt + " tokens) · pasajes: " + (r.ctx.length ? r.ctx.map(function (c, j) { return "[" + (j + 1) + "] " + C[c.i].id + " (" + c.tok + ")"; }).join(", ") : "ninguno") +
        (r.skipped.length ? '. <span class="rag-warn">No caben: ' + r.skipped.map(function (c) { return C[c.i].id; }).join(", ") + "</span>" : "") + "</p></li>" +
        '<li class="rag-step"><p class="rag-step-title">4. Respuesta generada (plantillas, no un modelo)</p><div class="rag-answer">' +
        r.answer.map(function (a) { return "<p>" + esc(a.s).replace(/\[(\d+)\]/g, '<span class="rag-cite">[$1]</span>') + "</p>"; }).join("") + "</div>" +
        (r.ctx.length ? '<p class="small">Fuentes del contexto: ' + r.ctx.map(function (c, j) { return "[" + (j + 1) + "] " + esc(C[c.i].site) + (r.cited.indexOf(c.i) >= 0 ? " (citada)" : " (recuperada, no citada)"); }).join(" · ") + "</p>" : "") + "</li></ol>" +
        '<div class="sim-explain"><p>' + (r.mainOk ? "El pasaje más relevante (rel 3) llegó al contexto y se cita." : '<span class="rag-warn">El pasaje más relevante (rel 3) no llegó al contexto.</span> Prueba a subir el presupuesto, el número de candidatos o a activar el reranking.') +
        (r.conflict ? " Hay dos fuentes en conflicto en el contexto: el modelo tiene que resolverlo (aquí, la plantilla prioriza la fecha)." : "") + "</p></div>";
      G.bars(results);
      results.querySelectorAll(".ctx-meter span[data-w]").forEach(function (s) { s.style.width = s.getAttribute("data-w") + "%"; });
    }
    [qs, ns, bs, rs, ss].forEach(function (c) { c.addEventListener("input", compute); c.addEventListener("change", compute); });
    compute();
  });
})();
