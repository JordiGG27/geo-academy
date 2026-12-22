/* Simulador de transformación de consultas — GEOmez Academy (simulación educativa).
   Las transformaciones (reescritura, descomposición, fan-out y documento hipotético tipo HyDE) están escritas a
   mano por el autor: en un sistema real las genera un modelo de lenguaje y no son públicas. Cada consulta
   resultante se ejecuta con BM25 real sobre el corpus ficticio de ir-core.js (los 3 mejores resultados) y se mide
   qué aspectos de la necesidad quedan cubiertos. Simplificación: HyDE original usa búsqueda densa; aquí el
   documento hipotético se usa como consulta léxica. No guarda datos. */
(function () {
  "use strict";
  var mounts = document.querySelectorAll('.sim-mount[data-sim="consultas"]');
  if (!window.GeoIR) return;
  var G = window.GeoIR, esc = G.esc, fmt = G.fmt, C = G.CORPUS;
  var IX = G.bm25Index(C.map(function (d) { return d.t + ". " + d.x; }));

  var CASES = [
    { q: "Tengo una quesería pequeña y las válvulas pierden después de limpiar, ¿cambio las gomas o compro válvulas nuevas y cuánto me costaría?",
      aspects: [{ label: "Causa de la fuga", doc: 4 }, { label: "Qué válvula sirve en una quesería", doc: 1 }, { label: "Precio actual de una válvula", doc: 6 }, { label: "Requisitos de contacto con alimentos", doc: 5 }],
      rewrite: ["fugas válvulas bola tras limpieza CIP quesería cambiar juntas o sustituir válvula precio"],
      decompose: ["causas de fugas en válvulas después de la limpieza CIP", "juntas compatibles con sosa caliente", "precio válvula de bola sanitaria DN25", "válvulas recomendadas para quesería planta láctea"],
      fanout: ["materiales en contacto con alimentos reglamento", "válvula de bola inoxidable juntas PTFE limpieza CIP"],
      hyde: ["Las fugas tras la limpieza CIP suelen deberse a juntas que no resisten la sosa caliente. Cambiar las juntas por PTFE o EPDM es más barato que sustituir la válvula de bola sanitaria, que cuesta desde unos 50 euros."] },
    { q: "Busco algo para la línea de vapor que aguante 150 grados, ¿me sirve lo que vende Alfa?",
      aspects: [{ label: "Válvula apta para vapor a alta temperatura", doc: 3 }, { label: "Qué ofrece Alfa en su catálogo", doc: 2 }],
      rewrite: ["válvula para vapor 150 °C alta temperatura catálogo alfa válvulas"],
      decompose: ["válvula para vapor alta temperatura", "catálogo alfa válvulas mariposa"],
      fanout: ["válvula mariposa asiento metálico fundición", "actuador neumático válvula vapor"],
      hyde: ["Para vapor a 150 °C se usa una válvula de mariposa con asiento metálico y cuerpo de fundición, apta hasta 180 °C. El catálogo general incluye válvulas de mariposa y actuadores neumáticos."] }
  ];
  var TECH = [
    { id: "original", label: "Consulta original" },
    { id: "rewrite", label: "Reescritura (query rewriting)" },
    { id: "decompose", label: "Descomposición en subpreguntas" },
    { id: "fanout", label: "Fan-out: aspectos relacionados no preguntados" },
    { id: "hyde", label: "Documento hipotético (estilo HyDE)" }
  ];

  function run(ci, on) {
    var cs = CASES[ci], queries = [];
    TECH.forEach(function (t) {
      if (!on[t.id]) return;
      (t.id === "original" ? [cs.q] : cs[t.id]).forEach(function (q) { queries.push({ tech: t.label, q: q }); });
    });
    var union = {};
    queries.forEach(function (x) {
      var sc = G.bm25Scores(IX, x.q);
      x.top = G.results(sc, 3);
      x.scores = sc;
      x.top.forEach(function (i) { union[i] = 1; });
    });
    var covered = cs.aspects.filter(function (a) { return union[a.doc]; }).length;
    return { cs: cs, queries: queries, union: Object.keys(union).map(Number), covered: covered };
  }
  window.GeoQueryTx = { run: run, CASES: CASES };
  if (!mounts.length) return;

  mounts.forEach(function (mount, mi) {
    var id = "qtx-" + mi;
    mount.innerHTML =
      '<div class="sim" role="region" aria-labelledby="' + id + '-title">' +
      '<div class="sim-head"><svg class="icon" aria-hidden="true"><use href="#i-flask-conical"></use></svg><p class="sim-title" id="' + id + '-title">Simulador de transformación de consultas</p><span class="sim-badge">Simulación educativa</span></div>' +
      '<div class="sim-body">' +
      '<div class="sim-grid">' +
      '<div class="sim-field span-all"><label for="' + id + '-c">Pregunta conversacional</label><select class="input" id="' + id + '-c">' +
      CASES.map(function (c, i) { return '<option value="' + i + '">' + esc(c.q) + "</option>"; }).join("") + "</select></div>" +
      '<fieldset class="sim-field span-all"><legend class="lbl">Técnicas activas (cada una añade consultas que se ejecutan contra el índice)</legend>' +
      TECH.map(function (t) { return '<label class="sim-check"><input type="checkbox" data-t="' + t.id + '"' + (t.id === "original" ? " checked" : "") + "> " + esc(t.label) + "</label>"; }).join("") + "</fieldset>" +
      '</div>' +
      '<div class="sim-explain" aria-live="polite"></div>' +
      '<p class="sim-subtitle">Consultas ejecutadas y sus 3 mejores resultados (BM25)</p>' +
      '<div class="sim-results"></div>' +
      '</div></div>';

    var $ = function (s) { return mount.querySelector(s); };
    var cs = $("#" + id + "-c"), results = $(".sim-results"), explain = $(".sim-explain");
    var boxes = mount.querySelectorAll("input[data-t]");

    function compute() {
      var on = {};
      boxes.forEach(function (b) { on[b.getAttribute("data-t")] = b.checked; });
      var r = run(+cs.value, on);
      results.innerHTML = r.queries.length ? '<div class="table-wrap" tabindex="0"><table><thead><tr><th scope="col">Técnica</th><th scope="col">Consulta ejecutada</th><th scope="col">Top 3</th></tr></thead><tbody>' +
        r.queries.map(function (x) {
          return "<tr><td>" + esc(x.tech) + "</td><td>" + esc(x.q) + "</td><td>" + (x.top.length ? x.top.map(function (i) { return C[i].id + ' <span class="ir-score">(' + fmt(x.scores[i], 2) + ")</span>"; }).join("<br>") : "—") + "</td></tr>";
        }).join("") + "</tbody></table></div>" : '<p class="ir-empty">Activa al menos una técnica.</p>';
      explain.innerHTML = '<p>Consultas ejecutadas: <strong>' + r.queries.length + "</strong> · documentos distintos recuperados: <strong>" + r.union.length + "</strong> · aspectos cubiertos: <strong>" + r.covered + " de " + r.cs.aspects.length + "</strong></p>" +
        '<ul class="ir-list">' + r.cs.aspects.map(function (a) {
          var ok = r.union.indexOf(a.doc) >= 0;
          return "<li>" + esc(a.label) + " → " + C[a.doc].id + " " + esc(C[a.doc].t) + (ok ? '<span class="ir-rel">cubierto</span>' : '<span class="ir-rel is-zero">no recuperado</span>') + "</li>";
        }).join("") + "</ul>";
    }
    cs.addEventListener("change", compute);
    boxes.forEach(function (b) { b.addEventListener("change", compute); });
    compute();
  });
})();
