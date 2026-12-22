/* Matriz de priorización — GEOmez Academy (simplificación educativa).
   Dos modos: grupos de prompts (valor comercial × probabilidad de influencia ÷ esfuerzo) y acciones de una auditoría
   (impacto × peso de la evidencia ÷ media de esfuerzo y coste). Las fórmulas son una convención de esta formación,
   no un estándar. Dibuja un gráfico de dispersión en SVG. Nada se envía ni se guarda. */
(function () {
  "use strict";
  var EVW = { A: 1, B: 0.8, C: 0.5, D: 0.2 };
  var MODES = {
    prompts: {
      label: "Grupos de prompts (lección 8.5)",
      cols: ["Grupo", "Valor (1–5)", "Influencia (1–5)", "Esfuerzo (1–5)"],
      formula: "Puntuación = valor comercial × probabilidad de influencia ÷ esfuerzo (de 0,2 a 25).",
      x: "Esfuerzo", y: "Valor × influencia",
      example: "Válvulas para vapor: recomendación de proveedor | 5 | 3 | 2\nVálvulas ATEX: requisitos normativos | 4 | 4 | 3\nComparativa con Atlas Valves | 5 | 2 | 2\nMantenimiento: cada cuánto revisar | 2 | 4 | 1\nPrecio de válvulas de bola | 3 | 1 | 2\nPlanta química a 180 °C: opciones | 5 | 3 | 5"
    },
    acciones: {
      label: "Acciones de una auditoría (lección 18.7)",
      cols: ["Acción", "Impacto (1–5)", "Evidencia (A–D)", "Esfuerzo (1–5)", "Coste (1–5)"],
      formula: "Puntuación = impacto × peso de la evidencia (A 1 · B 0,8 · C 0,5 · D 0,2) ÷ media de esfuerzo y coste.",
      x: "Esfuerzo y coste (media)", y: "Impacto × evidencia",
      example: "Desbloquear OAI-SearchBot en el WAF | 5 | A | 1 | 1\nConsolidar páginas duplicadas de servicio | 4 | A | 3 | 2\nCorregir datos de la empresa en directorios | 3 | C | 2 | 1\nPublicar estudio propio con datos | 4 | C | 5 | 4\nAñadir llms.txt | 1 | D | 1 | 1\nSaneamiento de datos estructurados | 3 | A | 2 | 2"
    }
  };

  function num(v, lo, hi) { var n = Number(String(v).replace(",", ".")); return isFinite(n) && n >= lo && n <= hi ? n : null; }

  function parse(mode, text) {
    var rows = [], errors = [];
    String(text || "").split(/\r?\n/).forEach(function (l, i) {
      if (!l.trim()) return;
      var p = l.split("|").map(function (x) { return x.trim(); });
      if (mode === "prompts") {
        var v = num(p[1], 1, 5), inf = num(p[2], 1, 5), e = num(p[3], 1, 5);
        if (p.length !== 4 || !p[0] || v === null || inf === null || e === null) { errors.push("Línea " + (i + 1) + ": usa «grupo | valor | influencia | esfuerzo» con valores de 1 a 5."); return; }
        rows.push({ name: p[0], y: v * inf, x: e, score: v * inf / e, parts: [v, inf, e] });
      } else {
        var im = num(p[1], 1, 5), ev = String(p[2] || "").toUpperCase(), ef = num(p[3], 1, 5), co = num(p[4], 1, 5);
        if (p.length !== 5 || !p[0] || im === null || !EVW[ev] || ef === null || co === null) { errors.push("Línea " + (i + 1) + ": usa «acción | impacto | evidencia A–D | esfuerzo | coste»."); return; }
        var cost = (ef + co) / 2;
        rows.push({ name: p[0], y: im * EVW[ev], x: cost, score: im * EVW[ev] / cost, parts: [im, ev, ef, co] });
      }
    });
    return { rows: rows, errors: errors };
  }

  function tier(mode, s) {
    if (mode === "prompts") return s >= 6 ? "Alta" : s >= 3 ? "Media" : "Baja";
    return s >= 2.5 ? "Alta" : s >= 1.2 ? "Media" : "Baja";
  }

  function rank(mode, text) {
    var r = parse(mode, text);
    r.rows.forEach(function (x) { x.score = Math.round(x.score * 100) / 100; x.tier = tier(mode, x.score); });
    r.rows.sort(function (a, b) { return b.score - a.score || a.x - b.x || a.name.localeCompare(b.name); });
    return r;
  }

  window.GeoPriority = { MODES: MODES, EVW: EVW, parse: parse, rank: rank, tier: tier };

  var mounts = document.querySelectorAll('.sim-mount[data-sim="priorizacion"]');
  if (!mounts.length) return;
  var NS = "http://www.w3.org/2000/svg";
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function el(n, a, t) { var e = document.createElementNS(NS, n); for (var k in a) e.setAttribute(k, a[k]); if (t != null) e.textContent = t; return e; }
  function fmt(n) { return String(n).replace(".", ","); }

  function chart(mode, rows) {
    var W = 640, H = 380, L = 56, R = 20, T = 20, B = 50, M = MODES[mode];
    var ymax = mode === "prompts" ? 25 : 5, xmin = 1, xmax = 5;
    var sx = function (v) { return L + (v - xmin) / (xmax - xmin) * (W - L - R); }, sy = function (v) { return H - B - v / ymax * (H - T - B); };
    var svg = el("svg", { viewBox: "0 0 " + W + " " + H, "class": "prio-svg", role: "img", "aria-label": "Gráfico de dispersión: " + M.y + " frente a " + M.x + "; arriba a la izquierda, lo más prioritario." });
    svg.appendChild(el("rect", { x: L, y: T, width: (W - L - R) / 2, height: (H - T - B) / 2, "class": "prio-quick" }));
    svg.appendChild(el("text", { x: L + 8, y: T + 16, "class": "prio-qlabel" }, "Prioridad: alto valor, poco esfuerzo"));
    svg.appendChild(el("line", { x1: L, y1: H - B, x2: W - R, y2: H - B, "class": "prio-axis" }));
    svg.appendChild(el("line", { x1: L, y1: T, x2: L, y2: H - B, "class": "prio-axis" }));
    [1, 2, 3, 4, 5].forEach(function (v) { svg.appendChild(el("text", { x: sx(v), y: H - B + 16, "text-anchor": "middle", "class": "prio-tick" }, String(v))); });
    [0, ymax / 2, ymax].forEach(function (v) { svg.appendChild(el("text", { x: L - 8, y: sy(v) + 4, "text-anchor": "end", "class": "prio-tick" }, fmt(v))); });
    svg.appendChild(el("text", { x: (L + W - R) / 2, y: H - 10, "text-anchor": "middle", "class": "prio-axlabel" }, M.x + " (más a la derecha, más caro)"));
    svg.appendChild(el("text", { x: 14, y: (T + H - B) / 2, "text-anchor": "middle", transform: "rotate(-90 14 " + (T + H - B) / 2 + ")", "class": "prio-axlabel" }, M.y));
    rows.forEach(function (r, i) {
      var g = el("g", { "class": "prio-pt prio-" + r.tier.toLowerCase() });
      g.appendChild(el("circle", { cx: sx(r.x), cy: sy(r.y), r: 13 }));
      g.appendChild(el("text", { x: sx(r.x), y: sy(r.y) + 4, "text-anchor": "middle" }, String(i + 1)));
      g.appendChild(el("title", {}, (i + 1) + ". " + r.name + " — puntuación " + fmt(r.score)));
      svg.appendChild(g);
    });
    return svg;
  }

  mounts.forEach(function (mount, mi) {
    var id = "pr-" + mi, lessonMode = (mount.getAttribute("data-mode") || "");
    mount.innerHTML =
      '<div class="sim" role="region" aria-labelledby="' + id + '-title">' +
      '<div class="sim-head"><svg class="icon" aria-hidden="true"><use href="#i-flask-conical"></use></svg><p class="sim-title" id="' + id + '-title">Matriz de priorización</p><span class="sim-badge">Simplificación educativa</span></div>' +
      '<div class="sim-body">' +
      '<div class="sim-field"><label for="' + id + '-m">Qué priorizas</label><select id="' + id + '-m" class="input">' + Object.keys(MODES).map(function (k) { return '<option value="' + k + '">' + MODES[k].label + "</option>"; }).join("") + "</select></div>" +
      '<div class="sim-field span-all"><label for="' + id + '-tx" id="' + id + '-lbl"></label><textarea id="' + id + '-tx" class="input mono" rows="7" spellcheck="false"></textarea><p class="hint" id="' + id + '-f"></p></div>' +
      '<div class="q-actions"><button type="button" class="btn btn-primary btn-small" id="' + id + '-run">Calcular prioridad</button><button type="button" class="btn btn-secondary btn-small" id="' + id + '-ex">Cargar ejemplo</button></div>' +
      '<div id="' + id + '-out" aria-live="polite"></div></div></div>';
    var $ = function (s) { return mount.querySelector(s); }, sel = $("#" + id + "-m"), tx = $("#" + id + "-tx"), out = $("#" + id + "-out");
    if (MODES[lessonMode]) sel.value = lessonMode;
    function labels() { var M = MODES[sel.value]; $("#" + id + "-lbl").textContent = "Una fila por línea: " + M.cols.join(" | "); $("#" + id + "-f").textContent = M.formula + " Los umbrales Alta, Media y Baja son orientativos."; }
    function run() {
      var mode = sel.value, r = rank(mode, tx.value), M = MODES[mode];
      var html = "";
      if (r.errors.length) html += '<div class="callout callout-advertencia"><p class="callout-title">Filas no válidas</p><ul>' + r.errors.map(function (e) { return "<li>" + esc(e) + "</li>"; }).join("") + "</ul></div>";
      html += '<div class="table-wrap" tabindex="0"><table class="prio-table"><thead><tr><th scope="col" class="num">#</th>' + M.cols.map(function (c, i) { return '<th scope="col"' + (i ? ' class="num"' : "") + ">" + esc(c) + "</th>"; }).join("") + '<th scope="col" class="num">Puntuación</th><th scope="col">Prioridad</th></tr></thead><tbody>' +
        r.rows.map(function (x, i) { return '<tr><td class="num">' + (i + 1) + "</td><td>" + esc(x.name) + "</td>" + x.parts.map(function (p) { return '<td class="num">' + esc(fmt(p)) + "</td>"; }).join("") + '<td class="num"><strong>' + fmt(x.score) + '</strong></td><td><span class="tag prio-tag-' + x.tier.toLowerCase() + '">' + x.tier + "</span></td></tr>"; }).join("") + "</tbody></table></div>";
      out.innerHTML = html;
      if (r.rows.length) { var w = document.createElement("div"); w.className = "graph-wrap"; w.appendChild(chart(mode, r.rows)); out.appendChild(w); }
    }
    sel.addEventListener("change", function () { labels(); tx.value = MODES[sel.value].example; run(); });
    $("#" + id + "-run").addEventListener("click", run);
    $("#" + id + "-ex").addEventListener("click", function () { tx.value = MODES[sel.value].example; run(); });
    labels(); tx.value = MODES[sel.value].example; run();
  });
})();
