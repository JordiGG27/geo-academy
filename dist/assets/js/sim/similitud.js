/* Similitud semántica y espacio de embeddings — GEOmez Academy (simulación educativa).
   Vectores de 5 dimensiones interpretables, escritos a mano. Similitud coseno real y proyección 2D por
   análisis de componentes principales (PCA) calculada en el navegador. Los embeddings reales tienen
   cientos o miles de dimensiones no interpretables. No guarda datos. */
(function () {
  "use strict";
  var DIMS = ["industria", "software", "salud", "local", "precio bajo"];
  var ITEMS = [
    { t: "Fabricante de estructuras metálicas", v: [0.95, 0.05, 0, 0.2, 0.1] },
    { t: "Taller de soldadura en Zaragoza", v: [0.8, 0, 0, 0.9, 0.3] },
    { t: "ERP para fábricas", v: [0.6, 0.9, 0, 0, 0.2] },
    { t: "Software de gestión para clínicas", v: [0, 0.9, 0.8, 0, 0.2] },
    { t: "Clínica dental en Valencia", v: [0, 0, 0.95, 0.9, 0.2] },
    { t: "Dentista de urgencia cerca de mí", v: [0, 0, 0.9, 1, 0.4] },
    { t: "Programa de facturación barato", v: [0.1, 0.85, 0, 0, 0.95] },
    { t: "Nave industrial en alquiler", v: [0.7, 0, 0, 0.6, 0.5] }
  ];
  var PRESETS = [
    { t: "software para dentistas", v: [0, 0.9, 0.85, 0.1, 0.3] },
    { t: "soldadura de estructuras cerca de mí", v: [0.85, 0, 0, 0.9, 0.2] },
    { t: "programa de gestión económico para un taller", v: [0.5, 0.8, 0, 0.1, 0.8] }
  ];

  function dot(a, b) { var s = 0; for (var i = 0; i < a.length; i++) s += a[i] * b[i]; return s; }
  function norm(a) { return Math.sqrt(dot(a, a)); }
  function cosine(a, b) { var n = norm(a) * norm(b); return n ? dot(a, b) / n : 0; }
  function euclid(a, b) { var s = 0; for (var i = 0; i < a.length; i++) s += (a[i] - b[i]) * (a[i] - b[i]); return Math.sqrt(s); }

  /* PCA por iteración de potencias con deflación. Devuelve medias, 2 componentes y varianza explicada. */
  function pca(rows) {
    var n = rows.length, d = rows[0].length, i, j, k;
    var mean = []; for (j = 0; j < d; j++) { var s = 0; for (i = 0; i < n; i++) s += rows[i][j]; mean.push(s / n); }
    var X = rows.map(function (r) { return r.map(function (x, j) { return x - mean[j]; }); });
    var C = []; for (j = 0; j < d; j++) { C.push([]); for (k = 0; k < d; k++) { var c = 0; for (i = 0; i < n; i++) c += X[i][j] * X[i][k]; C[j].push(c / (n - 1)); } }
    var total = 0; for (j = 0; j < d; j++) total += C[j][j];
    var comps = [], vals = [];
    for (var p = 0; p < 2; p++) {
      var v = []; for (j = 0; j < d; j++) v.push(1 / Math.sqrt(d) + j * 0.01);
      var lam = 0;
      for (var it = 0; it < 500; it++) {
        var w = C.map(function (row) { return dot(row, v); });
        var nw = norm(w); if (!nw) break;
        v = w.map(function (x) { return x / nw; });
        lam = nw;
      }
      comps.push(v); vals.push(lam);
      for (j = 0; j < d; j++) for (k = 0; k < d; k++) C[j][k] -= lam * v[j] * v[k];
    }
    return { mean: mean, comps: comps, explained: vals.map(function (x) { return total ? x / total : 0; }) };
  }
  function project(p, v) { var c = v.map(function (x, j) { return x - p.mean[j]; }); return [dot(c, p.comps[0]), dot(c, p.comps[1])]; }

  window.GeoEmbeddings = { cosine: cosine, euclid: euclid, pca: pca, ITEMS: ITEMS, PRESETS: PRESETS };
  var mounts = document.querySelectorAll('.sim-mount[data-sim="similitud"]');
  if (!mounts.length) return;

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function fmt(n, d) { return n.toFixed(d).replace(".", ","); }
  var SVGNS = "http://www.w3.org/2000/svg";
  function sv(tag, attrs, text) { var e = document.createElementNS(SVGNS, tag); for (var a in attrs) e.setAttribute(a, attrs[a]); if (text != null) e.textContent = text; return e; }

  mounts.forEach(function (mount, mi) {
    var id = "emb-" + mi;
    var sliders = DIMS.map(function (dname, j) {
      return '<div class="sim-field"><label for="' + id + '-d' + j + '">' + esc(dname) + ' = <output>0</output></label><input type="range" id="' + id + '-d' + j + '" min="0" max="1" step="0.05" value="0"></div>';
    }).join("");
    mount.innerHTML =
      '<div class="sim" role="region" aria-labelledby="' + id + '-title">' +
      '<div class="sim-head"><svg class="icon" aria-hidden="true"><use href="#i-flask-conical"></use></svg><p class="sim-title" id="' + id + '-title">Similitud semántica y espacio de embeddings</p><span class="sim-badge">Simulación educativa</span></div>' +
      '<div class="sim-body">' +
      '<p class="small">Cada texto es un vector de 5 dimensiones con significado (escrito a mano). Ajusta el vector de la consulta o elige un ejemplo.</p>' +
      '<div class="w-filters" role="group" aria-label="Consultas de ejemplo"></div>' +
      '<div class="sim-grid">' + sliders + '</div>' +
      '<p class="sim-subtitle" id="' + id + '-rh">Ranking por similitud coseno con la consulta</p>' +
      '<div class="sim-results" aria-live="polite" aria-labelledby="' + id + '-rh"></div>' +
      '<p class="sim-subtitle">Proyección en 2 dimensiones (PCA)</p>' +
      '<figure class="emb-figure"><div class="emb-plot"></div><ol class="emb-legend small" aria-label="Leyenda de los puntos"></ol><figcaption class="small emb-cap"></figcaption></figure>' +
      '<div class="sim-explain"></div>' +
      '</div></div>';

    var $ = function (s) { return mount.querySelector(s); };
    var inputs = DIMS.map(function (_, j) { return $("#" + id + "-d" + j); });
    var legend = $(".emb-legend");
    var results = $(".sim-results"), plot = $(".emb-plot"), cap = $(".emb-cap"), explain = $(".sim-explain"), bar = $(".w-filters");
    var P = pca(ITEMS.map(function (x) { return x.v; }));

    PRESETS.forEach(function (pr, i) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "chip"; b.textContent = "«" + pr.t + "»";
      b.setAttribute("aria-pressed", i === 0 ? "true" : "false");
      b.addEventListener("click", function () {
        bar.querySelectorAll("button").forEach(function (x, j) { x.setAttribute("aria-pressed", j === i ? "true" : "false"); });
        pr.v.forEach(function (x, j) { inputs[j].value = x; });
        compute();
      });
      bar.appendChild(b);
    });
    PRESETS[0].v.forEach(function (x, j) { inputs[j].value = x; });

    function compute() {
      var q = inputs.map(function (x) { return parseFloat(x.value); });
      inputs.forEach(function (x) { x.previousElementSibling.querySelector("output").textContent = fmt(parseFloat(x.value), 2); });
      var rows = ITEMS.map(function (it, i) { return { i: i, c: cosine(q, it.v), e: euclid(q, it.v) }; }).sort(function (a, b) { return b.c - a.c; });
      results.innerHTML = rows.map(function (r, k) {
        return '<div class="bar-row"><span><span class="bar-rank">' + (k + 1) + "</span>" + esc(ITEMS[r.i].t) + '</span><span class="bar-track" aria-hidden="true"><span class="bar-fill" data-w="' + (Math.max(0, r.c) * 100).toFixed(1) + '"></span></span><span class="bar-val">' + fmt(r.c, 3) + "</span></div>";
      }).join("");
      results.querySelectorAll(".bar-fill").forEach(function (f) { f.style.width = f.getAttribute("data-w") + "%"; });

      // Gráfico de dispersión
      var W = 560, H = 300, pad = 30;
      var pts = ITEMS.map(function (it) { return project(P, it.v); });
      var qp = project(P, q);
      var all = pts.concat([qp]);
      var xs = all.map(function (p) { return p[0]; }), ys = all.map(function (p) { return p[1]; });
      var x0 = Math.min.apply(null, xs), x1 = Math.max.apply(null, xs), y0 = Math.min.apply(null, ys), y1 = Math.max.apply(null, ys);
      function sx(x) { return pad + (x - x0) / ((x1 - x0) || 1) * (W - 2 * pad - 60); }
      function sy(y) { return H - pad - (y - y0) / ((y1 - y0) || 1) * (H - 2 * pad); }
      var svg = sv("svg", { viewBox: "0 0 " + W + " " + H, role: "img", "aria-labelledby": id + "-st " + id + "-sd", "class": "emb-svg" });
      svg.appendChild(sv("title", { id: id + "-st" }, "Proyección PCA de los textos y la consulta"));
      svg.appendChild(sv("desc", { id: id + "-sd" }, "Cada punto es un texto; el rombo es la consulta. La cercanía en el plano es aproximada."));
      svg.appendChild(sv("rect", { x: 1, y: 1, width: W - 2, height: H - 2, rx: 8, "class": "emb-bg" }));
      pts.forEach(function (p, i) {
        svg.appendChild(sv("circle", { cx: sx(p[0]).toFixed(1), cy: sy(p[1]).toFixed(1), r: 6, "class": "emb-dot" }));
        // Número junto al punto; alterna izquierda/derecha para reducir solapes. La leyenda va debajo.
        var right = i % 2 === 0;
        svg.appendChild(sv("text", { x: (sx(p[0]) + (right ? 10 : -10)).toFixed(1), y: (sy(p[1]) + 4).toFixed(1), "text-anchor": right ? "start" : "end", "class": "emb-label" }, String(i + 1)));
      });
      var qx = sx(qp[0]), qy = sy(qp[1]);
      svg.appendChild(sv("path", { d: "M" + qx + " " + (qy - 9) + " L" + (qx + 9) + " " + qy + " L" + qx + " " + (qy + 9) + " L" + (qx - 9) + " " + qy + " Z", "class": "emb-q" }));
      svg.appendChild(sv("text", { x: (qx + 12).toFixed(1), y: (qy - 8).toFixed(1), "class": "emb-label emb-qlabel" }, "consulta"));
      plot.innerHTML = ""; plot.appendChild(svg);
      legend.innerHTML = ITEMS.map(function (it) { return "<li>" + esc(it.t) + "</li>"; }).join("");
      cap.textContent = "Los dos ejes conservan el " + fmt((P.explained[0] + P.explained[1]) * 100, 1) + " % de la varianza de los 8 textos (eje 1: " + fmt(P.explained[0] * 100, 1) + " %, eje 2: " + fmt(P.explained[1] * 100, 1) + " %). El resto se pierde: dos puntos cercanos en el plano pueden no ser similares en 5 dimensiones.";

      var best = rows[0], worst = rows[rows.length - 1];
      explain.innerHTML = '<p class="small">Más similar: «' + esc(ITEMS[best.i].t) + "» (coseno " + fmt(best.c, 3) + ", distancia euclídea " + fmt(best.e, 3) + "). Menos similar: «" + esc(ITEMS[worst.i].t) + "» (coseno " + fmt(worst.c, 3) + ").</p>";
    }
    inputs.forEach(function (x) { x.addEventListener("input", function () { bar.querySelectorAll("button").forEach(function (b) { b.setAttribute("aria-pressed", "false"); }); compute(); }); });
    compute();
  });
})();
