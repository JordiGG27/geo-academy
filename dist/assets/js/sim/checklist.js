/* Checklist técnico GEO interactivo — GEOmez Academy.
   Cada punto indica qué revisar, cómo detectarlo, cómo validarlo, su nivel de evidencia y la lección de referencia.
   Las marcas existen solo mientras la página está abierta: no se guardan (ni localStorage ni cookies).
   El informe se puede copiar o descargar como Markdown generado en el navegador. */
(function () {
  "use strict";

  /* [id, categoría, prioridad, punto, cómo detectar, cómo validar, evidencia, lección] */
  var ITEMS = [
    ["A1", "Acceso", "Crítica", "robots.txt responde 200 (o 404 intencionado) y no 5xx ni 429", "Pedir /robots.txt en cada host y protocolo; revisar el informe de robots.txt de Search Console", "Código y contenido correctos en cada host; sin errores en Search Console", "A (S092)", "5.2"],
    ["A2", "Acceso", "Crítica", "Los agentes de búsqueda que el cliente quiere permitir no están bloqueados", "Analizar robots.txt por agente (Googlebot, Bingbot, OAI-SearchBot, Claude-SearchBot, PerplexityBot, Applebot)", "Analizador: «Permitido» en las URL clave para cada agente", "A (S002, S003, S006, S092)", "5.9"],
    ["A3", "Acceso", "Alta", "La decisión sobre agentes de entrenamiento y tokens de control está documentada", "Revisar grupos de GPTBot, ClaudeBot, Google-Extended, Applebot-Extended", "Registro de decisión con fecha, fuente y responsable", "A (S002, S003, S005, S105)", "5.9"],
    ["A4", "Acceso", "Crítica", "El WAF o la CDN no devuelven 403 o desafíos a agentes permitidos", "Registros: códigos por agente; panel de bots de la CDN", "Peticiones verificadas de esos agentes con 2xx", "A (S102); hallazgo frecuente en auditorías (C)", "5.8"],
    ["A5", "Acceso", "Alta", "Las visitas de agentes se verifican por IP o DNS inverso antes de contarlas", "Cruzar IP con los rangos publicados o DNS inverso + directo", "Porcentaje de visitas verificadas por agente", "A (S091, S105, S106)", "5.10"],
    ["A6", "Acceso", "Alta", "Controles de fragmento (nosnippet, max-snippet, data-nosnippet) aplicados solo donde se desea", "Buscar meta robots y X-Robots-Tag en plantillas y cabeceras", "Inspección de URL: directivas esperadas", "A (S083, S004)", "5.2"],
    ["I1", "Indexación", "Crítica", "Las páginas clave son indexables (200, sin noindex, canónica a sí mismas)", "Rastreo con Screaming Frog; inspección de URL", "Indexadas en Search Console y en Bing Webmaster Tools", "A (S004, S093, S094)", "5.3"],
    ["I2", "Indexación", "Alta", "Redirecciones permanentes con 301/308 y sin cadenas", "Informe de redirecciones del rastreador", "Un solo salto hasta el destino final", "A (S093, S096)", "5.3"],
    ["I3", "Indexación", "Alta", "Sin soft 404 ni páginas vacías con 200", "Informe de soft 404 en Search Console; páginas con poco texto", "404/410 para contenido eliminado; soft 404 resueltos", "A (S093, S096)", "5.3"],
    ["I4", "Indexación", "Alta", "Sitemaps con URL canónicas, absolutas e indexables y lastmod fiable", "Comparar sitemap con el rastreo y con los códigos", "Sin URL no canónicas o con error en el sitemap", "A (S095)", "5.3"],
    ["I5", "Indexación", "Media", "Duplicados consolidados con señales coherentes (redirección, canonical, enlaces internos)", "Agrupar por contenido similar; revisar canonical declarada frente a la elegida", "Canónica elegida por Google = declarada", "A (S094)", "5.3"],
    ["I6", "Indexación", "Alta", "Facetas y parámetros sin valor no generan rastreo masivo", "Registros: proporción de peticiones a URL con parámetros", "Reglas de robots.txt o fragmentos; 404 para combinaciones vacías", "A (S097, S098)", "5.4"],
    ["R1", "Renderizado", "Crítica", "El contenido principal, los enlaces y la meta robots están en el HTML inicial", "Comparar código fuente con DOM renderizado", "El comparador no muestra contenido crítico que dependa de JS", "A (S099); B para rastreadores de IA (S100)", "5.5"],
    ["R2", "Renderizado", "Alta", "Enlaces internos con <a href> rastreables", "Buscar elementos con onclick o href vacío en navegación", "Todas las URL clave descubribles sin ejecutar JS", "A (S099, S098)", "5.5"],
    ["R3", "Renderizado", "Media", "Datos estructurados presentes en el HTML inicial", "Comparador o prueba de resultados enriquecidos", "JSON-LD en la respuesta del servidor", "A para Google (S099); C para otros", "5.5"],
    ["E1", "Estructura", "Alta", "Profundidad: páginas clave a pocos clics de la portada", "Informe de profundidad del rastreador", "Páginas clave en los primeros niveles y enlazadas desde hubs", "SEO consolidado; efecto en GEO: C", "5.1"],
    ["E2", "Estructura", "Alta", "Páginas sin enlaces internos (huérfanas) detectadas y enlazadas", "Cruzar sitemap, analítica y rastreo", "Cero páginas importantes huérfanas", "SEO consolidado; efecto en GEO: C", "5.1"],
    ["E3", "Estructura", "Media", "Un h1 por página y jerarquía de encabezados coherente con el contenido", "Extraer encabezados por plantilla", "Encabezados que describen cada sección", "A para accesibilidad (S111); C para extracción de pasajes", "5.6"],
    ["E4", "Estructura", "Media", "Tablas de datos con <table>, <th> y caption; no imágenes de tablas", "Revisar fichas técnicas y comparativas", "Datos accesibles como texto", "A para accesibilidad (S111); C para extracción", "5.6"],
    ["E5", "Estructura", "Media", "Regiones semánticas (header, nav, main, footer) y contenido principal en main", "Inspección de plantillas", "Lector de pantalla: navegación por regiones", "A (S111)", "5.6"],
    ["N1", "Internacional", "Alta", "hreflang recíproco con códigos válidos y x-default cuando procede", "Rastreo de anotaciones; informe de errores", "Cero errores de retorno o códigos", "A (S101)", "5.7"],
    ["N2", "Internacional", "Alta", "Cada idioma tiene contenido traducido de verdad y canónica propia", "Comparar versiones; canonical por idioma", "Canonical en el mismo idioma que el clúster", "A (S094, S101)", "5.7"],
    ["N3", "Internacional", "Media", "Datos clave (precios, normas, unidades) coherentes entre idiomas", "Revisión de fichas por mercado", "Sin contradicciones entre versiones", "C (hipótesis: los motores pueden mezclar versiones)", "5.7"],
    ["P1", "Rendimiento", "Media", "Core Web Vitals en «bueno» en el percentil 75", "Informe de Core Web Vitals; datos de campo", "LCP ≤ 2,5 s, INP ≤ 200 ms, CLS ≤ 0,1", "A (S109, S110); sin efecto documentado en motores generativos", "5.12"],
    ["P2", "Rendimiento", "Media", "Respuesta del servidor estable para rastreadores (sin 5xx recurrentes)", "Registros: 5xx por agente y franja horaria", "Tasa de 5xx cercana a cero", "A (S093, S096)", "5.10"],
    ["D1", "Datos y canales", "Media", "Feeds o API de catálogo actualizados si el negocio los necesita", "Comparar feed con la web", "Mismos precios y disponibilidad en web y feed", "A para Merchant Center (M12); C para motores generativos", "5.12"],
    ["D2", "Datos y canales", "Baja", "llms.txt solo si hay un caso de uso (documentación técnica) y sin esperar efecto en visibilidad", "Revisar si existe y qué enlaza", "Decisión documentada", "D para visibilidad (S004, S007)", "5.11"],
    ["D3", "Datos y canales", "Baja", "Servidor MCP o API solo como canal para agentes, con seguridad revisada", "Inventario de integraciones", "Revisión de permisos y consentimiento", "A para el protocolo (S108); D como factor de visibilidad", "5.12"]
  ];
  var CATS = ["Acceso", "Indexación", "Renderizado", "Estructura", "Internacional", "Rendimiento", "Datos y canales"];
  var PRIOS = ["Crítica", "Alta", "Media", "Baja"];

  function report(items, done) {
    var lines = ["# Checklist técnico GEO", "", "Generado en GEOmez Academy. Marcados: " + items.filter(function (i) { return done[i[0]]; }).length + " de " + items.length + ".", ""];
    CATS.forEach(function (c) {
      var its = items.filter(function (i) { return i[1] === c; }); if (!its.length) return;
      lines.push("## " + c, "");
      its.forEach(function (i) { lines.push("- [" + (done[i[0]] ? "x" : " ") + "] **" + i[0] + "** (" + i[2] + ") " + i[3] + ". Validación: " + i[5] + ". Evidencia: " + i[6] + ". Lección " + i[7] + "."); });
      lines.push("");
    });
    return lines.join("\n");
  }

  window.GeoChecklist = { ITEMS: ITEMS, report: report };

  var mounts = document.querySelectorAll('.sim-mount[data-sim="checklist"]');
  if (!mounts.length) return;
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  mounts.forEach(function (mount, mi) {
    var id = "chk-" + mi, done = {};
    mount.innerHTML =
      '<div class="sim" role="region" aria-labelledby="' + id + '-title">' +
      '<div class="sim-head"><svg class="icon" aria-hidden="true"><use href="#i-clipboard-check"></use></svg><p class="sim-title" id="' + id + '-title">Checklist técnico GEO</p><span class="sim-badge">Sin guardar estado</span></div>' +
      '<div class="sim-body">' +
      '<p class="small">Las marcas desaparecen al recargar o salir de la página. Para conservarlas, copia o descarga el informe.</p>' +
      '<div class="sim-grid">' +
      '<div class="sim-field"><label for="' + id + '-c">Categoría</label><select id="' + id + '-c" class="input"><option value="">Todas</option>' + CATS.map(function (c) { return "<option>" + esc(c) + "</option>"; }).join("") + "</select></div>" +
      '<div class="sim-field"><label for="' + id + '-p">Prioridad</label><select id="' + id + '-p" class="input"><option value="">Todas</option>' + PRIOS.map(function (c) { return "<option>" + esc(c) + "</option>"; }).join("") + "</select></div>" +
      "</div>" +
      '<p class="small" aria-live="polite" id="' + id + '-count"></p>' +
      '<ul class="chk-list" id="' + id + '-list"></ul>' +
      '<div class="q-actions"><button type="button" class="btn btn-secondary btn-small" id="' + id + '-copy">Copiar informe</button><button type="button" class="btn btn-secondary btn-small" id="' + id + '-dl">Descargar informe (.md)</button><button type="button" class="btn btn-secondary btn-small" id="' + id + '-clear">Desmarcar todo</button></div>' +
      '<p class="small" id="' + id + '-msg" aria-live="polite"></p>' +
      "</div></div>";
    var $ = function (s) { return mount.querySelector(s); };
    var list = $("#" + id + "-list"), cs = $("#" + id + "-c"), ps = $("#" + id + "-p"), count = $("#" + id + "-count"), msg = $("#" + id + "-msg");

    function render() {
      var its = ITEMS.filter(function (i) { return (!cs.value || i[1] === cs.value) && (!ps.value || i[2] === ps.value); });
      list.innerHTML = its.map(function (i) {
        return '<li class="' + (done[i[0]] ? "is-done" : "") + '"><label><input type="checkbox" data-id="' + i[0] + '"' + (done[i[0]] ? " checked" : "") + "> <span>" + esc(i[0]) + ". " + esc(i[3]) + '</span></label><p class="chk-meta small"><span class="tag">' + esc(i[1]) + '</span> <span class="tag tag-muted">' + esc(i[2]) + "</span> Evidencia: " + esc(i[6]) + " · Lección " + esc(i[7]) + '</p><details><summary class="small">Cómo detectarlo y validarlo</summary><p class="small"><strong>Detectar:</strong> ' + esc(i[4]) + "<br><strong>Validar:</strong> " + esc(i[5]) + "</p></details></li>";
      }).join("");
      list.querySelectorAll("input[type=checkbox]").forEach(function (c) {
        c.addEventListener("change", function () { done[c.getAttribute("data-id")] = c.checked; c.closest("li").classList.toggle("is-done", c.checked); counter(); });
      });
      counter(its.length);
    }
    function counter() {
      var n = ITEMS.filter(function (i) { return done[i[0]]; }).length;
      var crit = ITEMS.filter(function (i) { return i[2] === "Crítica"; }), cd = crit.filter(function (i) { return done[i[0]]; }).length;
      count.textContent = "Marcados: " + n + " de " + ITEMS.length + " · Críticos: " + cd + " de " + crit.length + ".";
    }
    cs.addEventListener("change", render); ps.addEventListener("change", render);
    $("#" + id + "-clear").addEventListener("click", function () { done = {}; render(); msg.textContent = "Checklist desmarcado."; });
    $("#" + id + "-copy").addEventListener("click", function () {
      var t = report(ITEMS, done);
      if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(t).then(function () { msg.textContent = "Informe copiado al portapapeles."; }, function () { msg.textContent = "No se pudo copiar: usa la descarga."; });
      else msg.textContent = "El navegador no permite copiar en esta página: usa la descarga.";
    });
    $("#" + id + "-dl").addEventListener("click", function () {
      var blob = new Blob([report(ITEMS, done)], { type: "text/markdown;charset=utf-8" });
      var a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "checklist-tecnico-geo.md";
      document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
      msg.textContent = "Informe descargado (generado en tu navegador).";
    });
    render();
  });
})();
