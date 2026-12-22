/* Comparador de HTML inicial frente a DOM renderizado — GEOmez Academy (simplificación educativa).
   Analiza dos documentos con DOMParser (que no ejecuta scripts) y compara lo que vería un rastreador
   que solo lee el HTML del servidor con lo que vería uno que renderiza JavaScript.
   Los ejemplos son ficticios. No descarga ni envía nada. No guarda datos. */
(function () {
  "use strict";

  function txt(el) { return (el && el.textContent || "").replace(/\s+/g, " ").trim(); }

  /* Extrae las señales que interesan para rastreo, indexación y extracción de pasajes. */
  function analyze(html) {
    /* Los atributos on* se renombran antes de analizar para que no lleguen a evaluarse (CSP). */
    var safe = String(html || "").replace(/(\s)on([a-z]+)\s*=/gi, "$1data-on$2=");
    var doc = new DOMParser().parseFromString(safe, "text/html");
    var robots = doc.querySelector('meta[name="robots" i]');
    var canon = doc.querySelector('link[rel="canonical" i]');
    var heads = Array.prototype.slice.call(doc.querySelectorAll("h1,h2,h3")).map(function (h) { return h.tagName.toLowerCase() + ": " + txt(h); });
    var links = Array.prototype.slice.call(doc.querySelectorAll("a[href]")).map(function (a) { return a.getAttribute("href"); }).filter(function (h) { return h && h.charAt(0) !== "#" && h.indexOf("javascript:") !== 0; });
    var fake = doc.querySelectorAll("[data-onclick]:not(a), a:not([href]), a[href^='javascript:'], a[href='#']").length;
    var jsonld = doc.querySelectorAll('script[type="application/ld+json"]').length;
    Array.prototype.slice.call(doc.querySelectorAll("script,style,template")).forEach(function (n) { n.parentNode.removeChild(n); });
    /* Un salto de línea tras cada bloque, para no unir frases de elementos distintos. */
    if (doc.body) Array.prototype.slice.call(doc.body.querySelectorAll("h1,h2,h3,h4,h5,h6,p,li,dt,dd,td,th,div,a,button,span")).forEach(function (e) { e.appendChild(doc.createTextNode("\n")); });
    var raw = doc.body ? doc.body.textContent : "";
    var body = raw.replace(/\s+/g, " ").trim();
    var words = body ? body.split(" ").length : 0;
    var sentences = raw.split(/\n|(?<=[.!?])\s+/).map(function (s) { return s.replace(/\s+/g, " ").trim(); }).filter(function (s) { return s.length > 2; });
    return {
      title: txt(doc.querySelector("title")),
      robots: robots ? (robots.getAttribute("content") || "") : "",
      canonical: canon ? (canon.getAttribute("href") || "") : "",
      headings: heads, links: links, fakeLinks: fake, jsonld: jsonld, words: words, sentences: sentences
    };
  }

  function compare(a, b) {
    var onlyB = b.sentences.filter(function (s) { return a.sentences.indexOf(s) < 0; });
    var linksB = b.links.filter(function (l) { return a.links.indexOf(l) < 0; });
    var issues = [];
    if (a.words < b.words * 0.5) issues.push("Más de la mitad del texto solo existe tras ejecutar JavaScript: los rastreadores que no renderizan apenas ven contenido.");
    if (a.robots !== b.robots) issues.push("La meta robots cambia con JavaScript («" + (a.robots || "ninguna") + "» → «" + (b.robots || "ninguna") + "»). Google puede no renderizar una página con noindex en el HTML inicial (S099).");
    if (a.canonical !== b.canonical) issues.push("El canonical cambia con JavaScript. Google pide que, si se modifica, coincida con el del HTML original (S099).");
    if (linksB.length) issues.push(linksB.length + " enlace(s) solo aparecen en el DOM renderizado.");
    if (b.fakeLinks) issues.push(b.fakeLinks + " elemento(s) parecen enlaces pero no tienen href rastreable (Google solo sigue <a href>, S099).");
    if (a.headings.length < b.headings.length) issues.push("Faltan encabezados en el HTML inicial (" + a.headings.length + " frente a " + b.headings.length + ").");
    if (a.jsonld !== b.jsonld) issues.push("Los datos estructurados se insertan con JavaScript (" + a.jsonld + " bloques iniciales frente a " + b.jsonld + ").");
    return { onlyB: onlyB, linksB: linksB, issues: issues };
  }

  window.GeoRender = { analyze: analyze, compare: compare };

  var mounts = document.querySelectorAll('.sim-mount[data-sim="renderizado"]');
  if (!mounts.length) return;

  var EX = {
    csr: {
      name: "Tienda con renderizado en cliente (CSR)",
      a: '<!doctype html>\n<html lang="es"><head>\n<title>Cargando…</title>\n<meta name="robots" content="noindex">\n</head><body>\n<div id="app"></div>\n<script src="/app.js"></script>\n</body></html>',
      b: '<!doctype html>\n<html lang="es"><head>\n<title>Válvula de bola DN50 inox | valvulas.example</title>\n<meta name="robots" content="index,follow">\n<link rel="canonical" href="https://valvulas.example/productos/valvula-bola-dn50">\n<script type="application/ld+json">{"@type":"Product","name":"Válvula de bola DN50"}</script>\n</head><body>\n<div id="app">\n<h1>Válvula de bola DN50 en acero inoxidable</h1>\n<p>Presión nominal PN40. Temperatura de trabajo de -20 a 180 °C.</p>\n<h2>Aplicaciones</h2>\n<p>Indicada para la industria alimentaria y el tratamiento de agua.</p>\n<span onclick="go(\'/productos/dn65\')">Ver DN65</span>\n<a href="/productos/valvula-bola-dn40">Ver DN40</a>\n</div>\n</body></html>'
    },
    ssr: {
      name: "Misma ficha con renderizado en servidor (SSR) e hidratación",
      a: '<!doctype html>\n<html lang="es"><head>\n<title>Válvula de bola DN50 inox | valvulas.example</title>\n<link rel="canonical" href="https://valvulas.example/productos/valvula-bola-dn50">\n<script type="application/ld+json">{"@type":"Product","name":"Válvula de bola DN50"}</script>\n</head><body>\n<div id="app">\n<h1>Válvula de bola DN50 en acero inoxidable</h1>\n<p>Presión nominal PN40. Temperatura de trabajo de -20 a 180 °C.</p>\n<h2>Aplicaciones</h2>\n<p>Indicada para la industria alimentaria y el tratamiento de agua.</p>\n<a href="/productos/valvula-bola-dn65">Ver DN65</a>\n<a href="/productos/valvula-bola-dn40">Ver DN40</a>\n</div>\n<script src="/app.js"></script>\n</body></html>',
      b: '<!doctype html>\n<html lang="es"><head>\n<title>Válvula de bola DN50 inox | valvulas.example</title>\n<link rel="canonical" href="https://valvulas.example/productos/valvula-bola-dn50">\n<script type="application/ld+json">{"@type":"Product","name":"Válvula de bola DN50"}</script>\n</head><body>\n<div id="app">\n<h1>Válvula de bola DN50 en acero inoxidable</h1>\n<p>Presión nominal PN40. Temperatura de trabajo de -20 a 180 °C.</p>\n<h2>Aplicaciones</h2>\n<p>Indicada para la industria alimentaria y el tratamiento de agua.</p>\n<a href="/productos/valvula-bola-dn65">Ver DN65</a>\n<a href="/productos/valvula-bola-dn40">Ver DN40</a>\n<button type="button">Añadir al presupuesto</button>\n</div>\n</body></html>'
    },
    hib: {
      name: "Híbrido: contenido principal en servidor, especificaciones y preguntas cargadas después",
      a: '<!doctype html>\n<html lang="es"><head>\n<title>Válvula de bola DN50 inox | valvulas.example</title>\n<link rel="canonical" href="https://valvulas.example/productos/valvula-bola-dn50">\n</head><body>\n<h1>Válvula de bola DN50 en acero inoxidable</h1>\n<p>Presión nominal PN40.</p>\n<div id="specs"></div>\n<div id="faq"></div>\n</body></html>',
      b: '<!doctype html>\n<html lang="es"><head>\n<title>Válvula de bola DN50 inox | valvulas.example</title>\n<link rel="canonical" href="https://valvulas.example/productos/valvula-bola-dn50?ref=app">\n</head><body>\n<h1>Válvula de bola DN50 en acero inoxidable</h1>\n<p>Presión nominal PN40.</p>\n<div id="specs"><h2>Especificaciones</h2><p>Cuerpo en acero AISI 316. Junta de PTFE. Conexión roscada BSP.</p></div>\n<div id="faq"><h2>Preguntas frecuentes</h2><h3>¿Sirve para vapor?</h3><p>Sí, hasta 10 bar y 180 °C con la junta de PTFE reforzado.</p></div>\n</body></html>'
    }
  };

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function cell(v) { return v === "" || v == null ? '<span class="muted">—</span>' : esc(v); }

  mounts.forEach(function (mount, mi) {
    var id = "rnd-" + mi;
    mount.innerHTML =
      '<div class="sim" role="region" aria-labelledby="' + id + '-title">' +
      '<div class="sim-head"><svg class="icon" aria-hidden="true"><use href="#i-flask-conical"></use></svg><p class="sim-title" id="' + id + '-title">Comparador: HTML inicial frente a DOM renderizado</p><span class="sim-badge">Simplificación educativa</span></div>' +
      '<div class="sim-body">' +
      '<div class="sim-field"><label for="' + id + '-ex">Ejemplo (ficticio)</label><select id="' + id + '-ex" class="input">' +
      Object.keys(EX).map(function (k) { return '<option value="' + k + '">' + esc(EX[k].name) + "</option>"; }).join("") + '<option value="own">Mis propios documentos (pega abajo)</option></select>' +
      '<p class="hint">Para analizar tu web: copia el HTML de «Ver código fuente» (inicial) y el de la pestaña Elementos de las herramientas de desarrollo o de la inspección de URL de Search Console (renderizado). Nada sale de tu navegador.</p></div>' +
      '<div class="sim-grid">' +
      '<div class="sim-field"><label for="' + id + '-a">HTML inicial (respuesta del servidor)</label><textarea id="' + id + '-a" class="input mono" rows="12" spellcheck="false"></textarea></div>' +
      '<div class="sim-field"><label for="' + id + '-b">DOM renderizado (tras ejecutar JavaScript)</label><textarea id="' + id + '-b" class="input mono" rows="12" spellcheck="false"></textarea></div>' +
      "</div>" +
      '<div class="q-actions"><button type="button" class="btn btn-primary btn-small" id="' + id + '-run">Comparar</button></div>' +
      '<div class="sim-explain" id="' + id + '-out" aria-live="polite"></div>' +
      "</div></div>";
    var $ = function (s) { return mount.querySelector(s); };
    var sel = $("#" + id + "-ex"), A = $("#" + id + "-a"), B = $("#" + id + "-b"), out = $("#" + id + "-out");

    function load() { var e = EX[sel.value]; if (!e) { A.value = ""; B.value = ""; out.innerHTML = ""; A.focus(); return; } A.value = e.a; B.value = e.b; run(); }
    function run() {
      if (!A.value.trim() || !B.value.trim()) { out.innerHTML = '<p class="small">Pega los dos documentos.</p>'; return; }
      var a = analyze(A.value), b = analyze(B.value), c = compare(a, b);
      var rows = [
        ["Título", a.title, b.title],
        ["Meta robots", a.robots, b.robots],
        ["Canonical", a.canonical, b.canonical],
        ["Palabras visibles", String(a.words), String(b.words)],
        ["Encabezados h1–h3", a.headings.join(" · "), b.headings.join(" · ")],
        ["Enlaces <a href>", String(a.links.length), String(b.links.length)],
        ["Falsos enlaces (sin href)", String(a.fakeLinks), String(b.fakeLinks)],
        ["Bloques JSON-LD", String(a.jsonld), String(b.jsonld)]
      ];
      out.innerHTML =
        '<div class="table-wrap" tabindex="0"><table><thead><tr><th scope="col">Señal</th><th scope="col">HTML inicial<br><span class="small muted">rastreadores que no ejecutan JS</span></th><th scope="col">DOM renderizado<br><span class="small muted">Googlebot y rastreadores que renderizan</span></th></tr></thead><tbody>' +
        rows.map(function (r) { var diff = r[1] !== r[2]; return '<tr><th scope="row">' + esc(r[0]) + '</th><td class="' + (diff ? "ko" : "") + '">' + cell(r[1]) + '</td><td class="' + (diff ? "ok" : "") + '">' + cell(r[2]) + "</td></tr>"; }).join("") +
        "</tbody></table></div>" +
        '<p class="sim-subtitle">Diagnóstico</p>' +
        (c.issues.length ? "<ul>" + c.issues.map(function (i) { return "<li>" + esc(i) + "</li>"; }).join("") + "</ul>" : "<p>El HTML inicial ya contiene las señales principales: lo que ven los rastreadores que no ejecutan JavaScript coincide con lo que ve Googlebot.</p>") +
        (c.onlyB.length ? '<p class="sim-subtitle">Frases que solo existen tras renderizar</p><ul class="small">' + c.onlyB.slice(0, 12).map(function (s) { return '<li class="diff-add">' + esc(s) + "</li>"; }).join("") + "</ul>" : "") +
        '<p class="small">Qué rastreadores renderizan: Googlebot sí (S099); Applebot puede hacerlo (S105); en un análisis de la red de Vercel de 2024, los rastreadores de OpenAI, Anthropic, Meta, ByteDance y Perplexity no ejecutaban JavaScript (S100, nivel B; puede haber cambiado). Este comparador no ejecuta scripts: compara los dos documentos que le das.</p>';
    }
    sel.addEventListener("change", load);
    $("#" + id + "-run").addEventListener("click", run);
    load();
  });
})();
