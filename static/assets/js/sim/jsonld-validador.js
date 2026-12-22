/* Validador sintáctico local de JSON-LD — GEOmez Academy (simplificación educativa).
   Comprueba sintaxis JSON, estructura JSON-LD, un vocabulario reducido de schema.org y requisitos documentados por Google.
   No sustituye al validador de schema.org ni a la prueba de resultados enriquecidos. Nada se envía ni se guarda. */
(function () {
  "use strict";
  var J = window.GeoJSONLD;
  window.GeoJSONLDValidator = { validate: function (text) { return J.check(text); } };
  var mounts = document.querySelectorAll('.sim-mount[data-sim="jsonld-validador"]');
  if (!mounts.length) return;
  mounts.forEach(function (mount, mi) {
    var id = "jv-" + mi, keys = Object.keys(J.PRESETS);
    mount.innerHTML =
      '<div class="sim" role="region" aria-labelledby="' + id + '-title">' +
      '<div class="sim-head"><svg class="icon" aria-hidden="true"><use href="#i-flask-conical"></use></svg><p class="sim-title" id="' + id + '-title">Validador local de JSON-LD</p><span class="sim-badge">Simplificación educativa</span></div>' +
      '<div class="sim-body">' +
      '<div class="sim-field"><label for="' + id + '-pre">Ejemplo</label><select id="' + id + '-pre" class="input">' + keys.map(function (k) { return '<option value="' + k + '">' + J.esc(J.PRESETS[k].label) + "</option>"; }).join("") + "</select></div>" +
      '<div class="sim-field"><label for="' + id + '-tx">JSON-LD (solo el contenido del bloque, sin la etiqueta script)</label><textarea id="' + id + '-tx" class="input mono" rows="14" spellcheck="false"></textarea></div>' +
      '<div class="q-actions"><button type="button" class="btn btn-primary btn-small" id="' + id + '-run">Validar</button><button type="button" class="btn btn-secondary btn-small" id="' + id + '-fmt">Formatear</button></div>' +
      '<div id="' + id + '-out" aria-live="polite"></div></div></div>';
    var $ = function (s) { return mount.querySelector(s); }, tx = $("#" + id + "-tx"), out = $("#" + id + "-out");
    function run() { out.innerHTML = J.reportHTML(J.check(tx.value)); }
    $("#" + id + "-pre").addEventListener("change", function () { tx.value = J.PRESETS[this.value].text; run(); });
    $("#" + id + "-run").addEventListener("click", run);
    $("#" + id + "-fmt").addEventListener("click", function () { var p = J.parseJSON(tx.value); if (p.ok) tx.value = J.stringify(p.value); run(); });
    $("#" + id + "-pre").value = "descosido"; tx.value = J.PRESETS.descosido.text; run();
  });
})();
