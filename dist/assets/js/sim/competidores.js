/* Matriz competitiva GEO — GEOmez Academy (simplificación educativa).
   1) Matriz de marcas × dimensiones (0–100) con pesos editables: índice ponderado y distancia al mejor competidor.
   2) Oportunidades por grupo de prompts: valor × hueco × viabilidad, con la etiqueta atacar, defender o vigilar.
   Fórmulas y umbrales son convenciones didácticas. Marcas y datos ficticios. Nada se envía ni se guarda. */
(function () {
  "use strict";

  var DIMS = ["Mención", "Citación propia", "Recomendación", "Fuentes de terceros", "Cobertura temática", "Entidad"];
  var DEFAULT_W = [25, 15, 25, 15, 10, 10];
  var EXAMPLE_M = ["Ejemplo | 40 | 10 | 25 | 30 | 33 | 50", "Delta | 55 | 35 | 40 | 60 | 67 | 83", "Norte | 45 | 10 | 20 | 50 | 33 | 67"].join("\n");
  var EXAMPLE_O = ["Válvulas ATEX | 5 | 10 | 70 | 3", "Industria alimentaria | 4 | 60 | 40 | 4", "Mantenimiento | 2 | 5 | 50 | 5", "Precios y presupuestos | 3 | 20 | 55 | 2"].join("\n");

  function nums(parts, from) { return parts.slice(from).map(Number); }
  function parseMatrix(text) {
    var rows = [], errors = [];
    String(text).split("\n").forEach(function (line, i) {
      var l = line.trim(); if (!l || l.charAt(0) === "#") return;
      var p = l.split("|").map(function (x) { return x.trim(); });
      if (p.length !== DIMS.length + 1) { errors.push("Matriz, línea " + (i + 1) + ": se esperan " + (DIMS.length + 1) + " campos."); return; }
      var v = nums(p, 1);
      if (v.some(function (x) { return !(x >= 0 && x <= 100); })) { errors.push("Matriz, línea " + (i + 1) + ": los valores deben estar entre 0 y 100."); return; }
      rows.push({ brand: p[0], values: v });
    });
    return { rows: rows, errors: errors };
  }
  function parseOpp(text) {
    var rows = [], errors = [];
    String(text).split("\n").forEach(function (line, i) {
      var l = line.trim(); if (!l || l.charAt(0) === "#") return;
      var p = l.split("|").map(function (x) { return x.trim(); });
      if (p.length !== 5) { errors.push("Oportunidades, línea " + (i + 1) + ": se esperan 5 campos."); return; }
      var v = nums(p, 1);
      if (!(v[0] >= 1 && v[0] <= 5 && v[3] >= 1 && v[3] <= 5) || !(v[1] >= 0 && v[1] <= 100 && v[2] >= 0 && v[2] <= 100)) { errors.push("Oportunidades, línea " + (i + 1) + ": valor y viabilidad de 1 a 5; tasas de 0 a 100."); return; }
      rows.push({ group: p[0], value: v[0], brand: v[1] / 100, best: v[2] / 100, feasibility: v[3] });
    });
    return { rows: rows, errors: errors };
  }
  function matrix(rows, weights, focus) {
    var ws = weights.reduce(function (a, b) { return a + b; }, 0) || 1;
    var w = weights.map(function (x) { return x / ws; });
    var scored = rows.map(function (r) { return { brand: r.brand, values: r.values, index: r.values.reduce(function (s, v, i) { return s + v * w[i]; }, 0) }; });
    scored.sort(function (a, b) { return b.index - a.index; });
    var f = rows.filter(function (r) { return r.brand === focus; })[0] || rows[0];
    var gaps = f ? DIMS.map(function (d, i) {
      var others = rows.filter(function (r) { return r !== f; }).map(function (r) { return r.values[i]; });
      var best = others.length ? Math.max.apply(null, others) : f.values[i];
      return { dim: d, own: f.values[i], best: best, gap: f.values[i] - best };
    }) : [];
    return { ranking: scored, gaps: gaps, focus: f ? f.brand : "", weights: w };
  }
  function opportunities(rows) {
    return rows.map(function (r) {
      var gap = Math.max(0, r.best - r.brand), score = Math.round(r.value * gap * r.feasibility * 100) / 100;
      var tag = gap === 0 ? (r.value >= 4 ? "Defender" : "Vigilar") : (score >= 4 ? "Atacar" : "Vigilar");
      return { group: r.group, value: r.value, brand: r.brand, best: r.best, gap: gap, feasibility: r.feasibility, score: score, tag: tag };
    }).sort(function (a, b) { return b.score - a.score || b.value - a.value; });
  }

  window.GeoCompetidores = { DIMS: DIMS, DEFAULT_W: DEFAULT_W, EXAMPLE_M: EXAMPLE_M, EXAMPLE_O: EXAMPLE_O, parseMatrix: parseMatrix, parseOpp: parseOpp, matrix: matrix, opportunities: opportunities };

  var mounts = document.querySelectorAll('.sim-mount[data-sim="competidores"]');
  if (!mounts.length) return;
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function f1(v) { return (Math.round(v * 10) / 10).toFixed(1).replace(".", ","); }
  function f2(v) { return v.toFixed(2).replace(".", ","); }

  mounts.forEach(function (mount, mi) {
    var id = "cp-" + mi;
    mount.innerHTML =
      '<div class="sim" role="region" aria-labelledby="' + id + '-title">' +
      '<div class="sim-head"><svg class="icon" aria-hidden="true"><use href="#i-flask-conical"></use></svg><p class="sim-title" id="' + id + '-title">Matriz competitiva GEO</p><span class="sim-badge">Simplificación educativa</span></div>' +
      '<div class="sim-body">' +
      '<div class="sim-grid"><div class="sim-field span-all"><label for="' + id + '-m">Matriz: marca | ' + DIMS.join(" | ") + ' (0–100, mismo protocolo para todas)</label><textarea id="' + id + '-m" class="input mono" rows="4" spellcheck="false"></textarea></div></div>' +
      '<fieldset class="sim-grid"><legend class="lbl">Pesos de cada dimensión (se normalizan para sumar 100 %)</legend>' +
      DIMS.map(function (d, i) { return '<div class="sim-field"><label for="' + id + "-w" + i + '">' + d + ': <output id="' + id + "-wo" + i + '">' + DEFAULT_W[i] + '</output></label><input type="range" id="' + id + "-w" + i + '" min="0" max="50" step="5" value="' + DEFAULT_W[i] + '"></div>'; }).join("") +
      "</fieldset>" +
      '<div class="sim-grid"><div class="sim-field"><label for="' + id + '-f">Marca analizada</label><input type="text" class="input" id="' + id + '-f" value="Ejemplo"></div></div>' +
      '<div class="sim-grid"><div class="sim-field span-all"><label for="' + id + '-o">Oportunidades: grupo de prompts | valor de negocio (1–5) | tasa de mención de la marca (%) | mejor competidor (%) | viabilidad (1–5)</label><textarea id="' + id + '-o" class="input mono" rows="4" spellcheck="false"></textarea></div></div>' +
      '<div class="q-actions"><button type="button" class="btn btn-primary btn-small" id="' + id + '-run">Calcular</button><button type="button" class="btn btn-secondary btn-small" id="' + id + '-ex">Cargar ejemplo</button></div>' +
      '<div id="' + id + '-out" aria-live="polite"></div>' +
      "</div></div>";
    var $ = function (s) { return mount.querySelector(s); };
    function weights() { return DIMS.map(function (d, i) { var v = Number($("#" + id + "-w" + i).value); $("#" + id + "-wo" + i).textContent = v; return v; }); }
    function run() {
      var pm = parseMatrix($("#" + id + "-m").value), po = parseOpp($("#" + id + "-o").value), errs = pm.errors.concat(po.errors), h = "";
      if (errs.length) h += '<div class="callout callout-advertencia"><p class="callout-title">Revisa</p><ul>' + errs.map(function (e) { return "<li>" + esc(e) + "</li>"; }).join("") + "</ul></div>";
      var m = matrix(pm.rows, weights(), $("#" + id + "-f").value.trim());
      if (pm.rows.length) {
        h += '<p class="sim-subtitle">Índice ponderado</p>' + m.ranking.map(function (r, i) {
          return '<div class="bar-row"><span><span class="bar-rank">' + (i + 1) + "</span>" + esc(r.brand) + '</span><span class="bar-track" aria-hidden="true"><span class="bar-fill" data-w="' + r.index.toFixed(1) + '"></span></span><span class="bar-val">' + f1(r.index) + "</span></div>";
        }).join("");
        h += '<p class="sim-subtitle">Distancia de ' + esc(m.focus) + ' al mejor competidor</p><div class="table-wrap" tabindex="0"><table><thead><tr><th scope="col">Dimensión</th><th scope="col" class="num">' + esc(m.focus) + '</th><th scope="col" class="num">Mejor competidor</th><th scope="col" class="num">Diferencia</th></tr></thead><tbody>' +
          m.gaps.map(function (g) { return "<tr><td>" + g.dim + '</td><td class="num">' + g.own + '</td><td class="num">' + g.best + '</td><td class="num ' + (g.gap < 0 ? "ko" : "ok") + '">' + (g.gap > 0 ? "+" : "") + g.gap + "</td></tr>"; }).join("") + "</tbody></table></div>";
      }
      var op = opportunities(po.rows);
      if (op.length) {
        h += '<p class="sim-subtitle">Oportunidades por grupo de prompts</p><div class="table-wrap" tabindex="0"><table><thead><tr><th scope="col">Grupo</th><th scope="col" class="num">Valor</th><th scope="col" class="num">Hueco</th><th scope="col" class="num">Viabilidad</th><th scope="col" class="num">Puntuación</th><th scope="col">Lectura</th></tr></thead><tbody>' +
          op.map(function (o) { return "<tr><td>" + esc(o.group) + '</td><td class="num">' + o.value + '</td><td class="num">' + f2(o.gap) + '</td><td class="num">' + o.feasibility + '</td><td class="num"><strong>' + f2(o.score) + '</strong></td><td><span class="tag ' + (o.tag === "Atacar" ? "tag-ok" : o.tag === "Defender" ? "tag-warn" : "tag-muted") + '">' + o.tag + "</span></td></tr>"; }).join("") + "</tbody></table></div>";
        h += '<p class="small muted">Puntuación = valor × hueco × viabilidad; hueco = máx(0, mejor competidor − marca). «Defender»: la marca lidera un grupo de valor alto; «Atacar»: puntuación ≥ 4. Umbrales y fórmula son convenciones didácticas: ajústalos con el cliente.</p>';
      }
      var out = $("#" + id + "-out"); out.innerHTML = h;
      out.querySelectorAll(".bar-fill[data-w]").forEach(function (b) { b.style.width = b.getAttribute("data-w") + "%"; });
    }
    $("#" + id + "-run").addEventListener("click", run);
    DIMS.forEach(function (d, i) { $("#" + id + "-w" + i).addEventListener("input", run); });
    $("#" + id + "-f").addEventListener("change", run);
    $("#" + id + "-ex").addEventListener("click", function () { $("#" + id + "-m").value = EXAMPLE_M; $("#" + id + "-o").value = EXAMPLE_O; $("#" + id + "-f").value = "Ejemplo"; DIMS.forEach(function (d, i) { $("#" + id + "-w" + i).value = DEFAULT_W[i]; }); run(); });
    $("#" + id + "-m").value = EXAMPLE_M; $("#" + id + "-o").value = EXAMPLE_O; run();
  });
})();
