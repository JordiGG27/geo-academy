/* Mapa de entidades y traslado a la arquitectura web — GEOmez Academy (simplificación educativa).
   Sintaxis: una entidad por línea «Nombre | Tipo | relación: Destino; relación: Destino».
   Propone una página principal por entidad, enlaces internos derivados de las relaciones y el tipo de schema.org.
   Es una ayuda para pensar la arquitectura, no una regla de posicionamiento. No se guarda nada. Depende de graph-core.js. */
(function () {
  "use strict";

  var TYPES = {
    organization: { label: "Organization", dir: "/empresa/", schema: "Organization (o subtipo)", page: "Página «Quiénes somos» como página principal de la entidad" },
    person: { label: "Person", dir: "/equipo/", schema: "Person (en ProfilePage)", page: "Ficha de autor o profesional" },
    product: { label: "Product", dir: "/productos/", schema: "Product + Offer", page: "Ficha de producto" },
    service: { label: "Service", dir: "/servicios/", schema: "Service", page: "Página de servicio" },
    place: { label: "Place", dir: "/ubicaciones/", schema: "Place / PostalAddress (LocalBusiness si atiende al público)", page: "Página de sede o ubicación, solo si tiene contenido propio" },
    concept: { label: "Concept", dir: "/guias/", schema: "DefinedTerm o Article", page: "Guía o definición" },
    article: { label: "Article", dir: "/blog/", schema: "Article", page: "Artículo" }
  };

  function slug(s) {
    return String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  }

  function parse(text) {
    var ents = {}, order = [], rels = [], errors = [];
    String(text || "").split(/\n/).forEach(function (raw, i) {
      var line = raw.trim();
      if (!line || line.charAt(0) === "#") return;
      var parts = line.split("|").map(function (p) { return p.trim(); });
      if (parts.length < 2 || !parts[0] || !parts[1]) { errors.push("Línea " + (i + 1) + ": se espera «Nombre | Tipo | relaciones»."); return; }
      var ty = parts[1].toLowerCase();
      if (!TYPES[ty]) { errors.push("Línea " + (i + 1) + ": tipo «" + parts[1] + "» no reconocido (usa Organization, Person, Product, Service, Place, Concept o Article)."); return; }
      if (ents[parts[0]]) { errors.push("Línea " + (i + 1) + ": «" + parts[0] + "» ya estaba definida; se mantiene la primera definición."); return; }
      ents[parts[0]] = { id: parts[0], label: parts[0], type: TYPES[ty].label, key: ty };
      order.push(parts[0]);
      (parts[2] || "").split(";").forEach(function (r) {
        r = r.trim(); if (!r) return;
        var k = r.indexOf(":");
        if (k < 1) { errors.push("Línea " + (i + 1) + ": relación «" + r + "» sin el formato «relación: Destino»."); return; }
        rels.push({ s: parts[0], label: r.slice(0, k).trim(), t: r.slice(k + 1).trim(), line: i + 1 });
      });
    });
    var undeclared = [];
    rels = rels.filter(function (r) {
      if (!r.t) return false;
      if (!ents[r.t]) { if (undeclared.indexOf(r.t) < 0) undeclared.push(r.t); return false; }
      return true;
    });
    return { nodes: order.map(function (k) { return ents[k]; }), edges: rels, errors: errors, undeclared: undeclared };
  }

  function plan(m) {
    var deg = {}, links = {};
    m.nodes.forEach(function (n) { deg[n.id] = 0; links[n.id] = []; });
    m.edges.forEach(function (e) {
      deg[e.s]++; deg[e.t]++;
      if (links[e.s].indexOf(e.t) < 0) links[e.s].push(e.t);
      if (links[e.t].indexOf(e.s) < 0) links[e.t].push(e.s);
    });
    var rows = m.nodes.map(function (n) {
      var T = TYPES[n.key];
      return { id: n.id, type: n.type, url: n.key === "organization" ? "/empresa/" : T.dir + slug(n.id) + "/", page: T.page, schema: T.schema, links: links[n.id], degree: deg[n.id], hub: deg[n.id] >= 3, orphan: deg[n.id] === 0 };
    });
    return {
      rows: rows,
      hubs: rows.filter(function (r) { return r.hub; }).map(function (r) { return r.id; }),
      orphans: rows.filter(function (r) { return r.orphan; }).map(function (r) { return r.id; }),
      linkCount: rows.reduce(function (s, r) { return s + r.links.length; }, 0)
    };
  }

  window.GeoEntities = { parse: parse, plan: plan, slug: slug };

  var mounts = document.querySelectorAll('.sim-mount[data-sim="entidades"]');
  if (!mounts.length) return;

  var SAMPLE = [
    "# Mapa de entidades de un fabricante (ficticio). Formato: Nombre | Tipo | relación: Destino; relación: Destino",
    "Válvulas Ejemplo | Organization | sede: Sabadell; fabrica: Válvula de bola DN50; fabrica: Válvula de mariposa DN100; ofrece: Mantenimiento de válvulas",
    "Sabadell | Place |",
    "Válvula de bola DN50 | Product | cumple: ATEX; usada en: Industria química",
    "Válvula de mariposa DN100 | Product | usada en: Tratamiento de aguas",
    "Mantenimiento de válvulas | Service | cubre: Válvula de bola DN50; cubre: Válvula de mariposa DN100",
    "ATEX | Concept |",
    "Industria química | Concept |",
    "Tratamiento de aguas | Concept |",
    "Marta Ruiz | Person | trabaja para: Válvulas Ejemplo; autora de: Guía de selección de válvulas",
    "Guía de selección de válvulas | Article | trata sobre: Válvula de bola DN50; trata sobre: Válvula de mariposa DN100; trata sobre: ATEX",
    "Certificación ISO 9001 | Concept |"
  ].join("\n");

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  mounts.forEach(function (mount, mi) {
    var id = "ent-" + mi;
    mount.innerHTML =
      '<div class="sim" role="region" aria-labelledby="' + id + '-title">' +
      '<div class="sim-head"><svg class="icon" aria-hidden="true"><use href="#i-flask-conical"></use></svg><p class="sim-title" id="' + id + '-title">Mapa de entidades y arquitectura</p><span class="sim-badge">Simplificación educativa</span></div>' +
      '<div class="sim-body">' +
      '<div class="sim-field"><label for="' + id + '-tx">Entidades: «Nombre | Tipo | relación: Destino; …». Tipos: Organization, Person, Product, Service, Place, Concept, Article</label><textarea id="' + id + '-tx" class="input mono" rows="13" spellcheck="false"></textarea></div>' +
      '<div class="q-actions"><button type="button" class="btn btn-primary btn-small" id="' + id + '-run">Generar mapa y plan</button><button type="button" class="btn btn-secondary btn-small" id="' + id + '-reset">Restaurar ejemplo</button><button type="button" class="btn btn-secondary btn-small" id="' + id + '-md">Ver plan en Markdown</button></div>' +
      '<div id="' + id + '-out" aria-live="polite"></div>' +
      '<div class="sim-explain" id="' + id + '-mdout"></div>' +
      "</div></div>";
    var $ = function (s) { return mount.querySelector(s); };
    var tx = $("#" + id + "-tx"), out = $("#" + id + "-out"), mdout = $("#" + id + "-mdout");
    var last = null;

    function run() {
      var m = parse(tx.value), p = plan(m), hi = {};
      last = p; mdout.innerHTML = "";
      p.hubs.forEach(function (h) { hi[h] = true; });
      out.innerHTML = '<div class="stat-row"><div><strong>' + m.nodes.length + '</strong><span class="small">entidades</span></div><div><strong>' + m.edges.length + '</strong><span class="small">relaciones</span></div><div><strong>' + p.hubs.length + '</strong><span class="small">centros (3 o más relaciones)</span></div><div><strong>' + p.orphans.length + '</strong><span class="small">sin relaciones</span></div></div>';
      var notes = [];
      m.errors.forEach(function (e) { notes.push(e); });
      if (m.undeclared.length) notes.push("Relaciones hacia entidades no definidas (añádelas como línea propia): " + m.undeclared.join(", ") + ".");
      if (p.orphans.length) notes.push("Entidades sin relaciones: " + p.orphans.join(", ") + ". En la web quedarían como páginas huérfanas o sin contexto: relaciónalas o pregúntate si hacen falta.");
      if (p.hubs.length) notes.push("Centros del mapa: " + p.hubs.join(", ") + ". Suelen ser buenas páginas pilar y deben enlazar a todas sus entidades relacionadas.");
      if (notes.length) { var n = document.createElement("ul"); n.innerHTML = notes.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join(""); out.appendChild(n); }
      if (m.nodes.length) {
        var wrap = document.createElement("div"); wrap.className = "graph-wrap";
        wrap.appendChild(window.GeoGraph.render(m.nodes, m.edges, { title: "Mapa de entidades", highlight: hi, desc: m.nodes.length + " entidades y " + m.edges.length + " relaciones; los centros aparecen resaltados. La tabla contiene el plan." }));
        out.appendChild(wrap);
        var lg = document.createElement("ul"); lg.className = "graph-legend";
        lg.innerHTML = Object.keys(TYPES).map(function (k) { return '<li class="g-t-' + k + '">' + TYPES[k].label + "</li>"; }).join("");
        out.appendChild(lg);
      }
      var tb = document.createElement("div"); tb.className = "sim-explain";
      tb.innerHTML = '<div class="table-wrap" tabindex="0"><table><caption>Plan de arquitectura propuesto (orientativo)</caption><thead><tr><th scope="col">Entidad</th><th scope="col">Página principal</th><th scope="col">URL propuesta</th><th scope="col">Tipo schema.org</th><th scope="col">Enlaces internos a…</th></tr></thead><tbody>' +
        p.rows.map(function (r) { return '<tr><th scope="row">' + esc(r.id) + (r.hub ? ' <span class="small muted">(centro)</span>' : "") + "</th><td>" + esc(r.page) + '</td><td class="mono small">' + esc(r.url) + "</td><td>" + esc(r.schema) + "</td><td>" + (r.links.length ? esc(r.links.join(", ")) : "<em>ninguno</em>") + "</td></tr>"; }).join("") +
        "</tbody></table></div>" +
        '<p class="small">Las URL siguen una convención de ejemplo. No todas las entidades merecen página propia (una sede sin contenido distinto, por ejemplo); decide con criterio editorial y de negocio.</p>';
      out.appendChild(tb);
    }
    function md() {
      if (!last) return;
      var lines = ["# Plan de arquitectura a partir del mapa de entidades", "", "| Entidad | Página | URL | schema.org | Enlaces internos |", "|---|---|---|---|---|"];
      last.rows.forEach(function (r) { lines.push("| " + r.id + " | " + r.page + " | " + r.url + " | " + r.schema + " | " + (r.links.join(", ") || "—") + " |"); });
      mdout.innerHTML = '<p class="small">Cópialo en tu documento de auditoría. Generado en tu navegador; no se guarda.</p><pre class="mono" tabindex="0">' + esc(lines.join("\n")) + "</pre>";
    }
    $("#" + id + "-run").addEventListener("click", run);
    $("#" + id + "-reset").addEventListener("click", function () { tx.value = SAMPLE; run(); });
    $("#" + id + "-md").addEventListener("click", md);
    tx.value = SAMPLE; run();
  });
})();
