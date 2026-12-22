/* Laboratorio GEO manual — GEOmez Academy (simplificación educativa).
   1) Registro manual de ejecuciones de un prompt (aparece / no aparece) con intervalo de Wilson acumulado.
   2) Intervalo de una tasa: Wilson frente a normal simple.
   3) Ejecuciones necesarias para un margen de error.
   4) Comparación de dos periodos con la prueba z de dos proporciones.
   Supone ejecuciones independientes con la misma probabilidad. Nada se envía ni se guarda: al recargar se pierde. */
(function () {
  "use strict";

  var Z = { "90": 1.6449, "95": 1.96, "99": 2.5758 };
  function wilson(x, n, z) {
    z = z || 1.96; if (!n) return [0, 1];
    var p = x / n, d = 1 + z * z / n, c = (p + z * z / (2 * n)) / d, s = z * Math.sqrt(p * (1 - p) / n + z * z / (4 * n * n)) / d;
    return [Math.max(0, c - s), Math.min(1, c + s)];
  }
  function normal(x, n, z) { z = z || 1.96; var p = x / n, s = z * Math.sqrt(p * (1 - p) / n); return [p - s, p + s]; }
  function sampleSize(margin, p, z) { z = z || 1.96; p = p == null ? 0.5 : p; return Math.ceil(z * z * p * (1 - p) / (margin * margin)); }
  function erf(x) { // Abramowitz y Stegun 7.1.26 (error < 1,5e-7)
    var s = x < 0 ? -1 : 1; x = Math.abs(x);
    var t = 1 / (1 + 0.3275911 * x);
    var y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x);
    return s * y;
  }
  function compare(x1, n1, x2, n2) {
    var p1 = x1 / n1, p2 = x2 / n2, pc = (x1 + x2) / (n1 + n2);
    var se = Math.sqrt(pc * (1 - pc) * (1 / n1 + 1 / n2));
    var z = se ? (p2 - p1) / se : 0;
    var pv = 2 * (1 - 0.5 * (1 + erf(Math.abs(z) / Math.SQRT2)));
    return { p1: p1, p2: p2, diff: p2 - p1, z: z, p: pv, significant: pv < 0.05 };
  }

  window.GeoLaboratorio = { wilson: wilson, normal: normal, sampleSize: sampleSize, compare: compare, erf: erf, Z: Z };

  var mounts = document.querySelectorAll('.sim-mount[data-sim="laboratorio"]');
  if (!mounts.length) return;
  function pct(v, d) { return (v * 100).toFixed(d == null ? 1 : d).replace(".", ",") + " %"; }
  function num(v, d) { return v.toFixed(d).replace(".", ","); }

  mounts.forEach(function (mount, mi) {
    var id = "lab-" + mi, runs = [];
    mount.innerHTML =
      '<div class="sim" role="region" aria-labelledby="' + id + '-title">' +
      '<div class="sim-head"><svg class="icon" aria-hidden="true"><use href="#i-flask-conical"></use></svg><p class="sim-title" id="' + id + '-title">Laboratorio GEO manual</p><span class="sim-badge">Simplificación educativa</span></div>' +
      '<div class="sim-body">' +
      '<p class="sim-subtitle">1. Registro de ejecuciones</p>' +
      '<p class="small">Ejecuta el mismo prompt en conversaciones nuevas, con el contexto fijado (15.4), y registra si la marca aparece. Los registros no se guardan.</p>' +
      '<div class="q-actions"><button type="button" class="btn btn-primary btn-small" id="' + id + '-yes">Aparece</button><button type="button" class="btn btn-secondary btn-small" id="' + id + '-no">No aparece</button><button type="button" class="btn btn-secondary btn-small" id="' + id + '-undo">Deshacer</button><button type="button" class="btn btn-secondary btn-small" id="' + id + '-reset">Reiniciar</button></div>' +
      '<div id="' + id + '-log" aria-live="polite"></div>' +
      '<p class="sim-subtitle">2. Intervalo de una tasa</p>' +
      '<div class="sim-grid"><div class="sim-field"><label for="' + id + '-x">Apariciones (x)</label><input type="number" class="input" id="' + id + '-x" min="0" value="14"></div>' +
      '<div class="sim-field"><label for="' + id + '-n">Ejecuciones (n)</label><input type="number" class="input" id="' + id + '-n" min="1" value="20"></div>' +
      '<div class="sim-field"><label for="' + id + '-cl">Confianza</label><select class="input" id="' + id + '-cl"><option value="90">90 %</option><option value="95" selected>95 %</option><option value="99">99 %</option></select></div></div>' +
      '<div id="' + id + '-ci" aria-live="polite"></div>' +
      '<p class="sim-subtitle">3. Ejecuciones necesarias</p>' +
      '<div class="sim-grid"><div class="sim-field"><label for="' + id + '-m">Margen de error: <output id="' + id + '-mo">±10 puntos</output></label><input type="range" id="' + id + '-m" min="2" max="20" step="1" value="10"></div>' +
      '<div class="sim-field"><label for="' + id + '-pp">Tasa esperada: <output id="' + id + '-ppo">50 %</output></label><input type="range" id="' + id + '-pp" min="5" max="95" step="5" value="50"></div></div>' +
      '<div id="' + id + '-ss" aria-live="polite"></div>' +
      '<p class="sim-subtitle">4. Comparar dos periodos</p>' +
      '<div class="sim-grid"><div class="sim-field"><label for="' + id + '-x1">Periodo 1: apariciones</label><input type="number" class="input" id="' + id + '-x1" min="0" value="42"></div>' +
      '<div class="sim-field"><label for="' + id + '-n1">Periodo 1: ejecuciones</label><input type="number" class="input" id="' + id + '-n1" min="1" value="120"></div>' +
      '<div class="sim-field"><label for="' + id + '-x2">Periodo 2: apariciones</label><input type="number" class="input" id="' + id + '-x2" min="0" value="54"></div>' +
      '<div class="sim-field"><label for="' + id + '-n2">Periodo 2: ejecuciones</label><input type="number" class="input" id="' + id + '-n2" min="1" value="120"></div></div>' +
      '<div id="' + id + '-cmp" aria-live="polite"></div>' +
      "</div></div>";
    var $ = function (s) { return mount.querySelector(s); };
    function int(s) { var v = Math.floor(Number($(s).value)); return isFinite(v) ? v : NaN; }
    function warn(msg) { return '<div class="callout callout-advertencia"><p>' + msg + "</p></div>"; }
    function drawLog() {
      var x = runs.filter(Boolean).length, n = runs.length, h = "";
      if (!n) { $("#" + id + "-log").innerHTML = '<p class="small muted">Aún no hay ejecuciones registradas.</p>'; return; }
      var w = wilson(x, n);
      h += '<p class="mono small">' + runs.map(function (r) { return r ? "●" : "○"; }).join(" ") + "</p>";
      h += '<ul class="stat-row"><li><strong>' + x + "/" + n + "</strong><span>apariciones</span></li><li><strong>" + pct(x / n) + "</strong><span>tasa observada</span></li><li><strong>" + pct(w[0]) + " – " + pct(w[1]) + "</strong><span>IC 95 % (Wilson)</span></li><li><strong>" + num((w[1] - w[0]) * 100, 1) + "</strong><span>puntos de amplitud</span></li></ul>";
      $("#" + id + "-log").innerHTML = h;
    }
    function drawCI() {
      var x = int("#" + id + "-x"), n = int("#" + id + "-n"), z = Z[$("#" + id + "-cl").value];
      if (!(n >= 1) || !(x >= 0) || x > n) { $("#" + id + "-ci").innerHTML = warn("Introduce enteros con 0 ≤ x ≤ n y n ≥ 1."); return; }
      var w = wilson(x, n, z), nm = normal(x, n, z);
      $("#" + id + "-ci").innerHTML = '<div class="table-wrap" tabindex="0"><table><thead><tr><th scope="col">Método</th><th scope="col">Intervalo</th><th scope="col" class="num">Amplitud</th></tr></thead><tbody>' +
        "<tr><td>Wilson</td><td>" + pct(w[0]) + " – " + pct(w[1]) + '</td><td class="num">' + num((w[1] - w[0]) * 100, 1) + " puntos</td></tr>" +
        "<tr><td>Normal simple</td><td>" + pct(nm[0]) + " – " + pct(nm[1]) + (nm[0] < 0 || nm[1] > 1 ? " (sale de 0–100 %)" : "") + (x === 0 || x === n ? " (amplitud cero: certeza falsa)" : "") + '</td><td class="num">' + num((nm[1] - nm[0]) * 100, 1) + " puntos</td></tr></tbody></table></div>" +
        '<p class="small">Tasa observada: ' + pct(x / n) + ".</p>";
    }
    function drawSS() {
      var m = Number($("#" + id + "-m").value) / 100, p = Number($("#" + id + "-pp").value) / 100;
      $("#" + id + "-mo").textContent = "±" + Math.round(m * 100) + " puntos"; $("#" + id + "-ppo").textContent = Math.round(p * 100) + " %";
      var n = sampleSize(m, p, 1.96), n2 = sampleSize(m / 2, p, 1.96);
      $("#" + id + "-ss").innerHTML = '<p>Con un 95 % de confianza hacen falta unas <strong>' + n + "</strong> ejecuciones (n ≈ z²·p(1 − p)/E²). Para la mitad de margen, unas " + n2 + ' (cuatro veces más).</p><p class="small muted">Aproximación normal; con tasas muy bajas o muy altas, el intervalo de Wilson real puede ser algo distinto.</p>';
    }
    function drawCmp() {
      var x1 = int("#" + id + "-x1"), n1 = int("#" + id + "-n1"), x2 = int("#" + id + "-x2"), n2 = int("#" + id + "-n2");
      if (!(n1 >= 1 && n2 >= 1 && x1 >= 0 && x2 >= 0 && x1 <= n1 && x2 <= n2)) { $("#" + id + "-cmp").innerHTML = warn("Introduce enteros válidos en los dos periodos."); return; }
      var c = compare(x1, n1, x2, n2), w1 = wilson(x1, n1), w2 = wilson(x2, n2);
      $("#" + id + "-cmp").innerHTML = '<ul class="stat-row"><li><strong>' + pct(c.p1) + "</strong><span>periodo 1 (" + pct(w1[0], 0) + "–" + pct(w1[1], 0) + ")</span></li><li><strong>" + pct(c.p2) + "</strong><span>periodo 2 (" + pct(w2[0], 0) + "–" + pct(w2[1], 0) + ")</span></li><li><strong>" + (c.diff >= 0 ? "+" : "") + num(c.diff * 100, 1) + "</strong><span>puntos de diferencia</span></li><li><strong>" + num(c.p, 3) + "</strong><span>valor p (z = " + num(c.z, 2) + ")</span></li></ul>" +
        '<p><span class="tag ' + (c.significant ? "tag-ok" : "tag-warn") + '">' + (c.significant ? "Diferencia significativa al 5 %" : "No concluyente al 5 %") + "</span> " + (c.significant ? "Aun así, revisa que el protocolo y la batería no hayan cambiado (15.4)." : "Preséntalo como tendencia, no como mejora o empeoramiento.") + "</p>";
    }
    $("#" + id + "-yes").addEventListener("click", function () { runs.push(true); drawLog(); });
    $("#" + id + "-no").addEventListener("click", function () { runs.push(false); drawLog(); });
    $("#" + id + "-undo").addEventListener("click", function () { runs.pop(); drawLog(); });
    $("#" + id + "-reset").addEventListener("click", function () { runs = []; drawLog(); });
    ["-x", "-n", "-cl"].forEach(function (k) { $("#" + id + k).addEventListener("input", drawCI); $("#" + id + k).addEventListener("change", drawCI); });
    ["-m", "-pp"].forEach(function (k) { $("#" + id + k).addEventListener("input", drawSS); });
    ["-x1", "-n1", "-x2", "-n2"].forEach(function (k) { $("#" + id + k).addEventListener("input", drawCmp); });
    drawLog(); drawCI(); drawSS(); drawCmp();
  });
})();
