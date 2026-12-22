/* Simulador de muestreo con temperatura, top-k y top-p — GEOmez Academy (simulación educativa).
   Los logits son inventados con fines didácticos. Orden aplicado: temperatura → softmax → top-k → top-p → renormalización
   (es el orden habitual en bibliotecas abiertas; cada proveedor puede implementarlo de otra forma).
   Usa Math.random() en el navegador. No guarda datos. */
(function () {
  "use strict";
  var mounts = document.querySelectorAll('.sim-mount[data-sim="muestreo"]');

  var CANDS = [
    { t: "Marca A", l: 3.0 },
    { t: "Marca B", l: 2.6 },
    { t: "«depende de tus necesidades»", l: 2.2 },
    { t: "Marca C", l: 1.7 },
    { t: "Marca D (tu cliente)", l: 1.3, mine: true },
    { t: "una hoja de cálculo", l: 0.4 }
  ];

  /* Devuelve la distribución final y los pasos intermedios. */
  function dist(cands, T, K, P) {
    var n = cands.length, i;
    var order = cands.map(function (c, j) { return j; }).sort(function (a, b) { return cands[b].l - cands[a].l; });
    var base = new Array(n), fin = new Array(n);
    if (T <= 0) { // greedy: toda la probabilidad al token más probable
      for (i = 0; i < n; i++) { base[i] = i === order[0] ? 1 : 0; fin[i] = base[i]; }
      return { base: base, fin: fin, kept: [order[0]] };
    }
    var mx = Math.max.apply(null, cands.map(function (c) { return c.l / T; }));
    var ex = cands.map(function (c) { return Math.exp(c.l / T - mx); });
    var s = ex.reduce(function (a, b) { return a + b; }, 0);
    for (i = 0; i < n; i++) base[i] = ex[i] / s;
    var kept = order.slice(0, Math.max(1, Math.min(K, n)));
    var acc = 0, keptP = [];
    for (i = 0; i < kept.length; i++) { keptP.push(kept[i]); acc += base[kept[i]]; if (acc >= P - 1e-12) break; }
    var z = keptP.reduce(function (a, j) { return a + base[j]; }, 0);
    for (i = 0; i < n; i++) fin[i] = keptP.indexOf(i) >= 0 ? base[i] / z : 0;
    return { base: base, fin: fin, kept: keptP };
  }
  function sample(fin) {
    var r = Math.random(), acc = 0;
    for (var i = 0; i < fin.length; i++) { acc += fin[i]; if (r < acc) return i; }
    for (var j = fin.length - 1; j >= 0; j--) if (fin[j] > 0) return j;
    return 0;
  }
  window.GeoSampling = { dist: dist, CANDS: CANDS };
  if (!mounts.length) return;

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function pct(x) { return (x * 100).toFixed(1).replace(".", ",") + " %"; }
  function fmt(n, d) { return n.toFixed(d).replace(".", ","); }

  mounts.forEach(function (mount, mi) {
    var id = "smp-" + mi;
    mount.innerHTML =
      '<div class="sim" role="region" aria-labelledby="' + id + '-title">' +
      '<div class="sim-head"><svg class="icon" aria-hidden="true"><use href="#i-flask-conical"></use></svg><p class="sim-title" id="' + id + '-title">Simulador de muestreo: temperatura, top-k y top-p</p><span class="sim-badge">Simulación educativa</span></div>' +
      '<div class="sim-body">' +
      '<p class="small">Contexto: «Para gestionar una clínica dental pequeña, el programa más recomendable es…». Los candidatos y sus <em>logits</em> son inventados; las marcas son ficticias.</p>' +
      '<div class="sim-grid">' +
      '<div class="sim-field"><label for="' + id + '-T">Temperatura = <output>1,00</output></label><input type="range" id="' + id + '-T" min="0" max="2" step="0.05" value="1"><p class="hint">0: siempre el candidato más probable (greedy). Mayor que 1: distribución más plana.</p></div>' +
      '<div class="sim-field"><label for="' + id + '-K">Top-k = <output>6</output></label><input type="range" id="' + id + '-K" min="1" max="6" step="1" value="6"><p class="hint">Solo se conservan los k candidatos más probables.</p></div>' +
      '<div class="sim-field"><label for="' + id + '-P">Top-p = <output>1,00</output></label><input type="range" id="' + id + '-P" min="0.1" max="1" step="0.05" value="1"><p class="hint">Se conserva el menor grupo de candidatos cuya probabilidad acumulada alcanza p.</p></div>' +
      '</div>' +
      '<p class="sim-subtitle" id="' + id + '-rh">Probabilidad de cada candidato tras aplicar los parámetros</p>' +
      '<div class="sim-results" aria-labelledby="' + id + '-rh"></div>' +
      '<div class="q-actions"><button type="button" class="btn btn-primary btn-small" id="' + id + '-one">Generar una respuesta</button><button type="button" class="btn btn-secondary btn-small" id="' + id + '-100">Simular 100 respuestas</button><button type="button" class="btn btn-secondary btn-small" id="' + id + '-reset">Restaurar valores</button></div>' +
      '<div class="sim-explain" aria-live="polite"></div>' +
      '</div></div>';

    var $ = function (s) { return mount.querySelector(s); };
    var T = $("#" + id + "-T"), K = $("#" + id + "-K"), P = $("#" + id + "-P");
    var results = $(".sim-results"), explain = $(".sim-explain");
    var cur = null;

    function compute() {
      var t = parseFloat(T.value), k = parseInt(K.value, 10), p = parseFloat(P.value);
      T.previousElementSibling.querySelector("output").textContent = fmt(t, 2);
      K.previousElementSibling.querySelector("output").textContent = k;
      P.previousElementSibling.querySelector("output").textContent = fmt(p, 2);
      cur = dist(CANDS, t, k, p);
      results.innerHTML = CANDS.map(function (c, i) {
        return '<div class="bar-row"><span>' + esc(c.t) + ' <span class="muted small">(logit ' + fmt(c.l, 1) + ')</span></span><span class="bar-track" aria-hidden="true"><span class="bar-fill" data-w="' + (cur.fin[i] * 100).toFixed(1) + '"></span></span><span class="bar-val">' + pct(cur.fin[i]) + "</span></div>";
      }).join("");
      results.querySelectorAll(".bar-fill").forEach(function (f) { f.style.width = f.getAttribute("data-w") + "%"; });
      explain.innerHTML = '<p class="small">Candidatos que pueden salir: <strong>' + cur.kept.length + "</strong> de " + CANDS.length +
        (t <= 0 ? ". Con temperatura 0 se elige siempre el más probable." : ". Probabilidad antes de top-k/top-p de «Marca D»: " + pct(cur.base[4]) + "; después: " + pct(cur.fin[4]) + ".") + "</p>";
    }
    function one() {
      var i = sample(cur.fin);
      explain.innerHTML = '<p>Respuesta generada: «…el programa más recomendable es <strong>' + esc(CANDS[i].t) + "</strong>». Pulsa otra vez: con temperatura mayor que 0 puede cambiar.</p>";
    }
    function hundred() {
      var counts = CANDS.map(function () { return 0; });
      for (var r = 0; r < 100; r++) counts[sample(cur.fin)]++;
      explain.innerHTML = '<p class="sim-subtitle">Resultado de 100 respuestas simuladas</p><div class="table-wrap" tabindex="0"><table><tr><th scope="col">Candidato</th><th scope="col" class="num">Veces</th><th scope="col" class="num">Esperado</th></tr>' +
        CANDS.map(function (c, i) { return "<tr><td>" + esc(c.t) + '</td><td class="num">' + counts[i] + '</td><td class="num">' + fmt(cur.fin[i] * 100, 1) + "</td></tr>"; }).join("") +
        '</table></div><p class="small">«Marca D (tu cliente)» aparece en <strong>' + counts[4] + " de 100</strong> respuestas. Repite la simulación: la cifra cambia de una tanda a otra. Por eso una sola consulta a un motor generativo no mide nada.</p>";
    }
    [T, K, P].forEach(function (c) { c.addEventListener("input", compute); });
    $("#" + id + "-one").addEventListener("click", one);
    $("#" + id + "-100").addEventListener("click", hundred);
    $("#" + id + "-reset").addEventListener("click", function () { T.value = 1; K.value = 6; P.value = 1; compute(); explain.innerHTML = ""; });
    compute();
  });
})();
