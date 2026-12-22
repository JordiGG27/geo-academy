/* Calculadora de Share of Voice — GEOmez Academy (simplificación educativa).
   Calcula la cuota de menciones, la cuota de respuestas con presencia, la cuota de primeras menciones y una
   cuota ponderada por posición (1/posición, convención didáctica) para el conjunto competitivo elegido.
   Permite quitar o añadir marcas del conjunto para ver cómo cambia el resultado. Datos ficticios. Nada se guarda. */
(function () {
  "use strict";

  var EXAMPLE = [
    "chatgpt: Delta, Ejemplo",
    "chatgpt: Ejemplo, Delta",
    "chatgpt: Delta",
    "chatgpt: Delta, Norte",
    "chatgpt: Norte, Delta, Omega",
    "chatgpt: Ejemplo",
    "perplexity: Ejemplo, Norte",
    "perplexity: Ejemplo",
    "perplexity: Norte, Ejemplo, Omega",
    "perplexity: Delta, Ejemplo, Norte",
    "perplexity: Delta, Norte",
    "perplexity: Ejemplo, Delta"
  ].join("\n");

  function parse(text) {
    var rows = [];
    String(text).split("\n").forEach(function (line) {
      var l = line.trim(); if (!l || l.charAt(0) === "#") return;
      var plat = "", body = l, k = l.indexOf(":");
      if (k > 0) { plat = l.slice(0, k).trim().toLowerCase(); body = l.slice(k + 1); }
      var seen = {}, brands = [];
      body.split(",").forEach(function (b) { b = b.trim(); if (b && b !== "-" && !seen[b.toLowerCase()]) { seen[b.toLowerCase()] = 1; brands.push(b); } });
      rows.push({ plat: plat, brands: brands });
    });
    return rows;
  }
  function brandsOf(rows) { var o = [], s = {}; rows.forEach(function (r) { r.brands.forEach(function (b) { if (!s[b]) { s[b] = 1; o.push(b); } }); }); return o; }

  function compute(rows, set, plat) {
    var inSet = {}; set.forEach(function (b) { inSet[b] = 1; });
    var sub = rows.filter(function (r) { return !plat || r.plat === plat; });
    var st = {}; set.forEach(function (b) { st[b] = { brand: b, mentions: 0, presence: 0, first: 0, weighted: 0 }; });
    var totM = 0, totW = 0, totF = 0;
    sub.forEach(function (r) {
      var list = r.brands.filter(function (b) { return inSet[b]; });
      list.forEach(function (b, i) { st[b].mentions++; st[b].presence++; st[b].weighted += 1 / (i + 1); totM++; totW += 1 / (i + 1); });
      if (list.length) { st[list[0]].first++; totF++; }
    });
    var out = set.map(function (b) {
      var s = st[b];
      return { brand: b, mentions: s.mentions, sov: totM ? s.mentions / totM : 0, presence: sub.length ? s.presence / sub.length : 0, firstShare: totF ? s.first / totF : 0, weighted: totW ? s.weighted / totW : 0 };
    });
    out.sort(function (a, b) { return b.sov - a.sov || b.weighted - a.weighted; });
    return { responses: sub.length, totalMentions: totM, brands: out };
  }

  window.GeoShareOfVoice = { EXAMPLE: EXAMPLE, parse: parse, brandsOf: brandsOf, compute: compute };

  var mounts = document.querySelectorAll('.sim-mount[data-sim="share-of-voice"]');
  if (!mounts.length) return;
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function pct(v) { return (v * 100).toFixed(1).replace(".", ",") + " %"; }

  mounts.forEach(function (mount, mi) {
    var id = "sov-" + mi, rows = [], excluded = {};
    mount.innerHTML =
      '<div class="sim" role="region" aria-labelledby="' + id + '-title">' +
      '<div class="sim-head"><svg class="icon" aria-hidden="true"><use href="#i-flask-conical"></use></svg><p class="sim-title" id="' + id + '-title">Calculadora de Share of Voice</p><span class="sim-badge">Simplificación educativa</span></div>' +
      '<div class="sim-body">' +
      '<div class="sim-grid"><div class="sim-field span-all"><label for="' + id + '-in">Una respuesta por línea: «plataforma: marca 1, marca 2…» en el orden de aparición (la plataforma es opcional; «-» si no aparece ninguna marca)</label><textarea id="' + id + '-in" class="input mono" rows="8" spellcheck="false"></textarea></div></div>' +
      '<div class="q-actions"><button type="button" class="btn btn-primary btn-small" id="' + id + '-run">Calcular</button><button type="button" class="btn btn-secondary btn-small" id="' + id + '-ex">Cargar ejemplo</button></div>' +
      '<div class="sim-grid"><div class="sim-field"><label for="' + id + '-pl">Plataforma</label><select class="input" id="' + id + '-pl"></select></div>' +
      '<fieldset class="sim-field span-all"><legend class="lbl">Conjunto competitivo (desmarca una marca para sacarla del cálculo)</legend><div id="' + id + '-set"></div></fieldset></div>' +
      '<div id="' + id + '-out" aria-live="polite"></div>' +
      "</div></div>";
    var $ = function (s) { return mount.querySelector(s); };
    function rebuild() {
      rows = parse($("#" + id + "-in").value);
      var plats = []; rows.forEach(function (r) { if (r.plat && plats.indexOf(r.plat) < 0) plats.push(r.plat); });
      var sel = $("#" + id + "-pl"), cur = sel.value;
      sel.innerHTML = '<option value="">Todas</option>' + plats.map(function (p) { return '<option value="' + esc(p) + '"' + (p === cur ? " selected" : "") + ">" + esc(p) + "</option>"; }).join("");
      $("#" + id + "-set").innerHTML = brandsOf(rows).map(function (b, i) {
        return '<label class="sim-check"><input type="checkbox" data-b="' + esc(b) + '" id="' + id + "-b" + i + '"' + (excluded[b] ? "" : " checked") + "> " + esc(b) + "</label> ";
      }).join("");
      $("#" + id + "-set").querySelectorAll("input").forEach(function (c) { c.addEventListener("change", function () { if (c.checked) delete excluded[c.getAttribute("data-b")]; else excluded[c.getAttribute("data-b")] = 1; draw(); }); });
      draw();
    }
    function draw() {
      var set = brandsOf(rows).filter(function (b) { return !excluded[b]; });
      var r = compute(rows, set, $("#" + id + "-pl").value);
      if (!r.responses || !set.length) { $("#" + id + "-out").innerHTML = '<p class="small">Sin datos para calcular.</p>'; return; }
      var h = '<p class="small">' + r.responses + " respuestas · " + r.totalMentions + " menciones de " + set.length + " marcas del conjunto.</p>";
      h += '<p class="sim-subtitle">Share of Voice por menciones</p>' + r.brands.map(function (b) {
        return '<div class="bar-row"><span>' + esc(b.brand) + ' <span class="muted small">(' + b.mentions + ')</span></span><span class="bar-track" aria-hidden="true"><span class="bar-fill" data-w="' + (b.sov * 100).toFixed(1) + '"></span></span><span class="bar-val">' + pct(b.sov) + "</span></div>";
      }).join("");
      h += '<div class="table-wrap" tabindex="0"><table><thead><tr><th scope="col">Marca</th><th scope="col" class="num">SOV (menciones)</th><th scope="col" class="num">Presencia en respuestas</th><th scope="col" class="num">Cuota de primeras menciones</th><th scope="col" class="num">Cuota ponderada (1/posición)</th></tr></thead><tbody>' +
        r.brands.map(function (b) { return "<tr><td>" + esc(b.brand) + '</td><td class="num">' + pct(b.sov) + '</td><td class="num">' + pct(b.presence) + '</td><td class="num">' + pct(b.firstShare) + '</td><td class="num">' + pct(b.weighted) + "</td></tr>"; }).join("") + "</tbody></table></div>";
      h += '<p class="small muted">La presencia es el porcentaje de respuestas en que aparece cada marca (no suma 100 %). La ponderación 1/posición es una convención didáctica. Al quitar o añadir marcas del conjunto cambian todas las cuotas, aunque las respuestas sean las mismas.</p>';
      var out = $("#" + id + "-out"); out.innerHTML = h;
      out.querySelectorAll(".bar-fill[data-w]").forEach(function (f) { f.style.width = f.getAttribute("data-w") + "%"; });
    }
    $("#" + id + "-run").addEventListener("click", rebuild);
    $("#" + id + "-pl").addEventListener("change", draw);
    $("#" + id + "-ex").addEventListener("click", function () { excluded = {}; $("#" + id + "-in").value = EXAMPLE; rebuild(); });
    $("#" + id + "-in").value = EXAMPLE; rebuild();
  });
})();
