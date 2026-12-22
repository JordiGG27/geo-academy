/* Simulador de tokenización BPE — GEOmez Academy (simulación educativa).
   Implementa el algoritmo Byte Pair Encoding de Sennrich et al. (2016) sobre caracteres,
   con un corpus pequeño y editable. No reproduce el tokenizador de ningún modelo comercial.
   No guarda datos. */
(function () {
  "use strict";
  var mounts = document.querySelectorAll('.sim-mount[data-sim="tokenizacion"]');
  if (!mounts.length) return;

  var CORPUS = {
    es: "Fabricamos estructuras metálicas para naves industriales. Nuestras estructuras metálicas cumplen la norma de certificación europea. " +
      "La certificación de estructuras es obligatoria para el marcado de componentes estructurales. Diseñamos, fabricamos y montamos naves industriales, " +
      "cubiertas metálicas y fachadas industriales. Calculamos cada estructura y certificamos cada fabricación. Nuestros clientes industriales " +
      "comparan presupuestos, plazos y certificaciones antes de contratar. Las naves industriales necesitan estructuras certificadas, cubiertas " +
      "aisladas y fachadas resistentes. Fabricación, certificación y montaje de estructuras metálicas industriales.",
    en: "We manufacture steel structures for industrial buildings. Our steel structures comply with the European certification standard. " +
      "Structural certification is mandatory for the marking of structural components. We design, manufacture and assemble industrial buildings, " +
      "steel roofs and industrial facades. We calculate every structure and certify every fabrication. Our industrial customers " +
      "compare quotes, lead times and certifications before hiring. Industrial buildings need certified structures, insulated roofs " +
      "and resistant facades. Manufacturing, certification and assembly of industrial steel structures."
  };
  var TEXT = "certificación de estructuras metálicas para naves industriales";
  var MARK = "\u2581"; // ▁ marca de inicio de palabra (convención de SentencePiece)

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function fmt(n, d) { return n.toFixed(d).replace(".", ","); }
  function words(text) { return (text.toLowerCase().match(/[a-záéíóúüñ0-9]+/g) || []); }

  /* Entrena BPE: devuelve la lista ordenada de fusiones. */
  function train(corpus, nMerges) {
    var freq = {};
    words(corpus).forEach(function (w) { freq[w] = (freq[w] || 0) + 1; });
    var vocab = Object.keys(freq).map(function (w) { return { sym: [MARK].concat(Array.from(w)), f: freq[w] }; });
    var merges = [];
    for (var m = 0; m < nMerges; m++) {
      var pairs = {};
      vocab.forEach(function (v) {
        for (var i = 0; i < v.sym.length - 1; i++) {
          var k = v.sym[i] + "\u0000" + v.sym[i + 1];
          pairs[k] = (pairs[k] || 0) + v.f;
        }
      });
      var best = null, bestF = 0;
      Object.keys(pairs).sort().forEach(function (k) { if (pairs[k] > bestF) { best = k; bestF = pairs[k]; } });
      if (!best || bestF < 2) break; // sin pares repetidos: no merece la pena fusionar
      var ab = best.split("\u0000");
      merges.push({ a: ab[0], b: ab[1], f: bestF });
      vocab.forEach(function (v) {
        var out = [];
        for (var i = 0; i < v.sym.length; i++) {
          if (i < v.sym.length - 1 && v.sym[i] === ab[0] && v.sym[i + 1] === ab[1]) { out.push(ab[0] + ab[1]); i++; }
          else out.push(v.sym[i]);
        }
        v.sym = out;
      });
    }
    return { merges: merges, nWords: Object.keys(freq).length, nTokens: words(corpus).length };
  }

  /* Aplica las fusiones aprendidas, en orden, a cada palabra del texto. */
  function encode(text, merges) {
    var out = [];
    words(text).forEach(function (w) {
      var sym = [MARK].concat(Array.from(w));
      merges.forEach(function (mg) {
        var res = [];
        for (var i = 0; i < sym.length; i++) {
          if (i < sym.length - 1 && sym[i] === mg.a && sym[i + 1] === mg.b) { res.push(mg.a + mg.b); i++; }
          else res.push(sym[i]);
        }
        sym = res;
      });
      out = out.concat(sym);
    });
    return out;
  }

  mounts.forEach(function (mount, mi) {
    var id = "tok-" + mi;
    mount.innerHTML =
      '<div class="sim" role="region" aria-labelledby="' + id + '-title">' +
      '<div class="sim-head"><svg class="icon" aria-hidden="true"><use href="#i-flask-conical"></use></svg><p class="sim-title" id="' + id + '-title">Simulador de tokenización BPE</p><span class="sim-badge">Simulación educativa</span></div>' +
      '<div class="sim-body">' +
      '<div class="sim-grid">' +
      '<div class="sim-field span-all"><label for="' + id + '-t">Texto que se va a tokenizar</label><input type="text" class="input" id="' + id + '-t" value="' + esc(TEXT) + '" autocomplete="off"></div>' +
      '<div class="sim-field"><label for="' + id + '-n">Número de fusiones aprendidas = <output>60</output></label><input type="range" id="' + id + '-n" min="0" max="150" step="1" value="60"><p class="hint">0: cada carácter es un token. Más fusiones: vocabulario mayor y tokens más largos.</p></div>' +
      '<div class="sim-field"><span class="lbl">Idioma del corpus de entrenamiento</span><label class="sim-check"><input type="radio" name="' + id + '-lang" value="es" checked> Castellano</label><label class="sim-check"><input type="radio" name="' + id + '-lang" value="en"> Inglés</label><p class="hint">Entrena con un corpus y tokeniza un texto en el otro idioma para ver la fragmentación.</p></div>' +
      '</div>' +
      '<details class="reveal"><summary><svg class="icon" aria-hidden="true"><use href="#i-file-text"></use></svg><span>Corpus de entrenamiento (editable)</span></summary><label class="visually-hidden" for="' + id + '-c">Corpus de entrenamiento</label><textarea class="input" id="' + id + '-c" rows="6"></textarea></details>' +
      '<p class="sim-subtitle" id="' + id + '-rh">Resultado</p>' +
      '<div class="sim-tokens" aria-labelledby="' + id + '-rh"></div>' +
      '<div class="stat-row sim-stats" aria-live="polite"></div>' +
      '<div class="sim-explain"></div>' +
      '</div></div>';

    var $ = function (s) { return mount.querySelector(s); };
    var t = $("#" + id + "-t"), n = $("#" + id + "-n"), c = $("#" + id + "-c");
    var toks = $(".sim-tokens"), stats = $(".sim-stats"), explain = $(".sim-explain");
    c.value = CORPUS.es;

    function compute() {
      var N = parseInt(n.value, 10);
      n.previousElementSibling.querySelector("output").textContent = N;
      var model = train(c.value, N);
      var enc = encode(t.value, model.merges);
      var chars = words(t.value).join(" ").length;
      var w = words(t.value).length;
      toks.innerHTML = enc.length ? enc.map(function (x) { return '<span class="tok">' + esc(x) + "</span>"; }).join("") : '<span class="muted small">Escribe un texto.</span>';
      stats.innerHTML =
        "<p><strong>" + enc.length + "</strong> tokens</p>" +
        "<p><strong>" + w + "</strong> palabras</p>" +
        "<p><strong>" + (enc.length ? fmt(chars / enc.length, 2) : "–") + "</strong> caracteres por token</p>" +
        "<p><strong>" + (w ? fmt(enc.length / w, 2) : "–") + "</strong> tokens por palabra</p>" +
        "<p><strong>" + model.merges.length + "</strong> fusiones aplicadas" + (model.merges.length < N ? " (no quedan pares repetidos)" : "") + "</p>";
      var list = model.merges.slice(0, 40).map(function (mg, i) {
        return "<tr><td class=\"num\">" + (i + 1) + "</td><td><code>" + esc(mg.a) + "</code> + <code>" + esc(mg.b) + "</code></td><td><code>" + esc(mg.a + mg.b) + "</code></td><td class=\"num\">" + mg.f + "</td></tr>";
      }).join("");
      explain.innerHTML = "<p class=\"small\">El símbolo <code>" + MARK + "</code> marca el inicio de palabra. Un token que empieza por él es un comienzo de palabra; los demás son continuaciones. El corpus tiene " + model.nTokens + " palabras (" + model.nWords + " distintas).</p>" +
        (model.merges.length ? "<details class=\"reveal\"><summary><span>Primeras fusiones aprendidas (máximo 40)</span></summary><div class=\"table-wrap\" tabindex=\"0\"><table><tr><th scope=\"col\" class=\"num\">Orden</th><th scope=\"col\">Par</th><th scope=\"col\">Nuevo símbolo</th><th scope=\"col\" class=\"num\">Frecuencia del par</th></tr>" + list + "</table></div></details>" : "");
    }

    t.addEventListener("input", compute);
    n.addEventListener("input", compute);
    c.addEventListener("input", compute);
    mount.querySelectorAll('input[name="' + id + '-lang"]').forEach(function (r) {
      r.addEventListener("change", function () { c.value = CORPUS[r.value]; compute(); });
    });
    compute();
  });

  // Exposición para pruebas automáticas (sin efectos secundarios).
  window.GeoBPE = { train: train, encode: encode };
})();
