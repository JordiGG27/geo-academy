/* Rúbrica interactiva de autoevaluación del proyecto final (simplificación educativa).
   Puntuación = Σ peso × nivel / 3. No guarda nada: se pierde al recargar. */
(function () {
  "use strict";
  var LEVELS = ["0 · Ausente", "1 · Parcial", "2 · Adecuado", "3 · Excelente"];
  var CRITERIA = [
    { id: "diag", label: "Diagnóstico y línea base", w: 15, d: ["No hay línea base o contradice el método.", "Pocas ejecuciones o sin intervalo.", "Línea base con repeticiones e intervalo, con alguna carencia.", "Batería congelada, ≥3 repeticiones, intervalos por plataforma y temas por valor."] },
    { id: "prompts", label: "Investigación de prompts y benchmark", w: 10, d: ["Sin batería ni competidores.", "Palabras clave reformuladas como preguntas.", "Batería estratificada; benchmark incompleto.", "Estratificada, marca y genéricos separados, competidores generativos y fuentes por tipo."] },
    { id: "tec", label: "Auditoría técnica", w: 10, d: ["Sin auditoría técnica.", "Solo robots.txt general.", "Por agente, sin registros o sin plantillas.", "Por agente y plantilla, configuración y registros, conclusiones por tipo."] },
    { id: "ent", label: "Entidades y datos estructurados", w: 10, d: ["Sin análisis o con datos no visibles en el marcado.", "Marcado suelto sin coherencia de entidad.", "Entidad y marcado coherentes con carencias menores.", "Entity Home, sameAs, grafo con @id, solo datos visibles, discrepancias corregidas."] },
    { id: "cont", label: "Contenidos y autoridad", w: 15, d: ["Tácticas de manipulación o nada.", "Ideas genéricas de contenido.", "Plan por grupo de prompts; autoridad parcial.", "Por grupo, especificaciones con datos y fuentes, autoridad desde fuentes citadas y solo prácticas legítimas."] },
    { id: "med", label: "Medición, dashboard y automatización", w: 10, d: ["Sin plan de medición.", "Capturas o métricas sin margen.", "KPIs con línea base; falta criterio o seguridad.", "KPIs en tres capas con criterio, dashboard con intervalos, automatización segura con revisión."] },
    { id: "exp", label: "Experimentos", w: 10, d: ["Sin experimento.", "Antes y después sin control.", "Con control; sin muestra calculada o sin preregistro.", "Hipótesis, control aleatorio, muestra calculada, preregistro y decisión."] },
    { id: "road", label: "Roadmap y recursos", w: 10, d: ["Sin plan.", "Lista de tareas sin horas.", "Periodos y horas sin capacidad o sin validación.", "Prioridad explícita, dependencias, capacidad, pendientes visibles y coste orientativo."] },
    { id: "pres", label: "Presentación y rigor de la evidencia", w: 10, d: ["Promete resultados o usa datos sin permiso.", "Cifras sin fuente o sin margen.", "Clara, con alguna afirmación sin nivel de evidencia.", "Una página, márgenes, niveles de evidencia, límites declarados y sin promesas."] }
  ];
  var EXAMPLE = { diag: 3, prompts: 2, tec: 3, ent: 2, cont: 2, med: 1, exp: 2, road: 3, pres: 2 };
  function band(s) { return s >= 85 ? "Excelente" : s >= 70 ? "Notable" : s >= 50 ? "Suficiente" : "Insuficiente"; }
  function score(levels) {
    var total = 0, weak = [], missing = [];
    CRITERIA.forEach(function (c) {
      var v = levels[c.id];
      if (v === undefined || v === null || v === "") { missing.push(c.label); return; }
      total += c.w * Number(v) / 3;
      if (Number(v) <= 1) weak.push(c.label);
    });
    total = Math.round(total * 10) / 10;
    return { score: total, band: band(total), weak: weak, missing: missing, zero: CRITERIA.filter(function (c) { return Number(levels[c.id]) === 0 && levels[c.id] !== undefined && levels[c.id] !== ""; }).map(function (c) { return c.label; }) };
  }
  function toMarkdown(levels) {
    var r = score(levels), out = ["# Autoevaluación del proyecto final GEO", "", "| Criterio | Peso | Nivel |", "|---|---|---|"];
    CRITERIA.forEach(function (c) { var v = levels[c.id]; out.push("| " + c.label + " | " + c.w + " | " + (v === undefined || v === "" ? "sin puntuar" : LEVELS[Number(v)]) + " |"); });
    out.push("", "**Puntuación:** " + String(r.score).replace(".", ",") + "/100 (" + r.band + ")", "", "**A reforzar:** " + (r.weak.join(", ") || "ninguno"));
    return out.join("\n") + "\n";
  }
  window.GeoRubrica = { CRITERIA: CRITERIA, LEVELS: LEVELS, EXAMPLE: EXAMPLE, score: score, band: band, toMarkdown: toMarkdown };

  var mounts = document.querySelectorAll('.sim-mount[data-sim="rubrica"]');
  if (!mounts.length) return;
  function fmt(x) { return String(x).replace(".", ","); }
  mounts.forEach(function (mount, mi) {
    var id = "rub-" + mi;
    mount.innerHTML =
      '<div class="sim" role="region" aria-labelledby="' + id + '-title">' +
      '<div class="sim-head"><svg class="icon" aria-hidden="true"><use href="#i-clipboard-check"></use></svg><p class="sim-title" id="' + id + '-title">Rúbrica interactiva de autoevaluación</p><span class="sim-badge">Simplificación educativa</span></div>' +
      '<div class="sim-body">' +
      '<p class="small muted">Elige el nivel que mejor describe tu proyecto en cada criterio. Nada se guarda: exporta el resultado antes de salir.</p>' +
      CRITERIA.map(function (c) {
        return '<fieldset class="sim-field span-all"><legend id="' + id + "-" + c.id + '-l"><strong>' + c.label + '</strong> <span class="small muted">(peso ' + c.w + ')</span></legend>' +
          '<select class="input" id="' + id + "-" + c.id + '" aria-labelledby="' + id + "-" + c.id + '-l" aria-describedby="' + id + "-" + c.id + '-d"><option value="">Sin puntuar</option>' + LEVELS.map(function (l, i) { return '<option value="' + i + '">' + l + "</option>"; }).join("") + "</select>" +
          '<p class="small" id="' + id + "-" + c.id + '-d">Nivel 3: ' + c.d[3] + "</p></fieldset>";
      }).join("") +
      '<div class="q-actions"><button type="button" class="btn btn-secondary btn-small" id="' + id + '-ex">Cargar ejemplo de 20.7</button><button type="button" class="btn btn-secondary btn-small" id="' + id + '-clear">Vaciar</button><button type="button" class="btn btn-secondary btn-small" id="' + id + '-md">Descargar Markdown</button></div>' +
      '<div id="' + id + '-out" aria-live="polite"></div>' +
      "</div></div>";
    var $ = function (s) { return mount.querySelector(s); };
    function read() { var l = {}; CRITERIA.forEach(function (c) { l[c.id] = $("#" + id + "-" + c.id).value; }); return l; }
    function draw() {
      var l = read();
      CRITERIA.forEach(function (c) { var v = l[c.id]; $("#" + id + "-" + c.id + "-d").textContent = v === "" ? "Nivel 3: " + c.d[3] : "Nivel " + v + ": " + c.d[Number(v)]; });
      var r = score(l), out = $("#" + id + "-out");
      if (r.missing.length === CRITERIA.length) { out.innerHTML = '<p class="muted">Puntúa al menos un criterio.</p>'; return; }
      out.innerHTML = '<div class="stat-row"><p><strong>' + fmt(r.score) + "/100</strong> puntuación</p><p><strong>" + r.band + "</strong> banda orientativa</p></div>" +
        (r.missing.length ? '<p class="small">Sin puntuar: ' + r.missing.join(", ") + ".</p>" : "") +
        '<p class="small">A reforzar: ' + (r.weak.join(", ") || "ningún criterio en nivel 0 o 1") + ".</p>" +
        (r.zero.length ? '<p class="callout callout-advertencia">Nivel 0 en: ' + r.zero.join(", ") + ". Revisa el método de esos criterios antes de usar el proyecto con un cliente.</p>" : "");
    }
    mount.addEventListener("change", draw);
    $("#" + id + "-ex").addEventListener("click", function () { CRITERIA.forEach(function (c) { $("#" + id + "-" + c.id).value = String(EXAMPLE[c.id]); }); draw(); });
    $("#" + id + "-clear").addEventListener("click", function () { CRITERIA.forEach(function (c) { $("#" + id + "-" + c.id).value = ""; }); draw(); });
    $("#" + id + "-md").addEventListener("click", function () {
      var blob = new Blob([toMarkdown(read())], { type: "text/markdown;charset=utf-8" }), a = document.createElement("a");
      a.href = URL.createObjectURL(blob); a.download = "autoevaluacion-proyecto-final.md"; document.body.appendChild(a); a.click();
      setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
    });
    draw();
  });
})();
