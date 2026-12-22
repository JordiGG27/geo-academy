/* Simulador BM25 — GEOmez Academy (simulación educativa).
   Fórmula: BM25 con la IDF de Lucene: idf = ln(1 + (N − n + 0,5) / (n + 0,5)).
   El análisis de texto está simplificado a propósito. No guarda datos. */
(function () {
  "use strict";
  var mounts = document.querySelectorAll('.sim-mount[data-sim="bm25"]');
  if (!mounts.length) return;

  var STOP = ("a al algo algunas algunos ante antes como con contra cual cuando de del desde donde durante e el ella ellas ellos en entre era es esa esas ese eso esos esta estas este esto estos fue ha hay la las le les lo los mas me mi mucho muy nada ni no nos o otra otro para pero poco por porque que quien se ser si sin sobre su sus tambien te tiene tienen todo todos tu un una uno unos y ya").split(" ");
  var DOCS = [
    { t: "Ficha técnica: estructura metálica EN 1090", x: "Estructura metálica para naves industriales fabricada según la norma EN 1090. Certificación EN 1090 clase de ejecución EXC2. Acero S275JR galvanizado en caliente." },
    { t: "Catálogo general de productos 2026", x: "Catálogo general con toda nuestra gama: cubiertas, fachadas, puertas seccionales, muelles de carga, estanterías, carpintería metálica, cerramientos, aislamiento, iluminación, estructuras de acero y servicios de montaje. Todos los productos estructurales cumplen la EN 1090. Consulte plazos de entrega, tarifas, condiciones de pago, garantías, transporte, mantenimiento preventivo y servicio técnico en cada sección del catálogo." },
    { t: "Blog: qué es la EN 1090", x: "La EN 1090 es la norma europea para la ejecución de estructuras de acero y aluminio. La certificación EN 1090 es obligatoria para el marcado CE de componentes estructurales. EN 1090 EN 1090 EN 1090 certificación EN 1090." },
    { t: "Servicios de soldadura y estructuras", x: "Realizamos soldadura MIG, TIG y por electrodo para estructuras metálicas, reparaciones y montajes en obra. Equipo de soldadores homologados." },
    { t: "Guía: certificar estructuras de acero", x: "Cómo certificar una estructura de acero para una nave industrial: control de producción en fábrica, organismo notificado, marcado CE y clases de ejecución. Pasos, plazos y costes orientativos de la certificación." },
    { t: "Noticia: feria de la industria", x: "Este año participamos en la feria de la industria con un estand propio. Presentamos novedades en automatización y robótica." }
  ];

  function stripAccents(s) { return s.normalize("NFD").replace(/[\u0300-\u036f]/g, ""); }
  function analyze(text, opt) {
    var raw = stripAccents(text.toLowerCase()).split(/[^a-z0-9]+/).filter(Boolean);
    var out = [];
    raw.forEach(function (w) {
      var stop = STOP.indexOf(w) >= 0;
      if (stop && opt.stop) { out.push({ w: w, stop: true }); return; }
      var s = w;
      if (opt.stem && s.length > 4 && !/^\d+$/.test(s)) {
        if (/ces$/.test(s)) s = s.slice(0, -3) + "z";
        else if (/(ciones|siones)$/.test(s)) s = s.slice(0, -2);
        else if (/[aeiou]s$/.test(s)) s = s.slice(0, -1);
        else if (/es$/.test(s)) s = s.slice(0, -2);
      }
      out.push({ w: s, stop: false });
    });
    return out;
  }
  function terms(tokens) { return tokens.filter(function (t) { return !t.stop; }).map(function (t) { return t.w; }); }
  function fmt(n, d) { return (Math.round(n * Math.pow(10, d)) / Math.pow(10, d)).toFixed(d).replace(".", ","); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  mounts.forEach(function (mount, mi) {
    var id = "bm25-" + mi;
    var docs = DOCS.map(function (d) { return { t: d.t, x: d.x }; });
    mount.innerHTML =
      '<div class="sim" role="region" aria-labelledby="' + id + '-title">' +
      '<div class="sim-head"><svg class="icon" aria-hidden="true"><use href="#i-flask-conical"></use></svg><p class="sim-title" id="' + id + '-title">Simulador BM25</p><span class="sim-badge">Simulación educativa</span></div>' +
      '<div class="sim-body">' +
      '<div class="sim-grid">' +
      '<div class="sim-field span-all"><label for="' + id + '-q">Consulta</label><input type="search" class="input" id="' + id + '-q" value="certificación EN 1090 estructuras acero" autocomplete="off"><div class="sim-tokens" aria-label="Términos de la consulta tras el análisis"></div></div>' +
      '<div class="sim-field"><label for="' + id + '-k1">k1 (saturación de la frecuencia) = <output>1,2</output></label><input type="range" id="' + id + '-k1" min="0" max="3" step="0.1" value="1.2"><p class="hint">0: la frecuencia no importa. Valores altos: casi lineal. Por defecto en Lucene/Elasticsearch: 1,2.</p></div>' +
      '<div class="sim-field"><label for="' + id + '-b">b (normalización por longitud) = <output>0,75</output></label><input type="range" id="' + id + '-b" min="0" max="1" step="0.05" value="0.75"><p class="hint">0: la longitud no penaliza. 1: normalización completa. Por defecto: 0,75.</p></div>' +
      '<div class="sim-field"><span class="lbl">Análisis de texto (simplificado)</span><label class="sim-check"><input type="checkbox" id="' + id + '-stop" checked> Ignorar palabras vacías</label><label class="sim-check"><input type="checkbox" id="' + id + '-stem" checked> Stemming básico (plurales)</label><button type="button" class="btn btn-secondary btn-small mt-s" id="' + id + '-reset">Restaurar ejemplo</button></div>' +
      '</div>' +
      '<details class="reveal"><summary><svg class="icon" aria-hidden="true"><use href="#i-file-text"></use></svg><span>Documentos de la colección (editables)</span></summary><div class="sim-docs"></div><div class="q-actions mb-m"><button type="button" class="btn btn-secondary btn-small add-doc">Añadir documento</button></div></details>' +
      '<p class="sim-subtitle" id="' + id + '-rh">Ranking por puntuación BM25</p>' +
      '<div class="sim-results" aria-live="polite" aria-labelledby="' + id + '-rh"></div>' +
      '<div class="sim-explain"></div>' +
      '</div></div>';

    var $ = function (s) { return mount.querySelector(s); };
    var q = $("#" + id + "-q"), k1 = $("#" + id + "-k1"), b = $("#" + id + "-b");
    var stop = $("#" + id + "-stop"), stem = $("#" + id + "-stem");
    var docsBox = $(".sim-docs"), results = $(".sim-results"), explain = $(".sim-explain"), qtok = $(".sim-tokens");

    function renderDocs() {
      docsBox.innerHTML = "";
      docs.forEach(function (d, i) {
        var box = document.createElement("div"); box.className = "sim-doc";
        box.innerHTML = '<div class="sim-doc-head"><span>D' + (i + 1) + '</span><label class="visually-hidden" for="' + id + '-dt' + i + '">Título del documento ' + (i + 1) + '</label><input type="text" class="input" id="' + id + '-dt' + i + '" value="' + esc(d.t) + '">' +
          (docs.length > 2 ? '<button type="button" class="icon-btn del" aria-label="Eliminar documento ' + (i + 1) + '"><svg class="icon" aria-hidden="true"><use href="#i-x"></use></svg></button>' : "") + '</div>' +
          '<label class="visually-hidden" for="' + id + '-dx' + i + '">Texto del documento ' + (i + 1) + '</label><textarea class="input" id="' + id + '-dx' + i + '">' + esc(d.x) + '</textarea><p class="sim-doc-meta"></p>';
        box.querySelector("input").addEventListener("input", function (e) { d.t = e.target.value; compute(); });
        box.querySelector("textarea").addEventListener("input", function (e) { d.x = e.target.value; compute(); });
        var del = box.querySelector(".del");
        if (del) del.addEventListener("click", function () { docs.splice(i, 1); renderDocs(); compute(); });
        docsBox.appendChild(box);
      });
    }

    function compute() {
      var opt = { stop: stop.checked, stem: stem.checked };
      var K1 = parseFloat(k1.value), B = parseFloat(b.value);
      k1.previousElementSibling.querySelector("output").textContent = fmt(K1, 1);
      b.previousElementSibling.querySelector("output").textContent = fmt(B, 2);
      var qTokens = analyze(q.value, opt);
      qtok.innerHTML = qTokens.length ? qTokens.map(function (t) { return '<span class="tok' + (t.stop ? " is-stop" : "") + '" title="' + (t.stop ? "Palabra vacía: se ignora" : "Término de búsqueda") + '">' + esc(t.w) + "</span>"; }).join("") : '<span class="muted small">Escribe una consulta.</span>';
      var qTerms = terms(qTokens).filter(function (t, i, a) { return a.indexOf(t) === i; });
      var N = docs.length;
      var analyzed = docs.map(function (d) { return terms(analyze(d.t + " " + d.x, opt)); });
      var lens = analyzed.map(function (a) { return a.length; });
      var avgdl = lens.reduce(function (s, x) { return s + x; }, 0) / Math.max(1, N);
      var df = {}, idf = {};
      qTerms.forEach(function (t) {
        df[t] = analyzed.filter(function (a) { return a.indexOf(t) >= 0; }).length;
        idf[t] = Math.log(1 + (N - df[t] + 0.5) / (df[t] + 0.5));
      });
      var rows = analyzed.map(function (a, i) {
        var dl = lens[i], norm = K1 * (1 - B + B * dl / (avgdl || 1));
        var parts = qTerms.map(function (t) {
          var tf = a.filter(function (w) { return w === t; }).length;
          var sc = tf ? idf[t] * (tf * (K1 + 1)) / (tf + norm) : 0;
          return { t: t, tf: tf, sc: sc };
        });
        return { i: i, dl: dl, norm: norm, parts: parts, score: parts.reduce(function (s, p) { return s + p.sc; }, 0) };
      });
      docsBox.querySelectorAll(".sim-doc-meta").forEach(function (m, i) { if (lens[i] !== undefined) m.textContent = lens[i] + " términos tras el análisis (media de la colección: " + fmt(avgdl, 1) + ")"; });
      var sorted = rows.slice().sort(function (x, y) { return y.score - x.score; });
      var max = Math.max.apply(null, sorted.map(function (r) { return r.score; }).concat([0.0001]));
      results.innerHTML = sorted.map(function (r, rank) {
        return '<div class="bar-row"><span><span class="bar-rank">' + (rank + 1) + '</span>D' + (r.i + 1) + ". " + esc(docs[r.i].t) + '</span><span class="bar-track" aria-hidden="true"><span class="bar-fill" data-w="' + (r.score / max * 100).toFixed(1) + '"></span></span><span class="bar-val">' + fmt(r.score, 3) + "</span></div>";
      }).join("");
      // La política CSP bloquea atributos style en HTML; el ancho se asigna mediante CSSOM.
      results.querySelectorAll(".bar-fill").forEach(function (f) { f.style.width = f.getAttribute("data-w") + "%"; });

      if (!qTerms.length) { explain.innerHTML = ""; return; }
      var head = "<tr><th scope=\"col\">Término</th><th scope=\"col\" class=\"num\">n (docs que lo contienen)</th><th scope=\"col\" class=\"num\">IDF</th></tr>";
      var idfRows = qTerms.map(function (t) { return "<tr><td><code>" + esc(t) + "</code></td><td class=\"num\">" + df[t] + " de " + N + "</td><td class=\"num\">" + fmt(idf[t], 3) + "</td></tr>"; }).join("");
      var html = "<p class=\"sim-subtitle\">1. Peso de cada término en la colección (IDF)</p><div class=\"table-wrap\" tabindex=\"0\"><table>" + head + idfRows + "</table></div>";
      html += "<p class=\"sim-subtitle\">2. Desglose por documento</p><p class=\"small\">Contribución de cada término = IDF × tf·(k1+1) / (tf + k1·(1 − b + b·dl/avgdl)). Pulsa un documento para ver el cálculo.</p>";
      sorted.forEach(function (r, rank) {
        html += "<details class=\"reveal\"" + (rank === 0 ? " open" : "") + "><summary><span>" + (rank + 1) + ". D" + (r.i + 1) + " · " + esc(docs[r.i].t) + " · puntuación " + fmt(r.score, 3) + "</span></summary>" +
          "<p class=\"small\">Longitud dl = " + r.dl + " · avgdl = " + fmt(avgdl, 1) + " · factor de longitud k1·(1 − b + b·dl/avgdl) = " + fmt(r.norm, 3) + "</p>" +
          "<div class=\"table-wrap\" tabindex=\"0\"><table><tr><th scope=\"col\">Término</th><th scope=\"col\" class=\"num\">tf</th><th scope=\"col\" class=\"num\">IDF</th><th scope=\"col\" class=\"num\">tf·(k1+1)/(tf+factor)</th><th scope=\"col\" class=\"num\">Contribución</th></tr>" +
          r.parts.map(function (p) {
            var sat = p.tf ? (p.tf * (K1 + 1)) / (p.tf + r.norm) : 0;
            return "<tr><td><code>" + esc(p.t) + "</code></td><td class=\"num\">" + p.tf + "</td><td class=\"num\">" + fmt(idf[p.t], 3) + "</td><td class=\"num\">" + fmt(sat, 3) + "</td><td class=\"num\">" + fmt(p.sc, 3) + "</td></tr>";
          }).join("") + "<tr><th scope=\"row\" colspan=\"4\">Total</th><td class=\"num\"><strong>" + fmt(r.score, 3) + "</strong></td></tr></table></div></details>";
      });
      explain.innerHTML = html;
    }

    [q, k1, b, stop, stem].forEach(function (c) { c.addEventListener("input", compute); c.addEventListener("change", compute); });
    $(".add-doc").addEventListener("click", function () { docs.push({ t: "Nuevo documento", x: "" }); renderDocs(); compute(); var tas = docsBox.querySelectorAll("textarea"); tas[tas.length - 1].focus(); });
    $("#" + id + "-reset").addEventListener("click", function () {
      docs = DOCS.map(function (d) { return { t: d.t, x: d.x }; });
      q.value = "certificación EN 1090 estructuras acero"; k1.value = 1.2; b.value = 0.75; stop.checked = true; stem.checked = true;
      renderDocs(); compute();
    });
    renderDocs(); compute();
  });
})();
