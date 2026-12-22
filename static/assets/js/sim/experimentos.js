/* Diseñador de experimentos GEO — GEOmez Academy (simplificación educativa).
   1) Plan: tamaño de muestra por grupo (prueba de dos proporciones, aproximación normal) con corrección de
      Bonferroni opcional, duración según capacidad y ficha descargable en Markdown.
   2) Análisis: diferencia en diferencias (tratamiento y control, antes y después) con intervalo aproximado.
   Supone ejecuciones independientes. Nada se envía ni se guarda. */
(function () {
  "use strict";

  // Cuantiles de la normal estándar: aproximación racional de Acklam (error relativo < 1,2e-9)
  function qnorm(p) {
    var a = [-3.969683028665376e+01, 2.209460984245205e+02, -2.759285104469687e+02, 1.383577518672690e+02, -3.066479806614716e+01, 2.506628277459239e+00],
        b = [-5.447609879822406e+01, 1.615858368580409e+02, -1.556989798598866e+02, 6.680131188771972e+01, -1.328068155288572e+01],
        c = [-7.784894002430293e-03, -3.223964580411365e-01, -2.400758277161838e+00, -2.549732539343734e+00, 4.374664141464968e+00, 2.938163982698783e+00],
        d = [7.784695709041462e-03, 3.224671290700398e-01, 2.445134137142996e+00, 3.754408661907416e+00], q, r;
    if (p < 0.02425) { q = Math.sqrt(-2 * Math.log(p)); return (((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) / ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1); }
    if (p > 1 - 0.02425) { q = Math.sqrt(-2 * Math.log(1 - p)); return -(((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) / ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1); }
    q = p - 0.5; r = q * q;
    return (((((a[0] * r + a[1]) * r + a[2]) * r + a[3]) * r + a[4]) * r + a[5]) * q / (((((b[0] * r + b[1]) * r + b[2]) * r + b[3]) * r + b[4]) * r + 1);
  }
  function nPerGroup(p1, p2, alpha, power, comparisons) {
    var a = alpha / (comparisons || 1), za = qnorm(1 - a / 2), zb = qnorm(power), pm = (p1 + p2) / 2;
    var num = Math.pow(za * Math.sqrt(2 * pm * (1 - pm)) + zb * Math.sqrt(p1 * (1 - p1) + p2 * (1 - p2)), 2);
    return Math.ceil(num / Math.pow(p2 - p1, 2));
  }
  /* Ejecuciones por grupo y periodo (cuatro celdas) si el análisis será por diferencia en diferencias:
     tres celdas con la tasa base y una con la tasa esperada tras el cambio. */
  function nPerCellDid(p1, p2, alpha, power, comparisons) {
    var a = alpha / (comparisons || 1), z = qnorm(1 - a / 2) + qnorm(power);
    return Math.ceil(z * z * (3 * p1 * (1 - p1) + p2 * (1 - p2)) / Math.pow(p2 - p1, 2));
  }
  function plan(o) {
    var p1 = o.base / 100, p2 = (o.base + o.mde) / 100;
    if (!(p1 > 0 && p2 < 1 && o.mde > 0)) return { error: "La tasa base y el efecto deben dar proporciones entre 0 y 100 %." };
    var n = nPerGroup(p1, p2, o.alpha, o.power, o.comparisons), total = 2 * n;
    var weeks = Math.ceil(total / o.capacity);
    return { error: "", n: n, nDid: nPerCellDid(p1, p2, o.alpha, o.power, o.comparisons), total: total, weeks: weeks, alphaEach: o.alpha / (o.comparisons || 1), totalWeeks: weeks + o.baseWeeks };
  }
  function did(t0, t1, c0, c1) {
    function p(x) { return x[0] / x[1]; }
    var dT = p(t1) - p(t0), dC = p(c1) - p(c0), e = dT - dC;
    var v = [t0, t1, c0, c1].reduce(function (s, x) { var q = p(x); return s + q * (1 - q) / x[1]; }, 0), se = Math.sqrt(v);
    return { dT: dT, dC: dC, effect: e, lo: e - 1.96 * se, hi: e + 1.96 * se, conclusive: (e - 1.96 * se) > 0 || (e + 1.96 * se) < 0 };
  }
  function toMarkdown(o, r) {
    return ["# Ficha de experimento GEO", "", "Generada con el diseñador de GEOmez Academy (simplificación educativa).", "",
      "## Hipótesis", "", o.hypothesis || "(por completar)", "",
      "## Diseño", "", "- Cambio (variable independiente): " + (o.change || "(por completar)"), "- Métrica principal: " + o.metric,
      "- Grupos: tratamiento y control con asignación aleatoria estratificada (semilla registrada)", "- Protocolo de medición: fijo (idioma, ubicación, sesión, modo, conversación nueva)", "",
      "## Muestra y duración", "", "- Tasa base: " + o.base + " %; efecto mínimo: +" + o.mde + " puntos", "- Significación: " + (o.alpha * 100) + " %" + (o.comparisons > 1 ? " (Bonferroni para " + o.comparisons + " comparaciones: " + (r.alphaEach * 100).toFixed(2) + " % cada una)" : "") + "; potencia: " + Math.round(o.power * 100) + " %",
      "- Ejecuciones por grupo: " + r.n + " (total " + r.total + ")", "- Capacidad: " + o.capacity + " ejecuciones por semana → " + r.weeks + " semanas de medición + " + o.baseWeeks + " de base",
      "", "## Plan de análisis", "", "- Diferencia en diferencias con intervalo al 95 %.", "- Si el intervalo incluye 0: resultado no concluyente; no se extiende el cambio.", "- Registrar eventos externos durante la prueba.",
      "", "Ningún resultado garantiza la aparición en motores generativos."].join("\n") + "\n";
  }

  window.GeoExperimentos = { qnorm: qnorm, nPerGroup: nPerGroup, nPerCellDid: nPerCellDid, plan: plan, did: did, toMarkdown: toMarkdown };

  var mounts = document.querySelectorAll('.sim-mount[data-sim="experimentos"]');
  if (!mounts.length) return;
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function pt(v) { return (v >= 0 ? "+" : "") + (v * 100).toFixed(1).replace(".", ","); }
  function pc(v) { return (v * 100).toFixed(1).replace(".", ",") + " %"; }

  mounts.forEach(function (mount, mi) {
    var id = "ex-" + mi;
    function f(k, label, val, extra) { return '<div class="sim-field"><label for="' + id + "-" + k + '">' + label + '</label><input type="number" class="input" id="' + id + "-" + k + '" value="' + val + '"' + (extra || "") + "></div>"; }
    mount.innerHTML =
      '<div class="sim" role="region" aria-labelledby="' + id + '-title">' +
      '<div class="sim-head"><svg class="icon" aria-hidden="true"><use href="#i-flask-conical"></use></svg><p class="sim-title" id="' + id + '-title">Diseñador de experimentos GEO</p><span class="sim-badge">Simplificación educativa</span></div>' +
      '<div class="sim-body">' +
      '<p class="sim-subtitle">1. Plan</p>' +
      '<div class="sim-grid"><div class="sim-field span-all"><label for="' + id + '-hyp">Hipótesis</label><input type="text" class="input" id="' + id + '-hyp" value="Añadir un resumen de respuesta al principio de las guías aumenta su tasa de citación en al menos 10 puntos en 6 semanas frente a guías sin cambio."></div>' +
      '<div class="sim-field"><label for="' + id + '-chg">Cambio</label><input type="text" class="input" id="' + id + '-chg" value="Resumen de respuesta en las primeras líneas"></div>' +
      '<div class="sim-field"><label for="' + id + '-met">Métrica principal</label><select class="input" id="' + id + '-met"><option>Tasa de citación</option><option>Tasa de mención</option><option>Tasa de recomendación</option></select></div></div>' +
      '<div class="sim-grid">' + f("base", "Tasa base (%)", 20, ' min="1" max="98"') + f("mde", "Efecto mínimo (puntos)", 10, ' min="1" max="50"') +
      '<div class="sim-field"><label for="' + id + '-alpha">Significación</label><select class="input" id="' + id + '-alpha"><option value="0.05" selected>5 %</option><option value="0.01">1 %</option></select></div>' +
      '<div class="sim-field"><label for="' + id + '-pow">Potencia</label><select class="input" id="' + id + '-pow"><option value="0.8" selected>80 %</option><option value="0.9">90 %</option></select></div>' +
      f("cmp", "Comparaciones (Bonferroni)", 1, ' min="1" max="20"') + f("cap", "Ejecuciones por semana", 300, ' min="10"') + f("bw", "Semanas de base", 2, ' min="0" max="12"') + "</div>" +
      '<div id="' + id + '-plan" aria-live="polite"></div>' +
      '<div class="q-actions"><button type="button" class="btn btn-secondary btn-small" id="' + id + '-dl">Descargar ficha (.md)</button></div>' +
      '<p class="small" id="' + id + '-msg" aria-live="polite"></p>' +
      '<p class="sim-subtitle">2. Análisis: diferencia en diferencias</p>' +
      '<div class="sim-grid">' + f("t0x", "Tratamiento antes: citas", 30, ' min="0"') + f("t0n", "Tratamiento antes: ejecuciones", 150, ' min="1"') + f("t1x", "Tratamiento después: citas", 54, ' min="0"') + f("t1n", "Tratamiento después: ejecuciones", 150, ' min="1"') +
      f("c0x", "Control antes: citas", 33, ' min="0"') + f("c0n", "Control antes: ejecuciones", 150, ' min="1"') + f("c1x", "Control después: citas", 42, ' min="0"') + f("c1n", "Control después: ejecuciones", 150, ' min="1"') + "</div>" +
      '<div id="' + id + '-did" aria-live="polite"></div>' +
      "</div></div>";
    var $ = function (s) { return mount.querySelector(s); };
    function v(k) { return Number($("#" + id + "-" + k).value); }
    function opts() { return { hypothesis: $("#" + id + "-hyp").value.trim(), change: $("#" + id + "-chg").value.trim(), metric: $("#" + id + "-met").value, base: v("base"), mde: v("mde"), alpha: Number($("#" + id + "-alpha").value), power: Number($("#" + id + "-pow").value), comparisons: Math.max(1, Math.floor(v("cmp"))), capacity: Math.max(1, v("cap")), baseWeeks: Math.max(0, Math.floor(v("bw"))) }; }
    function drawPlan() {
      var o = opts(), r = plan(o);
      if (r.error) { $("#" + id + "-plan").innerHTML = '<div class="callout callout-advertencia"><p>' + esc(r.error) + "</p></div>"; return null; }
      $("#" + id + "-plan").innerHTML = '<ul class="stat-row"><li><strong>' + r.n + "</strong><span>ejecuciones por grupo</span></li><li><strong>" + r.total + "</strong><span>ejecuciones en total</span></li><li><strong>" + r.weeks + "</strong><span>semanas de medición</span></li><li><strong>" + r.totalWeeks + "</strong><span>semanas con la base</span></li></ul>" +
        '<p class="small">' + o.base + " % → " + (o.base + o.mde) + " %; significación " + (o.alpha * 100) + " %" + (o.comparisons > 1 ? " corregida a " + (r.alphaEach * 100).toFixed(2).replace(".", ",") + " % por comparación" : "") + "; potencia " + Math.round(o.power * 100) + " %. Añade el tiempo necesario para que los bots vuelvan a pedir las páginas cambiadas.</p>" +
        '<p class="small">Estas cifras sirven para comparar tratamiento y control en el periodo de prueba. Si vas a analizar con diferencia en diferencias, necesitas unas <strong>' + r.nDid + "</strong> ejecuciones por grupo en cada periodo (antes y después); lo explica la lección 17.6.</p>";
      return r;
    }
    function drawDid() {
      var x = ["t0", "t1", "c0", "c1"].map(function (k) { return [Math.floor(v(k + "x")), Math.floor(v(k + "n"))]; });
      if (x.some(function (a) { return !(a[1] >= 1 && a[0] >= 0 && a[0] <= a[1]); })) { $("#" + id + "-did").innerHTML = '<div class="callout callout-advertencia"><p>Revisa los recuentos: 0 ≤ citas ≤ ejecuciones.</p></div>'; return; }
      var r = did(x[0], x[1], x[2], x[3]);
      $("#" + id + "-did").innerHTML = '<ul class="stat-row"><li><strong>' + pt(r.dT) + "</strong><span>puntos en tratamiento</span></li><li><strong>" + pt(r.dC) + "</strong><span>puntos en control</span></li><li><strong>" + pt(r.effect) + "</strong><span>efecto estimado (puntos)</span></li><li><strong>" + pt(r.lo) + " a " + pt(r.hi) + "</strong><span>IC 95 % aproximado</span></li></ul>" +
        '<p class="small"><span class="tag ' + (r.conclusive ? "tag-ok" : "tag-warn") + '">' + (r.conclusive ? "Concluyente" : "No concluyente") + "</span> " + (r.conclusive ? (r.effect > 0 ? "El intervalo excluye el 0: efecto compatible con una mejora." : "El intervalo excluye el 0: efecto compatible con un empeoramiento.") : "El intervalo incluye el 0: la muestra no permite atribuir el cambio.") + " Sin control se habría atribuido " + pt(r.dT) + " puntos al cambio.</p>";
    }
    mount.querySelectorAll("input, select").forEach(function (el) { el.addEventListener("input", function () { drawPlan(); drawDid(); }); el.addEventListener("change", function () { drawPlan(); drawDid(); }); });
    $("#" + id + "-dl").addEventListener("click", function () {
      var o = opts(), r = plan(o); if (r.error) return;
      var blob = new Blob([toMarkdown(o, r)], { type: "text/markdown;charset=utf-8" });
      var a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "ficha-experimento.md";
      document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
      $("#" + id + "-msg").textContent = "Ficha descargada (generada en tu navegador).";
    });
    drawPlan(); drawDid();
  });
})();
