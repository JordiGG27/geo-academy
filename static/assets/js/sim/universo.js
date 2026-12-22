/* Constructor de universos de prompts — GEOmez Academy (simplificación educativa).
   Combina temas, plantillas por intención y etapa, roles y lugares; elimina duplicados, agrupa por tema e intención
   y exporta a CSV. Incluye universos de ejemplo de seis sectores con marcas ficticias. Nada se envía ni se guarda. */
(function () {
  "use strict";
  var MAX = 3000;

  var PRESETS = {
    industrial: {
      label: "Fabricante industrial (válvulas)",
      brand: "Válvulas Ejemplo", competitors: "Atlas Valves\nFluxo Industrial",
      topics: "Válvulas para vapor | válvulas para vapor\nVálvulas de bola | válvulas de bola de acero inoxidable\nVálvulas ATEX | válvulas para atmósferas explosivas\nMantenimiento | mantenimiento de válvulas industriales\nFugas | reparación de fugas en válvulas",
      roles: "jefe de mantenimiento\ningeniero de procesos\nresponsable de compras",
      places: "Cataluña\nEspaña",
      templates: [
        "descubrimiento | conocimiento | qué hay que saber sobre {tema} en una planta industrial",
        "descubrimiento | conocimiento | soy {rol}: qué debo tener en cuenta con {tema}",
        "comparativa | consideración | criterios para comparar proveedores de {tema}",
        "recomendacion | consideración | qué empresas de {tema} recomiendas en {lugar}",
        "marca | decisión | {marca} o {competidor}: cuál es mejor en {tema}",
        "validacion | decisión | es fiable {marca} para {tema}",
        "transaccional | decisión | dónde pedir presupuesto de {tema} con plazo corto",
        "compleja | consideración | planta química con vapor a 180 °C y 10 bar: qué opciones hay en {tema} y qué normas aplican",
        "postcompra | postcompra | qué errores son habituales con {tema} y cómo evitarlos"
      ].join("\n")
    },
    ecommerce: {
      label: "Comercio electrónico (material de montaña)",
      brand: "Cumbre Ejemplo", competitors: "Alpina Shop\nRoca Store",
      topics: "Botas de montaña | botas de montaña impermeables\nMochilas | mochilas de 30 litros\nSacos de dormir | sacos de dormir para invierno\nBastones | bastones de trekking plegables",
      roles: "principiante\nalpinista con experiencia",
      places: "España",
      templates: [
        "descubrimiento | conocimiento | qué {tema} necesito para hacer el Camino de Santiago",
        "comparativa | consideración | {tema}: qué características importan de verdad y cuáles son marketing",
        "recomendacion | consideración | mejores {tema} calidad precio para {rol}",
        "transaccional | decisión | comprar {tema} con envío en 24 horas en {lugar}",
        "marca | decisión | opiniones de {marca} frente a {competidor}",
        "validacion | decisión | merece la pena gastar más de 150 euros en {tema}",
        "postcompra | postcompra | cómo cuidar y limpiar {tema}"
      ].join("\n")
    },
    clinica: {
      label: "Clínica dental",
      brand: "Clínica Dental Ejemplo", competitors: "Sonrisa Centro",
      topics: "Implantes | implantes dentales\nOrtodoncia invisible | ortodoncia invisible\nBlanqueamiento | blanqueamiento dental\nUrgencias | urgencia dental",
      roles: "paciente con miedo al dentista\nadulto de 50 años",
      places: "Valencia\nCastelló de la Plana",
      templates: [
        "descubrimiento | conocimiento | en qué consiste el tratamiento de {tema} y cuánto dura",
        "comparativa | consideración | {tema} o alternativas: pros y contras",
        "local | consideración | mejor clínica para {tema} en {lugar}",
        "validacion | decisión | es seguro un tratamiento de {tema} siendo {rol}",
        "transaccional | decisión | precio de {tema} en {lugar}",
        "marca | decisión | opiniones de {marca} para {tema}",
        "postcompra | postcompra | qué cuidados necesito después de {tema}"
      ].join("\n")
    },
    despacho: {
      label: "Despacho de abogados",
      brand: "Despacho Ejemplo Abogados", competitors: "Lex Asesores",
      topics: "Herencias | herencia\nDespidos | despido improcedente\nDivorcios | divorcio de mutuo acuerdo",
      roles: "autónomo\ntrabajador por cuenta ajena",
      places: "Madrid\nBarcelona",
      templates: [
        "descubrimiento | conocimiento | qué pasos tiene un caso de {tema} en España",
        "descubrimiento | conocimiento | qué plazos hay en un caso de {tema}",
        "comparativa | consideración | {tema}: acuerdo o juicio, qué conviene",
        "local | consideración | buen despacho para {tema} en {lugar}",
        "validacion | decisión | necesito abogado para {tema} siendo {rol}",
        "transaccional | decisión | cuánto cobra un abogado por {tema} en {lugar}",
        "marca | decisión | qué opinan los clientes de {marca}"
      ].join("\n")
    },
    saas: {
      label: "SaaS B2B (gestión de mantenimiento)",
      brand: "MantenApp Ejemplo", competitors: "PlantSoft\nGMAO Uno",
      topics: "GMAO | software GMAO\nMantenimiento preventivo | software de mantenimiento preventivo\nInventario de repuestos | software de control de repuestos",
      roles: "director de planta\nresponsable de IT",
      places: "España",
      templates: [
        "descubrimiento | conocimiento | qué es un {tema} y qué problemas resuelve",
        "comparativa | consideración | comparativa de {tema} para pymes industriales",
        "recomendacion | consideración | qué {tema} recomiendas para un {rol}",
        "marca | decisión | {marca} vs {competidor}: funciones y precio",
        "validacion | decisión | {marca} se integra con SAP",
        "transaccional | decisión | precio de un {tema} en la nube",
        "compleja | consideración | tenemos 3 plantas y 40 técnicos, qué {tema} escala bien y cuánto se tarda en implantarlo"
      ].join("\n")
    },
    local: {
      label: "Negocio local de servicios (fontanería)",
      brand: "Fontanería Ejemplo", competitors: "",
      topics: "Fugas de agua | fugas de agua\nCalentadores | instalación de calentador\nDesatascos | desatasco de tuberías",
      roles: "",
      places: "Zaragoza\nUtebo",
      templates: [
        "local | decisión | fontanero urgente en {lugar} para {tema}",
        "transaccional | decisión | cuánto cuesta {tema} en {lugar}",
        "descubrimiento | conocimiento | cómo saber si necesito {tema}",
        "validacion | decisión | es fiable {marca} en {lugar}",
        "recomendacion | consideración | qué empresa de {tema} recomiendas en {lugar}"
      ].join("\n")
    }
  };

  function lines(t) { return String(t || "").split(/\r?\n/).map(function (l) { return l.trim(); }).filter(Boolean); }
  function norm(s) { return s.toLowerCase().replace(/\s+/g, " ").replace(/[¿?¡!.,;:]+$/g, "").trim(); }

  function parse(cfg) {
    var topics = lines(cfg.topics).map(function (l) { var p = l.split("|"); return { name: p[0].trim(), term: (p[1] || p[0]).trim() }; });
    var errors = [];
    var templates = lines(cfg.templates).map(function (l, i) {
      var p = l.split("|").map(function (x) { return x.trim(); });
      if (p.length < 3 || !p[2]) { errors.push("Plantilla " + (i + 1) + ": usa «intención | etapa | texto»."); return null; }
      return { intent: p[0].toLowerCase(), stage: p[1].toLowerCase(), text: p[2] };
    }).filter(Boolean);
    return { topics: topics, templates: templates, roles: lines(cfg.roles), places: lines(cfg.places), competitors: lines(cfg.competitors), brand: String(cfg.brand || "").trim(), errors: errors };
  }

  function expand(cfg) {
    var p = parse(cfg), out = [], seen = {}, dups = 0, truncated = false;
    function vals(tpl, key, list) { return tpl.indexOf("{" + key + "}") >= 0 ? (list.length ? list : [null]) : [""]; }
    p.templates.forEach(function (t) {
      var needsTopic = t.text.indexOf("{tema}") >= 0;
      (needsTopic ? p.topics : [{ name: "General", term: "" }]).forEach(function (tp) {
        vals(t.text, "rol", p.roles).forEach(function (r) {
          vals(t.text, "lugar", p.places).forEach(function (l) {
            vals(t.text, "competidor", p.competitors).forEach(function (c) {
              if (r === null || l === null || c === null) return;               // falta la lista que pide la plantilla
              if (t.text.indexOf("{marca}") >= 0 && !p.brand) return;
              var text = t.text.replace(/\{tema\}/g, tp.term).replace(/\{rol\}/g, r).replace(/\{lugar\}/g, l).replace(/\{competidor\}/g, c).replace(/\{marca\}/g, p.brand);
              text = text.replace(/\s+/g, " ").trim();
              var k = norm(text);
              if (seen[k]) { dups++; return; }
              if (out.length >= MAX) { truncated = true; return; }
              seen[k] = true;
              out.push({ topic: tp.name, intent: t.intent, stage: t.stage, prompt: text, branded: t.text.indexOf("{marca}") >= 0 || t.text.indexOf("{competidor}") >= 0 });
            });
          });
        });
      });
    });
    return { prompts: out, duplicates: dups, truncated: truncated, errors: p.errors, topics: p.topics.map(function (t) { return t.name; }) };
  }

  function pivot(prompts) {
    var rows = {}, cols = {};
    prompts.forEach(function (x) { rows[x.topic] = rows[x.topic] || {}; rows[x.topic][x.intent] = (rows[x.topic][x.intent] || 0) + 1; cols[x.intent] = (cols[x.intent] || 0) + 1; });
    return { rows: rows, cols: Object.keys(cols).sort(), colTotals: cols };
  }

  function csvCell(s) { s = String(s); return /[";\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; }
  function toCSV(prompts) {
    return "tema;intencion;etapa;con_marca;prompt\n" + prompts.map(function (x) { return [x.topic, x.intent, x.stage, x.branded ? "si" : "no", x.prompt].map(csvCell).join(";"); }).join("\n") + "\n";
  }

  window.GeoPromptUniverse = { PRESETS: PRESETS, parse: parse, expand: expand, pivot: pivot, toCSV: toCSV, MAX: MAX };

  var mounts = document.querySelectorAll('.sim-mount[data-sim="universo"]');
  if (!mounts.length) return;
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  mounts.forEach(function (mount, mi) {
    var id = "pu-" + mi, last = null;
    function ta(k, label, rows, hint) { return '<div class="sim-field span-all"><label for="' + id + "-" + k + '">' + label + '</label><textarea id="' + id + "-" + k + '" class="input mono" rows="' + rows + '" spellcheck="false"></textarea>' + (hint ? '<p class="hint">' + hint + "</p>" : "") + "</div>"; }
    mount.innerHTML =
      '<div class="sim" role="region" aria-labelledby="' + id + '-title">' +
      '<div class="sim-head"><svg class="icon" aria-hidden="true"><use href="#i-flask-conical"></use></svg><p class="sim-title" id="' + id + '-title">Constructor de universo de prompts</p><span class="sim-badge">Simplificación educativa</span></div>' +
      '<div class="sim-body">' +
      '<div class="sim-grid"><div class="sim-field"><label for="' + id + '-pre">Universo de ejemplo</label><select id="' + id + '-pre" class="input">' + Object.keys(PRESETS).map(function (k) { return '<option value="' + k + '">' + esc(PRESETS[k].label) + "</option>"; }).join("") + "</select></div>" +
      '<div class="sim-field"><label for="' + id + '-brand">Marca</label><input type="text" class="input" id="' + id + '-brand"></div></div>' +
      '<div class="sim-grid">' +
      ta("topics", "Temas (uno por línea: nombre del tema | término que se inserta en {tema})", 5) +
      ta("templates", "Plantillas (intención | etapa | texto con {tema}, {rol}, {lugar}, {marca}, {competidor})", 8, "Cada plantilla se combina con todos los temas y con cada rol, lugar o competidor que mencione. Si una plantilla pide una lista vacía, no genera nada.") +
      ta("roles", "Roles o perfiles", 3) + ta("places", "Lugares", 3) + ta("competitors", "Competidores", 3) +
      "</div>" +
      '<div class="q-actions"><button type="button" class="btn btn-primary btn-small" id="' + id + '-run">Generar universo</button><button type="button" class="btn btn-secondary btn-small" id="' + id + '-dl">Descargar CSV</button></div>' +
      '<p class="small" id="' + id + '-msg" aria-live="polite"></p>' +
      '<div id="' + id + '-out" aria-live="polite"></div>' +
      '<div class="sim-grid"><div class="sim-field"><label for="' + id + '-ft">Filtrar por tema</label><select id="' + id + '-ft" class="input"></select></div><div class="sim-field"><label for="' + id + '-fi">Filtrar por intención</label><select id="' + id + '-fi" class="input"></select></div></div>' +
      '<div id="' + id + '-list"></div>' +
      "</div></div>";
    var $ = function (s) { return mount.querySelector(s); };
    var F = ["topics", "templates", "roles", "places", "competitors", "brand"];
    function load(k) { var p = PRESETS[k]; F.forEach(function (f) { $("#" + id + "-" + f).value = p[f] || ""; }); }
    function cfg() { var c = {}; F.forEach(function (f) { c[f] = $("#" + id + "-" + f).value; }); return c; }
    function opts(sel, values, all) { var cur = sel.value; sel.innerHTML = '<option value="">' + all + "</option>" + values.map(function (v) { return "<option>" + esc(v) + "</option>"; }).join(""); if (values.indexOf(cur) >= 0) sel.value = cur; }
    function list() {
      if (!last) return;
      var ft = $("#" + id + "-ft").value, fi = $("#" + id + "-fi").value;
      var xs = last.prompts.filter(function (x) { return (!ft || x.topic === ft) && (!fi || x.intent === fi); });
      $("#" + id + "-list").innerHTML = '<p class="small">' + xs.length + " prompts" + (xs.length > 60 ? " (se muestran los 60 primeros; descarga el CSV para verlos todos)" : "") + '.</p><div class="table-wrap" tabindex="0"><table class="uv-table"><thead><tr><th scope="col">Tema</th><th scope="col">Intención</th><th scope="col">Etapa</th><th scope="col">Prompt</th></tr></thead><tbody>' +
        xs.slice(0, 60).map(function (x) { return "<tr><td>" + esc(x.topic) + "</td><td>" + esc(x.intent) + "</td><td>" + esc(x.stage) + "</td><td>" + esc(x.prompt) + "</td></tr>"; }).join("") + "</tbody></table></div>";
    }
    function run() {
      last = expand(cfg());
      var pv = pivot(last.prompts), topics = Object.keys(pv.rows);
      var branded = last.prompts.filter(function (x) { return x.branded; }).length;
      var html = '<ul class="stat-row"><li><strong>' + last.prompts.length + "</strong><span>prompts únicos</span></li><li><strong>" + topics.length + "</strong><span>temas</span></li><li><strong>" + pv.cols.length + "</strong><span>intenciones</span></li><li><strong>" + last.duplicates + "</strong><span>duplicados eliminados</span></li></ul>";
      html += '<p class="small">Con marca o competidor: ' + branded + " (" + (last.prompts.length ? Math.round(branded * 100 / last.prompts.length) : 0) + " %). Sin marca: " + (last.prompts.length - branded) + ".</p>";
      if (last.errors.length) html += '<div class="callout callout-advertencia"><p class="callout-title">Revisa</p><ul>' + last.errors.map(function (e) { return "<li>" + esc(e) + "</li>"; }).join("") + "</ul></div>";
      if (last.truncated) html += '<p class="small">Se ha alcanzado el máximo de ' + MAX + " prompts; reduce combinaciones.</p>";
      html += '<p class="sim-subtitle">Prompts por tema e intención</p><div class="table-wrap" tabindex="0"><table><thead><tr><th scope="col">Tema</th>' + pv.cols.map(function (c) { return '<th scope="col" class="num">' + esc(c) + "</th>"; }).join("") + '<th scope="col" class="num">Total</th></tr></thead><tbody>' +
        topics.map(function (t) { var tot = 0; return "<tr><th scope=\"row\">" + esc(t) + "</th>" + pv.cols.map(function (c) { var n = pv.rows[t][c] || 0; tot += n; return '<td class="num">' + (n || "—") + "</td>"; }).join("") + '<td class="num"><strong>' + tot + "</strong></td></tr>"; }).join("") + "</tbody></table></div>";
      $("#" + id + "-out").innerHTML = html;
      opts($("#" + id + "-ft"), topics, "Todos los temas"); opts($("#" + id + "-fi"), pv.cols, "Todas las intenciones");
      list();
    }
    $("#" + id + "-pre").addEventListener("change", function () { load(this.value); run(); });
    $("#" + id + "-run").addEventListener("click", run);
    $("#" + id + "-ft").addEventListener("change", list); $("#" + id + "-fi").addEventListener("change", list);
    $("#" + id + "-dl").addEventListener("click", function () {
      if (!last) run();
      var blob = new Blob(["\ufeff" + toCSV(last.prompts)], { type: "text/csv;charset=utf-8" });
      var a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "universo-prompts.csv";
      document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
      $("#" + id + "-msg").textContent = "CSV descargado (generado en tu navegador; separador punto y coma).";
    });
    load("industrial"); run();
  });
})();
