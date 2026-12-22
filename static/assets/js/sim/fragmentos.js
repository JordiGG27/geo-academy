/* Analizador de fragmentos citables (antes y después) — GEOmez Academy (simplificación educativa).
   Divide un texto en secciones (por encabezados Markdown «#» o, si no hay, por párrafos), aplica heurísticas
   transparentes de redacción (respuesta al principio, dependencia del contexto anterior, datos, atribución,
   adjetivos promocionales, cobertura de la consulta) y calcula BM25 de cada sección frente a una consulta
   con el núcleo GeoIR. Ningún motor generativo publica sus criterios: las reglas son didácticas.
   Ejemplos con marcas ficticias. Nada se envía ni se guarda. */
(function () {
  "use strict";
  var IR = window.GeoIR;

  var DANGLING = ["esto", "este", "esta", "estos", "estas", "ello", "eso", "dicho", "dicha", "dichos", "dichas", "ademas", "asimismo", "aqui", "tambien", "por eso", "por ello", "en este caso", "como hemos visto", "como se ha dicho"];
  var PROMO = ["lider", "lideres", "innovador", "innovadora", "innovadoras", "innovadores", "excelencia", "soluciones integrales", "maxima calidad", "la mejor", "el mejor", "los mejores", "las mejores", "referente", "vanguardia", "inmejorable", "unico", "unica", "revolucionario", "revolucionaria", "de confianza", "alta calidad"];

  /* Atribución o verificación: fuente, documento, norma o fecha de revisión explícitos. «Según el caso» no cuenta. */
  var ATTR = /(seg[uú]n (?:la |el |los |las |nuestr[oa]s? )?(?:ficha|norma|directiva|estudio|dato|registro|informe|fuente|encuesta|tarifa)|fuente:|ficha t[eé]cnica|directiva \d|norma (?:une|iso|en)\b|revisad[ao]s? en|documentad[oa]s? en|versi[oó]n \d{4}|https?:\/\/|\[\d+\])/i;

  var EXAMPLES = {
    industrial: {
      label: "Fabricante industrial: válvulas para vapor",
      query: "qué válvula usar para vapor a 180 grados",
      before: [
        "# Válvulas para vapor",
        "Válvulas Ejemplo es líder en soluciones integrales para la industria. Somos un referente con más de 40 años de experiencia y ofrecemos la máxima calidad en todos nuestros productos.",
        "## Nuestra gama",
        "Esta gama incluye diferentes modelos que se adaptan a las necesidades de cada cliente. Además, contamos con un equipo innovador que le asesorará para encontrar la mejor opción.",
        "## Contacto",
        "Por eso, si busca la mejor válvula, no dude en contactarnos."
      ].join("\n"),
      after: [
        "# Válvulas para vapor: qué modelo elegir según presión y temperatura",
        "Para vapor saturado a 180 °C (unos 9 bar relativos) se suele elegir una válvula de globo o de bola con asiento metálico y clase de presión PN16 o superior. El cuerpo puede ser de acero al carbono o inoxidable. Las válvulas con asiento de PTFE estándar no se recomiendan por encima de unos 150 °C en servicio continuo; los límites exactos dependen del fabricante y del modelo.",
        "## Qué válvula para vapor elegir según la aplicación",
        "Para regulación de caudal de vapor se usa la válvula de globo; para corte todo o nada, la válvula de bola con asiento metálico o de PTFE reforzado según temperatura. En el catálogo de Válvulas Ejemplo, la serie VX-300 admite hasta 220 °C y 25 bar según su ficha técnica (versión 2026).",
        "## Normas aplicables a válvulas de vapor en la UE",
        "Las válvulas de vapor a presión están sujetas a la Directiva 2014/68/UE de equipos a presión. La ficha técnica debe indicar la categoría y el procedimiento de evaluación de la conformidad.",
        "## Errores habituales al elegir válvulas para vapor",
        "El error más frecuente es elegir la válvula por diámetro sin comprobar la curva presión-temperatura del material del asiento. Según nuestros registros de asistencia técnica de 2025, 31 de 112 incidencias en vapor se debieron a asientos fuera de rango."
      ].join("\n")
    },
    clinica: {
      label: "Clínica dental: precio de implantes",
      query: "cuánto cuesta un implante dental en Valencia",
      before: [
        "# Implantes dentales",
        "En Clínica Dental Ejemplo somos los mejores en implantología. Nuestro equipo de vanguardia le ofrece un trato único y de confianza.",
        "## Precio",
        "Este tratamiento tiene un precio muy competitivo. Pida cita y le informaremos sin compromiso."
      ].join("\n"),
      after: [
        "# Implantes dentales en Valencia: precio, fases y duración",
        "En Clínica Dental Ejemplo (Valencia), un implante unitario con corona cuesta entre 1.100 y 1.600 euros según el caso (tarifa revisada en noviembre de 2026). El precio final depende de si hace falta injerto óseo, del tipo de corona y de las pruebas previas.",
        "## Qué incluye el precio de un implante dental",
        "El presupuesto de un implante dental incluye la cirugía, el implante, el pilar y la corona. El TAC previo y el injerto óseo se presupuestan aparte cuando son necesarios.",
        "## Cuánto dura el tratamiento con implantes",
        "El tratamiento con implantes suele durar entre 3 y 6 meses desde la cirugía hasta la corona definitiva, porque el implante necesita integrarse en el hueso. La odontóloga responsable, colegiada en el Colegio de Dentistas de Valencia, revisa cada plan de tratamiento."
      ].join("\n")
    },
    saas: {
      label: "SaaS B2B: integración con ERP",
      query: "software de gestión de mantenimiento que se integre con SAP",
      before: [
        "# Integraciones",
        "Nuestra plataforma revolucionaria se integra con todo. Esto permite a su empresa trabajar de forma más eficiente y tomar mejores decisiones.",
        "Además, ofrecemos un servicio de alta calidad."
      ].join("\n"),
      after: [
        "# Integración del software de mantenimiento Planta Ejemplo con SAP",
        "Planta Ejemplo, software de gestión de mantenimiento (GMAO), se integra con SAP S/4HANA mediante un conector que sincroniza órdenes de trabajo, equipos y repuestos cada 15 minutos. La integración usa las API OData estándar de SAP y no requiere desarrollo a medida en la mayoría de casos.",
        "## Qué datos sincroniza la integración con SAP",
        "La integración de Planta Ejemplo con SAP sincroniza tres objetos: órdenes de mantenimiento (en ambos sentidos), maestro de equipos (de SAP a Planta Ejemplo) y consumo de repuestos (de Planta Ejemplo a SAP).",
        "## Requisitos y plazo de implantación",
        "La puesta en marcha del conector de SAP requiere un usuario técnico con permisos de lectura y escritura en los módulos PM y MM. En los 14 proyectos de 2025 documentados en nuestros casos de éxito, el plazo medio fue de 6 semanas."
      ].join("\n")
    }
  };

  function norm(s) { return IR.stripAccents(String(s).toLowerCase()); }
  function words(s) { return String(s).split(/\s+/).filter(Boolean); }
  function firstSentence(s) { var m = String(s).match(/^.*?[.!?](\s|$)/); return (m ? m[0] : String(s)).trim(); }
  function hasPhrase(text, list) {
    var t = " " + norm(text).replace(/[^a-z0-9]+/g, " ") + " ";
    return list.filter(function (w) { return t.indexOf(" " + w + " ") >= 0; });
  }

  /* Divide en secciones. Devuelve [{title, body}] */
  function split(text) {
    var lines = String(text).replace(/\r/g, "").split("\n"), secs = [], cur = null, hasHead = /^#{1,6}\s/m.test(text);
    if (!hasHead) {
      return String(text).split(/\n\s*\n/).map(function (p) { return p.trim(); }).filter(Boolean).map(function (p, i) { return { title: "Párrafo " + (i + 1), body: p, heading: false }; });
    }
    lines.forEach(function (l) {
      var m = l.match(/^#{1,6}\s+(.*)$/);
      if (m) { cur = { title: m[1].trim(), body: "", heading: true }; secs.push(cur); return; }
      if (!l.trim()) return;
      if (!cur) { cur = { title: "(sin encabezado)", body: "", heading: false }; secs.push(cur); }
      cur.body += (cur.body ? " " : "") + l.trim();
    });
    return secs.filter(function (s) { return s.body; });
  }

  function checks(sec, qterms) {
    var body = sec.body, first = firstSentence(body), fw = words(first).length;
    var fterms = IR.analyze(sec.title + " " + first);
    var allTerms = IR.analyze(sec.title + " " + body);
    var qcov = qterms.length ? qterms.filter(function (w) { return allTerms.indexOf(w) >= 0; }).length / qterms.length : 0;
    var answerFirst = fw <= 35 && qterms.some(function (w) { return fterms.indexOf(w) >= 0; }) && !hasPhrase(first, PROMO).length;
    var startNorm = norm(body).replace(/[^a-z0-9 ]+/g, " ").trim();
    var dangling = DANGLING.filter(function (d) { return startNorm.indexOf(d + " ") === 0; });
    var numbers = (body.match(/\d+(?:[.,]\d+)?\s*(?:%|°c|bar|euros|€|meses|semanas|minutos|años|mm)?/gi) || []).length;
    var attribution = ATTR.test(body);
    var promo = hasPhrase(body, PROMO);
    return { words: words(body).length, firstWords: fw, answerFirst: answerFirst, dangling: dangling, numbers: numbers, attribution: attribution, promo: promo, coverage: qcov };
  }

  /* Analiza una o dos versiones frente a una consulta. BM25 se calcula sobre todas las secciones juntas para que sean comparables. */
  function compare(before, after, query) {
    var A = split(before), B = after != null ? split(after) : [];
    var all = A.concat(B), ix = IR.bm25Index(all.map(function (s) { return s.title + " " + s.body; }));
    var scores = IR.bm25Scores(ix, query);
    var qterms = IR.analyze(query).filter(function (w, i, a) { return a.indexOf(w) === i; });
    function pack(list, off) {
      var secs = list.map(function (s, i) { var c = checks(s, qterms); c.title = s.title; c.bm25 = scores[off + i]; c.text = s.body; return c; });
      var best = secs.reduce(function (m, s) { return s.bm25 > m ? s.bm25 : m; }, 0);
      var selfc = secs.filter(function (s) { return !s.dangling.length; }).length;
      return {
        sections: secs, best: best,
        selfContained: secs.length ? selfc / secs.length : 0,
        answerFirst: secs.filter(function (s) { return s.answerFirst; }).length,
        numbers: secs.reduce(function (m, s) { return m + s.numbers; }, 0),
        promo: secs.reduce(function (m, s) { return m + s.promo.length; }, 0),
        attributed: secs.filter(function (s) { return s.attribution; }).length
      };
    }
    return { query: query, qterms: qterms, before: pack(A, 0), after: after != null ? pack(B, A.length) : null };
  }

  window.GeoPassages = { EXAMPLES: EXAMPLES, split: split, compare: compare, DANGLING: DANGLING, PROMO: PROMO };

  var mounts = document.querySelectorAll('.sim-mount[data-sim="fragmentos"]');
  if (!mounts.length) return;
  var esc = IR.esc, fmt = IR.fmt;

  mounts.forEach(function (mount, mi) {
    var id = "fr-" + mi;
    mount.innerHTML =
      '<div class="sim" role="region" aria-labelledby="' + id + '-title">' +
      '<div class="sim-head"><svg class="icon" aria-hidden="true"><use href="#i-flask-conical"></use></svg><p class="sim-title" id="' + id + '-title">Analizador de fragmentos: antes y después</p><span class="sim-badge">Simplificación educativa</span></div>' +
      '<div class="sim-body">' +
      '<div class="sim-grid"><div class="sim-field"><label for="' + id + '-ex">Ejemplo</label><select id="' + id + '-ex" class="input">' + Object.keys(EXAMPLES).map(function (k) { return '<option value="' + k + '">' + esc(EXAMPLES[k].label) + "</option>"; }).join("") + "</select></div>" +
      '<div class="sim-field"><label for="' + id + '-q">Consulta o prompt de referencia</label><input type="text" class="input" id="' + id + '-q"></div></div>' +
      '<div class="sim-grid"><div class="sim-field"><label for="' + id + '-a">Antes (usa «#» y «##» para los encabezados)</label><textarea id="' + id + '-a" class="input mono" rows="10" spellcheck="false"></textarea></div>' +
      '<div class="sim-field"><label for="' + id + '-b">Después</label><textarea id="' + id + '-b" class="input mono" rows="10" spellcheck="false"></textarea></div></div>' +
      '<div class="q-actions"><button type="button" class="btn btn-primary btn-small" id="' + id + '-run">Analizar</button></div>' +
      '<div id="' + id + '-out" aria-live="polite"></div>' +
      "</div></div>";
    var $ = function (s) { return mount.querySelector(s); };
    function load(k) { var e = EXAMPLES[k]; $("#" + id + "-q").value = e.query; $("#" + id + "-a").value = e.before; $("#" + id + "-b").value = e.after; }
    function yes(ok, t, f) { return ok ? '<span class="tag tag-ok">' + t + "</span>" : '<span class="tag tag-warn">' + f + "</span>"; }
    function table(v, label) {
      return '<p class="sim-subtitle">' + label + '</p><div class="table-wrap" tabindex="0"><table class="fr-table"><thead><tr><th scope="col">Sección</th><th scope="col" class="num">Palabras</th><th scope="col">Respuesta al principio</th><th scope="col">Autocontenida</th><th scope="col" class="num">Cifras</th><th scope="col">Fuente o fecha</th><th scope="col">Promocional</th><th scope="col" class="num">Cobertura</th><th scope="col" class="num">BM25</th></tr></thead><tbody>' +
        v.sections.map(function (s) {
          return "<tr><td>" + esc(s.title) + '</td><td class="num">' + s.words + "</td><td>" + yes(s.answerFirst, "Sí", "No") + "</td><td>" + (s.dangling.length ? '<span class="tag tag-warn">Empieza por «' + esc(s.dangling[0]) + "»</span>" : '<span class="tag tag-ok">Sí</span>') + '</td><td class="num">' + s.numbers + "</td><td>" + yes(s.attribution, "Sí", "No") + "</td><td>" + (s.promo.length ? '<span class="tag tag-warn fr-promo">' + esc(s.promo.join(", ")) + "</span>" : "—") + '</td><td class="num">' + Math.round(s.coverage * 100) + ' %</td><td class="num">' + fmt(s.bm25, 2) + "</td></tr>";
        }).join("") + "</tbody></table></div>";
    }
    function run() {
      var r = compare($("#" + id + "-a").value, $("#" + id + "-b").value, $("#" + id + "-q").value);
      var a = r.before, b = r.after;
      function stat(n, l) { return "<li><strong>" + n + "</strong><span>" + l + "</span></li>"; }
      var html = '<ul class="stat-row">' +
        stat(fmt(a.best, 2) + " → " + fmt(b.best, 2), "mejor BM25 de una sección") +
        stat(a.answerFirst + " → " + b.answerFirst, "secciones con respuesta al principio") +
        stat(Math.round(a.selfContained * 100) + " % → " + Math.round(b.selfContained * 100) + " %", "secciones autocontenidas") +
        stat(a.promo + " → " + b.promo, "expresiones promocionales") + "</ul>";
      html += '<p class="small">Términos de la consulta tras el análisis: ' + esc(r.qterms.join(", ")) + ". BM25 se calcula con todas las secciones de las dos versiones en el mismo índice (k1 = 1,2; b = 0,75).</p>";
      html += table(a, "Antes") + table(b, "Después");
      html += '<p class="small">Las marcas indican rasgos de redacción, no probabilidad de cita. Un texto puede cumplirlas todas y no ser citado, y al revés.</p>';
      $("#" + id + "-out").innerHTML = html;
    }
    $("#" + id + "-ex").addEventListener("change", function () { load(this.value); run(); });
    $("#" + id + "-run").addEventListener("click", run);
    load("industrial"); run();
  });
})();
