/* Plan off-page GEO — GEOmez Academy (simplificación educativa).
   Prioriza fuentes externas según cuántas veces las citan los motores en la batería de prompts, si la marca
   ya está presente y si aparecen competidores, y según la viabilidad de conseguir presencia legítima.
   Agrupa por tipo de fuente, propone la acción legítima de cada tipo y exporta el plan a Markdown.
   La fórmula es una convención didáctica. Fuentes y datos de ejemplo ficticios (.example). Nada se envía ni se guarda. */
(function () {
  "use strict";

  var TYPES = {
    medio: { label: "Medio o revista sectorial", action: "Propuesta editorial con datos propios, caso o experto disponible; sin pagar por enlaces (si hay contenido patrocinado, rel=\"sponsored\" y aviso)." },
    asociacion: { label: "Asociación o colegio profesional", action: "Membresía real, participación en grupos de trabajo, ponencias o aportación de datos; ficha de socio completa y coherente." },
    directorio: { label: "Directorio o registro", action: "Alta o actualización de la ficha con nombre, datos de contacto, categorías y descripción coherentes con la web." },
    resenas: { label: "Plataforma de reseñas", action: "Pedir reseñas a todos los clientes reales sin incentivos ni filtrado; responder a todas; nunca reseñas propias o compradas." },
    foro: { label: "Foro o comunidad", action: "Participación identificada de un experto, respondiendo dudas reales y respetando las normas de autopromoción de la comunidad." },
    video: { label: "Vídeo o red profesional", action: "Contenido propio de expertos identificados (demostraciones, explicaciones técnicas); sin grupos de interacción ni automatización de comentarios." },
    comparador: { label: "Comparador o marketplace", action: "Ficha de producto completa, datos coherentes con la web y el feed, respuesta a preguntas de compradores." },
    wiki: { label: "Wikipedia o Wikidata", action: "No editar sobre el cliente con conflicto de interés: aportar fuentes independientes en la página de discusión o mantener Wikidata con referencias, declarando la relación." }
  };

  var EXAMPLE = [
    "revista-fluidos.example | medio | no | 2 | 5 | 3",
    "asociacion-valvulas.example | asociacion | si | 3 | 4 | 5",
    "directorio-industrial.example | directorio | no | 1 | 3 | 5",
    "certificador-atex.example | directorio | si | 0 | 2 | 4",
    "foro-mantenimiento.example | foro | no | 2 | 3 | 3",
    "resenas-b2b.example | resenas | no | 1 | 2 | 4",
    "video-tecnico.example | video | no | 1 | 1 | 4",
    "marketplace-industrial.example | comparador | si | 2 | 2 | 3",
    "wikipedia (válvula de bola) | wiki | no | 2 | 4 | 1",
    "blog-generalista.example | medio | no | 0 | 0 | 2"
  ].join("\n");

  function gapFactor(present, competitors) { return present ? 0.5 : (competitors > 0 ? 2 : 1); }
  function parse(text) {
    var rows = [], errors = [];
    String(text).split("\n").forEach(function (line, i) {
      var l = line.trim(); if (!l) return;
      var p = l.split("|").map(function (x) { return x.trim(); });
      if (p.length !== 6) { errors.push("Línea " + (i + 1) + ": se esperan 6 campos separados por «|»."); return; }
      var type = p[1].toLowerCase(), pres = p[2].toLowerCase(), comp = Number(p[3]), cites = Number(p[4]), via = Number(p[5]);
      if (!TYPES[type]) { errors.push("Línea " + (i + 1) + ": tipo «" + p[1] + "» no reconocido (" + Object.keys(TYPES).join(", ") + ")."); return; }
      if (pres !== "si" && pres !== "sí" && pres !== "no") { errors.push("Línea " + (i + 1) + ": presencia de la marca debe ser «si» o «no»."); return; }
      if (!(comp >= 0 && comp % 1 === 0) || !(cites >= 0 && cites % 1 === 0)) { errors.push("Línea " + (i + 1) + ": competidores y citas deben ser enteros ≥ 0."); return; }
      if (!(via >= 1 && via <= 5 && via % 1 === 0)) { errors.push("Línea " + (i + 1) + ": viabilidad debe ser un entero de 1 a 5."); return; }
      rows.push({ source: p[0], type: type, present: pres !== "no", competitors: comp, cites: cites, viability: via });
    });
    return { rows: rows, errors: errors };
  }
  function tier(s) { return s >= 20 ? "Alta" : s >= 8 ? "Media" : "Baja"; }
  function plan(text) {
    var p = parse(text);
    p.rows.forEach(function (r) {
      r.relevance = 1 + Math.min(r.cites, 4);
      r.gap = gapFactor(r.present, r.competitors);
      r.score = Math.round(r.relevance * r.viability * r.gap * 100) / 100;
      r.tier = tier(r.score);
      r.action = r.present ? "Mantener y actualizar: revisar que la información sea correcta y esté al día." : TYPES[r.type].action;
    });
    p.rows.sort(function (a, b) { return b.score - a.score || b.cites - a.cites; });
    var byType = {};
    p.rows.forEach(function (r) { byType[r.type] = (byType[r.type] || 0) + 1; });
    return { rows: p.rows, errors: p.errors, byType: byType };
  }
  function toMarkdown(res, client) {
    var out = ["# Plan off-page GEO" + (client ? ": " + client : ""), "", "Plan generado con el simulador de GEOmez Academy (simplificación educativa). Puntuación = relevancia (1 + citas en la batería, máx. 5) × viabilidad (1–5) × factor de hueco (2 si la marca no está y sí competidores; 1 si no está nadie; 0,5 si la marca ya está). Umbrales orientativos: Alta ≥ 20, Media ≥ 8.", "",
      "| # | Fuente | Tipo | Marca presente | Competidores | Citas | Viabilidad | Puntuación | Prioridad |", "|---|---|---|---|---|---|---|---|---|"];
    res.rows.forEach(function (r, i) { out.push("| " + (i + 1) + " | " + r.source + " | " + TYPES[r.type].label + " | " + (r.present ? "Sí" : "No") + " | " + r.competitors + " | " + r.cites + " | " + r.viability + " | " + String(r.score).replace(".", ",") + " | " + r.tier + " |"); });
    out.push("", "## Acciones");
    res.rows.forEach(function (r, i) { out.push("", (i + 1) + ". **" + r.source + "** (" + r.tier + "): " + r.action); });
    out.push("", "## Seguimiento", "", "- Responsable y fecha de cada acción.", "- Menciones conseguidas y su fecha.", "- Repetir la batería de prompts a intervalos fijos y anotar qué fuentes citan los motores.", "", "Ninguna acción garantiza la aparición en motores generativos.");
    return out.join("\n") + "\n";
  }

  window.GeoOffpage = { TYPES: TYPES, EXAMPLE: EXAMPLE, parse: parse, plan: plan, toMarkdown: toMarkdown, gapFactor: gapFactor };

  var mounts = document.querySelectorAll('.sim-mount[data-sim="offpage"]');
  if (!mounts.length) return;
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function fmt(n) { return String(n).replace(".", ","); }

  mounts.forEach(function (mount, mi) {
    var id = "op-" + mi, last = null;
    mount.innerHTML =
      '<div class="sim" role="region" aria-labelledby="' + id + '-title">' +
      '<div class="sim-head"><svg class="icon" aria-hidden="true"><use href="#i-flask-conical"></use></svg><p class="sim-title" id="' + id + '-title">Plan off-page GEO</p><span class="sim-badge">Simplificación educativa</span></div>' +
      '<div class="sim-body">' +
      '<div class="sim-grid"><div class="sim-field"><label for="' + id + '-client">Cliente (opcional, solo para el título del plan)</label><input type="text" class="input" id="' + id + '-client" value="Válvulas Ejemplo"></div></div>' +
      '<div class="sim-grid"><div class="sim-field span-all"><label for="' + id + '-in">Una fuente por línea: fuente | tipo | marca presente (si/no) | competidores presentes | citas en la batería | viabilidad (1–5)</label><textarea id="' + id + '-in" class="input mono" rows="10" spellcheck="false"></textarea><p class="hint">Tipos: ' + Object.keys(TYPES).map(function (k) { return k + " (" + esc(TYPES[k].label.toLowerCase()) + ")"; }).join(", ") + ".</p></div></div>" +
      '<div class="q-actions"><button type="button" class="btn btn-primary btn-small" id="' + id + '-run">Priorizar fuentes</button><button type="button" class="btn btn-secondary btn-small" id="' + id + '-ex">Cargar ejemplo</button><button type="button" class="btn btn-secondary btn-small" id="' + id + '-dl">Descargar plan (.md)</button></div>' +
      '<p class="small">Puntuación = relevancia (1 + citas, máximo 5) × viabilidad × factor de hueco (2 si la marca falta y hay competidores; 1 si no hay nadie; 0,5 si la marca ya está). Umbrales orientativos: Alta ≥ 20, Media ≥ 8. Es una convención didáctica.</p>' +
      '<p class="small" id="' + id + '-msg" aria-live="polite"></p>' +
      '<div id="' + id + '-out" aria-live="polite"></div>' +
      "</div></div>";
    var $ = function (s) { return mount.querySelector(s); };
    function run() {
      last = plan($("#" + id + "-in").value);
      var html = "";
      if (last.errors.length) html += '<div class="callout callout-advertencia"><p class="callout-title">Revisa</p><ul>' + last.errors.map(function (e) { return "<li>" + esc(e) + "</li>"; }).join("") + "</ul></div>";
      var counts = { Alta: 0, Media: 0, Baja: 0 }; last.rows.forEach(function (r) { counts[r.tier]++; });
      html += '<ul class="stat-row"><li><strong>' + last.rows.length + "</strong><span>fuentes</span></li><li><strong>" + counts.Alta + "</strong><span>prioridad alta</span></li><li><strong>" + last.rows.filter(function (r) { return !r.present && r.competitors > 0; }).length + "</strong><span>con competidores y sin la marca</span></li><li><strong>" + Object.keys(last.byType).length + "</strong><span>tipos de fuente</span></li></ul>";
      html += '<div class="table-wrap" tabindex="0"><table class="op-table"><thead><tr><th scope="col" class="num">#</th><th scope="col">Fuente</th><th scope="col">Tipo</th><th scope="col">Marca</th><th scope="col" class="num">Compet.</th><th scope="col" class="num">Citas</th><th scope="col" class="num">Viab.</th><th scope="col" class="num">Puntuación</th><th scope="col">Prioridad</th></tr></thead><tbody>' +
        last.rows.map(function (r, i) { return '<tr><td class="num">' + (i + 1) + "</td><td>" + esc(r.source) + "</td><td>" + esc(TYPES[r.type].label) + "</td><td>" + (r.present ? "Sí" : "No") + '</td><td class="num">' + r.competitors + '</td><td class="num">' + r.cites + '</td><td class="num">' + r.viability + '</td><td class="num"><strong>' + fmt(r.score) + '</strong></td><td><span class="tag prio-tag-' + r.tier.toLowerCase() + '">' + r.tier + "</span></td></tr>"; }).join("") + "</tbody></table></div>";
      html += '<p class="sim-subtitle">Acción legítima por fuente</p><ol class="op-actions">' + last.rows.map(function (r) { return "<li><strong>" + esc(r.source) + "</strong> (" + r.tier + "): " + esc(r.action) + "</li>"; }).join("") + "</ol>";
      $("#" + id + "-out").innerHTML = html;
    }
    $("#" + id + "-run").addEventListener("click", run);
    $("#" + id + "-ex").addEventListener("click", function () { $("#" + id + "-in").value = EXAMPLE; run(); });
    $("#" + id + "-dl").addEventListener("click", function () {
      if (!last) run();
      var blob = new Blob([toMarkdown(last, $("#" + id + "-client").value.trim())], { type: "text/markdown;charset=utf-8" });
      var a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "plan-off-page.md";
      document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
      $("#" + id + "-msg").textContent = "Plan descargado (generado en tu navegador).";
    });
    $("#" + id + "-in").value = EXAMPLE; run();
  });
})();
