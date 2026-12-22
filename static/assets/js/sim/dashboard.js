/* Maqueta de cuadro de mando GEO — GEOmez Academy (simplificación educativa).
   Dibuja con Chart.js (incluido en el proyecto, licencia MIT) series de tasa de mención con bandas de Wilson,
   Share of Voice y sesiones del canal de asistentes, con DATOS FICTICIOS. Marca si la variación del último mes
   es concluyente (prueba z de dos proporciones). No conecta con ningún servicio. Nada se envía ni se guarda. */
(function () {
  "use strict";

  var MONTHS = ["2026-06", "2026-07", "2026-08", "2026-09", "2026-10", "2026-11"];
  var DATA = {
    n: 120,
    mentions: { // apariciones de la marca sobre 120 respuestas al mes (FICTICIO)
      "ChatGPT": [33, 36, 35, 40, 42, 54],
      "Perplexity": [55, 52, 58, 57, 61, 58],
      "AI Mode": [14, 17, 15, 19, 22, 21]
    },
    sov: { // menciones del último mes por marca y plataforma (FICTICIO)
      "ChatGPT": { "Ejemplo": 54, "Delta": 61, "Norte": 30, "Omega": 12 },
      "Perplexity": { "Ejemplo": 58, "Delta": 44, "Norte": 41, "Omega": 9 },
      "AI Mode": { "Ejemplo": 21, "Delta": 35, "Norte": 18, "Omega": 15 }
    },
    sessions: { // sesiones del canal propio de asistentes en GA4 (FICTICIO)
      "ChatGPT": [61, 70, 66, 82, 95, 118],
      "Perplexity": [12, 10, 15, 14, 18, 17],
      "AI Mode": null // las visitas desde AI Mode llegan como orgánico: se miden en Search Console
    }
  };

  function wilson(x, n, z) {
    z = z || 1.96; if (!n) return [0, 1];
    var p = x / n, d = 1 + z * z / n, c = (p + z * z / (2 * n)) / d, s = z * Math.sqrt(p * (1 - p) / n + z * z / (4 * n * n)) / d;
    return [Math.max(0, c - s), Math.min(1, c + s)];
  }
  function erf(x) { var s = x < 0 ? -1 : 1; x = Math.abs(x); var t = 1 / (1 + 0.3275911 * x); return s * (1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x)); }
  function compare(x1, n1, x2, n2) {
    var p1 = x1 / n1, p2 = x2 / n2, pc = (x1 + x2) / (n1 + n2), se = Math.sqrt(pc * (1 - pc) * (1 / n1 + 1 / n2));
    var z = se ? (p2 - p1) / se : 0; return { diff: p2 - p1, z: z, p: 2 * (1 - 0.5 * (1 + erf(Math.abs(z) / Math.SQRT2))) };
  }
  function series(plat) {
    return DATA.mentions[plat].map(function (x, i) { var w = wilson(x, DATA.n); return { month: MONTHS[i], x: x, n: DATA.n, rate: x / DATA.n, lo: w[0], hi: w[1] }; });
  }
  function lastChange(plat) { var m = DATA.mentions[plat], k = m.length; return compare(m[k - 2], DATA.n, m[k - 1], DATA.n); }
  function sov(plat) {
    var b = DATA.sov[plat], tot = 0, k; for (k in b) tot += b[k];
    return Object.keys(b).map(function (name) { return { brand: name, mentions: b[name], share: b[name] / tot }; }).sort(function (a, c) { return c.share - a.share; });
  }

  window.GeoDashboard = { MONTHS: MONTHS, DATA: DATA, wilson: wilson, compare: compare, series: series, lastChange: lastChange, sov: sov };

  var mounts = document.querySelectorAll('.sim-mount[data-sim="dashboard"]');
  if (!mounts.length) return;
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function pct(v, d) { return (v * 100).toFixed(d == null ? 1 : d).replace(".", ",") + " %"; }
  function cssVar(name, fb) { var v = getComputedStyle(document.documentElement).getPropertyValue(name).trim(); return /^#[0-9a-f]{6}$/i.test(v) ? v : fb; }

  mounts.forEach(function (mount, mi) {
    var id = "db-" + mi, charts = [];
    mount.innerHTML =
      '<div class="sim" role="region" aria-labelledby="' + id + '-title">' +
      '<div class="sim-head"><svg class="icon" aria-hidden="true"><use href="#i-flask-conical"></use></svg><p class="sim-title" id="' + id + '-title">Maqueta de cuadro de mando GEO</p><span class="sim-badge">Datos ficticios</span></div>' +
      '<div class="sim-body">' +
      '<div class="sim-grid"><div class="sim-field"><label for="' + id + '-pl">Plataforma</label><select class="input" id="' + id + '-pl">' + Object.keys(DATA.mentions).map(function (p) { return "<option>" + esc(p) + "</option>"; }).join("") + "</select></div></div>" +
      '<div id="' + id + '-kpi" aria-live="polite"></div>' +
      '<p class="sim-subtitle">Tasa de mención mensual con intervalo de Wilson (95 %), n = ' + DATA.n + ' respuestas al mes</p>' +
      '<div class="chart-box"><canvas id="' + id + '-c1" role="img" aria-label="Serie mensual de la tasa de mención con su intervalo; los datos están en la tabla siguiente"></canvas></div>' +
      '<details class="small"><summary>Ver los datos de la serie</summary><div id="' + id + '-t1"></div></details>' +
      '<div class="sim-grid">' +
      '<div><p class="sim-subtitle">Share of Voice del último mes</p><div class="chart-box"><canvas id="' + id + '-c2" role="img" aria-label="Share of Voice por marca en el último mes; los datos están en la tabla siguiente"></canvas></div><div id="' + id + '-t2"></div></div>' +
      '<div><p class="sim-subtitle">Sesiones del canal de asistentes (GA4)</p><div class="chart-box"><canvas id="' + id + '-c3" role="img" aria-label="Sesiones mensuales del canal de asistentes"></canvas></div><div id="' + id + '-t3"></div></div>' +
      "</div>" +
      '<p class="small muted">Maqueta con datos ficticios. Cada bloque viene de una fuente distinta (laboratorio propio, laboratorio propio, GA4) y no se suman entre sí.</p>' +
      "</div></div>";
    var $ = function (s) { return mount.querySelector(s); };

    function draw() {
      var plat = $("#" + id + "-pl").value, s = series(plat), ch = lastChange(plat), last = s[s.length - 1], sv = sov(plat);
      var concl = ch.p < 0.05;
      $("#" + id + "-kpi").innerHTML = '<ul class="stat-row"><li><strong>' + pct(last.rate) + "</strong><span>mención en " + esc(last.month) + " (" + pct(last.lo, 0) + "–" + pct(last.hi, 0) + ")</span></li>" +
        "<li><strong>" + (ch.diff >= 0 ? "+" : "") + (ch.diff * 100).toFixed(1).replace(".", ",") + "</strong><span>puntos frente al mes anterior</span></li>" +
        '<li><strong><span class="tag ' + (concl ? "tag-ok" : "tag-warn") + '">' + (concl ? "Concluyente" : "No concluyente") + "</span></strong><span>p = " + ch.p.toFixed(3).replace(".", ",") + "</span></li>" +
        "<li><strong>" + pct(sv.filter(function (b) { return b.brand === "Ejemplo"; })[0].share) + "</strong><span>Share of Voice de Ejemplo</span></li></ul>";
      $("#" + id + "-t1").innerHTML = '<div class="table-wrap" tabindex="0"><table><thead><tr><th scope="col">Mes</th><th scope="col" class="num">Apariciones</th><th scope="col" class="num">Tasa</th><th scope="col">IC 95 %</th></tr></thead><tbody>' +
        s.map(function (r) { return "<tr><td>" + r.month + '</td><td class="num">' + r.x + "/" + r.n + '</td><td class="num">' + pct(r.rate) + "</td><td>" + pct(r.lo) + " – " + pct(r.hi) + "</td></tr>"; }).join("") + "</tbody></table></div>";
      $("#" + id + "-t2").innerHTML = '<p class="small">' + sv.map(function (b) { return esc(b.brand) + " " + pct(b.share) + " (" + b.mentions + ")"; }).join(" · ") + "</p>";
      var sess = DATA.sessions[plat];
      $("#" + id + "-c3").parentNode.hidden = !sess;
      $("#" + id + "-t3").innerHTML = sess ? '<p class="small">' + MONTHS.map(function (m, i) { return m + ": " + sess[i]; }).join(" · ") + ". Cifra mínima: no incluye visitas sin referente.</p>" : '<p class="small">Sin dato en GA4: las visitas desde AI Mode llegan como búsqueda orgánica. Consulta el informe de IA generativa de Search Console.</p>';

      if (!window.Chart) { mount.querySelectorAll(".chart-box").forEach(function (b) { b.textContent = "Gráfico no disponible (Chart.js no cargado); los datos están en las tablas."; }); return; }
      charts.forEach(function (c) { c.destroy(); }); charts = [];
      var accent = cssVar("--accent", "#2f5bd3"), muted = cssVar("--text-muted", "#667"), border = cssVar("--border", "#ccd"), text = cssVar("--text", "#111");
      var Chart = window.Chart;
      Chart.defaults.color = text; Chart.defaults.borderColor = border; Chart.defaults.font.family = getComputedStyle(document.body).fontFamily;
      var labels = s.map(function (r) { return r.month; });
      charts.push(new Chart($("#" + id + "-c1"), {
        type: "line",
        data: { labels: labels, datasets: [
          { label: "IC inferior", data: s.map(function (r) { return +(r.lo * 100).toFixed(1); }), borderColor: "transparent", pointRadius: 0, fill: false },
          { label: "IC superior", data: s.map(function (r) { return +(r.hi * 100).toFixed(1); }), borderColor: "transparent", backgroundColor: accent + "33", pointRadius: 0, fill: "-1" },
          { label: "Tasa de mención (%)", data: s.map(function (r) { return +(r.rate * 100).toFixed(1); }), borderColor: accent, backgroundColor: accent, tension: 0.2 }
        ] },
        options: { responsive: true, maintainAspectRatio: false, animation: false, scales: { y: { min: 0, max: 100, title: { display: true, text: "%" } } },
          plugins: { legend: { labels: { filter: function (it) { return it.text.indexOf("IC") !== 0; } } } } }
      }));
      charts.push(new Chart($("#" + id + "-c2"), {
        type: "bar",
        data: { labels: sv.map(function (b) { return b.brand; }), datasets: [{ label: "Share of Voice (%)", data: sv.map(function (b) { return +(b.share * 100).toFixed(1); }),
          backgroundColor: sv.map(function (b) { return b.brand === "Ejemplo" ? accent : muted; }) }] },
        options: { responsive: true, maintainAspectRatio: false, animation: false, indexAxis: "y", plugins: { legend: { display: false } }, scales: { x: { min: 0, max: 100 } } }
      }));
      if (sess) charts.push(new Chart($("#" + id + "-c3"), {
        type: "bar",
        data: { labels: labels, datasets: [{ label: "Sesiones", data: sess, backgroundColor: accent }] },
        options: { responsive: true, maintainAspectRatio: false, animation: false, plugins: { legend: { display: false } } }
      }));
    }
    $("#" + id + "-pl").addEventListener("change", draw);
    new MutationObserver(function () { draw(); }).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme", "class"] });
    draw();
  });
})();
