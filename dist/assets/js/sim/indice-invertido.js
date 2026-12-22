/* Constructor de índice invertido — GEOmez Academy (simulación educativa).
   Construye un índice invertido (término → lista de documentos con frecuencia) a partir de documentos editables,
   resuelve consultas booleanas AND/OR y calcula precisión y exhaustividad frente a juicios de relevancia marcados
   por el alumno. Usa el análisis de texto de ir-core.js. No guarda datos. */
(function () {
  "use strict";
  var mounts = document.querySelectorAll('.sim-mount[data-sim="indice-invertido"]');
  if (!window.GeoIR) return;
  var G = window.GeoIR, esc = G.esc, fmt = G.fmt;

  var DOCS = [
    { t: "Reparación de compresores en Zaragoza", x: "Reparamos compresores de aire de pistón y de tornillo en Zaragoza. Servicio técnico en 24 horas.", rel: true },
    { t: "Mantenimiento preventivo de compresores", x: "Plan de mantenimiento preventivo para compresores industriales: cambio de filtros, aceite y revisión de fugas.", rel: true },
    { t: "Venta de compresores de tornillo", x: "Compresores de tornillo de 7 a 90 kW con variador de velocidad. Pide presupuesto sin compromiso.", rel: false },
    { t: "Aviso legal", x: "Información legal del sitio web, protección de datos y condiciones de uso.", rel: false },
    { t: "Redes de aire comprimido", x: "Diseño e instalación de redes de aire comprimido en aluminio. Mantenimiento de la red y detección de fugas.", rel: false }
  ];
  window.GeoInvIndex = {
    build: function (docs, opt) {
      var index = {};
      docs.forEach(function (d, i) {
        G.analyze(d.t + " " + d.x, opt).forEach(function (w) {
          index[w] = index[w] || {};
          index[w][i] = (index[w][i] || 0) + 1;
        });
      });
      return index;
    },
    search: function (index, n, q, mode, opt) {
      var terms = G.analyze(q, opt).filter(function (w, i, a) { return a.indexOf(w) === i; });
      if (!terms.length) return { terms: terms, hits: [] };
      var sets = terms.map(function (w) { return Object.keys(index[w] || {}).map(Number); });
      var hits = [];
      for (var i = 0; i < n; i++) {
        var inAll = sets.every(function (s) { return s.indexOf(i) >= 0; });
        var inAny = sets.some(function (s) { return s.indexOf(i) >= 0; });
        if (mode === "and" ? inAll : inAny) hits.push(i);
      }
      return { terms: terms, hits: hits };
    },
    DOCS: DOCS
  };
  var API = window.GeoInvIndex;
  if (!mounts.length) return;

  mounts.forEach(function (mount, mi) {
    var id = "inv-" + mi;
    var docs = DOCS.map(function (d) { return { t: d.t, x: d.x, rel: d.rel }; });
    mount.innerHTML =
      '<div class="sim" role="region" aria-labelledby="' + id + '-title">' +
      '<div class="sim-head"><svg class="icon" aria-hidden="true"><use href="#i-flask-conical"></use></svg><p class="sim-title" id="' + id + '-title">Constructor de índice invertido</p><span class="sim-badge">Simulación educativa</span></div>' +
      '<div class="sim-body">' +
      '<div class="sim-grid">' +
      '<div class="sim-field span-all"><label for="' + id + '-q">Consulta</label><input type="search" class="input" id="' + id + '-q" value="mantenimiento compresores" autocomplete="off"></div>' +
      '<div class="sim-field"><label for="' + id + '-mode">Operador</label><select class="input" id="' + id + '-mode"><option value="and">AND: todos los términos</option><option value="or">OR: algún término</option></select></div>' +
      '<div class="sim-field"><span class="lbl">Análisis de texto (simplificado)</span><label class="sim-check"><input type="checkbox" id="' + id + '-stop" checked> Ignorar palabras vacías</label><label class="sim-check"><input type="checkbox" id="' + id + '-stem" checked> Stemming básico (plurales)</label></div>' +
      '<div class="sim-field"><span class="lbl">Ejemplo</span><button type="button" class="btn btn-secondary btn-small" id="' + id + '-reset">Restaurar documentos</button></div>' +
      '</div>' +
      '<details class="reveal" open><summary><svg class="icon" aria-hidden="true"><use href="#i-file-text"></use></svg><span>Documentos (editables) y juicios de relevancia</span></summary><p class="small">Marca qué documentos son relevantes <em>para la consulta</em>: con esa marca se calculan precisión y exhaustividad.</p><div class="sim-docs"></div></details>' +
      '<p class="sim-subtitle" id="' + id + '-rh">Resultado de la consulta</p>' +
      '<div class="sim-results" aria-live="polite" aria-labelledby="' + id + '-rh"></div>' +
      '<details class="reveal"><summary><svg class="icon" aria-hidden="true"><use href="#i-list"></use></svg><span>Índice invertido completo</span></summary><div class="table-wrap" tabindex="0"><table class="ir-index"><thead><tr><th scope="col">Término</th><th scope="col">Documentos (frecuencia)</th><th scope="col" class="num">df</th></tr></thead><tbody></tbody></table></div></details>' +
      '</div></div>';

    var $ = function (s) { return mount.querySelector(s); };
    var q = $("#" + id + "-q"), mode = $("#" + id + "-mode"), stop = $("#" + id + "-stop"), stem = $("#" + id + "-stem");
    var docsBox = $(".sim-docs"), results = $(".sim-results"), tbody = $(".ir-index tbody");

    function renderDocs() {
      docsBox.innerHTML = docs.map(function (d, i) {
        return '<div class="sim-doc"><div class="sim-doc-head"><span>D' + (i + 1) + '</span><input type="text" class="input" data-i="' + i + '" data-f="t" value="' + esc(d.t) + '" aria-label="Título del documento ' + (i + 1) + '"></div>' +
          '<textarea class="input" data-i="' + i + '" data-f="x" aria-label="Texto del documento ' + (i + 1) + '">' + esc(d.x) + '</textarea>' +
          '<label class="sim-check"><input type="checkbox" data-i="' + i + '" data-f="rel"' + (d.rel ? " checked" : "") + '> Relevante para la consulta</label></div>';
      }).join("");
    }
    function compute() {
      var opt = { stop: stop.checked, stem: stem.checked };
      var index = API.build(docs, opt);
      var r = API.search(index, docs.length, q.value, mode.value, opt);
      var relSet = docs.map(function (d, i) { return d.rel ? i : -1; }).filter(function (i) { return i >= 0; });
      var tp = r.hits.filter(function (i) { return docs[i].rel; }).length;
      var prec = r.hits.length ? tp / r.hits.length : 0, rec = relSet.length ? tp / relSet.length : 0;
      var postings = r.terms.map(function (w) {
        var p = index[w] || {};
        var list = Object.keys(p).map(function (k) { return "D" + (+k + 1) + " (" + p[k] + ")"; }).join(", ");
        return "<li><code>" + esc(w) + "</code> → " + (list || '<span class="rag-warn">sin entrada en el índice</span>') + "</li>";
      }).join("");
      var hitsHtml = r.hits.length ? '<ol class="ir-list">' + r.hits.map(function (i) {
        return "<li>D" + (i + 1) + ". " + esc(docs[i].t) + (docs[i].rel ? '<span class="ir-rel">relevante</span>' : '<span class="ir-rel is-zero">no relevante</span>') + "</li>";
      }).join("") + "</ol>" : '<p class="ir-empty">Ningún documento cumple la consulta.</p>';
      results.innerHTML =
        '<div class="ir-cols"><div class="ir-col"><p class="ir-col-title">1. Términos de la consulta y sus listas</p><ul class="ir-list">' + (postings || "<li>La consulta no tiene términos indexables.</li>") + "</ul></div>" +
        '<div class="ir-col is-main"><p class="ir-col-title">2. Documentos recuperados (' + mode.value.toUpperCase() + ")</p>" + hitsHtml + "</div>" +
        '<div class="ir-col"><p class="ir-col-title">3. Evaluación</p><ul class="ir-list"><li>Recuperados: <strong>' + r.hits.length + "</strong></li><li>Relevantes marcados: <strong>" + relSet.length + "</strong></li><li>Relevantes recuperados: <strong>" + tp + "</strong></li>" +
        "<li>Precisión = " + tp + "/" + (r.hits.length || 0) + " = <strong>" + fmt(prec * 100, 0) + " %</strong></li><li>Exhaustividad = " + tp + "/" + relSet.length + " = <strong>" + fmt(rec * 100, 0) + " %</strong></li></ul></div></div>" +
        '<p class="small">El índice tiene <strong>' + Object.keys(index).length + "</strong> términos distintos. Prueba a cambiar AND por OR: normalmente sube la exhaustividad y baja la precisión.</p>";
      var terms = Object.keys(index).sort();
      tbody.innerHTML = terms.map(function (w) {
        var p = index[w];
        return "<tr><td>" + esc(w) + "</td><td>" + Object.keys(p).map(function (k) { return "D" + (+k + 1) + " (" + p[k] + ")"; }).join(", ") + '</td><td class="num">' + Object.keys(p).length + "</td></tr>";
      }).join("");
    }
    docsBox.addEventListener("input", function (e) {
      var i = e.target.getAttribute("data-i"), f = e.target.getAttribute("data-f");
      if (i == null) return;
      if (f === "rel") docs[i].rel = e.target.checked; else docs[i][f] = e.target.value;
      compute();
    });
    docsBox.addEventListener("change", function (e) { if (e.target.getAttribute("data-f") === "rel") { docs[e.target.getAttribute("data-i")].rel = e.target.checked; compute(); } });
    [q, mode, stop, stem].forEach(function (c) { c.addEventListener("input", compute); c.addEventListener("change", compute); });
    $("#" + id + "-reset").addEventListener("click", function () {
      docs = DOCS.map(function (d) { return { t: d.t, x: d.x, rel: d.rel }; });
      q.value = "mantenimiento compresores"; mode.value = "and"; stop.checked = true; stem.checked = true;
      renderDocs(); compute();
    });
    renderDocs(); compute();
  });
})();
