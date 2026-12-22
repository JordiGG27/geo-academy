/* Registro de hallazgos de auditoría GEO — GEOmez Academy (simplificación educativa).
   Fichas con problema, evidencia, URL, impacto, confianza, esfuerzo, solución, responsable y validación;
   prioridad = impacto × confianza / esfuerzo; avisos de coherencia; exportación a CSV y Markdown.
   Datos de ejemplo ficticios. Nada se envía ni se guarda: al recargar la página se pierde. */
(function () {
  "use strict";

  var AREAS = ["Técnico", "Contenido", "Entidad", "Datos estructurados", "Autoridad", "Local", "Analítica"];
  var TIPOS = ["Confirmado", "Oportunidad", "Hipótesis"];
  var EXAMPLE = [
    { area: "Técnico", tipo: "Confirmado", problema: "OAI-SearchBot bloqueado en /fichas/", evidencia: "robots.txt (grupo propio) y 0 peticiones en 30 días de registros", url: "/fichas/*", impacto: 3, confianza: 3, esfuerzo: 1, solucion: "Eliminar el Disallow del grupo de OAI-SearchBot", responsable: "Desarrollo", validacion: "Peticiones del bot a 7 días; citas en la siguiente medición" },
    { area: "Datos estructurados", tipo: "Confirmado", problema: "JSON-LD de Product no válido (coma final)", evidencia: "Validador y extracción de la plantilla", url: "140 fichas", impacto: 2, confianza: 3, esfuerzo: 1, solucion: "Corregir la plantilla", responsable: "Desarrollo", validacion: "Validador sin errores en una muestra de 20 fichas" },
    { area: "Contenido", tipo: "Oportunidad", problema: "Guías sin respuesta directa en el primer párrafo", evidencia: "Revisión de 14 guías; buena práctica (C)", url: "/guias/*", impacto: 2, confianza: 2, esfuerzo: 2, solucion: "Reescribir la entrada con respuesta y datos", responsable: "Contenidos", validacion: "Tasa de citación de las guías en 2 mediciones" },
    { area: "Autoridad", tipo: "Oportunidad", problema: "Ausente en los 3 medios sectoriales más citados", evidencia: "Fuentes citadas en la línea base; S008 (B)", url: "Fuentes externas", impacto: 3, confianza: 2, esfuerzo: 3, solucion: "Plan de información verificada a medios", responsable: "Comunicación", validacion: "Presencia en las fuentes a 90 días; mención en el tema" },
    { area: "Local", tipo: "Confirmado", problema: "Teléfono distinto en Bing Places", evidencia: "Comparación NAP normalizada", url: "Perfil de Bing Places", impacto: 1, confianza: 3, esfuerzo: 1, solucion: "Actualizar el perfil", responsable: "Marketing", validacion: "Perfil corregido y verificado" },
    { area: "Contenido", tipo: "Hipótesis", problema: "Tablas de especificaciones podrían aumentar la citación", evidencia: "Sin evidencia directa (C)", url: "Fichas ATEX", impacto: 2, confianza: 1, esfuerzo: 2, solucion: "Experimento con grupo de control (17.5)", responsable: "SEO", validacion: "Diferencia en diferencias con intervalo" }
  ];
  var FIELDS = ["area", "tipo", "problema", "evidencia", "url", "impacto", "confianza", "esfuerzo", "solucion", "responsable", "validacion"];
  var LABELS = { area: "Área", tipo: "Tipo", problema: "Problema", evidencia: "Evidencia", url: "URL o alcance", impacto: "Impacto (1-3)", confianza: "Confianza (1-3)", esfuerzo: "Esfuerzo (1-3)", solucion: "Solución", responsable: "Responsable", validacion: "Validación" };

  function clamp(v) { v = Math.round(Number(v)); return v >= 1 && v <= 3 ? v : NaN; }
  function priority(h) { return Math.round(h.impacto * h.confianza / h.esfuerzo * 100) / 100; }
  function warnings(h) {
    var w = [];
    if (!h.problema) w.push("Falta el problema.");
    if (h.tipo === "Confirmado" && !h.evidencia) w.push("Un hallazgo confirmado necesita evidencia verificable.");
    if (h.tipo === "Hipótesis" && h.confianza > 2) w.push("Una hipótesis no debería tener confianza alta (3) hasta validarla con un experimento.");
    if (!h.validacion) w.push("Define cómo se validará la corrección.");
    if (isNaN(h.impacto) || isNaN(h.confianza) || isNaN(h.esfuerzo)) w.push("Impacto, confianza y esfuerzo deben ser 1, 2 o 3.");
    return w;
  }
  function ranked(list) {
    return list.map(function (h, i) { var c = {}; for (var k in h) c[k] = h[k]; c.id = "H" + (i < 9 ? "0" : "") + (i + 1); c._i = i; c.prioridad = priority(h); return c; })
      .sort(function (a, b) { return b.prioridad - a.prioridad || TIPOS.indexOf(a.tipo) - TIPOS.indexOf(b.tipo); });
  }
  function csvCell(v) { v = String(v == null ? "" : v); return /[;"\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; }
  function toCSV(list) {
    var cols = ["id"].concat(FIELDS).concat(["prioridad"]);
    return [cols.join(";")].concat(ranked(list).map(function (h) { return cols.map(function (c) { return csvCell(h[c]); }).join(";"); })).join("\n") + "\n";
  }
  function toMarkdown(list) {
    var r = ranked(list), out = ["# Registro de hallazgos GEO", "", "Generado con GEOmez Academy (simplificación educativa). Prioridad = impacto × confianza / esfuerzo.", ""];
    TIPOS.forEach(function (t) {
      var g = r.filter(function (h) { return h.tipo === t; });
      if (!g.length) return;
      out.push("## " + t + "s", "");
      g.forEach(function (h) {
        out.push("### " + h.id + " · " + h.problema, "", "- Área: " + h.area, "- Evidencia: " + (h.evidencia || "—"), "- URL o alcance: " + (h.url || "—"),
          "- Impacto " + h.impacto + " · confianza " + h.confianza + " · esfuerzo " + h.esfuerzo + " · **prioridad " + h.prioridad + "**",
          "- Solución: " + (h.solucion || "—"), "- Responsable: " + (h.responsable || "—"), "- Validación: " + (h.validacion || "—"), "");
      });
    });
    return out.join("\n");
  }

  window.GeoHallazgos = { EXAMPLE: EXAMPLE, priority: priority, warnings: warnings, ranked: ranked, toCSV: toCSV, toMarkdown: toMarkdown };

  var mounts = document.querySelectorAll('.sim-mount[data-sim="hallazgos"]');
  if (!mounts.length) return;
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function download(name, text, type) {
    var blob = new Blob([text], { type: type }), a = document.createElement("a");
    a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
  }

  mounts.forEach(function (mount, mi) {
    var id = "hal-" + mi, list = EXAMPLE.map(function (h) { var c = {}; for (var k in h) c[k] = h[k]; return c; });
    function sel(k, opts, v) { return '<div class="sim-field"><label for="' + id + "-" + k + '">' + LABELS[k] + '</label><select class="input" id="' + id + "-" + k + '">' + opts.map(function (o) { return "<option" + (String(o) === String(v) ? " selected" : "") + ">" + esc(o) + "</option>"; }).join("") + "</select></div>"; }
    function txt(k, wide) { return '<div class="sim-field' + (wide ? " span-all" : "") + '"><label for="' + id + "-" + k + '">' + LABELS[k] + '</label><input type="text" class="input" id="' + id + "-" + k + '"></div>'; }
    mount.innerHTML =
      '<div class="sim" role="region" aria-labelledby="' + id + '-title">' +
      '<div class="sim-head"><svg class="icon" aria-hidden="true"><use href="#i-clipboard-check"></use></svg><p class="sim-title" id="' + id + '-title">Registro de hallazgos de auditoría</p><span class="sim-badge">Simplificación educativa</span></div>' +
      '<div class="sim-body">' +
      '<p class="sim-subtitle">Nueva ficha</p>' +
      '<div class="sim-grid">' + sel("area", AREAS, "Técnico") + sel("tipo", TIPOS, "Confirmado") + sel("impacto", [1, 2, 3], 2) + sel("confianza", [1, 2, 3], 2) + sel("esfuerzo", [1, 2, 3], 2) + "</div>" +
      '<div class="sim-grid">' + txt("problema", true) + txt("evidencia", true) + txt("url") + txt("solucion") + txt("responsable") + txt("validacion") + "</div>" +
      '<div class="q-actions"><button type="button" class="btn btn-primary btn-small" id="' + id + '-add">Añadir hallazgo</button><button type="button" class="btn btn-secondary btn-small" id="' + id + '-clear">Vaciar registro</button><button type="button" class="btn btn-secondary btn-small" id="' + id + '-ex">Cargar ejemplo</button></div>' +
      '<p class="small" id="' + id + '-msg" aria-live="polite"></p>' +
      '<div id="' + id + '-out" aria-live="polite"></div>' +
      '<div class="q-actions"><button type="button" class="btn btn-secondary btn-small" id="' + id + '-csv">Descargar CSV</button><button type="button" class="btn btn-secondary btn-small" id="' + id + '-md">Descargar Markdown</button></div>' +
      "</div></div>";
    var $ = function (s) { return mount.querySelector(s); };
    function draw() {
      if (!list.length) { $("#" + id + "-out").innerHTML = '<p class="muted">El registro está vacío.</p>'; return; }
      var r = ranked(list);
      var counts = TIPOS.map(function (t) { return t + ": " + r.filter(function (h) { return h.tipo === t; }).length; }).join(" · ");
      $("#" + id + "-out").innerHTML = '<p><strong>' + r.length + "</strong> hallazgos · " + counts + "</p>" +
        '<div class="table-wrap" tabindex="0"><table><thead><tr><th scope="col">Id</th><th scope="col">Tipo</th><th scope="col">Área</th><th scope="col">Problema</th><th scope="col"><abbr title="Impacto, confianza y esfuerzo">I·C·E</abbr></th><th scope="col">Prioridad</th><th scope="col">Avisos</th><th scope="col"><span class="visually-hidden">Acciones</span></th></tr></thead><tbody>' +
        r.map(function (h) {
          var w = warnings(h), idx = h._i;
          return "<tr><td>" + h.id + "</td><td>" + esc(h.tipo) + "</td><td>" + esc(h.area) + "</td><td>" + esc(h.problema) + "<br><span class=\"small muted\">" + esc(h.evidencia) + "</span></td><td>" + h.impacto + "·" + h.confianza + "·" + h.esfuerzo + "</td><td><strong>" + h.prioridad + "</strong></td><td>" + (w.length ? esc(w.join(" ")) : "—") + '</td><td><button type="button" class="btn btn-secondary btn-small" data-del="' + idx + '">Quitar</button></td></tr>';
        }).join("") + "</tbody></table></div>";
      mount.querySelectorAll("[data-del]").forEach(function (b) { b.addEventListener("click", function () { list.splice(Number(b.getAttribute("data-del")), 1); draw(); }); });
    }
    $("#" + id + "-add").addEventListener("click", function () {
      var h = {};
      FIELDS.forEach(function (k) { var v = $("#" + id + "-" + k).value; h[k] = ["impacto", "confianza", "esfuerzo"].indexOf(k) >= 0 ? clamp(v) : String(v).trim(); });
      if (!h.problema) { $("#" + id + "-msg").textContent = "Escribe al menos el problema."; return; }
      list.push(h);
      ["problema", "evidencia", "url", "solucion", "responsable", "validacion"].forEach(function (k) { $("#" + id + "-" + k).value = ""; });
      var w = warnings(h);
      $("#" + id + "-msg").textContent = "Hallazgo añadido." + (w.length ? " Revisa: " + w.join(" ") : "");
      draw();
    });
    $("#" + id + "-clear").addEventListener("click", function () { list = []; $("#" + id + "-msg").textContent = "Registro vaciado."; draw(); });
    $("#" + id + "-ex").addEventListener("click", function () { list = EXAMPLE.map(function (h) { var c = {}; for (var k in h) c[k] = h[k]; return c; }); $("#" + id + "-msg").textContent = "Ejemplo cargado."; draw(); });
    $("#" + id + "-csv").addEventListener("click", function () { if (!list.length) { $("#" + id + "-msg").textContent = "No hay hallazgos que exportar."; return; } download("registro-hallazgos.csv", "\ufeff" + toCSV(list), "text/csv;charset=utf-8"); });
    $("#" + id + "-md").addEventListener("click", function () { if (!list.length) { $("#" + id + "-msg").textContent = "No hay hallazgos que exportar."; return; } download("registro-hallazgos.md", toMarkdown(list), "text/markdown;charset=utf-8"); });
    draw();
  });
})();
