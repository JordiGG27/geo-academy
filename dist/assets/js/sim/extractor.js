/* Extractor de menciones y citas — GEOmez Academy (simplificación educativa).
   Convierte respuestas de texto en registros codificados: marcas mencionadas (con alias, sin tildes ni mayúsculas
   y con límites de palabra), marca recomendada (regla heurística por frase), dominios citados clasificados
   (propio, competidor, tercero) y marcas de revisión. Genera filas para la calculadora de métricas y JSON.
   Datos de ejemplo ficticios (.example). Nada se envía ni se guarda. */
(function () {
  "use strict";

  var EXAMPLE_DICT = [
    "Ejemplo: ejemplo, valvulas ejemplo | ejemplo.example",
    "Delta: delta, delta valves | valvulas-delta.example",
    "Norte: norte | norte.example"].join("\n");
  var EXAMPLE_RESP = [
    "P1 | chatgpt | Para zonas ATEX, la mejor opción es Delta; Válvulas Ejemplo también ofrece modelos certificados. | https://valvulas-delta.example/atex, https://revista-industria.example/atex",
    "P1 | perplexity | Te recomiendo Ejemplo por su gama ATEX. Otra alternativa es NORTE. | https://ejemplo.example/atex, https://foro.example/h/9",
    "P2 | chatgpt | Un ejemplo de válvula de bola es la de paso total. |",
    "P3 | perplexity | La mejor opción no es Delta, sino Norte. | https://norte.example/bola"].join("\n");
  var REC = /\b(recomiendo|recomendamos|recomendaria|mejor opcion|la opcion mas adecuada|te sugiero)\b/;

  function norm(t) { return String(t).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase(); }
  function escRe(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }
  function host(u) { var m = /^[a-z]+:\/\/([^\/?#:]+)/i.exec(u.trim()); return m ? m[1].toLowerCase().replace(/^www\./, "") : ""; }

  function parseDict(text) {
    var brands = [], errors = [];
    String(text).split("\n").forEach(function (line, i) {
      line = line.trim(); if (!line) return;
      var m = /^([^:|]+):([^|]*)\|?(.*)$/.exec(line);
      if (!m) { errors.push("Línea " + (i + 1) + ": usa «Marca: alias1, alias2 | dominio1, dominio2»."); return; }
      var aliases = m[2].split(",").map(function (a) { return norm(a.trim()); }).filter(Boolean);
      if (!aliases.length) aliases = [norm(m[1].trim())];
      brands.push({ name: m[1].trim(), aliases: aliases, domains: m[3].split(",").map(function (d) { return d.trim().toLowerCase().replace(/^www\./, ""); }).filter(Boolean) });
    });
    if (!brands.length && !errors.length) errors.push("Añade al menos una marca. La primera línea es la marca propia.");
    return { brands: brands, errors: errors };
  }
  function parseResponses(text) {
    var rows = [], errors = [];
    String(text).split("\n").forEach(function (line, i) {
      if (!line.trim()) return;
      var p = line.split("|");
      if (p.length < 3) { errors.push("Línea " + (i + 1) + ": usa «prompt | plataforma | texto | url1, url2»."); return; }
      rows.push({ prompt: p[0].trim(), platform: p[1].trim(), text: p[2].trim(), urls: (p.slice(3).join("|")).split(",").map(function (u) { return u.trim(); }).filter(Boolean) });
    });
    return { rows: rows, errors: errors };
  }
  function aliasRe(a) { return new RegExp("(^|[^a-z0-9])" + escRe(a) + "(?=$|[^a-z0-9])", "g"); }
  function findBrands(text, brands) {
    var t = norm(text), out = [];
    brands.forEach(function (b) {
      var first = -1, lower = false;
      b.aliases.forEach(function (a) {
        var re = aliasRe(a), m;
        while ((m = re.exec(t))) {
          var pos = m.index + m[1].length;
          if (first < 0 || pos < first) first = pos;
          var orig = String(text).charAt(pos), before = String(text).slice(Math.max(0, pos - 2), pos);
          if (orig && orig === orig.toLowerCase() && orig !== orig.toUpperCase() && !/[.!?]\s$/.test(before) && pos > 0) lower = true;
        }
      });
      if (first >= 0) out.push({ name: b.name, pos: first, lowercase: lower });
    });
    return out.sort(function (x, y) { return x.pos - y.pos; });
  }
  function recommended(text, found, brands) {
    var sentences = norm(text).split(/[.;!?]/);
    for (var i = 0; i < sentences.length; i++) {
      if (!REC.test(sentences[i])) continue;
      var best = null;
      found.forEach(function (f) {
        var b = brands.filter(function (x) { return x.name === f.name; })[0];
        b.aliases.forEach(function (a) { var m = aliasRe(a).exec(sentences[i]); if (m && (!best || m.index < best.pos)) best = { name: f.name, pos: m.index }; });
      });
      if (best) return { name: best.name, negated: /\bno es\b|\bno\b/.test(sentences[i]) };
    }
    return { name: "", negated: false };
  }
  function process(dictText, respText) {
    var d = parseDict(dictText), r = parseResponses(respText);
    var errors = d.errors.concat(r.errors);
    if (d.errors.length) return { errors: errors, records: [] };
    var own = d.brands[0];
    var records = r.rows.map(function (x) {
      var found = findBrands(x.text, d.brands), rec = recommended(x.text, found, d.brands), reasons = [];
      var sources = x.urls.map(function (u) {
        var h = host(u), owner = null;
        d.brands.forEach(function (b) { b.domains.forEach(function (dm) { if (h === dm || h.slice(-(dm.length + 1)) === "." + dm) owner = b; }); });
        return { domain: h, type: !owner ? "tercero" : owner === own ? "propia" : "competidor" };
      }).filter(function (s) { return s.domain; });
      if (!found.length) reasons.push("sin marcas");
      found.forEach(function (f) { if (f.lowercase) reasons.push("«" + f.name + "» en minúscula: ¿palabra común?"); });
      if (rec.negated) reasons.push("recomendación con negación");
      return { prompt: x.prompt, platform: x.platform, brands: found.map(function (f) { return f.name; }), recommended: rec.name, sources: sources, review: reasons };
    });
    return { errors: errors, records: records, own: own.name };
  }
  function toRows(records) {
    return records.map(function (s) { return [s.prompt, s.platform, s.brands.join(", "), s.sources.map(function (x) { return x.domain; }).join(", "), s.recommended].join(" | "); }).join("\n");
  }

  window.GeoExtractor = { EXAMPLE_DICT: EXAMPLE_DICT, EXAMPLE_RESP: EXAMPLE_RESP, norm: norm, parseDict: parseDict, parseResponses: parseResponses, findBrands: findBrands, process: process, toRows: toRows };

  var mounts = document.querySelectorAll('.sim-mount[data-sim="extractor"]');
  if (!mounts.length) return;
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  mounts.forEach(function (mount, mi) {
    var id = "ext-" + mi;
    mount.innerHTML =
      '<div class="sim" role="region" aria-labelledby="' + id + '-title">' +
      '<div class="sim-head"><svg class="icon" aria-hidden="true"><use href="#i-flask-conical"></use></svg><p class="sim-title" id="' + id + '-title">Extractor de menciones y citas</p><span class="sim-badge">Simplificación educativa</span></div>' +
      '<div class="sim-body">' +
      '<div class="sim-grid"><div class="sim-field span-all"><label for="' + id + '-dict">Diccionario: «Marca: alias1, alias2 | dominio1, dominio2» (la primera línea es la marca propia)</label><textarea id="' + id + '-dict" class="input mono" rows="4" spellcheck="false"></textarea></div>' +
      '<div class="sim-field span-all"><label for="' + id + '-resp">Respuestas: «prompt | plataforma | texto | url1, url2», una por línea</label><textarea id="' + id + '-resp" class="input mono" rows="7" spellcheck="false"></textarea></div></div>' +
      '<div class="q-actions"><button type="button" class="btn btn-primary btn-small" id="' + id + '-run">Procesar</button><button type="button" class="btn btn-secondary btn-small" id="' + id + '-ex">Cargar ejemplo</button><button type="button" class="btn btn-secondary btn-small" id="' + id + '-dl">Descargar JSON</button></div>' +
      '<div id="' + id + '-out" aria-live="polite"></div>' +
      '<div class="sim-field span-all"><label for="' + id + '-rows">Filas para la calculadora de métricas (15.1)</label><textarea id="' + id + '-rows" class="input mono" rows="5" readonly></textarea></div>' +
      "</div></div>";
    var $ = function (s) { return mount.querySelector(s); }, last = null;
    function run() {
      var r = process($("#" + id + "-dict").value, $("#" + id + "-resp").value), h = "";
      last = r;
      if (r.errors.length) h += '<div class="callout callout-advertencia"><ul>' + r.errors.map(function (e) { return "<li>" + esc(e) + "</li>"; }).join("") + "</ul></div>";
      if (r.records.length) {
        var nRev = r.records.filter(function (x) { return x.review.length; }).length;
        h += "<p><strong>" + r.records.length + "</strong> respuestas procesadas; <strong>" + nRev + "</strong> marcadas para revisión manual.</p>";
        h += '<div class="table-wrap" tabindex="0"><table><thead><tr><th scope="col">Prompt</th><th scope="col">Plataforma</th><th scope="col">Marcas (en orden)</th><th scope="col">Recomendada</th><th scope="col">Fuentes</th><th scope="col">Revisar</th></tr></thead><tbody>' +
          r.records.map(function (x) {
            return "<tr><td>" + esc(x.prompt) + "</td><td>" + esc(x.platform) + "</td><td>" + esc(x.brands.join(", ") || "—") + "</td><td>" + esc(x.recommended || "—") + "</td><td>" +
              (x.sources.map(function (s) { return '<span class="mono">' + esc(s.domain) + "</span> (" + s.type + ")"; }).join("<br>") || "—") + "</td><td>" + esc(x.review.join("; ") || "—") + "</td></tr>";
          }).join("") + "</tbody></table></div>";
        h += '<p class="small muted">Reglas simples: alias con límites de palabra sin tildes ni mayúsculas, recomendación por frase con expresiones fijas, minúscula como señal de palabra común. Valida siempre con una muestra revisada a mano.</p>';
      }
      $("#" + id + "-out").innerHTML = h;
      $("#" + id + "-rows").value = r.records.length ? toRows(r.records) : "";
    }
    $("#" + id + "-run").addEventListener("click", run);
    $("#" + id + "-ex").addEventListener("click", function () { $("#" + id + "-dict").value = EXAMPLE_DICT; $("#" + id + "-resp").value = EXAMPLE_RESP; run(); });
    $("#" + id + "-dl").addEventListener("click", function () {
      if (!last || !last.records.length) return;
      var blob = new Blob([JSON.stringify(last.records, null, 1) + "\n"], { type: "application/json" });
      var a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "registros-codificados.json";
      document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
    });
    $("#" + id + "-dict").value = EXAMPLE_DICT; $("#" + id + "-resp").value = EXAMPLE_RESP; run();
  });
})();
