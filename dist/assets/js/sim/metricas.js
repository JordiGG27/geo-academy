/* Calculadora de métricas GEO — GEOmez Academy (simplificación educativa).
   Calcula tasa de mención, de citación y de recomendación con intervalo de Wilson (95 %), cobertura de prompts
   y desglose por plataforma a partir de una tabla de respuestas codificadas. Datos de ejemplo ficticios (.example).
   Nada se envía ni se guarda. */
(function () {
  "use strict";

  var EXAMPLE = [
    "P1 | chatgpt | Delta, Ejemplo | delta.example, foro.example | Delta",
    "P1 | chatgpt | Ejemplo, Delta | ejemplo.example | Ejemplo",
    "P1 | chatgpt | Delta | delta.example | Delta",
    "P1 | perplexity | Ejemplo, Norte | ejemplo.example, revista.example | Ejemplo",
    "P1 | perplexity | Ejemplo | ejemplo.example | Ejemplo",
    "P1 | perplexity | Norte, Ejemplo | revista.example | Norte",
    "P2 | chatgpt | Delta, Norte | delta.example | Delta",
    "P2 | chatgpt | Delta | delta.example | -",
    "P2 | chatgpt | Norte, Delta | norte.example | Norte",
    "P2 | perplexity | Delta, Ejemplo, Norte | delta.example, ejemplo.example | Delta",
    "P2 | perplexity | Delta, Norte | delta.example | Delta",
    "P2 | perplexity | Ejemplo, Delta | ejemplo.example | Ejemplo",
    "P3 | chatgpt | - | wiki.example | -",
    "P3 | chatgpt | Ejemplo | wiki.example | -",
    "P3 | chatgpt | - | wiki.example | -",
    "P3 | perplexity | Ejemplo | ejemplo.example, wiki.example | -",
    "P3 | perplexity | - | wiki.example | -",
    "P3 | perplexity | Ejemplo | ejemplo.example | -"
  ].join("\n");

  function wilson(x, n, z) {
    z = z || 1.96;
    if (!n) return [0, 0];
    var p = x / n, d = 1 + z * z / n;
    var c = (p + z * z / (2 * n)) / d;
    var s = z * Math.sqrt(p * (1 - p) / n + z * z / (4 * n * n)) / d;
    return [Math.max(0, c - s), Math.min(1, c + s)];
  }
  function list(s) { s = String(s || "").trim(); if (!s || s === "-") return []; return s.split(",").map(function (x) { return x.trim(); }).filter(Boolean); }
  function norm(s) { return String(s).trim().toLowerCase(); }

  function parse(text) {
    var rows = [], errors = [];
    String(text).split("\n").forEach(function (line, i) {
      var l = line.trim(); if (!l || l.charAt(0) === "#") return;
      var p = l.split("|").map(function (x) { return x.trim(); });
      if (p.length !== 5) { errors.push("Línea " + (i + 1) + ": se esperan 5 campos separados por «|»."); return; }
      if (!p[0] || !p[1]) { errors.push("Línea " + (i + 1) + ": faltan el prompt o la plataforma."); return; }
      rows.push({ prompt: p[0], plat: p[1].toLowerCase(), brands: list(p[2]), domains: list(p[3]).map(norm), rec: p[4] === "-" ? "" : p[4] });
    });
    return { rows: rows, errors: errors };
  }

  function rate(x, n) { var w = wilson(x, n); return { x: x, n: n, p: n ? x / n : 0, lo: w[0], hi: w[1] }; }

  function compute(text, opts) {
    var p = parse(text);
    var aliases = list(opts.aliases).map(norm), dom = norm(opts.domain || ""), thr = opts.threshold == null ? 0.5 : opts.threshold;
    var recPrompts = list(opts.recPrompts).map(norm);
    function has(r) { return r.brands.some(function (b) { return aliases.indexOf(norm(b)) >= 0; }); }
    function cites(r) { return !!dom && r.domains.some(function (d) { return d === dom || d.slice(-dom.length - 1) === "." + dom; }); }
    function recd(r) { return !!r.rec && aliases.indexOf(norm(r.rec)) >= 0; }
    var rows = p.rows, n = rows.length;
    var recRows = recPrompts.length ? rows.filter(function (r) { return recPrompts.indexOf(norm(r.prompt)) >= 0; }) : rows;
    var res = {
      errors: p.errors, n: n,
      mention: rate(rows.filter(has).length, n),
      citation: rate(rows.filter(cites).length, n),
      recommendation: rate(recRows.filter(recd).length, recRows.length),
      recBase: recPrompts.length ? "prompts de recomendación (" + recPrompts.join(", ") + ")" : "todas las respuestas",
      prompts: [], platforms: []
    };
    var byP = {}, order = [];
    rows.forEach(function (r) { if (!byP[r.prompt]) { byP[r.prompt] = []; order.push(r.prompt); } byP[r.prompt].push(r); });
    order.forEach(function (k) { var s = byP[k], x = s.filter(has).length; res.prompts.push({ prompt: k, x: x, n: s.length, p: x / s.length, covered: x / s.length >= thr }); });
    res.coverage = rate(res.prompts.filter(function (q) { return q.covered; }).length, res.prompts.length);
    var byPl = {}, po = [];
    rows.forEach(function (r) { if (!byPl[r.plat]) { byPl[r.plat] = []; po.push(r.plat); } byPl[r.plat].push(r); });
    po.forEach(function (k) { var s = byPl[k]; res.platforms.push({ plat: k, mention: rate(s.filter(has).length, s.length), citation: rate(s.filter(cites).length, s.length) }); });
    return res;
  }

  window.GeoMetricas = { EXAMPLE: EXAMPLE, wilson: wilson, parse: parse, compute: compute };

  var mounts = document.querySelectorAll('.sim-mount[data-sim="metricas"]');
  if (!mounts.length) return;
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function pct(v) { return (v * 100).toFixed(1).replace(".", ",") + " %"; }
  function ci(r) { return r.n ? pct(r.lo) + " – " + pct(r.hi) : "—"; }

  mounts.forEach(function (mount, mi) {
    var id = "mt-" + mi;
    mount.innerHTML =
      '<div class="sim" role="region" aria-labelledby="' + id + '-title">' +
      '<div class="sim-head"><svg class="icon" aria-hidden="true"><use href="#i-flask-conical"></use></svg><p class="sim-title" id="' + id + '-title">Calculadora de métricas GEO</p><span class="sim-badge">Simplificación educativa</span></div>' +
      '<div class="sim-body">' +
      '<div class="sim-grid">' +
      '<div class="sim-field"><label for="' + id + '-al">Marca y alias (separados por comas)</label><input type="text" class="input" id="' + id + '-al" value="Ejemplo"></div>' +
      '<div class="sim-field"><label for="' + id + '-dom">Dominio propio</label><input type="text" class="input" id="' + id + '-dom" value="ejemplo.example"></div>' +
      '<div class="sim-field"><label for="' + id + '-rp">Prompts de recomendación (vacío = todos)</label><input type="text" class="input" id="' + id + '-rp" value="P1, P2"></div>' +
      '<div class="sim-field"><label for="' + id + '-thr">Umbral de cobertura: <output id="' + id + '-thro">50 %</output></label><input type="range" id="' + id + '-thr" min="10" max="100" step="10" value="50"></div>' +
      "</div>" +
      '<div class="sim-grid"><div class="sim-field span-all"><label for="' + id + '-in">Una respuesta por línea: prompt | plataforma | marcas mencionadas en orden (comas; «-» si ninguna) | dominios citados (comas) | marca recomendada (o «-»)</label><textarea id="' + id + '-in" class="input mono" rows="10" spellcheck="false"></textarea></div></div>' +
      '<div class="q-actions"><button type="button" class="btn btn-primary btn-small" id="' + id + '-run">Calcular</button><button type="button" class="btn btn-secondary btn-small" id="' + id + '-ex">Cargar ejemplo</button></div>' +
      '<div id="' + id + '-out" aria-live="polite"></div>' +
      "</div></div>";
    var $ = function (s) { return mount.querySelector(s); };
    function run() {
      $("#" + id + "-thro").textContent = $("#" + id + "-thr").value + " %";
      var r = compute($("#" + id + "-in").value, { aliases: $("#" + id + "-al").value, domain: $("#" + id + "-dom").value, recPrompts: $("#" + id + "-rp").value, threshold: Number($("#" + id + "-thr").value) / 100 });
      var h = "";
      if (r.errors.length) h += '<div class="callout callout-advertencia"><p class="callout-title">Revisa</p><ul>' + r.errors.map(function (e) { return "<li>" + esc(e) + "</li>"; }).join("") + "</ul></div>";
      if (!r.n) { $("#" + id + "-out").innerHTML = h + '<p class="small">Sin respuestas que analizar.</p>'; return; }
      h += '<ul class="stat-row"><li><strong>' + pct(r.mention.p) + "</strong><span>tasa de mención</span></li><li><strong>" + pct(r.citation.p) + "</strong><span>tasa de citación</span></li><li><strong>" + pct(r.recommendation.p) + "</strong><span>tasa de recomendación</span></li><li><strong>" + r.coverage.x + "/" + r.coverage.n + "</strong><span>prompts cubiertos</span></li></ul>";
      h += '<div class="table-wrap" tabindex="0"><table><caption class="small">Métricas con intervalo de Wilson al 95 %</caption><thead><tr><th scope="col">Métrica</th><th scope="col" class="num">Éxitos / base</th><th scope="col" class="num">Tasa</th><th scope="col">IC 95 %</th><th scope="col">Base</th></tr></thead><tbody>' +
        [["Mención", r.mention, "todas las respuestas"], ["Citación", r.citation, "todas las respuestas"], ["Recomendación", r.recommendation, r.recBase], ["Cobertura", r.coverage, "prompts de la batería"]].map(function (m) {
          return "<tr><td>" + m[0] + '</td><td class="num">' + m[1].x + " / " + m[1].n + '</td><td class="num"><strong>' + pct(m[1].p) + "</strong></td><td>" + ci(m[1]) + "</td><td>" + esc(m[2]) + "</td></tr>";
        }).join("") + "</tbody></table></div>";
      h += '<p class="sim-subtitle">Por plataforma</p><div class="table-wrap" tabindex="0"><table><thead><tr><th scope="col">Plataforma</th><th scope="col" class="num">Respuestas</th><th scope="col" class="num">Mención</th><th scope="col">IC 95 %</th><th scope="col" class="num">Citación</th><th scope="col">IC 95 %</th></tr></thead><tbody>' +
        r.platforms.map(function (p) { return "<tr><td>" + esc(p.plat) + '</td><td class="num">' + p.mention.n + '</td><td class="num">' + pct(p.mention.p) + "</td><td>" + ci(p.mention) + '</td><td class="num">' + pct(p.citation.p) + "</td><td>" + ci(p.citation) + "</td></tr>"; }).join("") + "</tbody></table></div>";
      h += '<p class="sim-subtitle">Cobertura por prompt</p>' + r.prompts.map(function (q) {
        return '<div class="bar-row"><span>' + esc(q.prompt) + ' <span class="muted small">(' + q.x + "/" + q.n + ')</span></span><span class="bar-track" aria-hidden="true"><span class="bar-fill" data-w="' + (q.p * 100).toFixed(1) + '"></span></span><span class="bar-val">' + pct(q.p) + (q.covered ? " ✓" : "") + "</span></div>";
      }).join("");
      h += '<p class="small muted">Con pocas respuestas por prompt o por plataforma, los intervalos son muy amplios: no saques conclusiones de diferencias que caben en ellos.</p>';
      var out = $("#" + id + "-out"); out.innerHTML = h;
      out.querySelectorAll(".bar-fill[data-w]").forEach(function (b) { b.style.width = b.getAttribute("data-w") + "%"; });
    }
    $("#" + id + "-run").addEventListener("click", run);
    $("#" + id + "-thr").addEventListener("input", run);
    $("#" + id + "-ex").addEventListener("click", function () { $("#" + id + "-in").value = EXAMPLE; $("#" + id + "-al").value = "Ejemplo"; $("#" + id + "-dom").value = "ejemplo.example"; $("#" + id + "-rp").value = "P1, P2"; run(); });
    $("#" + id + "-in").value = EXAMPLE; run();
  });
})();
