/* Visor de grafo JSON-LD — GEOmez Academy (simplificación educativa). Dibuja nodos y referencias @id de un bloque JSON-LD.
   Nada se envía ni se guarda. Depende de graph-core.js y jsonld-core.js. */
(function () {
  "use strict";
  var J = window.GeoJSONLD;
  window.GeoJSONLDGraph = { view: function (text) { var r = J.check(text); return r.ok ? { nodes: r.model.nodes.length, edges: r.model.edges.length, dangling: r.model.dangling.slice(), roots: r.model.roots.length } : { error: r.syntax }; } };
  var mounts = document.querySelectorAll('.sim-mount[data-sim="jsonld-grafo"]');
  if (!mounts.length) return;
  mounts.forEach(function (mount, mi) {
    var id = "jg-" + mi, keys = Object.keys(J.PRESETS);
    mount.innerHTML =
      '<div class="sim" role="region" aria-labelledby="' + id + '-title">' +
      '<div class="sim-head"><svg class="icon" aria-hidden="true"><use href="#i-flask-conical"></use></svg><p class="sim-title" id="' + id + '-title">Visor de grafo JSON-LD</p><span class="sim-badge">Simplificación educativa</span></div>' +
      '<div class="sim-body">' +
      '<div class="sim-field"><label for="' + id + '-pre">Ejemplo</label><select id="' + id + '-pre" class="input">' + keys.map(function (k) { return '<option value="' + k + '">' + J.esc(J.PRESETS[k].label) + "</option>"; }).join("") + "</select></div>" +
      '<div class="sim-field"><label for="' + id + '-tx">JSON-LD (pega el de una página; no sale de tu navegador)</label><textarea id="' + id + '-tx" class="input mono" rows="14" spellcheck="false"></textarea></div>' +
      '<div class="q-actions"><button type="button" class="btn btn-primary btn-small" id="' + id + '-run">Dibujar grafo</button><label class="small"><input type="checkbox" id="' + id + '-hide" checked> Ocultar nodos de valor (dirección, oferta, marca…)</label></div>' +
      '<div id="' + id + '-out" aria-live="polite"></div></div></div>';
    var $ = function (s) { return mount.querySelector(s); }, tx = $("#" + id + "-tx"), out = $("#" + id + "-out");
    function draw() {
      var r = J.check(tx.value);
      out.innerHTML = "";
      if (!r.ok) { out.innerHTML = J.reportHTML(r); return; }
      var m = r.model, ids = m.nodes.filter(function (n) { return n.id; }).length;
      var st = document.createElement("div"); st.className = "stat-row";
      st.innerHTML = "<div><strong>" + m.nodes.length + '</strong><span class="small">nodos</span></div><div><strong>' + ids + '</strong><span class="small">con @id</span></div><div><strong>' + m.edges.filter(function (e) { return !e.nested; }).length + '</strong><span class="small">referencias por @id</span></div><div><strong>' + m.dangling.length + '</strong><span class="small">referencias sin definir</span></div>';
      out.appendChild(st);
      var w = document.createElement("div"); w.className = "graph-wrap"; w.appendChild(J.graphElement(m, { hideValues: $("#" + id + "-hide").checked })); out.appendChild(w);
      var ex = document.createElement("div"); ex.className = "sim-explain";
      var notes = r.items.filter(function (i) { return i.area === "Grafo"; });
      ex.innerHTML = (notes.length ? "<ul>" + notes.map(function (i) { return "<li>" + J.esc(i.msg) + "</li>"; }).join("") + "</ul>" : "<p>Todos los nodos referenciados están definidos y no hay organizaciones duplicadas.</p>") + J.nodeTableHTML(m);
      out.appendChild(ex);
    }
    $("#" + id + "-pre").addEventListener("change", function () { tx.value = J.PRESETS[this.value].text; draw(); });
    $("#" + id + "-run").addEventListener("click", draw);
    $("#" + id + "-hide").addEventListener("change", draw);
    tx.value = J.PRESETS.conectado.text; draw();
  });
})();
