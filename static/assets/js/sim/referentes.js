/* Probador de regex de referentes — GEOmez Academy (simplificación educativa).
   Prueba una expresión regular contra una lista de valores de «fuente de la sesión» como lo haría una condición de
   un grupo de canales de GA4: coincidencia completa y sin distinguir mayúsculas (ambas opciones se pueden cambiar).
   Usa el motor de JavaScript, no RE2: avisa de construcciones que RE2 no admite. Nada se envía ni se guarda. */
(function () {
  "use strict";

  var DEFAULT_RE = "(.*\\.)?(chatgpt\\.com|chat\\.openai\\.com|perplexity\\.ai|gemini\\.google\\.com|copilot\\.microsoft\\.com|claude\\.ai|chat\\.deepseek\\.com|grok\\.com)";
  var NAIVE_RE = ".*(chatgpt|perplexity|gemini|copilot|claude).*";
  var EXAMPLE = ["chatgpt.com", "ChatGPT.com", "www.perplexity.ai", "gemini.google.com", "copilot.microsoft.com", "claude.ai",
    "google", "bing", "(direct)", "chatgpt.com.example", "notchatgpt.com", "claude-guia.example", "perplexity-alternativas.example", "newsletter"].join("\n");

  function unsupported(re) {
    var w = [];
    if (/\(\?[=!]/.test(re)) w.push("Lookahead (?= …) o (?! …): RE2 no lo admite.");
    if (/\(\?<[=!]/.test(re)) w.push("Lookbehind (?<= …) o (?<! …): RE2 no lo admite.");
    if (/\\[1-9]/.test(re)) w.push("Referencia hacia atrás (\\1…): RE2 no la admite.");
    if (/[a-z0-9]\.(com|ai|org|net|es|io)\b/i.test(re.replace(/\\\./g, ""))) w.push("Hay puntos sin escapar delante de un dominio: «.» significa «cualquier carácter»; usa «\\.».");
    return w;
  }
  function build(re, opts) {
    var src = opts.full ? "^(?:" + re + ")$" : re;
    return new RegExp(src, opts.ci ? "i" : "");
  }
  function test(re, values, opts) {
    opts = opts || { full: true, ci: true };
    var rx;
    try { rx = build(re, opts); } catch (e) { return { error: "La expresión no es válida: " + e.message, rows: [], warnings: unsupported(re) }; }
    var rows = values.map(function (v) { return { value: v, match: rx.test(v) }; });
    return { error: "", rows: rows, matches: rows.filter(function (r) { return r.match; }).length, warnings: unsupported(re) };
  }

  window.GeoReferentes = { DEFAULT_RE: DEFAULT_RE, NAIVE_RE: NAIVE_RE, EXAMPLE: EXAMPLE, test: test, unsupported: unsupported };

  var mounts = document.querySelectorAll('.sim-mount[data-sim="referentes"]');
  if (!mounts.length) return;
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  mounts.forEach(function (mount, mi) {
    var id = "ref-" + mi;
    mount.innerHTML =
      '<div class="sim" role="region" aria-labelledby="' + id + '-title">' +
      '<div class="sim-head"><svg class="icon" aria-hidden="true"><use href="#i-flask-conical"></use></svg><p class="sim-title" id="' + id + '-title">Probador de regex de referentes</p><span class="sim-badge">Simplificación educativa</span></div>' +
      '<div class="sim-body">' +
      '<div class="sim-grid"><div class="sim-field span-all"><label for="' + id + '-re">Expresión regular (condición «coincide con la expresión regular»)</label><input type="text" class="input mono" id="' + id + '-re" spellcheck="false" autocomplete="off"></div>' +
      '<label class="sim-check"><input type="checkbox" id="' + id + '-full" checked> Coincidencia completa (como GA)</label>' +
      '<label class="sim-check"><input type="checkbox" id="' + id + '-ci" checked> Sin distinguir mayúsculas (como las condiciones de grupos de canales)</label></div>' +
      '<div class="sim-grid"><div class="sim-field span-all"><label for="' + id + '-in">Valores de «fuente de la sesión», uno por línea</label><textarea id="' + id + '-in" class="input mono" rows="8" spellcheck="false"></textarea></div></div>' +
      '<div class="q-actions"><button type="button" class="btn btn-primary btn-small" id="' + id + '-run">Probar</button><button type="button" class="btn btn-secondary btn-small" id="' + id + '-strict">Regex estricta</button><button type="button" class="btn btn-secondary btn-small" id="' + id + '-naive">Regex ingenua</button><button type="button" class="btn btn-secondary btn-small" id="' + id + '-ex">Cargar fuentes de ejemplo</button></div>' +
      '<div id="' + id + '-out" aria-live="polite"></div>' +
      "</div></div>";
    var $ = function (s) { return mount.querySelector(s); };
    function run() {
      var values = $("#" + id + "-in").value.split("\n").map(function (s) { return s.trim(); }).filter(Boolean);
      var r = test($("#" + id + "-re").value, values, { full: $("#" + id + "-full").checked, ci: $("#" + id + "-ci").checked });
      var h = "";
      if (r.warnings.length) h += '<div class="callout callout-advertencia"><p class="callout-title">Avisos</p><ul>' + r.warnings.map(function (w) { return "<li>" + esc(w) + "</li>"; }).join("") + "</ul></div>";
      if (r.error) { $("#" + id + "-out").innerHTML = h + '<div class="callout callout-advertencia"><p>' + esc(r.error) + "</p></div>"; return; }
      h += '<p><strong>' + r.matches + "</strong> de " + r.rows.length + " valores coinciden.</p>";
      h += '<div class="table-wrap" tabindex="0"><table><thead><tr><th scope="col">Fuente de la sesión</th><th scope="col">¿Entra en el canal?</th></tr></thead><tbody>' +
        r.rows.map(function (x) { return '<tr><td class="mono">' + esc(x.value) + '</td><td class="' + (x.match ? "ok" : "") + '">' + (x.match ? "Sí" : "No") + "</td></tr>"; }).join("") + "</tbody></table></div>";
      h += '<p class="small muted">El probador usa el motor de expresiones de JavaScript; GA usa RE2. La lista de asistentes es un ejemplo: compárala con las fuentes reales de tu propiedad.</p>';
      $("#" + id + "-out").innerHTML = h;
    }
    $("#" + id + "-run").addEventListener("click", run);
    $("#" + id + "-full").addEventListener("change", run);
    $("#" + id + "-ci").addEventListener("change", run);
    $("#" + id + "-strict").addEventListener("click", function () { $("#" + id + "-re").value = DEFAULT_RE; run(); });
    $("#" + id + "-naive").addEventListener("click", function () { $("#" + id + "-re").value = NAIVE_RE; run(); });
    $("#" + id + "-ex").addEventListener("click", function () { $("#" + id + "-in").value = EXAMPLE; run(); });
    $("#" + id + "-re").value = DEFAULT_RE; $("#" + id + "-in").value = EXAMPLE; run();
  });
})();
