/* Visualizador de atención — GEOmez Academy (simulación educativa).
   Calcula atención por producto escalar escalado, softmax(q·k / √d), con máscara causal opcional,
   sobre vectores de 4 dimensiones diseñados a mano. Las cifras son reales para esos vectores,
   pero los vectores no proceden de ningún modelo entrenado. No guarda datos. */
(function () {
  "use strict";
  var TOK = ["El", "fabricante", "actualizó", "el", "catálogo", "porque", "estaba", "incompleto"];
  var DIMS = ["entidad", "documento", "acción", "función"];
  // K: lo que cada token «ofrece». Q: lo que cada token «busca».
  var K = [[0, 0, 0, 1], [2, 0, 0, 0], [0, 0, 2, 0], [0, 0, 0, 1], [2, 2, 0, 0], [0, 0, 0, 1], [0, 0, 1, 0], [0, 1, 0, 0]];
  var Q = [[0, 0, 0, 1], [0, 0, 0, 1], [2, 0, 0, 0], [0, 0, 1, 0], [0, 0, 2, 0], [0, 0, 2, 0], [2, 2, 0, 0], [1, 2, 0, 0]];

  function dot(a, b) { var s = 0; for (var i = 0; i < a.length; i++) s += a[i] * b[i]; return s; }
  /* head: "contenido" (q·k) o "posicion" (sesgo hacia el token anterior). */
  function weights(i, head, causal, scaled) {
    var sc = [], j, d = DIMS.length;
    for (j = 0; j < TOK.length; j++) {
      if (causal && j > i) { sc.push(null); continue; }
      var s = head === "posicion" ? -2 * Math.abs(i - 1 - j) : dot(Q[i], K[j]);
      if (head !== "posicion" && scaled) s = s / Math.sqrt(d);
      sc.push(s);
    }
    var mx = Math.max.apply(null, sc.filter(function (x) { return x !== null; }));
    var ex = sc.map(function (x) { return x === null ? 0 : Math.exp(x - mx); });
    var z = ex.reduce(function (a, b) { return a + b; }, 0);
    return { scores: sc, w: ex.map(function (x) { return x / z; }) };
  }
  window.GeoAttention = { weights: weights, TOK: TOK };
  var mounts = document.querySelectorAll('.sim-mount[data-sim="atencion"]');
  if (!mounts.length) return;

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function fmt(n, d) { return n.toFixed(d).replace(".", ","); }

  mounts.forEach(function (mount, mi) {
    var id = "att-" + mi;
    mount.innerHTML =
      '<div class="sim" role="region" aria-labelledby="' + id + '-title">' +
      '<div class="sim-head"><svg class="icon" aria-hidden="true"><use href="#i-flask-conical"></use></svg><p class="sim-title" id="' + id + '-title">Visualizador de pesos de atención</p><span class="sim-badge">Simulación educativa</span></div>' +
      '<div class="sim-body">' +
      '<p class="small">Elige un token: verás cuánto «mira» a cada uno de los demás al construir su nueva representación. Los vectores son de 4 dimensiones y están hechos a mano; en un modelo real tienen cientos o miles de dimensiones aprendidas.</p>' +
      '<div class="sim-grid">' +
      '<div class="sim-field"><span class="lbl">Cabeza de atención</span><label class="sim-check"><input type="radio" name="' + id + '-h" value="contenido" checked> Cabeza 1: contenido (q·k)</label><label class="sim-check"><input type="radio" name="' + id + '-h" value="posicion"> Cabeza 2: posición (token anterior)</label></div>' +
      '<div class="sim-field"><span class="lbl">Opciones</span><label class="sim-check"><input type="checkbox" id="' + id + '-mask" checked> Máscara causal (modelo decoder-only)</label><label class="sim-check"><input type="checkbox" id="' + id + '-scale" checked> Dividir entre √d (d = 4)</label></div>' +
      '</div>' +
      '<div class="w-filters" role="group" aria-label="Token que consulta"></div>' +
      '<p class="sim-subtitle" id="' + id + '-rh"></p>' +
      '<div class="sim-results" aria-live="polite" aria-labelledby="' + id + '-rh"></div>' +
      '<div class="sim-explain"></div>' +
      '</div></div>';

    var $ = function (s) { return mount.querySelector(s); };
    var bar = $(".w-filters"), results = $(".sim-results"), explain = $(".sim-explain"), rh = $("#" + id + "-rh");
    var mask = $("#" + id + "-mask"), scale = $("#" + id + "-scale");
    var sel = 6;
    TOK.forEach(function (t, i) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "chip"; b.textContent = t;
      b.setAttribute("aria-pressed", i === sel ? "true" : "false");
      b.addEventListener("click", function () {
        sel = i;
        bar.querySelectorAll("button").forEach(function (x, j) { x.setAttribute("aria-pressed", j === i ? "true" : "false"); });
        compute();
      });
      bar.appendChild(b);
    });

    function head() { return mount.querySelector('input[name="' + id + '-h"]:checked').value; }
    function compute() {
      var h = head(), r = weights(sel, h, mask.checked, scale.checked);
      rh.textContent = "Atención de «" + TOK[sel] + "» sobre cada token";
      results.innerHTML = TOK.map(function (t, j) {
        var masked = r.scores[j] === null;
        return '<div class="bar-row"><span>' + (j + 1) + ". " + esc(t) + (j === sel ? ' <span class="muted small">(él mismo)</span>' : "") + '</span><span class="bar-track" aria-hidden="true"><span class="bar-fill" data-w="' + (r.w[j] * 100).toFixed(1) + '"></span></span><span class="bar-val">' + (masked ? "oculto" : fmt(r.w[j] * 100, 1) + " %") + "</span></div>";
      }).join("");
      results.querySelectorAll(".bar-fill").forEach(function (f) { f.style.width = f.getAttribute("data-w") + "%"; });
      var rows = TOK.map(function (t, j) {
        if (r.scores[j] === null) return "<tr><td>" + esc(t) + '</td><td colspan="3">Posterior: la máscara causal lo oculta (puntuación −∞)</td></tr>';
        return "<tr><td>" + esc(t) + "</td><td><code>[" + K[j].join(", ") + "]</code></td><td class=\"num\">" + fmt(r.scores[j], 2) + "</td><td class=\"num\">" + fmt(r.w[j] * 100, 1) + " %</td></tr>";
      }).join("");
      explain.innerHTML = h === "posicion"
        ? '<p class="small">Esta cabeza ignora el contenido: puntuación = −2 × |distancia al token anterior|. Representa cabezas que siguen patrones de posición, como las que se han observado en modelos reales.</p>'
        : '<p class="small">Vector q de «' + esc(TOK[sel]) + "» = <code>[" + Q[sel].join(", ") + "]</code> (dimensiones: " + DIMS.join(", ") + "). Puntuación = q·k" + (scale.checked ? " / √4" : "") + "; después, softmax.</p>" +
          '<div class="table-wrap" tabindex="0"><table><tr><th scope="col">Token</th><th scope="col">Vector k</th><th scope="col" class="num">Puntuación</th><th scope="col" class="num">Peso</th></tr>' + rows + "</table></div>";
    }
    mount.querySelectorAll('input[name="' + id + '-h"]').forEach(function (x) { x.addEventListener("change", compute); });
    mask.addEventListener("change", compute);
    scale.addEventListener("change", compute);
    compute();
  });
})();
