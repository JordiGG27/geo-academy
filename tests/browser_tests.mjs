// Pruebas en navegador (solo desarrollo). Requiere playwright-core y axe-core.
// Uso: node tests/browser_tests.mjs <url_base> <ruta_node_modules> <dir_capturas> [<dir_dist>]
// Con <dir_dist>, se prueban además todas las lecciones y exámenes publicados.
import { createRequire } from "module";
const [,, BASE, NM, SHOTS, DIST] = process.argv;
const require = createRequire(NM + "/");
const { chromium } = require("playwright-core");
const fs = require("fs");
const axeSource = fs.readFileSync(NM + "/axe-core/axe.min.js", "utf8");

// Reparto en paralelo (opcional): PART=func (pruebas funcionales) o PART=pages con SHARD=i/n (páginas i de cada n).
// Sin variables se ejecuta todo en un solo proceso. Ver tests/run_all.sh.
const FUNC = process.env.PART !== "pages", PAGE_LOOPS = process.env.PART !== "func";
const [SI, SN] = (process.env.SHARD || "0/1").split("/").map(Number);
const mine = list => PAGE_LOOPS ? list.filter((_, i) => i % SN === SI) : [];

const results = []; let failed = 0;
function ok(name, cond, detail = "") { results.push(`${cond ? "PASA" : "FALLA"} · ${name}${detail ? " · " + detail : ""}`); if (!cond) failed++; }

const LESSON = "modulos/m03-recuperacion-informacion-rag/3-2-busqueda-lexica-tf-idf-bm25/";
const PAGES = ["", "programa/", "bloques/b1-fundamentos-geo/", "modulos/m03-recuperacion-informacion-rag/", LESSON, "glosario/", "biblioteca/", "simuladores/", "simuladores/bm25/", "simuladores/tokenizacion/", "simuladores/similitud/", "simuladores/atencion/", "simuladores/muestreo/", "simuladores/indice-invertido/", "simuladores/recuperacion/", "simuladores/chunking/", "simuladores/consultas/", "simuladores/reranking/", "simuladores/rag/", "simuladores/robots/", "simuladores/renderizado/", "simuladores/logs/", "simuladores/checklist/", "simuladores/desambiguacion/", "simuladores/knowledge-graph/", "simuladores/entidades/", "simuladores/jsonld/", "simuladores/jsonld-grafo/", "simuladores/jsonld-validador/", "simuladores/universo/", "simuladores/priorizacion/", "simuladores/fragmentos/", "simuladores/offpage/", "simuladores/metricas/", "simuladores/share-of-voice/", "simuladores/laboratorio/", "simuladores/referentes/", "simuladores/dashboard/", "simuladores/competidores/", "simuladores/experimentos/", "simuladores/extractor/", "simuladores/hallazgos/", "simuladores/estimacion/", "simuladores/rubrica/", "evaluaciones/final/", "evaluaciones/", "plantillas/", "proyecto-final/", "acerca/"];
// Descubrir lecciones y exámenes publicados
const QUIZ_PAGES = [];
if (DIST) {
  for (const m of fs.readdirSync(DIST + "/modulos")) {
    for (const l of fs.readdirSync(`${DIST}/modulos/${m}`)) {
      if (fs.existsSync(`${DIST}/modulos/${m}/${l}/index.html`)) QUIZ_PAGES.push(`modulos/${m}/${l}/`);
    }
  }
  for (const e of fs.readdirSync(DIST + "/evaluaciones")) {
    if (fs.existsSync(`${DIST}/evaluaciones/${e}/index.html`)) QUIZ_PAGES.push(`evaluaciones/${e}/`);
  }
  for (const q of QUIZ_PAGES) if (!PAGES.includes(q)) PAGES.push(q);
}

const browser = await chromium.launch({ executablePath: "/usr/bin/google-chrome", args: ["--no-sandbox"] });
const axeCtx = await browser.newContext({ viewport: { width: 1440, height: 900 }, bypassCSP: true });
const axePage = await axeCtx.newPage();
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
// Instrumentación: registrar cualquier uso de almacenamiento o cookies
await ctx.addInitScript(() => {
  window.__storageWrites = [];
  const orig = Storage.prototype.setItem;
  Storage.prototype.setItem = function (k, v) { window.__storageWrites.push(k); return orig.call(this, k, v); };
  const desc = Object.getOwnPropertyDescriptor(Document.prototype, "cookie");
  Object.defineProperty(document, "cookie", { get() { return desc.get.call(document); }, set(v) { window.__storageWrites.push("cookie:" + v); return desc.set.call(document, v); } });
});
const external = []; const consoleErrors = [];
ctx.on("request", r => { const u = new URL(r.url()); if (!["127.0.0.1", "localhost"].includes(u.hostname) && u.protocol !== "data:") external.push(r.url()); });

const page = await ctx.newPage();
page.on("console", m => { if (m.type() === "error" || m.type() === "warning") consoleErrors.push(page.url() + " · " + m.text()); });
page.on("pageerror", e => consoleErrors.push(page.url() + " · " + e.message));

// 1. Carga de páginas, noindex, encabezados, axe
for (const p of mine(PAGES)) {
  const resp = await page.goto(BASE + p, { waitUntil: "load" });
  ok(`Carga ${p || "inicio"}`, resp && resp.status() === 200);
  const robots = await page.$eval('meta[name="robots"]', e => e.content).catch(() => null);
  ok(`noindex en ${p || "inicio"}`, robots === "noindex, nofollow");
  const h1 = await page.$$eval("h1", hs => hs.length);
  ok(`Un único h1 en ${p || "inicio"}`, h1 === 1, `h1=${h1}`);
  const cur = await page.$$eval(".sidebar [aria-current='page']", e => e.length);
  if (p !== "acerca/") ok(`Página actual marcada en el menú (${p || "inicio"})`, cur === 1, `marcas=${cur}`);
  await axePage.goto(BASE + p, { waitUntil: "load" });
  await axePage.setViewportSize({ width: 360, height: 780 });
  const over = await axePage.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  ok(`Sin desbordamiento horizontal a 360 px en ${p || "inicio"}`, over <= 1, `sobran ${over} px`);
  await axePage.setViewportSize({ width: 1440, height: 900 });
  await axePage.addScriptTag({ content: axeSource });
  for (const theme of ["light", "dark"]) {
    await axePage.evaluate(t => document.documentElement.setAttribute("data-theme", t), theme);
    const axe = await axePage.evaluate(async () => window.axe ? await window.axe.run(document, { runOnly: ["wcag2a", "wcag2aa", "wcag21aa", "best-practice"] }) : null);
    if (axe) {
      const v = axe.violations.filter(x => ["serious", "critical", "moderate"].includes(x.impact));
      ok(`Accesibilidad axe (${theme}) ${p || "inicio"}`, v.length === 0, v.map(x => `${x.id}(${x.nodes.length}): ${x.nodes.slice(0,2).map(n=>n.target.join(" ")).join(" | ")}`).join("; "));
    } else ok(`axe cargado en ${p}`, false, "CSP bloqueó axe");
  }
}

if (FUNC) {
// 2. Tema claro/oscuro
await page.goto(BASE, { waitUntil: "load" });
ok("Tema claro por defecto", (await page.getAttribute("html", "data-theme")) === "light");
await page.click(".theme-toggle");
ok("Botón cambia a oscuro", (await page.getAttribute("html", "data-theme")) === "dark");
await page.screenshot({ path: SHOTS + "/inicio-oscuro.png", fullPage: false });
await page.reload();
ok("La elección de tema no persiste al recargar", (await page.getAttribute("html", "data-theme")) === "light");
await page.screenshot({ path: SHOTS + "/inicio-claro.png", fullPage: false });

// 3. Buscador
await page.keyboard.press("/");
await page.waitForSelector("#search-dialog:not([hidden])");
await page.keyboard.type("saturacion");
await page.waitForTimeout(300);
const nRes = await page.$$eval("#search-results a", a => a.length);
ok("Buscador: resultados para «saturacion» (sin tilde)", nRes > 0, `resultados=${nRes}`);
await page.keyboard.press("Escape");
ok("Buscador: Escape cierra", await page.$eval("#search-dialog", d => d.hidden));
await page.click(".search-trigger"); await page.fill("#search-input", "zzzxxyy");
ok("Buscador: mensaje sin resultados", (await page.textContent("#search-results")).includes("Sin resultados"));
await page.fill("#search-input", "bm25"); await page.waitForTimeout(200);
await Promise.all([page.waitForURL(u => u.toString() !== BASE, { waitUntil: "load" }), page.keyboard.press("Enter")]);
ok("Buscador: Intro abre el primer resultado", page.url() !== BASE, page.url());

// 4. Lección: TOC, copiar, glosario, IA, simulador
await page.goto(BASE + LESSON, { waitUntil: "load" });
await page.screenshot({ path: SHOTS + "/leccion-arriba.png" });
await page.screenshot({ path: SHOTS + "/leccion-completa.png", fullPage: true });
ok("Lección: índice lateral con enlaces", (await page.$$eval(".toc a", a => a.length)) > 10);
ok("Lección: bloques de código con botón copiar", (await page.$$eval(".code-block .copy-btn", a => a.length)) >= 3);
await ctx.grantPermissions(["clipboard-read", "clipboard-write"], { origin: new URL(BASE).origin });
await page.click(".code-block .copy-btn");
await page.waitForTimeout(200);
ok("Copiar código muestra confirmación", (await page.textContent(".code-block .copy-btn")).includes("Copiado"));
await page.hover("a.term[data-term]");
await page.waitForTimeout(150);
ok("Glosario emergente al pasar el ratón", await page.$(".term-tip") !== null);
const simTop = await page.$eval(".sim-results .bar-row", r => r.textContent);
ok("Simulador BM25: primer resultado por defecto = Blog con 3,004", simTop.includes("Blog") && simTop.includes("3,004"), simTop);
await page.$eval('input[type="range"][id$="-k1"]', e => { e.value = "0"; e.dispatchEvent(new Event("input", { bubbles: true })); });
const tie = await page.$$eval(".sim-results .bar-val", v => v.slice(0, 2).map(x => x.textContent));
ok("Simulador BM25: con k1 = 0 empatan blog y ficha (2,069)", tie[0] === "2,069" && tie[1] === "2,069", tie.join(" / "));
await page.$eval('input[type="range"][id$="-k1"]', e => { e.value = "1.2"; e.dispatchEvent(new Event("input", { bubbles: true })); });
await page.$eval('input[type="range"][id$="-b"]', e => { e.value = "0"; e.dispatchEvent(new Event("input", { bubbles: true })); });
const cat = await page.$$eval(".sim-results .bar-row", rs => rs.map(r => r.textContent).find(t => t.includes("Catálogo")));
ok("Simulador BM25: con b = 0 el catálogo obtiene 1,376", cat && cat.includes("1,376"), cat);
await page.locator(".sim-mount").first().screenshot({ path: SHOTS + "/simulador-bm25.png" });
await page.fill("#ia-question", "¿Por qué BM25 satura la frecuencia?");
await page.click("#ia-generate");
const prompt = await page.inputValue("#ia-output");
ok("Profundizar con IA: el prompt incluye curso, módulo, lección, objetivos, conceptos y pregunta",
  ["GEO Academy", "Módulo 3", "Lección 3.2", "Objetivos", "Conceptos estudiados", "¿Por qué BM25 satura", "fuentes"].every(s => prompt.includes(s)));

}

// 5. Evaluación: todo correcto
async function answerAll(correct) {
  const data = await page.$eval("#quiz-data", e => JSON.parse(e.textContent));
  const cards = await page.$$(".q-card");
  for (const card of cards) {
    const qi = +(await card.getAttribute("data-qi")); const q = data.questions[qi];
    if (q.type === "single" || q.type === "truefalse" || q.type === "multiple") {
      for (const o of q.options) {
        const want = correct ? o.correct : (q.type === "multiple" ? !o.correct : (!o.correct && o === q.options.find(x => !x.correct)));
        if (want) await card.$eval(`input[value="${o.id}"]`, i => i.click());
      }
    } else if (q.type === "match") {
      const lis = await card.$$(".q-match li");
      for (const li of lis) { const i = await li.getAttribute("data-i"); await (await li.$("select")).selectOption(correct ? i : String((+i + 1) % q.pairs.length)); }
    } else if (q.type === "order" && correct) {
      for (let target = 0; target < q.items.length; target++) {
        for (let guard = 0; guard < 10; guard++) {
          const order = await card.$$eval(".q-order li", ls => ls.map(l => +l.dataset.i));
          const pos = order.indexOf(target); if (pos === target) break;
          await card.$eval(`.q-order li:nth-child(${pos + 1}) button[aria-label="Subir"]`, b => b.click());
        }
      }
    } else if (q.type === "open") { await card.$eval("textarea", t => t.value = "Respuesta de prueba"); }
    await card.$eval(".q-actions button", b => b.click());
  }
  await page.click("text=Ver resultado de la evaluación");
  return page.$eval(".q-summary", s => s.innerText);
}
if (FUNC) {
await page.goto(BASE + LESSON, { waitUntil: "load" });
let summary = await answerAll(true);
ok("Evaluación: todo correcto da 10,0 y 100 %", summary.includes("10,0") && summary.includes("100 %"), summary.replace(/\s+/g, " ").slice(0, 160));
const fb = await page.$$eval(".q-feedback", f => f.length);
ok("Evaluación: cada pregunta muestra retroalimentación", fb === 11, `feedback=${fb}`);
ok("Evaluación: la abierta muestra rúbrica", (await page.$$eval(".q-rubric input", i => i.length)) >= 5);
ok("Evaluación: explicación de alternativas incorrectas visible", (await page.$$eval(".q-option-why", e => e.length)) > 10);
await page.screenshot({ path: SHOTS + "/evaluacion-resultado.png" });
await page.click(".repeat-btn");
ok("Repetir reinicia la evaluación", (await page.$$eval(".q-feedback", f => f.length)) === 0);
summary = await answerAll(false);
ok("Evaluación: todo incorrecto da 0,0 y recomienda repasar", summary.includes("0,0") && summary.includes("repasar"), summary.replace(/\s+/g, " ").slice(0, 200));
// sin responder
await page.click(".repeat-btn");
const firstAuto = await page.$(".q-card:has(.q-options)");
await firstAuto.$eval(".q-actions button", b => b.click());
ok("Comprobar sin responder pide respuesta", (await firstAuto.$eval(".q-feedback-mount", e => e.textContent)).includes("Responde antes"));

}

// 5b. Claves de respuesta de todas las evaluaciones publicadas
for (const qp of mine(QUIZ_PAGES)) {
  await page.goto(BASE + qp, { waitUntil: "load" });
  if (!(await page.$("#quiz-data"))) continue;
  const s2 = await answerAll(true);
  ok(`Claves correctas: ${qp}`, s2.includes("10,0") && s2.includes("100 %"), s2.replace(/\s+/g, " ").slice(0, 120));
}

// 5c. Componentes interactivos de lección
for (const qp of mine(QUIZ_PAGES)) {
  await page.goto(BASE + qp, { waitUntil: "load" });
  for (const w of await page.$$(".widget-mount")) {
    const id = await w.getAttribute("data-widget");
    const type = await page.$eval(`#wdata-${id}`, e => JSON.parse(e.textContent).type);
    if (type === "classifier") {
      const data = await page.$eval(`#wdata-${id}`, e => JSON.parse(e.textContent));
      const sets = await w.$$("fieldset.w-class-item");
      for (let i = 0; i < sets.length; i++) await sets[i].$eval(`input[value="${data.items[i].answer}"]`, x => x.click());
      await w.$eval(".w-actions .btn-primary", b => b.click());
      const r = await w.$eval(".w-result", e => e.innerText);
      ok(`Clasificador ${id}: todo correcto`, r.includes(`${data.items.length} de ${data.items.length}`), r.slice(0, 60));
      await w.$eval(".w-actions .btn-secondary", b => b.click());
      ok(`Clasificador ${id}: reiniciar limpia`, (await w.$eval(".w-result", e => e.innerText)) === "");
    } else if (type === "bars") {
      const nb = await w.$$eval(".bar-btn", b => b.length);
      await w.$eval(".bar-btn", b => b.click());
      const det = await w.$eval(".w-detail", e => e.innerText);
      const views = await w.$$(".w-filters .chip");
      if (views.length > 1) await views[views.length - 1].click();
      ok(`Lector ${id}: barras, detalle y vistas`, nb > 1 && det.length > 20 && (await views[views.length - 1].getAttribute("aria-pressed")) === "true");
    } else if (type === "timeline") {
      const total = await w.$$eval(".w-tl-item", l => l.length);
      const chips = await w.$$(".w-filters .chip");
      await chips[1].click();
      const vis = await w.$$eval(".w-tl-item", l => l.filter(x => !x.hidden).length);
      ok(`Línea temporal ${id}: el filtro reduce hitos`, vis > 0 && vis < total, `${vis}/${total}`);
    } else if (type === "compare") {
      const total = await w.$$eval("tbody tr", l => l.length);
      const chips = await w.$$(".w-filters .chip");
      await chips[1].click();
      const vis = await w.$$eval("tbody tr", l => l.filter(x => !x.hidden).length);
      ok(`Comparador ${id}: el filtro reduce filas`, vis > 0 && vis < total, `${vis}/${total}`);
    } else if (type === "estimator") {
      const inputs = await w.$$("input[type=number]");
      await inputs[0].fill("40000"); await inputs[1].fill("3"); await inputs[2].fill("25");
      const boxes = await w.$$("input[type=checkbox]");
      for (const b of boxes) await b.uncheck();
      await boxes[0].check();
      const txt = await w.$eval(".w-result", e => e.innerText);
      const d = await page.$eval(`#wdata-${id}`, e => JSON.parse(e.textContent));
      const exp = Math.round(40000 * 0.25 * 0.03 * d.scenarios[0].reduction / 100).toLocaleString("es-ES");
      ok(`Estimador ${id}: cálculo correcto`, txt.includes("1200") || txt.includes("1.200"), `esperado ${exp} perdidos`);
      ok(`Estimador ${id}: clics perdidos = ${exp}`, txt.includes(exp));
    }
  }
}


if (FUNC) {
// 5d. Simuladores del módulo 2 (valores calculados de forma independiente en Python)
await page.goto(BASE + "simuladores/tokenizacion/", { waitUntil: "load" });
const nTok = async () => page.$$eval(".sim-tokens .tok", l => l.length);
ok("Tokenización: 10 tokens con corpus en castellano y 60 fusiones", (await nTok()) === 10, String(await nTok()));
await page.check('input[value="en"]');
ok("Tokenización: 34 tokens con corpus en inglés", (await nTok()) === 34, String(await nTok()));
await page.locator(".sim-mount").first().screenshot({ path: SHOTS + "/simulador-tokenizacion.png" });
await page.goto(BASE + "simuladores/similitud/", { waitUntil: "load" });
const top = await page.$eval(".sim-results .bar-row", e => e.innerText);
ok("Similitud: primer resultado = Software de gestión para clínicas (0,994)", top.includes("Software de gestión") && top.includes("0,994"), top.replace(/\s+/g, " "));
ok("Similitud: la proyección conserva el 87,2 % de la varianza", (await page.$eval(".emb-cap", e => e.textContent)).includes("87,2"));
ok("Similitud: el gráfico tiene 8 puntos y la consulta", (await page.$$eval(".emb-dot", l => l.length)) === 8 && !!(await page.$(".emb-q")));
await page.locator(".sim-mount").first().screenshot({ path: SHOTS + "/simulador-similitud.png" });
await page.goto(BASE + "simuladores/atencion/", { waitUntil: "load" });
const attRow = async () => page.$$eval(".sim-results .bar-row", l => l[4].innerText);
ok("Atención: «estaba» da 81,5 % a «catálogo»", (await attRow()).includes("81,5"), await attRow());
await page.uncheck('input[id$="-scale"]');
ok("Atención: sin √d sube a 98,0 %", (await attRow()).includes("98,0"), await attRow());
await page.locator(".sim-mount").first().screenshot({ path: SHOTS + "/simulador-atencion.png" });
await page.goto(BASE + "simuladores/muestreo/", { waitUntil: "load" });
const mRows = async () => page.$$eval(".sim-results .bar-row .bar-val", l => l.map(x => x.textContent));
ok("Muestreo: Marca D = 6,9 % con T = 1", (await mRows())[4] === "6,9 %", (await mRows()).join(" "));
await page.$eval('input[id$="-T"]', e => { e.value = "0"; e.dispatchEvent(new Event("input")); });
ok("Muestreo: T = 0 da 100 % a la Marca A", (await mRows())[0] === "100,0 %", (await mRows()).join(" "));
await page.$eval('input[id$="-T"]', e => { e.value = "1"; e.dispatchEvent(new Event("input")); });
await page.click('button[id$="-100"]');
const total100 = await page.$$eval(".sim-explain td.num:nth-child(2)", l => l.reduce((s, x) => s + Number(x.textContent), 0));
ok("Muestreo: 100 respuestas simuladas suman 100", total100 === 100, String(total100));
await page.locator(".sim-mount").first().screenshot({ path: SHOTS + "/simulador-muestreo.png" });

// 5f. Matriz comparativa del módulo 4 (componente compare con columnas conmutables)
await page.goto(BASE + "modulos/m04-ecosistema-motores-generativos/4-9-matriz-comparativa-laboratorio-variabilidad/", { waitUntil: "load" });
const mx = page.locator(".w-compare").first();
ok("Matriz: 6 plataformas en la cabecera", (await mx.locator("thead th[data-col]").count()) === 6);
ok("Matriz: 11 dimensiones", (await mx.locator("tbody tr").count()) === 11);
await page.locator('.w-coltoggle input[data-col="2"]').first().uncheck();
const hiddenCells = await mx.locator('[data-col="2"]').evaluateAll(l => l.filter(e => e.hidden && getComputedStyle(e).display === "none").length);
ok("Matriz: ocultar Gemini oculta su cabecera y sus 11 celdas", hiddenCells === 12, String(hiddenCells));
await page.locator('.w-coltoggle input[data-col="2"]').first().check();
const btn = page.locator('button', { hasText: "Controles" }).first();
await btn.click();
const mxVis = await mx.locator("tbody tr:not([hidden])").count();
ok("Matriz: el filtro «Controles» deja 1 dimensión visible", mxVis === 1, String(mxVis));
await page.locator(".w-compare").first().screenshot({ path: SHOTS + "/matriz-plataformas.png" });

// 5e. Simuladores del módulo 3 (valores verificados de forma independiente en node y Python)
const m3 = async (slug, fn) => { await page.goto(BASE + "simuladores/" + slug + "/", { waitUntil: "load" }); const r = await page.evaluate(fn); await page.locator(".sim-mount").first().screenshot({ path: SHOTS + "/simulador-" + slug + ".png" }); return r; };
let r3 = await m3("indice-invertido", () => { const A = window.GeoInvIndex, o = { stop: true, stem: true }, ix = A.build(A.DOCS, o);
  return { and: A.search(ix, 5, "mantenimiento compresores", "and", o).hits, or: A.search(ix, 5, "mantenimiento compresores", "or", o).hits, rep: A.search(ix, 5, "reparación compresor", "and", o).hits, dom: !!document.querySelector(".sim") }; });
ok("Índice invertido: AND «mantenimiento compresores» = [D2]", JSON.stringify(r3.and) === "[1]", JSON.stringify(r3));
ok("Índice invertido: OR = D1, D2, D3, D5", JSON.stringify(r3.or) === "[0,1,2,4]", JSON.stringify(r3.or));
ok("Índice invertido: «reparación compresor» AND sin resultados (compresore ≠ compresor)", r3.rep.length === 0 && r3.dom);
r3 = await m3("recuperacion", () => { const H = window.GeoHybrid, f = x => Math.round(x * 1000) / 1000;
  const a = H.run(0, "rrf", 60, 0.5, 5), b = H.run(1, "linear", 60, 0.5, 5), c = H.run(3, "rrf", 60, 0.5, 5);
  return [f(a.ml.ndcg), f(a.md.ndcg), f(a.mf.ndcg), f(b.ml.ndcg), f(b.mf.ndcg), f(c.mf.ndcg)]; });
ok("Híbrida: nDCG@3 q1 léxica 0,479 · densa 0,947 · RRF 0,812", JSON.stringify(r3.slice(0, 3)) === "[0.479,0.947,0.812]", JSON.stringify(r3));
ok("Híbrida: q2 léxica 0 y lineal 0,947; q4 RRF 0,579", r3[3] === 0 && r3[4] === 0.947 && r3[5] === 0.579, JSON.stringify(r3));
r3 = await m3("chunking", () => { const C = window.GeoChunking, k = (s, n, c) => { const r = C.run(s, n, 0, c, 0); return r.found + "/" + r.total; };
  return [k("fixed", 50, true), k("fixed", 30, true), k("fixed", 20, true), k("sections", 30, true)]; });
ok("Chunking: con contexto, fijo 50 → 2/2, fijo 30 → 1/2, fijo 20 → 0/2, secciones → 2/2", JSON.stringify(r3) === '["2/2","1/2","0/2","2/2"]', JSON.stringify(r3));
r3 = await m3("consultas", () => { const Q = window.GeoQueryTx, x = on => { const r = Q.run(0, on); return [r.queries.length, r.union.length, r.covered]; };
  return [x({ original: 1 }), x({ original: 1, decompose: 1 }), x({ original: 1, decompose: 1, fanout: 1 })]; });
ok("Consultas: original 1/3/2, +descomposición 5/6/3, +fan-out 7/7/4", JSON.stringify(r3) === "[[1,3,2],[5,6,3],[7,7,4]]", JSON.stringify(r3));
r3 = await m3("reranking", () => { const R = window.GeoRerank, f = x => Math.round(x * 1000) / 1000;
  const a = R.run("q5", 6, 0, false, 3), b = R.run("q5", 6, 0.2, false, 3), c = R.run("q5", 6, 0.2, true, 3);
  return { a1: a.final[0].i, n1: f(a.ndcg1), n2: f(a.ndcg2), b1: b.final[0].i, ctx: c.ctx }; });
ok("Reranking: q5 sin frescura pone D9 primero (nDCG 1 → 0,728)", r3.a1 === 8 && r3.n1 === 1 && r3.n2 === 0.728, JSON.stringify(r3));
ok("Reranking: frescura 0,2 + diversidad → contexto D7, D1, D2", r3.b1 === 6 && JSON.stringify(r3.ctx) === "[6,0,1]", JSON.stringify(r3));
r3 = await m3("rag", () => { const R = window.GeoRAG, s = (q, b) => { const r = R.run(q, 5, false, b, true); return { ctx: r.ctx.map(c => c.i), used: r.used, conflict: r.conflict, a: r.answer[0].s }; };
  return [s("q5", 300), s("q4", 150), s("q4", 210)]; });
ok("RAG: q5 presupuesto 300 → D7, D9, D1 (227 tokens) y conflicto de precios", JSON.stringify(r3[0].ctx) === "[6,8,0]" && r3[0].used === 227 && r3[0].conflict, JSON.stringify(r3[0]));
ok("RAG: q4 con 150 tokens responde «información suficiente»; con 210 usa D3 + D5", r3[1].a.includes("información suficiente") && JSON.stringify(r3[2].ctx) === "[2,4]" && r3[2].used === 201, JSON.stringify(r3.slice(1)));

// 5f. Simuladores del módulo 5 (valores comprobados en node con las mismas funciones)
let r5 = await m3("robots", () => { const R = window.GeoRobots, p = R.parse("User-agent: *\nDisallow: /tienda/\nAllow: /tienda/fichas/\nDisallow: /*.pdf$\n\nUser-agent: OAI-SearchBot\nDisallow: /tienda/carrito/");
  const d = (a, u) => R.decide(p, a, u).allowed;
  return [d("Claude-SearchBot", "/tienda/fichas/valvula.pdf"), d("Claude-SearchBot", "/tienda/ofertas"), d("OAI-SearchBot", "/tienda/ofertas"), d("OAI-SearchBot", "/tienda/carrito/x"), d("Claude-SearchBot", "/docs/manual.pdf")]; });
ok("Robots: regla más larga, grupo propio que sustituye al general y comodín $", JSON.stringify(r5) === "[true,false,true,false,false]", JSON.stringify(r5));
r5 = await m3("renderizado", () => { const G = window.GeoRender;
  const a = G.analyze('<html><head><meta name="robots" content="noindex"></head><body><div id="app"></div></body></html>');
  const b = G.analyze('<html><head><meta name="robots" content="index"></head><body><h1>Válvula DN50</h1><p>Presión nominal PN40.</p><a href="/fichas/">Fichas</a><span onclick="go()">Más</span></body></html>');
  const c = G.compare(a, b); return { aw: a.words, bw: b.words, links: c.linksB, n: c.issues.length, fake: b.fakeLinks, dom: !!document.querySelector(".sim") }; });
ok("Renderizado: detecta texto, enlace, meta robots y enlace falso que solo existen tras JS", r5.aw === 0 && r5.links.join() === "/fichas/" && r5.fake === 1 && r5.n >= 4 && r5.dom, JSON.stringify(r5));
r5 = await m3("logs", () => { const G = window.GeoLogs;
  const log = '198.51.100.5 - - [14/Dec/2026:10:08:00 +0100] "GET /x HTTP/1.1" 403 512 "-" "Mozilla/5.0 (compatible; OAI-SearchBot/1.0)"\n203.0.113.200 - - [14/Dec/2026:10:25:00 +0100] "GET /y HTTP/1.1" 200 1 "-" "Mozilla/5.0 (compatible; GPTBot/1.0)"\nbasura';
  const r = G.analyze(log, "OAI-SearchBot 198.51.100.0/27\nGPTBot 198.51.100.32/27");
  return [r.total, r.bad, r.agents[0].token, r.agents[0].ok, r.agents[0].codes["4xx"], r.agents[1].spoof.join(), G.inCidr("198.51.100.115", "198.51.100.112/28"), G.inCidr("198.51.100.100", "198.51.100.112/28")]; });
ok("Logs: 2 líneas válidas, 1 errónea, OAI-SearchBot verificado con 403 y GPTBot suplantado", JSON.stringify(r5) === '[2,1,"OAI-SearchBot",1,1,"203.0.113.200",true,false]', JSON.stringify(r5));
r5 = await m3("checklist", () => { const G = window.GeoChecklist, rep = G.report(G.ITEMS, { A1: true, R1: true });
  return [G.ITEMS.length, rep.includes("Marcados: 2 de 28"), rep.includes("- [x] **A1**"), rep.includes("- [ ] **A2**")]; });
ok("Checklist: 28 puntos e informe con marcas sin guardar estado", JSON.stringify(r5) === "[28,true,true,true]", JSON.stringify(r5));

// 5g. Simuladores del módulo 6 (valores comprobados en node con las mismas funciones)
let r6 = await m3("desambiguacion", () => { const E = window.GeoEL, f = r => [r.chosen, Math.round(r.confidence * 1000) / 1000];
  return [E.link(E.PRESETS[0]).map(f), E.link(E.PRESETS[3]).map(f), E.link("Atlas, fabricante de válvulas, presenta su nuevo catálogo.").map(f), E.link(E.PRESETS[0], { prior: 1, ctx: 0, coh: 0 })[0].chosen, !!document.querySelector(".sim")]; });
ok("Desambiguación: Atlas empresa 0,683 con Sabadell; NIL 0,15 sin contexto; 0,35 con «fabricante de válvulas»; solo popularidad → cordillera", JSON.stringify(r6) === '[[["atlas-valvulas",0.683],["sabadell-ciudad",0.728]],[[null,0.15]],[["atlas-valvulas",0.35]],"atlas-cordillera",true]', JSON.stringify(r6));
r6 = await m3("knowledge-graph", () => { const K = window.GeoKG, p = K.parse("A | tipo | Organization\nA | fabrica | B\nB | tipo | Product\nB | cumple | C\nB | material | \"inox\"\nA | fabrica | B\n\"X\" | p | Y\nmal | línea");
  const m = K.model(p.triples); return [p.triples.length, p.errors.length, m.nodes.length, m.edges.length, m.literals, m.untyped.join(), K.query(p.triples, "A", "fabrica", "?").map(t => t.o).join(), K.toNTriples([p.triples[1]]), !!document.querySelector(".graph-svg")]; });
ok("Knowledge Graph: tripletas, errores (duplicado, sujeto literal, partes), consulta por patrón y N-Triples", JSON.stringify(r6) === '[5,3,3,2,1,"C","B","<https://empresa.example/id/a> <https://empresa.example/vocab/fabrica> <https://empresa.example/id/b> .",true]', JSON.stringify(r6));
r6 = await m3("entidades", () => { const G = window.GeoEntities, m = G.parse("Org | Organization | fabrica: P1; fabrica: P2; ofrece: S\nP1 | Product |\nP2 | Product | cumple: ATEX\nS | Service | cubre: P1\nISO | Concept |\nX | Raro |"), p = G.plan(m);
  return [m.nodes.length, m.edges.length, m.errors.length, m.undeclared.join(), p.hubs.join(), p.orphans.join(), p.linkCount, p.rows[1].url]; });
ok("Entidades: centros, entidad suelta, destino no declarado, enlaces y URL por tipo", JSON.stringify(r6) === '[5,4,1,"ATEX","Org","ISO",8,"/productos/p1/"]', JSON.stringify(r6));

// 5h. Simuladores del módulo 7 (valores comprobados en node con las mismas funciones)
let r7 = await m3("jsonld-grafo", () => { const J = window.GeoJSONLD, V = window.GeoJSONLDGraph.view;
  return [V(J.PRESETS.conectado.text), V(J.PRESETS.descosido.text).dangling.length, V(J.PRESETS.sintaxis.text).error.line, !!document.querySelector(".sim .graph-svg")]; });
ok("Grafo JSON-LD: 6 nodos y 8 enlaces, referencias rotas detectadas y error de sintaxis con línea", JSON.stringify(r7) === '[{"nodes":6,"edges":8,"dangling":["https://valvulas.example/productos/vb50/#producto"],"roots":5},2,6,true]', JSON.stringify(r7));
r7 = await m3("jsonld-validador", () => { const J = window.GeoJSONLD, v = window.GeoJSONLDValidator.validate, s = v(J.PRESETS.sintaxis.text);
  return [v(J.PRESETS.producto.text).counts, s.ok, s.syntax.line, s.syntax.col, !!document.querySelector(".sim")]; });
ok("Validador JSON-LD: producto con 3 problemas de Google y coma final en línea 6, columna 1", JSON.stringify(r7) === '[{"error":0,"warn":2,"info":1,"google":3},false,6,1,true]', JSON.stringify(r7));
r7 = await m3("jsonld", () => { const J = window.GeoJSONLD, G = window.GeoJSONLDGen;
  const all = Object.keys(G.KINDS).map(k => J.check(G.build(k, G.defaults(k))).items.length);
  const sinDir = J.check(G.build("local", Object.assign(G.defaults("local"), { street: "", postalCode: "", city: "" }))).items.map(i => i.level);
  const pre = document.querySelector(".sim pre.mono"); return [all, sinDir, !!pre && pre.textContent.includes("@graph")]; });
ok("Generador JSON-LD: 5 plantillas sin avisos, negocio local sin dirección con aviso de Google y bloque generado al cargar", JSON.stringify(r7) === '[[0,0,0,0,0],["google"],true]', JSON.stringify(r7));

// 5i. Simuladores del módulo 8 (valores comprobados en node con las mismas funciones)
let r8 = await m3("universo", () => { const U = window.GeoPromptUniverse, r = U.expand(U.PRESETS.industrial);
  const t = U.expand({ topics: "A | a\nB | b", templates: "descubrimiento | conocimiento | qué es {tema}\ndescubrimiento | conocimiento | Qué es {tema}?\nlocal | decisión | {tema} en {lugar}\nmal", places: "", roles: "", competitors: "", brand: "" });
  return [r.prompts.length, r.prompts.filter(x => x.branded).length, Object.keys(U.pivot(r.prompts).rows).length, t.prompts.length, t.duplicates, t.errors.length, U.toCSV(r.prompts).split("\n")[0], document.querySelectorAll(".sim .stat-row li").length]; });
ok("Universo de prompts: 65 prompts (15 con marca) en 5 temas, duplicados normalizados, plantilla inválida y CSV", JSON.stringify(r8) === '[65,15,5,2,2,1,"tema;intencion;etapa;con_marca;prompt",4]', JSON.stringify(r8));
r8 = await m3("priorizacion", () => { const P = window.GeoPriority, a = P.rank("prompts", P.MODES.prompts.example), b = P.rank("acciones", P.MODES.acciones.example);
  return [a.rows.map(x => x.score).join(), a.rows[0].tier, b.rows[0].name, b.rows[b.rows.length - 1].score, P.rank("prompts", "a | 6 | 1 | 1").errors.length, !!document.querySelector(".sim .prio-svg")]; });
ok("Priorización: puntuaciones y niveles de prompts y acciones, validación de rangos y gráfico", JSON.stringify(r8) === '["8,7.5,5.33,5,3,1.5","Alta","Desbloquear OAI-SearchBot en el WAF",0.2,1,true]', JSON.stringify(r8));

// 5j. Simulador del módulo 9 (valores comprobados en node con las mismas funciones)
let r9 = await m3("fragmentos", () => { const P = window.GeoPassages, e = P.EXAMPLES.industrial, r = P.compare(e.before, e.after, e.query);
  const c = P.EXAMPLES.saas, s = P.compare(c.before, c.after, c.query);
  return [r.before.best.toFixed(2), r.after.best.toFixed(2), r.before.answerFirst, r.after.answerFirst, r.before.promo, r.after.promo, r.after.attributed, r.before.sections[1].dangling[0], s.after.best.toFixed(2), P.split("uno\n\ndos").length, document.querySelectorAll(".sim .fr-table").length]; });
ok("Fragmentos: BM25, respuesta al principio, lenguaje promocional, dependencia del contexto y tablas", JSON.stringify(r9) === '["0.74","1.98",0,4,7,0,3,"esta","3.91",2,2]', JSON.stringify(r9));

// 5k. Simulador del módulo 10 (valores comprobados en node con las mismas funciones)
let r10 = await m3("offpage", () => { const O = window.GeoOffpage, r = O.plan(O.EXAMPLE);
  return [r.rows.map(x => x.score).join(), r.rows[0].source, r.rows.filter(x => x.tier === "Alta").length, O.parse("x | rara | si | 1 | 1 | 3\ny | medio | quizas | 1 | 1 | 3\nz | medio | no | 1 | 1 | 9").errors.length, O.toMarkdown(r, "Cliente").split("\n")[0], document.querySelectorAll(".sim .op-table tbody tr").length]; });
ok("Plan off-page: puntuaciones, orden, prioridades, validación, Markdown y tabla", JSON.stringify(r10) === '["40,30,24,24,16,12.5,10,6,4.5,2","directorio-industrial.example",4,3,"# Plan off-page GEO: Cliente",10]', JSON.stringify(r10));

// 5l. Simuladores del módulo 15 (valores comprobados en node y en los fragmentos de código de las lecciones)
let r15a = await m3("metricas", () => { const M = window.GeoMetricas, r = M.compute(M.EXAMPLE, { aliases: "Ejemplo", domain: "ejemplo.example", recPrompts: "P1, P2", threshold: 0.5 });
  return [r.n, r.mention.x, r.citation.x, r.recommendation.x + "/" + r.recommendation.n, r.coverage.x, (r.mention.lo * 100).toFixed(1), M.parse("a | b | c").errors.length, document.querySelectorAll(".sim .bar-row").length]; });
ok("Métricas GEO: tasas, recomendación sobre prompts comerciales, cobertura, Wilson y validación", JSON.stringify(r15a) === '[18,10,7,"4/12",2,"33.7",1,3]', JSON.stringify(r15a));
let r15b = await m3("share-of-voice", () => { const S = window.GeoShareOfVoice, rows = S.parse(S.EXAMPLE), all = S.brandsOf(rows), a = S.compute(rows, all, ""), b = S.compute(rows, all.filter(x => x !== "Omega"), "");
  const box = document.querySelector('.sim-mount[data-sim="share-of-voice"] input[data-b="Omega"]'); box.click();
  return [all.join(), a.brands.map(x => (x.sov * 100).toFixed(1)).join(), b.brands.map(x => (x.sov * 100).toFixed(1)).join(), S.compute(rows, all, "perplexity").responses, document.querySelectorAll('.sim-mount[data-sim="share-of-voice"] tbody tr').length]; });
ok("Share of Voice: cuotas, dependencia del conjunto competitivo y filtro por plataforma", JSON.stringify(r15b) === '["Delta,Ejemplo,Norte,Omega","33.3,33.3,25.0,8.3","36.4,36.4,27.3",6,3]', JSON.stringify(r15b));
let r15c = await m3("laboratorio", () => { const L = window.GeoLaboratorio, m = document.querySelector('.sim-mount[data-sim="laboratorio"]');
  ["yes", "yes", "no", "yes"].forEach(k => m.querySelector("#lab-0-" + k).click());
  const c = L.compare(42, 120, 54, 120), w = L.wilson(14, 20);
  return [(w[0] * 100).toFixed(1), (w[1] * 100).toFixed(1), L.sampleSize(0.1), L.sampleSize(0.05), c.p.toFixed(3), c.significant, m.querySelector("#lab-0-log strong").textContent]; });
ok("Laboratorio: Wilson, tamaño de muestra, prueba de dos proporciones y registro manual", JSON.stringify(r15c) === '["48.1","85.5",97,385,"0.114",false,"3/4"]', JSON.stringify(r15c));
let r15d = await m3("referentes", () => { const R = window.GeoReferentes, v = R.EXAMPLE.split("\n");
  return [R.test(R.DEFAULT_RE, v).matches, R.test(R.NAIVE_RE, v).matches, R.test("(?=a)b", v).warnings.length, R.test("chatgpt.com", v).warnings.length, !!R.test("(", v).error, document.querySelectorAll('.sim-mount[data-sim="referentes"] td.ok').length]; });
ok("Regex de referentes: estricta frente a ingenua, avisos RE2 y puntos sin escapar, errores", JSON.stringify(r15d) === '[6,10,1,1,true,6]', JSON.stringify(r15d));
let r15e = await m3("dashboard", () => { const D = window.GeoDashboard, m = document.querySelector('.sim-mount[data-sim="dashboard"]');
  const sel = m.querySelector("select"); sel.value = "AI Mode"; sel.dispatchEvent(new Event("change"));
  return [typeof window.Chart, D.lastChange("ChatGPT").p.toFixed(3), D.sov("Perplexity")[0].brand, m.querySelectorAll("canvas").length, m.querySelector("#db-0-c3").parentNode.hidden, !!window.Chart.getChart(m.querySelector("#db-0-c1"))]; });
ok("Cuadro de mando: Chart.js cargado, prueba de dos proporciones, SOV y bloque de GA4 oculto para AI Mode", JSON.stringify(r15e) === '["function","0.114","Ejemplo",3,true,true]', JSON.stringify(r15e));

// 5m. Simulador del módulo 14
let r14 = await m3("competidores", () => { const C = window.GeoCompetidores, m = C.matrix(C.parseMatrix(C.EXAMPLE_M).rows, C.DEFAULT_W, "Ejemplo"), o = C.opportunities(C.parseOpp(C.EXAMPLE_O).rows);
  return [m.ranking.map(r => r.brand + ":" + r.index.toFixed(2)).join(), m.gaps.map(g => g.gap).join(), o.map(x => x.score + x.tag).join(), C.parseMatrix("A | 1 | 2").errors.length, document.querySelectorAll('.sim-mount[data-sim="competidores"] tbody tr').length]; });
ok("Matriz competitiva: índice ponderado, distancias, oportunidades y lectura", JSON.stringify(r14) === '["Delta:53.00,Norte:35.25,Ejemplo:30.55","-15,-25,-15,-30,-34,-33","9Atacar,4.5Atacar,2.1Vigilar,0Defender",1,10]', JSON.stringify(r14));

let r17 = await m3("experimentos", () => { const E = window.GeoExperimentos, p = E.plan({ base: 20, mde: 10, alpha: 0.05, power: 0.8, comparisons: 1, capacity: 300, baseWeeks: 2 }), d = E.did([30, 150], [54, 150], [33, 150], [42, 150]);
  const mount = document.querySelector('.sim-mount[data-sim="experimentos"]'), inp = mount.querySelector('input[id$="-cmp"]'); inp.value = "2"; inp.dispatchEvent(new Event("input", { bubbles: true }));
  const t = mount.querySelector('[id$="-plan"]').textContent, md = E.toMarkdown({ hypothesis: "H", change: "C", metric: "Tasa de citación", base: 20, mde: 10, alpha: 0.05, power: 0.8, comparisons: 2, capacity: 250, baseWeeks: 2 }, E.plan({ base: 20, mde: 10, alpha: 0.05, power: 0.8, comparisons: 2, capacity: 250, baseWeeks: 2 }));
  return [p.n, p.weeks, p.totalWeeks, E.nPerGroup(0.15, 0.2, 0.05, 0.8), Math.round(d.effect * 1000) / 10, Math.round(d.lo * 1000) / 10, Math.round(d.hi * 1000) / 10, d.conclusive, t.indexOf("356") >= 0, md.indexOf("356") > 0 && md.indexOf("3 semanas") > 0, !!E.plan({ base: 95, mde: 10, alpha: 0.05, power: 0.8, comparisons: 1, capacity: 300, baseWeeks: 0 }).error]; });
ok("Diseñador de experimentos: muestra, semanas, Bonferroni, ficha y diferencia en diferencias", JSON.stringify(r17) === '[294,2,4,906,10,-4,24,false,true,true,true]', JSON.stringify(r17));
let r16 = await m3("extractor", () => { const X = window.GeoExtractor, r = X.process(X.EXAMPLE_DICT, X.EXAMPLE_RESP);
  return [r.records.map(x => x.brands.join("+") + ">" + (x.recommended || "-")).join(), r.records.map(x => x.sources.map(s => s.type[0]).join("")).join(), r.records.map(x => x.review.length).join(""), X.parseDict("sin formato").errors.length, document.querySelectorAll('.sim-mount[data-sim="extractor"] tbody tr').length, X.toRows(r.records).split("\n")[0]]; });
ok("Extractor de menciones: alias, orden, recomendación, tipos de fuente, revisión y filas", JSON.stringify(r16) === '["Delta+Ejemplo>Delta,Ejemplo+Norte>Ejemplo,Ejemplo>-,Delta+Norte>Delta","ct,pt,,c","0011",1,4,"P1 | chatgpt | Delta, Ejemplo | valvulas-delta.example, revista-industria.example | Delta"]', JSON.stringify(r16));
let r18 = await m3("hallazgos", () => { const H = window.GeoHallazgos, r = H.ranked(H.EXAMPLE), mount = document.querySelector('.sim-mount[data-sim="hallazgos"]');
  const pr = r.map(h => h.prioridad).join(","), w = H.warnings({ tipo: "Hipótesis", problema: "x", evidencia: "", validacion: "", impacto: 2, confianza: 3, esfuerzo: 1 }).length;
  const csv = H.toCSV(H.EXAMPLE).split("\n")[0].includes(";"), rows0 = mount.querySelectorAll("tbody tr").length;
  mount.querySelector('input[id$="-problema"]').value = "Prueba"; mount.querySelector('button[id$="-add"]').click();
  const rows1 = mount.querySelectorAll("tbody tr").length; mount.querySelector('button[id$="-clear"]').click();
  return [pr, w, csv, rows0, rows1, mount.querySelectorAll("tbody tr").length]; });
ok("Registro de hallazgos: prioridades, avisos, CSV y alta/vaciado", JSON.stringify(r18) === '["9,6,3,2,2,1",2,true,6,7,0]', JSON.stringify(r18));

let r19 = await m3("estimacion", () => { const E = window.GeoEstimacion, a = E.estimate(E.DEFAULTS), mount = document.querySelector('.sim-mount[data-sim="estimacion"]');
  const before = mount.querySelector(".stat-row").textContent.includes("85,4 h"); const inp = mount.querySelector('input[id$="-plataformas"]'); inp.value = "6"; inp.dispatchEvent(new Event("input", { bubbles: true }));
  const after = mount.querySelector(".stat-row").textContent; const b = mount.querySelector('input[id$="-b-tec"]'); b.value = "x"; b.dispatchEvent(new Event("input", { bubbles: true }));
  const warn = !!mount.querySelector(".callout-advertencia"); mount.querySelector('button[id$="-reset"]').click();
  return [a.subtotal, a.total, a.cost, a.executions, a.margin, before, after.includes("97,9 h"), warn, mount.querySelector(".stat-row").textContent.includes("85,4 h")]; });
ok("Calculadora de horas: estimación, cambio de plataformas, validación y restablecer", JSON.stringify(r19) === '[74.3,85.4,5978,540,7.3,true,true,true,true]', JSON.stringify(r19));

let r20 = await m3("rubrica", () => { const R = window.GeoRubrica, mount = document.querySelector('.sim-mount[data-sim="rubrica"]'); const ex = {}; for (const k in R.EXAMPLE) ex[k] = String(R.EXAMPLE[k]);
  const s = R.score(ex), empty = mount.querySelector('div[id$="-out"]').textContent.includes("Puntúa"); mount.querySelector('button[id$="-ex"]').click();
  const shown = mount.querySelector(".stat-row").textContent.includes("75/100"); const sel = mount.querySelector('select[id$="-pres"]'); sel.value = "0"; sel.dispatchEvent(new Event("change", { bubbles: true }));
  const warn = !!mount.querySelector(".callout-advertencia"), after = mount.querySelector(".stat-row").textContent.includes("68,3/100"); mount.querySelector('button[id$="-clear"]').click();
  return [s.score, s.band, s.weak.length, R.CRITERIA.reduce((a, c) => a + c.w, 0), empty, shown, warn, after, mount.querySelector('div[id$="-out"]').textContent.includes("Puntúa")]; });
ok("Rúbrica del proyecto final: puntuación, banda, aviso de nivel 0 y vaciado", JSON.stringify(r20) === '[75,"Notable",1,100,true,true,true,true,true]', JSON.stringify(r20));

// 6. Sin almacenamiento ni cookies
const writes = await page.evaluate(() => window.__storageWrites);
const ls = await page.evaluate(() => localStorage.length + sessionStorage.length);
const cookies = await ctx.cookies();
ok("Sin escrituras en localStorage/sessionStorage/cookies", writes.length === 0 && ls === 0 && cookies.length === 0, JSON.stringify(writes));

// 7. Glosario y biblioteca: filtros
await page.goto(BASE + "glosario/", { waitUntil: "load" });
await page.fill("#gl-filter", "idf");
const vis = await page.$$eval(".gl-entry", es => es.filter(e => !e.hidden).length);
ok("Glosario: filtro reduce resultados", vis > 0 && vis < 18, `visibles=${vis}`);
await page.goto(BASE + "biblioteca/", { waitUntil: "load" });
await page.selectOption('select[data-facet="evidence"]', "A");
const visA = await page.$$eval(".lib-item", es => es.filter(e => !e.hidden).map(e => e.dataset.evidence));
ok("Biblioteca: filtro por evidencia A", visA.length > 0 && visA.every(x => x === "A"), `n=${visA.length}`);

// 8. Móvil
const m = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
const mp = await m.newPage();
await mp.goto(BASE + LESSON, { waitUntil: "load" });
const sw = await mp.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1);
ok("Móvil: sin desbordamiento horizontal en la lección", sw);
await mp.screenshot({ path: SHOTS + "/movil-leccion.png" });
await mp.click(".nav-toggle");
await mp.waitForTimeout(300);
ok("Móvil: el botón abre el menú", await mp.evaluate(() => document.body.classList.contains("nav-open")));
await mp.screenshot({ path: SHOTS + "/movil-menu.png" });
await mp.goto(BASE, { waitUntil: "load" });
ok("Móvil: inicio sin desbordamiento", await mp.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1));
await mp.screenshot({ path: SHOTS + "/movil-inicio.png", fullPage: true });
await m.close();
}

ok("Sin peticiones a dominios externos", external.length === 0, external.slice(0, 5).join(", "));
ok("Sin errores ni avisos de consola (incluye CSP)", consoleErrors.length === 0, consoleErrors.slice(0, 5).join(" || "));

await browser.close();
console.log(results.join("\n"));
console.log(`\n${results.length - failed} de ${results.length} comprobaciones superadas.`);
process.exit(failed ? 1 : 0);
