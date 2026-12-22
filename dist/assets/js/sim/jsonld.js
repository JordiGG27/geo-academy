/* Generador de JSON-LD — GEOmez Academy (simplificación educativa). Construye un @graph con @id estables para
   organización, negocio local, producto, servicio o artículo, y lo valida con el núcleo local.
   Nada se envía ni se guarda: el resultado se copia a mano. Depende de jsonld-core.js y graph-core.js. */
(function () {
  "use strict";
  var J = window.GeoJSONLD;
  var KINDS = { organizacion: "Organización (página «Quiénes somos»)", local: "Negocio local", producto: "Producto", servicio: "Servicio", articulo: "Artículo con autor" };
  var COMMON = [["web", "URL del sitio", "https://valvulas.example"], ["name", "Nombre de la organización", "Válvulas Ejemplo"], ["legalName", "Nombre legal", "Válvulas Ejemplo, S.L."], ["description", "Descripción (frase de identidad)", "Fabricante de válvulas industriales de alta presión con fábrica en Sabadell."],
    ["logo", "URL del logotipo", "https://valvulas.example/img/logo.png"], ["telephone", "Teléfono (+34…)", "+34 930 000 000"], ["street", "Calle", "C/ Ejemplo 1"], ["postalCode", "Código postal", "08201"], ["city", "Localidad", "Sabadell"], ["vatID", "NIF/VAT", ""], ["foundingDate", "Fecha de fundación (AAAA o AAAA-MM-DD)", "1987"], ["sameAs", "Perfiles oficiales (URL separadas por espacios)", "https://www.linkedin.com/company/valvulas-ejemplo"]];
  var SPEC = {
    organizacion: [["path", "Ruta de la página", "empresa/"], ["pageTitle", "Título de la página", "Quiénes somos"]],
    local: [["subtype", "Subtipo de LocalBusiness (Dentist, LegalService, Store…)", "Dentist"], ["path", "Ruta de la página", ""], ["priceRange", "Rango de precios", "€€"], ["openingHours", "Horario (formato schema.org)", "Mo-Fr 09:00-19:00"], ["lat", "Latitud", "39.46975"], ["lng", "Longitud", "-0.37739"]],
    producto: [["path", "Ruta de la ficha", "productos/valvula-de-bola-dn50/"], ["pageTitle", "Título de la página", "Válvula de bola DN50"], ["productName", "Nombre del producto", "Válvula de bola DN50"], ["productDescription", "Descripción", "Válvula de bola de paso total en acero inoxidable 316."], ["productImage", "URL de la imagen", "https://valvulas.example/img/vb50.jpg"], ["sku", "SKU", "VB50"], ["gtin", "GTIN", ""], ["brand", "Marca", "Válvulas Ejemplo"], ["price", "Precio (sin símbolo)", "149.90"], ["currency", "Moneda ISO 4217", "EUR"]],
    servicio: [["path", "Ruta de la página", "servicios/mantenimiento-de-valvulas/"], ["pageTitle", "Título de la página", "Mantenimiento de válvulas"], ["serviceName", "Nombre del servicio", "Mantenimiento preventivo de válvulas"], ["serviceType", "Tipo de servicio", "Mantenimiento industrial"], ["serviceDescription", "Descripción", "Revisión, sustitución de juntas y pruebas de estanqueidad en planta."], ["areaServed", "Zonas (separadas por comas)", "Barcelona, Tarragona"]],
    articulo: [["path", "Ruta del artículo", "guias/valvulas-para-vapor/"], ["pageTitle", "Título de la página", "Cómo elegir una válvula para vapor"], ["headline", "Titular", "Cómo elegir una válvula para vapor"], ["articleImage", "URL de la imagen", "https://valvulas.example/img/vapor.jpg"], ["datePublished", "Fecha de publicación (AAAA-MM-DD)", "2026-11-03"], ["dateModified", "Fecha de revisión", "2026-12-15"], ["authorName", "Autor (solo el nombre)", "Marta Ruiz"], ["authorJob", "Cargo del autor", "Directora técnica"], ["authorUrl", "URL de la ficha del autor", "https://valvulas.example/equipo/marta-ruiz/"]]
  };
  window.GeoJSONLDGen = { KINDS: KINDS, defaults: function (kind) { var f = {}; COMMON.concat(SPEC[kind] || []).forEach(function (x) { f[x[0]] = x[2]; }); return f; }, build: function (kind, f) { return J.stringify(J.generate(kind, f)); } };
  var mounts = document.querySelectorAll('.sim-mount[data-sim="jsonld"]');
  if (!mounts.length) return;
  mounts.forEach(function (mount, mi) {
    var id = "jl-" + mi, all = {};
    COMMON.forEach(function (x) { all[x[0]] = x; });
    Object.keys(SPEC).forEach(function (k) { SPEC[k].forEach(function (x) { all[x[0]] = x; }); });
    function field(x) { return '<div class="sim-field" data-f="' + x[0] + '"><label for="' + id + "-" + x[0] + '">' + J.esc(x[1]) + '</label><input type="text" class="input" id="' + id + "-" + x[0] + '"></div>'; }
    mount.innerHTML =
      '<div class="sim" role="region" aria-labelledby="' + id + '-title">' +
      '<div class="sim-head"><svg class="icon" aria-hidden="true"><use href="#i-flask-conical"></use></svg><p class="sim-title" id="' + id + '-title">Generador de JSON-LD</p><span class="sim-badge">Simplificación educativa</span></div>' +
      '<div class="sim-body">' +
      '<div class="sim-field"><label for="' + id + '-k">Plantilla</label><select id="' + id + '-k" class="input">' + Object.keys(KINDS).map(function (k) { return '<option value="' + k + '">' + KINDS[k] + "</option>"; }).join("") + "</select></div>" +
      '<p class="sim-subtitle">Datos de la organización (se repiten igual en todas las páginas)</p><div class="sim-grid">' + COMMON.map(field).join("") + "</div>" +
      '<p class="sim-subtitle">Datos de la página</p><div class="sim-grid" id="' + id + '-spec">' + Object.keys(all).filter(function (k) { return !COMMON.some(function (c) { return c[0] === k; }); }).map(function (k) { return field(all[k]); }).join("") + "</div>" +
      '<div class="q-actions"><button type="button" class="btn btn-primary btn-small" id="' + id + '-run">Generar y validar</button><button type="button" class="btn btn-secondary btn-small" id="' + id + '-copy">Copiar JSON-LD</button><button type="button" class="btn btn-secondary btn-small" id="' + id + '-reset">Valores de ejemplo</button></div>' +
      '<pre class="mono" tabindex="0" id="' + id + '-code" aria-label="JSON-LD generado"></pre>' +
      '<div id="' + id + '-out" aria-live="polite"></div></div></div>';
    var $ = function (s) { return mount.querySelector(s); }, sel = $("#" + id + "-k"), code = $("#" + id + "-code"), out = $("#" + id + "-out");
    function showFields() {
      var k = sel.value, need = {};
      (SPEC[k] || []).forEach(function (x) { need[x[0]] = true; var lb = mount.querySelector('label[for="' + id + "-" + x[0] + '"]'); if (lb) lb.textContent = x[1]; });
      mount.querySelectorAll("#" + id + "-spec [data-f]").forEach(function (el) { el.hidden = !need[el.getAttribute("data-f")]; });
    }
    function fill() { var d = window.GeoJSONLDGen.defaults(sel.value); Object.keys(all).forEach(function (k) { var el = $("#" + id + "-" + k); if (el) el.value = d[k] != null ? d[k] : ""; }); if (sel.value === "local") { $("#" + id + "-name").value = "Clínica Dental Ejemplo"; $("#" + id + "-legalName").value = ""; $("#" + id + "-web").value = "https://clinica.example"; $("#" + id + "-city").value = "Valencia"; $("#" + id + "-postalCode").value = "46004"; $("#" + id + "-telephone").value = "+34 960 000 000"; $("#" + id + "-description").value = "Clínica dental en Valencia especializada en implantes y ortodoncia invisible."; $("#" + id + "-sameAs").value = ""; $("#" + id + "-foundingDate").value = ""; } }
    function run() {
      var f = {};
      Object.keys(all).forEach(function (k) { var el = $("#" + id + "-" + k); if (el && !el.closest("[hidden]")) f[k] = el.value.trim(); });
      var text = window.GeoJSONLDGen.build(sel.value, f);
      code.textContent = '<script type="application/ld+json">\n' + text + "\n</script>";
      var r = J.check(text);
      out.innerHTML = J.reportHTML(r);
      if (r.ok) { var w = document.createElement("div"); w.className = "graph-wrap"; w.appendChild(J.graphElement(r.model, { hideValues: true })); out.appendChild(w); }
    }
    sel.addEventListener("change", function () { showFields(); fill(); run(); });
    $("#" + id + "-run").addEventListener("click", run);
    $("#" + id + "-reset").addEventListener("click", function () { fill(); run(); });
    $("#" + id + "-copy").addEventListener("click", function () { if (window.GEO && window.GEO.copyText) window.GEO.copyText(code.textContent, this); });
    showFields(); fill(); run();
  });
})();
