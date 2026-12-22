/* Editor de tripletas y visualizador de Knowledge Graphs — GEOmez Academy (simplificación educativa).
   Sintaxis: una tripleta por línea «Sujeto | predicado | Objeto». Un objeto entre comillas es un literal.
   El predicado «tipo» asigna la clase de la entidad. Nada se envía ni se guarda. Depende de graph-core.js. */
(function () {
  "use strict";

  function parse(text) {
    var triples = [], errors = [], seen = {};
    String(text || "").split(/\n/).forEach(function (raw, i) {
      var line = raw.trim();
      if (!line || line.charAt(0) === "#") return;
      var parts = line.split("|").map(function (p) { return p.trim(); });
      if (parts.length !== 3 || parts.some(function (p) { return !p; })) { errors.push("Línea " + (i + 1) + ": se esperan tres partes separadas por «|» (sujeto | predicado | objeto)."); return; }
      if (/^".*"$/.test(parts[0])) { errors.push("Línea " + (i + 1) + ": el sujeto no puede ser un literal; en RDF el sujeto es un IRI o un nodo en blanco."); return; }
      if (/^".*"$/.test(parts[1])) { errors.push("Línea " + (i + 1) + ": el predicado debe ser una relación, no un literal."); return; }
      var lit = /^".*"$/.test(parts[2]);
      var t = { s: parts[0], p: parts[1], o: lit ? parts[2].slice(1, -1) : parts[2], literal: lit, line: i + 1 };
      var key = t.s + "\u0001" + t.p + "\u0001" + (lit ? "L" : "E") + t.o;
      if (seen[key]) { errors.push("Línea " + (i + 1) + ": tripleta duplicada (un grafo RDF es un conjunto: se cuenta una vez)."); return; }
      seen[key] = true; triples.push(t);
    });
    return { triples: triples, errors: errors };
  }

  function model(triples) {
    var ents = {}, types = {};
    function ent(n) { if (!ents[n]) ents[n] = { id: n, label: n, type: "", out: 0, inn: 0, lits: 0 }; return ents[n]; }
    triples.forEach(function (t) {
      var s = ent(t.s);
      if (t.p.toLowerCase() === "tipo" && !t.literal) { s.type = t.o; types[t.o] = true; return; }
      if (t.literal) { s.lits++; return; }
      var o = ent(t.o); s.out++; o.inn++;
    });
    /* Las clases usadas solo como valor de «tipo» no son entidades del grafo dibujado. */
    Object.keys(types).forEach(function (ty) { if (ents[ty] && !ents[ty].out && !ents[ty].inn && !ents[ty].lits && !ents[ty].type) delete ents[ty]; });
    var nodes = Object.keys(ents).map(function (k) { return ents[k]; });
    var edges = triples.filter(function (t) { return !t.literal && t.p.toLowerCase() !== "tipo"; }).map(function (t) { return { s: t.s, t: t.o, label: t.p }; });
    return {
      nodes: nodes, edges: edges,
      untyped: nodes.filter(function (n) { return !n.type; }).map(function (n) { return n.id; }),
      isolated: nodes.filter(function (n) { return !n.out && !n.inn; }).map(function (n) { return n.id; }),
      literals: triples.filter(function (t) { return t.literal; }).length
    };
  }

  /* Patrón con «?» como comodín en cualquier posición. */
  function query(triples, s, p, o) {
    function m(v, q) { q = (q || "").trim(); return !q || q === "?" || v.toLowerCase() === q.toLowerCase(); }
    return triples.filter(function (t) { return m(t.s, s) && m(t.p, p) && m(t.o, o); });
  }

  function slug(s) {
    return String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  }
  function toNTriples(triples, base) {
    base = base || "https://empresa.example/";
    return triples.map(function (t) {
      var o = t.literal ? '"' + t.o.replace(/\\/g, "\\\\").replace(/"/g, '\\"') + '"' : "<" + base + "id/" + slug(t.o) + ">";
      var p = t.p.toLowerCase() === "tipo" ? "<http://www.w3.org/1999/02/22-rdf-syntax-ns#type>" : "<" + base + "vocab/" + slug(t.p) + ">";
      if (t.p.toLowerCase() === "tipo") o = "<" + base + "vocab/" + slug(t.o) + ">";
      return "<" + base + "id/" + slug(t.s) + "> " + p + " " + o + " .";
    }).join("\n");
  }

  window.GeoKG = { parse: parse, model: model, query: query, toNTriples: toNTriples, slug: slug };

  var mounts = document.querySelectorAll('.sim-mount[data-sim="knowledge-graph"]');
  if (!mounts.length) return;

  var PRESETS = {
    fabricante: [
      "# Fabricante industrial (ficticio)",
      "Válvulas Ejemplo | tipo | Organization",
      "Válvulas Ejemplo | nombre legal | \"Válvulas Ejemplo, S.L.\"",
      "Válvulas Ejemplo | fundada en | \"1987\"",
      "Válvulas Ejemplo | sede | Sabadell",
      "Sabadell | tipo | Place",
      "Válvulas Ejemplo | fabrica | Válvula de bola DN50",
      "Válvulas Ejemplo | fabrica | Válvula de mariposa DN100",
      "Válvula de bola DN50 | tipo | Product",
      "Válvula de mariposa DN100 | tipo | Product",
      "Válvula de bola DN50 | cumple | ATEX",
      "Válvula de bola DN50 | material | \"acero inoxidable 316\"",
      "ATEX | tipo | Concept",
      "Válvulas Ejemplo | ofrece | Mantenimiento de válvulas",
      "Mantenimiento de válvulas | tipo | Service",
      "Marta Ruiz | tipo | Person",
      "Marta Ruiz | trabaja para | Válvulas Ejemplo",
      "Marta Ruiz | cargo | \"Directora técnica\"",
      "Marta Ruiz | autora de | Guía de selección de válvulas",
      "Guía de selección de válvulas | tipo | Article",
      "Guía de selección de válvulas | trata sobre | Válvula de bola DN50"
    ].join("\n"),
    clinica: [
      "# Clínica (ficticia)",
      "Clínica Dental Ejemplo | tipo | Organization",
      "Clínica Dental Ejemplo | ubicada en | Valencia",
      "Valencia | tipo | Place",
      "Clínica Dental Ejemplo | ofrece | Implantes dentales",
      "Clínica Dental Ejemplo | ofrece | Ortodoncia invisible",
      "Implantes dentales | tipo | Service",
      "Ortodoncia invisible | tipo | Service",
      "Dr. Pablo Ejemplo | tipo | Person",
      "Dr. Pablo Ejemplo | trabaja para | Clínica Dental Ejemplo",
      "Dr. Pablo Ejemplo | número de colegiado | \"46-0000 (ficticio)\"",
      "Dr. Pablo Ejemplo | especialista en | Implantes dentales",
      "Clínica Dental Ejemplo | teléfono | \"+34 960 000 000\""
    ].join("\n"),
    errores: [
      "# Ejemplo con errores para practicar",
      "Despacho Ejemplo | tipo | Organization",
      "\"Despacho Ejemplo\" | fundado en | \"2005\"",
      "Despacho Ejemplo | especializado en | Derecho mercantil",
      "Despacho Ejemplo | especializado en | Derecho mercantil",
      "Ana Gil | socia de",
      "Ana Gil | socia de | Despacho Ejemplo",
      "Derecho laboral"
    ].join("\n")
  };

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  mounts.forEach(function (mount, mi) {
    var id = "kg-" + mi;
    mount.innerHTML =
      '<div class="sim" role="region" aria-labelledby="' + id + '-title">' +
      '<div class="sim-head"><svg class="icon" aria-hidden="true"><use href="#i-flask-conical"></use></svg><p class="sim-title" id="' + id + '-title">Editor de tripletas y Knowledge Graph</p><span class="sim-badge">Simplificación educativa</span></div>' +
      '<div class="sim-body">' +
      '<div class="sim-field"><label for="' + id + '-pre">Ejemplo</label><select id="' + id + '-pre" class="input"><option value="fabricante">Fabricante industrial</option><option value="clinica">Clínica</option><option value="errores">Con errores (para practicar)</option></select></div>' +
      '<div class="sim-field"><label for="' + id + '-tx">Tripletas: «Sujeto | predicado | Objeto»; los literales, entre comillas; «tipo» asigna la clase</label><textarea id="' + id + '-tx" class="input mono" rows="12" spellcheck="false"></textarea></div>' +
      '<div class="q-actions"><button type="button" class="btn btn-primary btn-small" id="' + id + '-run">Dibujar grafo</button></div>' +
      '<div id="' + id + '-out" aria-live="polite"></div>' +
      '<p class="sim-subtitle">Consulta por patrón</p>' +
      '<div class="sim-grid"><div class="sim-field"><label for="' + id + '-qs">Sujeto</label><input type="text" id="' + id + '-qs" class="input" value="?"></div><div class="sim-field"><label for="' + id + '-qp">Predicado</label><input type="text" id="' + id + '-qp" class="input" value="fabrica"></div><div class="sim-field"><label for="' + id + '-qo">Objeto</label><input type="text" id="' + id + '-qo" class="input" value="?"></div></div>' +
      '<div class="q-actions"><button type="button" class="btn btn-secondary btn-small" id="' + id + '-q">Consultar</button><button type="button" class="btn btn-secondary btn-small" id="' + id + '-nt">Ver como N-Triples</button></div>' +
      '<div class="sim-explain" id="' + id + '-qout" aria-live="polite"></div>' +
      "</div></div>";
    var $ = function (s) { return mount.querySelector(s); };
    var tx = $("#" + id + "-tx"), out = $("#" + id + "-out"), qout = $("#" + id + "-qout");
    var current = [];

    function draw() {
      var r = parse(tx.value), m = model(r.triples);
      current = r.triples;
      out.innerHTML = "";
      var stats = document.createElement("div");
      stats.className = "stat-row";
      stats.innerHTML = "<div><strong>" + r.triples.length + '</strong><span class="small">tripletas válidas</span></div><div><strong>' + m.nodes.length + '</strong><span class="small">entidades</span></div><div><strong>' + m.edges.length + '</strong><span class="small">relaciones entre entidades</span></div><div><strong>' + m.literals + '</strong><span class="small">atributos (literales)</span></div>';
      out.appendChild(stats);
      if (r.errors.length) {
        var er = document.createElement("div"); er.className = "callout callout-error";
        er.innerHTML = '<p class="callout-title">Errores de sintaxis</p><ul>' + r.errors.map(function (e) { return "<li>" + esc(e) + "</li>"; }).join("") + "</ul>";
        out.appendChild(er);
      }
      if (m.nodes.length) {
        var wrap = document.createElement("div"); wrap.className = "graph-wrap";
        wrap.appendChild(window.GeoGraph.render(m.nodes, m.edges, { title: "Grafo de entidades", desc: m.nodes.length + " entidades y " + m.edges.length + " relaciones; los atributos literales se listan en la tabla." }));
        out.appendChild(wrap);
      }
      var notes = [];
      if (m.untyped.length) notes.push("Entidades sin tipo: " + m.untyped.join(", ") + ". Sin clase, un sistema no sabe si «" + m.untyped[0] + "» es una empresa, un producto o un lugar.");
      if (m.isolated.length) notes.push("Entidades sin relaciones con otras entidades: " + m.isolated.join(", ") + ". Solo tienen atributos.");
      var ex = document.createElement("div"); ex.className = "sim-explain";
      ex.innerHTML = (notes.length ? "<ul>" + notes.map(function (n) { return "<li>" + esc(n) + "</li>"; }).join("") + "</ul>" : "<p>Todas las entidades tienen tipo y al menos una relación.</p>") +
        '<div class="table-wrap" tabindex="0"><table><thead><tr><th scope="col">Sujeto</th><th scope="col">Predicado</th><th scope="col">Objeto</th><th scope="col">Clase de objeto</th></tr></thead><tbody>' +
        r.triples.map(function (t) { return "<tr><td>" + esc(t.s) + "</td><td>" + esc(t.p) + "</td><td>" + esc(t.o) + "</td><td>" + (t.literal ? "Literal" : (t.p.toLowerCase() === "tipo" ? "Clase" : "Entidad")) + "</td></tr>"; }).join("") +
        "</tbody></table></div>";
      out.appendChild(ex);
    }
    function runQuery() {
      var res = query(current, $("#" + id + "-qs").value, $("#" + id + "-qp").value, $("#" + id + "-qo").value);
      qout.innerHTML = "<p><strong>" + res.length + "</strong> resultado(s).</p>" + (res.length ? "<ul>" + res.map(function (t) { return "<li>" + esc(t.s) + " → <em>" + esc(t.p) + "</em> → " + esc(t.literal ? "«" + t.o + "»" : t.o) + "</li>"; }).join("") + "</ul>" : "");
    }
    function nt() {
      qout.innerHTML = '<p class="small">IRI ficticios con el dominio empresa.example; en un grafo real se usan IRI estables propios y vocabularios compartidos como schema.org (módulo 7).</p><pre class="mono" tabindex="0">' + esc(toNTriples(current)) + "</pre>";
    }
    $("#" + id + "-pre").addEventListener("change", function () { tx.value = PRESETS[this.value]; draw(); runQuery(); });
    $("#" + id + "-run").addEventListener("click", function () { draw(); runQuery(); });
    $("#" + id + "-q").addEventListener("click", runQuery);
    $("#" + id + "-nt").addEventListener("click", nt);
    tx.value = PRESETS.fabricante; draw(); runQuery();
  });
})();
