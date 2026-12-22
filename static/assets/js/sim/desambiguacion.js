/* Reconocimiento de entidades y desambiguación (entity linking) — GEOmez Academy (simplificación educativa).
   Sigue el esquema clásico descrito por Shen, Wang y Han (S124): detección de menciones con un diccionario de nombres,
   generación de candidatos, puntuación por popularidad previa, similitud de contexto y coherencia, y NIL por umbral.
   La base de conocimiento es pequeña y en parte ficticia (empresas .example). No se envía ni se guarda nada. */
(function () {
  "use strict";

  /* Candidatos: id, nombre, tipo, menciones (formas de superficie), prior (popularidad relativa entre homónimos), contexto, relacionadas */
  var KB = [
    { id: "atlas-valvulas", name: "Atlas Válvulas (empresa ficticia)", type: "Organization", forms: ["atlas"], prior: 0.05, ctx: ["válvula", "válvulas", "fábrica", "industrial", "presión", "fabricante", "catálogo", "dn50", "producir"], rel: ["sabadell-ciudad"] },
    { id: "atlas-cordillera", name: "Cordillera del Atlas", type: "Place", forms: ["atlas"], prior: 0.45, ctx: ["montaña", "montañas", "cordillera", "senderismo", "ruta", "cumbre", "marruecos"], rel: ["marrakech"] },
    { id: "atlas-titan", name: "Atlas (mitología griega)", type: "Concept", forms: ["atlas"], prior: 0.30, ctx: ["titán", "mitología", "griega", "cielo", "dioses", "sostenía", "zeus"], rel: [] },
    { id: "atlas-libro", name: "Atlas (libro de mapas)", type: "Concept", forms: ["atlas"], prior: 0.20, ctx: ["mapas", "mapa", "geografía", "libro", "escolar", "páginas"], rel: [] },
    { id: "sabadell-ciudad", name: "Sabadell (ciudad)", type: "Place", forms: ["sabadell"], prior: 0.85, ctx: ["ciudad", "barcelona", "vallès", "fábrica", "polígono"], rel: ["atlas-valvulas"] },
    { id: "sabadell-sa", name: "Sabadell Ejemplo, S.A. (empresa ficticia homónima)", type: "Organization", forms: ["sabadell"], prior: 0.15, ctx: ["seguros", "póliza", "cliente", "oficina"], rel: [] },
    { id: "marrakech", name: "Marrakech (ciudad)", type: "Place", forms: ["marrakech"], prior: 1, ctx: ["ciudad", "marruecos", "medina"], rel: ["atlas-cordillera"] },
    { id: "mercurio-planeta", name: "Mercurio (planeta)", type: "Place", forms: ["mercurio"], prior: 0.45, ctx: ["planeta", "sol", "órbita", "solar", "sonda"], rel: [] },
    { id: "mercurio-elemento", name: "Mercurio (elemento químico)", type: "Concept", forms: ["mercurio"], prior: 0.35, ctx: ["metal", "tóxico", "termómetro", "químico", "residuo", "líquido"], rel: [] },
    { id: "mercurio-dios", name: "Mercurio (dios romano)", type: "Concept", forms: ["mercurio"], prior: 0.20, ctx: ["dios", "romano", "mensajero", "mitología"], rel: [] }
  ];

  var PRESETS = [
    "Atlas amplía su fábrica de Sabadell para producir válvulas de bola DN50 de alta presión.",
    "La ruta de senderismo por el Atlas parte de Marrakech y llega a una cumbre de 4.000 metros.",
    "Según la mitología griega, Atlas sostenía el cielo por castigo de Zeus.",
    "Atlas presenta su nuevo catálogo.",
    "El termómetro de mercurio se rompió y hubo que gestionar el residuo tóxico."
  ];

  function words(text) {
    return (String(text).toLowerCase().match(/[a-záéíóúüñ0-9]+/g) || []);
  }

  /* Detección de menciones: formas de superficie del diccionario como palabras completas. */
  function detect(text) {
    var forms = {}, out = [];
    KB.forEach(function (e) { e.forms.forEach(function (f) { forms[f] = true; }); });
    var re = /[A-Za-zÁÉÍÓÚÜÑáéíóúüñ0-9]+/g, m;
    while ((m = re.exec(text))) {
      var w = m[0].toLowerCase();
      if (forms[w]) out.push({ text: m[0], form: w, start: m.index, end: m.index + m[0].length });
    }
    return out;
  }

  function link(text, w, threshold) {
    w = w || { prior: 1, ctx: 1, coh: 1 };
    threshold = threshold == null ? 0.3 : threshold;
    var ms = detect(text), ws = words(text);
    var cands = ms.map(function (m) {
      return KB.filter(function (e) { return e.forms.indexOf(m.form) >= 0; }).map(function (e) {
        var hits = e.ctx.filter(function (c) { return ws.indexOf(c) >= 0; });
        return { e: e, prior: e.prior, ctx: Math.min(1, hits.length / 3), hits: hits, coh: 0, score: 0 };
      });
    });
    function score(c) { return w.prior * c.prior + w.ctx * c.ctx + w.coh * c.coh; }
    /* Paso 1: sin coherencia. Paso 2: coherencia con la mejor opción de las demás menciones. */
    var best = cands.map(function (cs) { cs.forEach(function (c) { c.score = score(c); }); return cs.slice().sort(function (a, b) { return b.score - a.score; })[0]; });
    cands.forEach(function (cs, i) {
      var others = best.filter(function (b, j) { return j !== i && b; }).map(function (b) { return b.e.id; });
      cs.forEach(function (c) {
        c.coh = others.length ? others.filter(function (o) { return c.e.rel.indexOf(o) >= 0; }).length / others.length : 0;
        c.score = score(c);
      });
      cs.sort(function (a, b) { return b.score - a.score; });
    });
    var total = w.prior + w.ctx + w.coh || 1;
    return ms.map(function (m, i) {
      var cs = cands[i], top = cs[0], norm = top ? top.score / total : 0;
      return { mention: m, candidates: cs, chosen: top && norm >= threshold ? top.e.id : null, confidence: norm, margin: cs.length > 1 ? (cs[0].score - cs[1].score) / total : norm };
    });
  }

  window.GeoEL = { KB: KB, PRESETS: PRESETS, detect: detect, link: link };

  var mounts = document.querySelectorAll('.sim-mount[data-sim="desambiguacion"]');
  if (!mounts.length) return;

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function f2(x) { return x.toFixed(2).replace(".", ","); }

  mounts.forEach(function (mount, mi) {
    var id = "el-" + mi;
    mount.innerHTML =
      '<div class="sim" role="region" aria-labelledby="' + id + '-title">' +
      '<div class="sim-head"><svg class="icon" aria-hidden="true"><use href="#i-flask-conical"></use></svg><p class="sim-title" id="' + id + '-title">Reconocimiento y desambiguación de entidades</p><span class="sim-badge">Simplificación educativa</span></div>' +
      '<div class="sim-body">' +
      '<div class="sim-field"><label for="' + id + '-pre">Frase de ejemplo</label><select id="' + id + '-pre" class="input">' + PRESETS.map(function (p, i) { return '<option value="' + i + '">' + esc(p) + "</option>"; }).join("") + "</select></div>" +
      '<div class="sim-field"><label for="' + id + '-tx">Texto (puedes editarlo; reconoce Atlas, Sabadell, Marrakech y Mercurio)</label><textarea id="' + id + '-tx" class="input" rows="3"></textarea></div>' +
      '<div class="sim-grid">' +
      '<div class="sim-field"><label for="' + id + '-wp">Peso de la popularidad previa <output id="' + id + '-wpo"></output></label><input type="range" id="' + id + '-wp" min="0" max="2" step="0.1" value="1"></div>' +
      '<div class="sim-field"><label for="' + id + '-wc">Peso del contexto <output id="' + id + '-wco"></output></label><input type="range" id="' + id + '-wc" min="0" max="2" step="0.1" value="1"></div>' +
      '<div class="sim-field"><label for="' + id + '-wh">Peso de la coherencia <output id="' + id + '-who"></output></label><input type="range" id="' + id + '-wh" min="0" max="2" step="0.1" value="1"></div>' +
      '<div class="sim-field"><label for="' + id + '-th">Umbral para enlazar (si no, NIL) <output id="' + id + '-tho"></output></label><input type="range" id="' + id + '-th" min="0" max="0.8" step="0.05" value="0.3"></div>' +
      "</div>" +
      '<div class="sim-explain" id="' + id + '-out" aria-live="polite"></div>' +
      "</div></div>";
    var $ = function (s) { return mount.querySelector(s); };
    var tx = $("#" + id + "-tx"), out = $("#" + id + "-out");
    function val(k) { return parseFloat($("#" + id + "-" + k).value); }

    function run() {
      ["wp", "wc", "wh", "th"].forEach(function (k) { $("#" + id + "-" + k + "o").textContent = f2(val(k)); });
      var text = tx.value, res = link(text, { prior: val("wp"), ctx: val("wc"), coh: val("wh") }, val("th"));
      var html = "", last = 0;
      res.forEach(function (r) {
        var ch = r.chosen ? KB.filter(function (e) { return e.id === r.chosen; })[0] : null;
        html += esc(text.slice(last, r.mention.start)) + '<mark class="el-mention' + (ch ? "" : " el-nil") + '">' + esc(r.mention.text) + " → " + esc(ch ? ch.name : "NIL (sin enlazar)") + "</mark>";
        last = r.mention.end;
      });
      html += esc(text.slice(last));
      out.innerHTML = '<p class="sim-subtitle">1. Menciones detectadas y entidad elegida</p><p>' + (res.length ? html : esc(text) + " <em>(ninguna mención del diccionario)</em>") + "</p>" +
        '<p class="sim-subtitle">2. Candidatos y puntuaciones</p>' +
        res.map(function (r) {
          return '<div class="table-wrap" tabindex="0"><table><caption>«' + esc(r.mention.text) + "» · confianza " + f2(r.confidence) + " · margen sobre el segundo " + f2(r.margin) + '</caption><thead><tr><th scope="col">Candidato</th><th scope="col" class="num">Popularidad</th><th scope="col" class="num">Contexto</th><th scope="col" class="num">Coherencia</th><th scope="col" class="num">Puntuación</th><th scope="col">Pistas de contexto</th></tr></thead><tbody>' +
            r.candidates.map(function (c) { return "<tr" + (c.e.id === r.chosen ? ' class="is-best"' : "") + '><th scope="row">' + esc(c.e.name) + '</th><td class="num">' + f2(c.prior) + '</td><td class="num">' + f2(c.ctx) + '</td><td class="num">' + f2(c.coh) + '</td><td class="num">' + f2(c.score) + "</td><td>" + esc(c.hits.join(", ") || "—") + "</td></tr>"; }).join("") +
            "</tbody></table></div>";
        }).join("") +
        '<p class="small">Contexto = pistas encontradas / 3 (máximo 1). Coherencia = proporción de las demás menciones cuya mejor opción está relacionada con el candidato. Una marca poco conocida con el mismo nombre que algo popular necesita contexto explícito para no perder frente a la opción más frecuente.</p>';
    }
    $("#" + id + "-pre").addEventListener("change", function () { tx.value = PRESETS[+this.value]; run(); });
    tx.addEventListener("input", run);
    ["wp", "wc", "wh", "th"].forEach(function (k) { $("#" + id + "-" + k).addEventListener("input", run); });
    tx.value = PRESETS[0]; run();
  });
})();
