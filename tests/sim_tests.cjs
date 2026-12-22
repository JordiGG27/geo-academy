/* Pruebas de cálculo de los simuladores en node, sin navegador. Uso: node tests/sim_tests.cjs
   Los valores esperados se obtienen con otra implementación escrita aquí, a mano o de la documentación citada:
   no se copian de la salida del simulador. */
"use strict";
const fs = require("fs"), path = require("path");
global.window = {};
global.document = { querySelectorAll: () => [], getElementById: () => null, addEventListener() {} };
const DIR = path.join(__dirname, "../static/assets/js/sim/");
const first = ["ir-core.js", "graph-core.js", "jsonld-core.js"];
first.concat(fs.readdirSync(DIR).filter(f => f.endsWith(".js") && !first.includes(f)))
  .forEach(f => (0, eval)(fs.readFileSync(DIR + f, "utf8")));
const W = global.window;
let ok = 0, ko = 0;
function check(name, cond, extra) { if (cond) ok++; else { ko++; console.log("FALLA " + name + (extra === undefined ? "" : " · " + JSON.stringify(extra))); } }
const near = (a, b, e) => Math.abs(a - b) <= (e || 1e-6);
const eq = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const sum = a => a.reduce((x, y) => x + y, 0);

// robots.txt: ejemplos de la documentación de Google y del RFC 9309
[["User-agent: *\nAllow: /p\nDisallow: /", "/page", true],
 ["User-agent: *\nAllow: /folder\nDisallow: /folder", "/folder/page", true],
 ["User-agent: *\nAllow: /page\nDisallow: /*.htm", "/page.htm", false],
 ["User-agent: *\nAllow: /page\nDisallow: /*.ph", "/page.php5", true],
 ["User-agent: *\nAllow: /$\nDisallow: /", "/", true],
 ["User-agent: *\nAllow: /$\nDisallow: /", "/page.htm", false],
 ["User-agent: *\nDisallow: /*.php$", "/x.php?a", true],
 ["User-agent: *\nDisallow: /fish*.php", "/Fish.PHP", true],
 ["User-agent: *\nDisallow: /\nUser-agent: bingbot\nDisallow:", "/a", true],
 ["User-agent: *\nDisallow: /caf%C3%A9", "/café", false],
 ["User-agent: *\nDisallow: /café", "/caf%C3%A9", false],
 ["User-agent: Bingbot\nSitemap: https://a.example/s.xml\nUser-agent: GPTBot\nDisallow: /", "/", false]
].forEach((c, i) => check("robots " + (i + 1), W.GeoRobots.decide(W.GeoRobots.parse(c[0]), "Bingbot", c[1]).allowed === c[2]));

// Estadística
function wilson(x, n) { const z = 1.959963985, p = x / n, d = 1 + z * z / n, c = p + z * z / (2 * n), m = z * Math.sqrt(p * (1 - p) / n + z * z / (4 * n * n)); return [(c - m) / d, (c + m) / d]; }
["GeoLaboratorio", "GeoDashboard", "GeoMetricas"].forEach(k => [[14, 20], [0, 10], [120, 120], [3, 47]].forEach(([x, n]) => {
  let r = W[k].wilson(x, n); if (!Array.isArray(r)) r = [r.lo, r.hi];
  const e = wilson(x, n); check(`${k}.wilson ${x}/${n}`, near(r[0], e[0], 1e-3) && near(r[1], e[1], 1e-3), r);
}));
check("tamaño de muestra ±10 puntos", W.GeoLaboratorio.sampleSize(0.1) === 97);
{ const c = W.GeoLaboratorio.compare(42, 120, 54, 120), p = 96 / 240, z = 0.1 / Math.sqrt(p * (1 - p) * 2 / 120);
  check("prueba z de dos proporciones", near(c.z, z, 1e-6) && near(c.p, 0.1138, 2e-4), c); }
check("cuantiles normales", near(W.GeoExperimentos.qnorm(0.975), 1.959964, 1e-5) && near(W.GeoExperimentos.qnorm(0.8), 0.841621, 1e-5));
check("tamaño por grupo 20 % frente a 30 %", W.GeoExperimentos.nPerGroup(0.2, 0.3, 0.05, 0.8) === 294, W.GeoExperimentos.nPerGroup(0.2, 0.3, 0.05, 0.8));
check("muestra por celda para diferencia en diferencias", W.GeoExperimentos.nPerCellDid(0.2, 0.3, 0.05, 0.8) === 542, W.GeoExperimentos.nPerCellDid(0.2, 0.3, 0.05, 0.8)); // (1,95996 + 0,84162)² · 0,69 / 0,01
{ const d = W.GeoExperimentos.did([20, 100], [40, 100], [20, 100], [25, 100]), se = Math.sqrt((0.16 + 0.24 + 0.16 + 0.1875) / 100);
  check("diferencias en diferencias", near(d.effect, 0.15) && near(d.lo, 0.15 - 1.96 * se) && near(d.hi, 0.15 + 1.96 * se), d); }

// Recuperación de información
{ const I = W.GeoIR, docs = ["valvula bola inox", "valvula valvula mariposa", "bomba centrifuga"], ix = I.bm25Index(docs), s = I.bm25Scores(ix, "valvula bola", 1.2, 0.75);
  const avg = 8 / 3, i2 = Math.log(1 + 1.5 / 2.5), i1 = Math.log(1 + 2.5 / 1.5), t = (tf, dl) => tf * 2.2 / (tf + 1.2 * (0.25 + 0.75 * dl / avg));
  check("BM25", near(s[0], i2 * t(1, 3) + i1 * t(1, 3)) && near(s[1], i2 * t(2, 3)) && s[2] === 0, s);
  check("RRF", eq(I.rrf([[0, 1], [1, 2]], 60, 3).map(x => +x.toFixed(9)), [1 / 61, 1 / 62 + 1 / 61, 1 / 62].map(x => +x.toFixed(9))));
  const g = [3, 0, 1].map((r, i) => (2 ** r - 1) / Math.log2(i + 2)), ideal = 7 / 1 + 1 / Math.log2(3);
  check("nDCG", near(I.ndcgAt([0, 1, 2], { 0: 3, 2: 1 }, 3), sum(g) / ideal));
  check("recall", near(I.recallAt([0, 1, 2], { 0: 3, 5: 1 }, 3), 0.5), I.recallAt([0, 1, 2], { 0: 3, 5: 1 }, 3)); }
check("coseno y distancia", near(W.GeoEmbeddings.cosine([1, 0], [1, 1]), Math.SQRT1_2) && near(W.GeoEmbeddings.euclid([0, 0], [3, 4]), 5));

// Modelo de lenguaje
{ const c = [{ l: 2 }, { l: 1 }, { l: 0 }], e = [Math.exp(2), Math.E, 1], z = sum(e);
  check("softmax T=1", W.GeoSampling.dist(c, 1, 3, 1).base.every((p, i) => near(p, e[i] / z)));
  check("top-k 2 renormaliza", near(W.GeoSampling.dist(c, 1, 2, 1).fin[0], e[0] / (e[0] + e[1])));
  check("top-p 0,7 incluye el segundo token", eq(W.GeoSampling.dist(c, 1, 3, 0.7).kept, [0, 1]));
  check("temperatura 0", eq(W.GeoSampling.dist(c, 0, 3, 1).fin, [1, 0, 0])); }
{ const n = W.GeoAttention.TOK.length, r = W.GeoAttention.weights(2, "posicion", true, true);
  check("atención: suma 1 y máscara causal", near(sum(r.w), 1) && r.w.slice(3, n).every(x => x === 0), r.w); }

// Medición y gestión
{ const r = W.GeoLogs.inCidr; check("CIDR", r("192.0.2.17", "192.0.2.0/24") && !r("192.0.3.1", "192.0.2.0/24") && r("10.0.0.5", "10.0.0.4/30") && !r("10.0.0.8", "10.0.0.4/30") && r("255.1.1.1", "0.0.0.0/0") && !r("no", "10.0.0.0/8")); }
{ const S = W.GeoShareOfVoice, r = S.compute(S.parse(S.EXAMPLE), ["Delta", "Ejemplo", "Norte", "Omega"], "");
  check("share of voice suma 100 %", near(sum(r.brands.map(b => b.sov)), 1) && near(sum(r.brands.map(b => b.weighted)), 1) && near(sum(r.brands.map(b => b.firstShare)), 1)); }
{ const E = W.GeoEstimacion, r = E.estimate(E.DEFAULTS), d = E.DEFAULTS, n = d.prompts * d.plataformas * d.repeticiones, sub = sum(r.rows.map(x => x.base + x.per * x.units));
  check("estimación de horas", r.executions === n && near(r.subtotal, sub, 0.2) && near(r.total, sub * (1 + d.contingencia / 100), 0.3) && near(r.margin, 98 / Math.sqrt(n / d.plataformas), 0.06), r); }
{ const R = W.GeoRubrica, all = v => Object.fromEntries(R.CRITERIA.map(c => [c.id, v]));
  check("rúbrica", sum(R.CRITERIA.map(c => c.w)) === 100 && R.score(all(3)).score === 100 && near(R.score(all(2)).score, 66.7, 0.05) && R.score(all(0)).score === 0); }
check("prioridad de hallazgos", W.GeoHallazgos.priority({ impacto: 3, confianza: 2, esfuerzo: 2 }) === 3);
{ const m = W.GeoCompetidores.matrix([{ brand: "A", values: [4, 2] }, { brand: "B", values: [1, 5] }], [3, 1], "A"); // 0,75·4+0,25·2 = 3,5; 0,75·1+0,25·5 = 2
  check("matriz de competidores", near(m.ranking[0].index, 3.5) && near(m.ranking[1].index, 2) && m.gaps[1].gap === -3, m); }

console.log(`Pruebas de cálculo: ${ok} superadas, ${ko} fallidas`);
process.exit(ko ? 1 : 0);
