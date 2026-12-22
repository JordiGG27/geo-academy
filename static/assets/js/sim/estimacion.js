/* Calculadora de estimación de horas de una auditoría GEO (simplificación educativa).
   Modelo: horas = Σ (base + horas por unidad × unidades) × (1 + contingencia). Cifras de ejemplo orientativas. */
(function () {
  "use strict";
  var TASKS = [
    { id: "desc", label: "Descubrimiento y alcance", base: 6, unit: null, per: 0 },
    { id: "bat", label: "Batería y protocolo", base: 4, unit: "prompts", per: 0.05 },
    { id: "med", label: "Medición y codificación", base: 2, unit: "ejecuciones", per: 0.02 },
    { id: "tec", label: "Fase técnica", base: 8, unit: "plantillas", per: 1 },
    { id: "cont", label: "Contenido y entidad", base: 6, unit: "temas", per: 3 },
    { id: "ext", label: "Autoridad, local y analítica", base: 6, unit: "sedes", per: 1.5 },
    { id: "inf", label: "Registro, roadmap e informe", base: 12, unit: null, per: 0 }
  ];
  var DEFAULTS = { prompts: 60, plataformas: 3, repeticiones: 3, plantillas: 6, temas: 3, sedes: 1, tarifa: 70, contingencia: 15 };
  function r1(x) { return Math.round(x * 10) / 10; }
  function num(v, min) { var n = Number(v); return isFinite(n) && n >= min ? n : NaN; }
  function estimate(p, tasks) {
    tasks = tasks || TASKS;
    var u = { prompts: p.prompts, ejecuciones: p.prompts * p.plataformas * p.repeticiones, plantillas: p.plantillas, temas: p.temas, sedes: p.sedes };
    var rows = tasks.map(function (t) { return { id: t.id, label: t.label, base: t.base, unit: t.unit, per: t.per, units: t.unit ? u[t.unit] : 0, hours: r1(t.base + (t.unit ? t.per * u[t.unit] : 0)) }; });
    var sub = r1(rows.reduce(function (s, r) { return s + r.hours; }, 0));
    var total = r1(sub * (1 + p.contingencia / 100));
    return { rows: rows, executions: u.ejecuciones, subtotal: sub, total: total, cost: Math.round(total * p.tarifa),
      margin: u.ejecuciones > 0 ? r1(100 * 1.96 * Math.sqrt(0.25 / (u.ejecuciones / Math.max(1, p.plataformas)))) : NaN };
  }
  function toCSV(res, p) {
    var lines = ["Tarea;Horas base;Unidad;Horas por unidad;Unidades;Horas"];
    res.rows.forEach(function (r) { lines.push([r.label, r.base, r.unit || "", r.per, r.units, r.hours].join(";").replace(/\./g, ",")); });
    lines.push("Subtotal;;;;;" + String(res.subtotal).replace(".", ","));
    lines.push("Contingencia " + p.contingencia + " %;;;;;" + String(res.total).replace(".", ","));
    lines.push("Importe (Ejemplo orientativo, tarifa " + p.tarifa + " €/h);;;;;" + res.cost);
    return lines.join("\n");
  }
  window.GeoEstimacion = { TASKS: TASKS, DEFAULTS: DEFAULTS, estimate: estimate, toCSV: toCSV };

  var mounts = document.querySelectorAll('.sim-mount[data-sim="estimacion"]');
  if (!mounts.length) return;
  var FIELDS = [["prompts", "Prompts de la batería", 1], ["plataformas", "Plataformas", 1], ["repeticiones", "Repeticiones por prompt", 1], ["plantillas", "Plantillas técnicas", 0], ["temas", "Temas", 1], ["sedes", "Sedes", 0], ["tarifa", "Tarifa (€/h, hipotética)", 0], ["contingencia", "Contingencia (%)", 0]];
  var SING = { prompts: "prompt", ejecuciones: "ejecución", plantillas: "plantilla", temas: "tema", sedes: "sede" };
  function fmt(x) { return String(x).replace(".", ","); }
  function eur(x) { return String(x).replace(/\B(?=(\d{3})+(?!\d))/g, ".") + " €"; }
  mounts.forEach(function (mount, mi) {
    var id = "est-" + mi;
    mount.innerHTML =
      '<div class="sim" role="region" aria-labelledby="' + id + '-title">' +
      '<div class="sim-head"><svg class="icon" aria-hidden="true"><use href="#i-clock"></use></svg><p class="sim-title" id="' + id + '-title">Calculadora de estimación de horas</p><span class="sim-badge">Simplificación educativa</span></div>' +
      '<div class="sim-body">' +
      '<p class="small muted">Horas por tarea y tarifa: <strong>ejemplo orientativo</strong>. Sustitúyelas por los datos reales de tu agencia.</p>' +
      '<div class="sim-grid">' + FIELDS.map(function (f) { return '<div class="sim-field"><label for="' + id + "-" + f[0] + '">' + f[1] + '</label><input type="number" class="input" min="' + f[2] + '" step="1" id="' + id + "-" + f[0] + '" value="' + DEFAULTS[f[0]] + '"></div>'; }).join("") + "</div>" +
      '<p class="sim-subtitle">Horas por unidad</p>' +
      '<div class="sim-grid">' + TASKS.map(function (t) { return '<div class="sim-field"><label for="' + id + "-b-" + t.id + '">' + t.label + " (base" + (t.unit ? " · por " + SING[t.unit] : "") + ')</label><input type="text" inputmode="decimal" class="input" id="' + id + "-b-" + t.id + '" value="' + fmt(t.base) + (t.unit ? " + " + fmt(t.per) : "") + '"></div>'; }).join("") + "</div>" +
      '<p class="small muted">Formato: «horas base» o «horas base + horas por unidad» (por ejemplo, «8 + 1»).</p>' +
      '<div id="' + id + '-out" aria-live="polite"></div>' +
      '<div class="q-actions"><button type="button" class="btn btn-secondary btn-small" id="' + id + '-reset">Restablecer ejemplo</button><button type="button" class="btn btn-secondary btn-small" id="' + id + '-csv">Descargar CSV</button></div>' +
      "</div></div>";
    var $ = function (s) { return mount.querySelector(s); };
    function read() {
      var p = {}, bad = [];
      FIELDS.forEach(function (f) { p[f[0]] = num($("#" + id + "-" + f[0]).value, f[2]); if (isNaN(p[f[0]])) bad.push(f[1]); });
      var tasks = TASKS.map(function (t) {
        var parts = $("#" + id + "-b-" + t.id).value.replace(/,/g, ".").split("+"), b = num(parts[0], 0), per = parts.length > 1 ? num(parts[1], 0) : (t.unit ? 0 : 0);
        if (isNaN(b) || isNaN(per) || parts.length > 2) bad.push(t.label);
        return { id: t.id, label: t.label, base: b, unit: t.unit, per: per };
      });
      return { p: p, tasks: tasks, bad: bad };
    }
    function draw() {
      var x = read(), out = $("#" + id + "-out");
      if (x.bad.length) { out.innerHTML = '<p class="callout callout-advertencia">Revisa: ' + x.bad.join(", ") + ".</p>"; return null; }
      var res = estimate(x.p, x.tasks);
      out.innerHTML = '<div class="table-wrap" tabindex="0"><table><thead><tr><th scope="col">Tarea</th><th scope="col">Unidades</th><th scope="col">Horas</th></tr></thead><tbody>' +
        res.rows.map(function (r) { return "<tr><td>" + r.label + "</td><td>" + (r.unit ? r.units + " " + (r.units === 1 ? SING[r.unit] : r.unit) : "—") + "</td><td>" + fmt(r.hours) + "</td></tr>"; }).join("") +
        "</tbody></table></div>" +
        '<div class="stat-row"><p><strong>' + fmt(res.subtotal) + " h</strong> subtotal</p><p><strong>" + fmt(res.total) + " h</strong> con " + x.p.contingencia + " % de contingencia</p><p><strong>" + eur(res.cost) + "</strong> ejemplo orientativo</p></div>" +
        '<p class="small">' + res.executions + " ejecuciones de medición; margen de error por plataforma en el peor caso: ±" + fmt(res.margin) + " puntos (95 %, si las ejecuciones fueran independientes; ver lección 15.3).</p>";
      return { res: res, p: x.p };
    }
    mount.addEventListener("input", draw);
    $("#" + id + "-reset").addEventListener("click", function () {
      FIELDS.forEach(function (f) { $("#" + id + "-" + f[0]).value = DEFAULTS[f[0]]; });
      TASKS.forEach(function (t) { $("#" + id + "-b-" + t.id).value = fmt(t.base) + (t.unit ? " + " + fmt(t.per) : ""); });
      draw();
    });
    $("#" + id + "-csv").addEventListener("click", function () {
      var d = draw(); if (!d) return;
      var blob = new Blob(["\ufeff" + toCSV(d.res, d.p)], { type: "text/csv;charset=utf-8" }), a = document.createElement("a");
      a.href = URL.createObjectURL(blob); a.download = "estimacion-horas.csv"; document.body.appendChild(a); a.click();
      setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
    });
    draw();
  });
})();
