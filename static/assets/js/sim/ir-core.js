/* Núcleo de recuperación compartido por los simuladores del módulo 3 — GEOmez Academy (simulación educativa).
   Contiene: análisis de texto simplificado, BM25 (IDF de Lucene), similitud coseno, fusión RRF y combinación lineal,
   métricas (recall@k, nDCG@k) y un corpus ficticio de 9 pasajes sobre válvulas industriales con vectores «densos»
   hechos a mano (7 dimensiones interpretables). Los dominios .example y las marcas son ficticios. No guarda datos. */
(function () {
  "use strict";

  var STOP = ("a al algo algunas algunos ante antes como con contra cual cuando de del desde donde durante e el ella ellas ellos en entre era es esa esas ese eso esos esta estas este esto estos fue ha hay la las le les lo los mas me mi mucho muy nada ni no nos o otra otro para pero poco por porque que quien se ser si sin sobre su sus tambien te tiene tienen todo todos tu un una uno unos y ya").split(" ");

  function stripAccents(s) { return s.normalize("NFD").replace(/[\u0300-\u036f]/g, ""); }
  function stem(s) {
    if (s.length <= 4 || /^\d+$/.test(s)) return s;
    if (/ces$/.test(s)) return s.slice(0, -3) + "z";
    if (/(ciones|siones)$/.test(s)) return s.slice(0, -2);
    if (/[aeiou]s$/.test(s)) return s.slice(0, -1);
    if (/es$/.test(s)) return s.slice(0, -2);
    return s;
  }
  /* Devuelve la lista de términos indexables. opt: {stop: bool, stem: bool} (por defecto, ambos activos). */
  function analyze(text, opt) {
    opt = opt || { stop: true, stem: true };
    var raw = stripAccents(String(text).toLowerCase()).split(/[^a-z0-9]+/).filter(Boolean);
    var out = [];
    raw.forEach(function (w) {
      if (opt.stop !== false && STOP.indexOf(w) >= 0) return;
      out.push(opt.stem !== false ? stem(w) : w);
    });
    return out;
  }

  /* Índice BM25 sobre una lista de textos. */
  function bm25Index(texts, opt) {
    var docs = texts.map(function (t) { return analyze(t, opt); });
    var df = {}, total = 0;
    docs.forEach(function (d) {
      total += d.length;
      var seen = {};
      d.forEach(function (w) { if (!seen[w]) { seen[w] = 1; df[w] = (df[w] || 0) + 1; } });
    });
    return { docs: docs, df: df, N: docs.length, avgdl: docs.length ? total / docs.length : 0, opt: opt };
  }
  function idf(ix, w) { var n = ix.df[w] || 0; return Math.log(1 + (ix.N - n + 0.5) / (n + 0.5)); }
  function bm25Scores(ix, query, k1, b) {
    k1 = k1 == null ? 1.2 : k1; b = b == null ? 0.75 : b;
    var q = analyze(query, ix.opt).filter(function (w, i, a) { return a.indexOf(w) === i; });
    return ix.docs.map(function (d) {
      var s = 0, dl = d.length;
      q.forEach(function (w) {
        var tf = 0; for (var i = 0; i < d.length; i++) if (d[i] === w) tf++;
        if (!tf) return;
        s += idf(ix, w) * tf * (k1 + 1) / (tf + k1 * (1 - b + b * dl / ix.avgdl));
      });
      return s;
    });
  }

  function cosine(a, b) {
    var d = 0, na = 0, nb = 0;
    for (var i = 0; i < a.length; i++) { d += a[i] * b[i]; na += a[i] * a[i]; nb += b[i] * b[i]; }
    return na && nb ? d / Math.sqrt(na * nb) : 0;
  }

  /* Devuelve los índices ordenados por puntuación descendente (empates: orden original). */
  function rank(scores) {
    return scores.map(function (s, i) { return i; }).sort(function (a, b) { return scores[b] - scores[a] || a - b; });
  }
  /* Lista de resultados de un sistema: los n mejores con puntuación > min (un índice léxico no devuelve
     documentos sin ningún término en común con la consulta). */
  function results(scores, n, min) {
    return rank(scores).filter(function (i) { return scores[i] > (min == null ? 0 : min); }).slice(0, n || scores.length);
  }
  /* RRF (Cormack et al., 2009): suma de 1/(k + posición), con posiciones desde 1. Un documento que no aparece
     en una lista no suma nada por esa lista. size = número total de documentos. */
  function rrf(lists, k, size) {
    var out = new Array(size).fill(0);
    lists.forEach(function (r) { r.forEach(function (doc, pos) { out[doc] += 1 / (k + pos + 1); }); });
    return out;
  }
  function minmax(scores) {
    var mn = Math.min.apply(null, scores), mx = Math.max.apply(null, scores);
    return scores.map(function (s) { return mx > mn ? (s - mn) / (mx - mn) : 0; });
  }
  /* Combinación lineal: alpha · denso + (1 − alpha) · léxico, ambos normalizados min-max. */
  function linear(lex, dense, alpha) {
    var a = minmax(lex), d = minmax(dense);
    return a.map(function (x, i) { return alpha * d[i] + (1 - alpha) * x; });
  }
  function recallAt(ranking, rel, k) {
    var relIds = Object.keys(rel).filter(function (x) { return rel[x] > 0; });
    if (!relIds.length) return 0;
    var hit = ranking.slice(0, k).filter(function (i) { return rel[i] > 0; }).length;
    return hit / relIds.length;
  }
  /* nDCG@k con ganancia exponencial (2^rel − 1) y descuento log2(posición + 1). */
  function ndcgAt(ranking, rel, k) {
    function dcg(list) { return list.reduce(function (s, g, i) { return s + (Math.pow(2, g) - 1) / (Math.log(i + 2) / Math.LN2); }, 0); }
    var got = ranking.slice(0, k).map(function (i) { return rel[i] || 0; });
    var ideal = Object.keys(rel).map(function (x) { return rel[x]; }).sort(function (a, b) { return b - a; }).slice(0, k);
    var id = dcg(ideal);
    return id ? dcg(got) / id : 0;
  }

  /* Dimensiones de los vectores densos (interpretables a propósito; un embedding real tiene cientos o miles,
     sin significado individual). */
  var DIMS = ["válvulas", "higiene alimentaria", "vapor y temperatura", "averías y mantenimiento", "normativa", "precio y compra", "empresa y eventos"];

  /* Corpus ficticio. date: fecha de publicación; claim: frase que el simulador RAG puede usar como evidencia. */
  var CORPUS = [
    { id: "D1", site: "alfa-valvulas.example", t: "Válvula de bola inox VB-316-CL25", date: "2026-09-10", type: "Ficha de producto",
      x: "Válvula de bola de acero inoxidable AISI 316L para la industria alimentaria. Referencia VB-316-CL25. Paso total, conexión clamp DN25 y juntas de PTFE. Apta para limpieza CIP. Presión máxima: 40 bar.",
      claim: "La válvula de bola VB-316-CL25 es de acero inoxidable AISI 316L, tiene conexión clamp DN25 y juntas de PTFE, y admite limpieza CIP.",
      v: [0.9, 0.8, 0.1, 0.1, 0.2, 0.2, 0] },
    { id: "D2", site: "beta-procesos.example", t: "Cómo elegir válvulas para una planta láctea", date: "2025-11-03", type: "Artículo de blog",
      x: "En una quesería o una planta láctea, la válvula debe tener superficies lisas sin zonas muertas, materiales aptos para el contacto con alimentos y resistir la limpieza in situ. Las de bola sanitarias y las de mariposa higiénicas son las más habituales.",
      claim: "En una quesería se usan sobre todo válvulas de bola sanitarias y de mariposa higiénicas, con superficies lisas, sin zonas muertas y resistentes a la limpieza in situ.",
      v: [0.7, 0.95, 0.0, 0.1, 0.4, 0.1, 0] },
    { id: "D3", site: "alfa-valvulas.example", t: "Catálogo general 2026", date: "2026-01-15", type: "Catálogo",
      x: "Catálogo 2026: válvulas de bola, válvulas de mariposa, válvulas de retención, válvulas de compuerta, actuadores neumáticos y eléctricos, filtros, manómetros, juntas, bridas y accesorios en acero inoxidable, acero al carbono y latón. Plazos de entrega, tarifas y condiciones en cada sección.",
      claim: "El catálogo incluye válvulas de bola, mariposa, retención y compuerta en acero inoxidable, acero al carbono y latón.",
      v: [0.8, 0.3, 0.3, 0.2, 0.2, 0.4, 0.15] },
    { id: "D4", site: "gamma-industrial.example", t: "Válvula de mariposa para vapor", date: "2024-05-20", type: "Ficha de producto",
      x: "Válvula de mariposa con cuerpo de fundición y asiento metálico para vapor y fluidos a alta temperatura, hasta 180 °C. Accionamiento manual o con actuador neumático.",
      claim: "La válvula de mariposa con asiento metálico trabaja con vapor hasta 180 °C.",
      v: [0.85, 0.05, 0.95, 0.1, 0.1, 0.1, 0] },
    { id: "D5", site: "foro-mantenimiento.example", t: "Fugas en válvulas de bola después de la limpieza CIP", date: "2026-03-02", type: "Foro",
      x: "Tras varios ciclos de limpieza CIP con sosa caliente, las juntas de las válvulas de bola pierden estanqueidad. Revisa la compatibilidad química de las juntas y sustitúyelas por PTFE o EPDM según el producto.",
      claim: "Las fugas tras la limpieza CIP suelen deberse a juntas que no toleran la sosa caliente; se recomienda revisar su compatibilidad química y cambiarlas por PTFE o EPDM.",
      v: [0.6, 0.5, 0.0, 0.95, 0.0, 0.0, 0] },
    { id: "D6", site: "normativa-ejemplo.example", t: "Materiales en contacto con alimentos: Reglamento (CE) 1935/2004", date: "2025-02-11", type: "Guía normativa",
      x: "El Reglamento (CE) 1935/2004 establece los requisitos generales de los materiales y objetos destinados a entrar en contacto con alimentos: no deben transferir componentes en cantidades que pongan en peligro la salud ni alterar el producto.",
      claim: "El Reglamento (CE) 1935/2004 exige que los materiales en contacto con alimentos no transfieran componentes que pongan en peligro la salud ni alteren el producto.",
      v: [0.1, 0.8, 0.0, 0.0, 0.95, 0.0, 0] },
    { id: "D7", site: "delta-suministros.example", t: "Tarifa 2026 de válvulas sanitarias (ejemplo orientativo)", date: "2026-02-01", type: "Tarifa",
      x: "Precios orientativos de válvulas sanitarias en acero inoxidable: válvula de bola DN25 desde 48 euros, DN40 desde 75 euros. Descuentos por volumen para fabricantes de alimentación y bebidas.",
      claim: "Según la tarifa 2026 de un distribuidor, una válvula de bola sanitaria DN25 cuesta desde 48 €.",
      v: [0.7, 0.3, 0.0, 0.0, 0.0, 0.95, 0] },
    { id: "D8", site: "alfa-valvulas.example", t: "Estuvimos en la feria de la industria", date: "2025-10-08", type: "Noticia",
      x: "Este año presentamos en la feria nuestras novedades en automatización. Gracias a todos los clientes que visitaron el estand.",
      claim: "La empresa presentó novedades en automatización en una feria.",
      v: [0.15, 0.0, 0.0, 0.0, 0.0, 0.05, 0.95] },
    { id: "D9", site: "delta-suministros.example", t: "Tarifa 2023 de válvulas sanitarias (ejemplo orientativo)", date: "2023-01-20", type: "Tarifa (antigua)",
      x: "Precios orientativos de válvulas sanitarias en acero inoxidable: válvula de bola DN25 desde 39 euros, DN40 desde 61 euros.",
      claim: "Según la tarifa 2023 de un distribuidor, una válvula de bola sanitaria DN25 costaba desde 39 €.",
      v: [0.7, 0.3, 0.0, 0.0, 0.0, 0.9, 0] }
  ];

  /* Consultas de ejemplo con su vector «denso» y juicios de relevancia graduados (0–3) hechos por el autor. */
  var QUERIES = [
    { id: "q1", q: "válvula de bola inoxidable para alimentación", v: [0.9, 0.8, 0.0, 0.0, 0.1, 0.1, 0],
      rel: { 0: 3, 1: 2, 6: 1, 4: 1 }, note: "La búsqueda léxica sube la tarifa porque contiene literalmente «alimentación»; la ficha dice «alimentaria». La densa capta la intención de producto." },
    { id: "q2", q: "qué válvula usar en una fábrica de quesos", v: [0.8, 0.9, 0.0, 0.0, 0.2, 0.0, 0],
      rel: { 1: 3, 0: 2, 5: 1 }, note: "«Quesos» no aparece en ningún documento («quesería» sí): la búsqueda densa entiende la intención." },
    { id: "q3", q: "VB-316-CL25", v: [0.5, 0.2, 0.2, 0.1, 0.1, 0.3, 0],
      rel: { 0: 3 }, note: "Una referencia exacta: la búsqueda léxica la encuentra; el vector de un código apenas tiene significado." },
    { id: "q4", q: "por qué gotean las válvulas al limpiarlas", v: [0.6, 0.4, 0.0, 0.9, 0.0, 0.0, 0],
      rel: { 4: 3, 0: 1 }, note: "«Gotean» y «limpiar» no coinciden con «fugas» y «limpieza»: gana la búsqueda densa." },
    { id: "q5", q: "precio de una válvula de bola sanitaria DN25", v: [0.7, 0.3, 0.0, 0.0, 0.0, 0.95, 0],
      rel: { 6: 3, 8: 1, 0: 1 }, note: "Dos tarifas casi idénticas (2026 y 2023): ni la búsqueda léxica ni la densa saben cuál está vigente. Eso lo resuelve una fase posterior (lección 3.7)." }
  ];

  window.GeoIR = {
    STOP: STOP, analyze: analyze, stripAccents: stripAccents, bm25Index: bm25Index, bm25Scores: bm25Scores, idf: idf,
    cosine: cosine, rank: rank, results: results, rrf: rrf, minmax: minmax, linear: linear, recallAt: recallAt, ndcgAt: ndcgAt,
    DIMS: DIMS, CORPUS: CORPUS, QUERIES: QUERIES,
    esc: function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); },
    fmt: function (n, d) { return (Math.round(n * Math.pow(10, d)) / Math.pow(10, d)).toFixed(d).replace(".", ","); },
    bars: function (root) { root.querySelectorAll(".bar-fill[data-w]").forEach(function (f) { f.style.width = f.getAttribute("data-w") + "%"; }); }
  };
})();
