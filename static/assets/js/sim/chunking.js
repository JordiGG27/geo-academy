/* Simulador de chunking — GEOmez Academy (simulación educativa).
   Divide un documento ficticio en fragmentos con tres estrategias (tamaño fijo con solapamiento, por secciones,
   por frases agrupadas), opcionalmente antepone a cada fragmento el contexto del documento (idea inspirada en
   «Contextual Retrieval», Anthropic, 2024, aquí con un texto fijo en lugar de uno generado por un modelo) y
   ordena los fragmentos con BM25 (ir-core.js). Comprueba si el mejor fragmento contiene la respuesta completa.
   No guarda datos. */
(function () {
  "use strict";
  var mounts = document.querySelectorAll('.sim-mount[data-sim="chunking"]');
  if (!window.GeoIR) return;
  var G = window.GeoIR, esc = G.esc, fmt = G.fmt;

  var TITLE = "Guía técnica de la válvula de bola VB-316-CL25";
  var SECTIONS = [
    { h: "Descripción", x: "La VB-316-CL25 es una válvula de bola de paso total para líneas de producto en la industria alimentaria. Se fabrica en acero inoxidable AISI 316L con conexiones clamp DN25." },
    { h: "Limpieza CIP", x: "El modelo admite limpieza CIP con sosa al 2 % hasta 85 °C y con ácido nítrico al 1 % hasta 60 °C. Durante la limpieza, deja la bola en posición semiabierta para que la solución alcance la cavidad." },
    { h: "Mantenimiento", x: "Sustituye sus juntas de PTFE cada 2.000 ciclos de limpieza. Si la sosa supera los 80 °C, reduce el intervalo a la mitad. Usa siempre el kit de juntas original." },
    { h: "Garantía", x: "La garantía cubre defectos de fabricación durante 24 meses desde la entrega. No cubre el desgaste de las juntas." }
  ];
  var QUERIES = [
    { q: "cada cuánto se cambian las juntas de la VB-316-CL25",
      needles: ["Sustituye sus juntas de PTFE cada 2.000 ciclos de limpieza", "Si la sosa supera los 80 °C, reduce el intervalo a la mitad"] },
    { q: "temperatura máxima de la sosa en la limpieza CIP de la VB-316-CL25",
      needles: ["con sosa al 2 % hasta 85 °C"] },
    { q: "cuánto dura la garantía de la válvula VB-316-CL25",
      needles: ["durante 24 meses desde la entrega"] }
  ];

  function norm(s) { return G.stripAccents(s.toLowerCase()).replace(/\s+/g, " ").trim(); }
  function words(s) { return s.split(/\s+/).filter(Boolean); }

  /* Devuelve [{text, section, ctx}] */
  function chunk(strategy, size, overlap) {
    var out = [];
    if (strategy === "sections") {
      SECTIONS.forEach(function (s) { out.push({ text: s.h + ". " + s.x, section: s.h }); });
      return out;
    }
    if (strategy === "sentences") {
      SECTIONS.forEach(function (s) {
        var sents = s.x.split(/(?<=\.)\s+/).map(function (t) { return t.trim(); }).filter(Boolean);
        var cur = [], n = 0;
        sents.forEach(function (t) {
          var w = words(t).length;
          if (cur.length && n + w > size) { out.push({ text: cur.join(" "), section: s.h }); cur = []; n = 0; }
          cur.push(t); n += w;
        });
        if (cur.length) out.push({ text: cur.join(" "), section: s.h });
      });
      return out;
    }
    // tamaño fijo: todo el documento como una secuencia de palabras (los encabezados incluidos)
    var all = [], secOf = [];
    SECTIONS.forEach(function (s) {
      words(s.h + ". " + s.x).forEach(function (w) { all.push(w); secOf.push(s.h); });
    });
    var step = Math.max(1, size - overlap);
    for (var i = 0; i < all.length; i += step) {
      var piece = all.slice(i, i + size);
      var secs = secOf.slice(i, i + size).filter(function (x, j, a) { return a.indexOf(x) === j; });
      out.push({ text: piece.join(" "), section: secs.join(" + "), start: i, overlapWords: i > 0 ? Math.min(overlap, size) : 0 });
      if (i + size >= all.length) break;
    }
    return out;
  }
  function run(strategy, size, overlap, ctx, qi) {
    var chunks = chunk(strategy, size, overlap);
    chunks.forEach(function (c) { c.ctx = ctx ? "Documento: " + TITLE + ". Sección: " + c.section + "." : ""; });
    var ix = G.bm25Index(chunks.map(function (c) { return c.ctx + " " + c.text; }));
    var Q = QUERIES[qi];
    var scores = G.bm25Scores(ix, Q.q);
    var order = G.rank(scores);
    var top = chunks[order[0]];
    var found = Q.needles.filter(function (n) { return norm(top.text).indexOf(norm(n)) >= 0; }).length;
    var named = norm(top.ctx + " " + top.text).indexOf("vb-316-cl25") >= 0;
    // ¿Existe algún fragmento que contenga toda la respuesta?
    var anyFull = chunks.some(function (c) { return Q.needles.every(function (n) { return norm(c.text).indexOf(norm(n)) >= 0; }); });
    return { chunks: chunks, scores: scores, order: order, top: order[0], found: found, total: Q.needles.length, named: named, anyFull: anyFull, Q: Q };
  }
  window.GeoChunking = { chunk: chunk, run: run, SECTIONS: SECTIONS, QUERIES: QUERIES };
  if (!mounts.length) return;

  mounts.forEach(function (mount, mi) {
    var id = "ck-" + mi;
    mount.innerHTML =
      '<div class="sim" role="region" aria-labelledby="' + id + '-title">' +
      '<div class="sim-head"><svg class="icon" aria-hidden="true"><use href="#i-flask-conical"></use></svg><p class="sim-title" id="' + id + '-title">Simulador de chunking</p><span class="sim-badge">Simulación educativa</span></div>' +
      '<div class="sim-body">' +
      '<details class="reveal"><summary><svg class="icon" aria-hidden="true"><use href="#i-file-text"></use></svg><span>Documento original (ficticio)</span></summary><div class="ck-text"><p><strong>' + esc(TITLE) + "</strong></p>" +
      SECTIONS.map(function (s) { return "<p><strong>" + esc(s.h) + ".</strong> " + esc(s.x) + "</p>"; }).join("") + "</div></details>" +
      '<div class="sim-grid">' +
      '<div class="sim-field span-all"><label for="' + id + '-q">Consulta</label><select class="input" id="' + id + '-q">' +
      QUERIES.map(function (Q, i) { return '<option value="' + i + '">' + esc(Q.q) + "</option>"; }).join("") + "</select></div>" +
      '<div class="sim-field"><label for="' + id + '-s">Estrategia</label><select class="input" id="' + id + '-s"><option value="fixed">Tamaño fijo (palabras)</option><option value="sentences">Frases agrupadas dentro de cada sección</option><option value="sections">Una sección por fragmento</option></select></div>' +
      '<div class="sim-field"><label for="' + id + '-n">Tamaño máximo = <output>30</output> palabras</label><input type="range" id="' + id + '-n" min="10" max="80" step="5" value="30"><p class="hint">En sistemas reales se mide en tokens (cientos), no en palabras.</p></div>' +
      '<div class="sim-field"><label for="' + id + '-o">Solapamiento = <output>0</output> palabras</label><input type="range" id="' + id + '-o" min="0" max="20" step="1" value="0"><p class="hint">Solo en tamaño fijo: palabras que se repiten entre fragmentos consecutivos.</p></div>' +
      '<div class="sim-field"><span class="lbl">Contexto</span><label class="sim-check"><input type="checkbox" id="' + id + '-c"> Anteponer título y sección a cada fragmento</label></div>' +
      '</div>' +
      '<div class="sim-explain" aria-live="polite"></div>' +
      '<p class="sim-subtitle">Fragmentos generados, con su puntuación BM25</p>' +
      '<div class="sim-results"></div>' +
      '</div></div>';

    var $ = function (s) { return mount.querySelector(s); };
    var qs = $("#" + id + "-q"), ss = $("#" + id + "-s"), ns = $("#" + id + "-n"), os = $("#" + id + "-o"), cs = $("#" + id + "-c");
    var results = $(".sim-results"), explain = $(".sim-explain");

    function compute() {
      var size = +ns.value, ov = Math.min(+os.value, size - 1), strat = ss.value;
      ns.previousElementSibling.querySelector("output").textContent = size;
      os.previousElementSibling.querySelector("output").textContent = ov;
      ns.disabled = strat === "sections"; os.disabled = strat !== "fixed";
      var r = run(strat, size, ov, cs.checked, +qs.value);
      results.innerHTML = r.chunks.map(function (c, i) {
        var pos = r.order.indexOf(i) + 1;
        var txt = esc(c.text);
        if (c.overlapWords) {
          var w = c.text.split(" "), head = w.slice(0, c.overlapWords).join(" "), rest = w.slice(c.overlapWords).join(" ");
          txt = '<span class="ck-ov" title="Texto repetido del fragmento anterior">' + esc(head) + "</span> " + esc(rest);
        }
        return '<div class="ck-chunk' + (i === r.top ? " is-top" : "") + '"><span class="ck-chunk-head"><span>Fragmento ' + (i + 1) + "</span><span>" + c.text.split(" ").length + " palabras</span><span>BM25 " + fmt(r.scores[i], 2) + "</span><span>posición " + pos + "</span></span>" +
          (c.ctx ? '<span class="ck-ctx">' + esc(c.ctx) + "</span>" : "") + txt + "</div>";
      }).join("");
      var verdict = r.found === r.total ? '<strong class="ir-rel">respuesta completa</strong>' : r.found ? '<strong class="rag-warn">respuesta incompleta (' + r.found + " de " + r.total + " partes)</strong>" : '<strong class="rag-warn">no contiene la respuesta</strong>';
      explain.innerHTML = "<p>Fragmentos: <strong>" + r.chunks.length + "</strong>. El mejor puntuado es el <strong>fragmento " + (r.top + 1) + "</strong>: " + verdict +
        ". ¿Nombra el producto (VB-316-CL25)? <strong>" + (r.named ? "sí" : "no") + "</strong>." +
        (r.anyFull ? "" : " Con esta configuración <strong>ningún fragmento</strong> contiene la respuesta entera: el corte la ha partido.") + "</p>";
    }
    [qs, ss, ns, os, cs].forEach(function (c) { c.addEventListener("input", compute); c.addEventListener("change", compute); });
    compute();
  });
})();
