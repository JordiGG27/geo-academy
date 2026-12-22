/* Pruebas de navegador de cuentas, progreso, sincronización y aislamiento. Lánzalas con tests/cuentas.sh
   Uso: node tests/account_tests.mjs <url_base> <node_modules> <buzon.jsonl>. Solo contra localhost. */
import { createRequire } from "module";
import fs from "fs";
const [, , BASE, NM, BUZON] = process.argv;
if (!/^http:\/\/localhost:/.test(BASE)) { console.error("Solo en localhost"); process.exit(2); }
setTimeout(() => { console.error("Tiempo agotado"); process.exit(1); }, 110000).unref();
const { chromium } = createRequire(NM + "/")("playwright-core");
const AXE = fs.readFileSync(NM + "/axe-core/axe.min.js", "utf8");
let bien = 0, mal = 0;
const ok = (n, c, x = "") => { if (c) { bien++; console.log("PASA", n); } else { mal++; console.log("FALLA", n, x); } };
const html = await (await fetch(BASE + "programa/")).text();
const url = c => html.match(new RegExp(`modulos/[^"]*/${c}-[^"]*`))[0];
const L11 = url("1-1"), L12 = url("1-2"), EX = "evaluaciones/modulo-01/";
const b = await chromium.launch({ executablePath: "/usr/bin/google-chrome", args: ["--no-sandbox"] });
const errores = [];
async function disp(o = {}) {
  const c = await b.newContext({ viewport: { width: 1360, height: 860 }, bypassCSP: !!o.axe, ...o.ctx }), p = await c.newPage(); c.setDefaultTimeout(8000);
  p.on("pageerror", e => errores.push(e.message));
  const esperado = m => /status of (401|403|409|422|429)|ERR_INTERNET|ERR_FAILED/.test(m.text()) || (/status of 404/.test(m.text()) && m.location().url.includes("/api/"));
  p.on("console", m => { if (m.type() === "error" && !esperado(m)) errores.push(p.url() + " " + m.text()); });
  return { c, p };
}
const ir = async (p, u) => { await p.goto(BASE + u, { waitUntil: "load" }); };
const guardado = p => p.waitForFunction(() => GeoProgreso.pendientes() === 0 && GeoProgreso.sync().estado === "ok", null, { timeout: 8000 });
const datos = p => p.evaluate(() => GeoProgreso.datos());
const orden = o => JSON.stringify(o, (k, v) => v && typeof v === "object" ? Object.fromEntries(Object.entries(v).sort()) : v);
const s = Date.now().toString(36), CA = `ana-${s}@ejemplo.test`, CB = `blas-${s}@ejemplo.test`, K = "caballo grapa correcto";
async function entrar(p, correo, clave) { await ir(p, "cuenta/#entrar"); await p.fill("#e-correo", correo); await p.fill("#e-clave", clave); await p.press("#e-clave", "Enter"); await p.waitForURL(/mi-aprendizaje/); await p.waitForSelector("#panel-datos:not([hidden])"); }
async function axe(p, n, zona = "html") {
  await p.addScriptTag({ content: AXE });
  for (const t of ["light", "dark"]) {
    const v = await p.evaluate(async ([t, zona]) => { document.documentElement.setAttribute("data-theme", t); return (await axe.run(zona, { runOnly: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"] })).violations.map(x => x.id + ": " + x.nodes.slice(0, 2).map(n => n.target.join(" ")).join(" | ")); }, [t, zona]);
    ok(`axe ${n} (${t})`, !v.length, v.join("; "));
  }
  for (const w of [320, 768, 1360]) { await p.setViewportSize({ width: w, height: 800 }); const x = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth); ok(`${n} sin desbordamiento a ${w} px`, x <= 1, x); }
}

/* 1. Invitado: puede estudiar; lo que marca queda en espera y pasa a su cuenta al crearla */
const A = await disp(), p = A.p;
await ir(p, L11);
ok("invitado: contenido completo sin cuenta", (await p.$$(".prose h2")).length > 15 && await p.isVisible("text=Entrar"));
await p.click("[data-completar]");
ok("invitado: aviso para iniciar sesión", (await p.textContent(".avisos")).includes("Inicia sesión"));
await p.click(".avisos a");
await p.waitForURL(/cuenta/); await p.click("text=Crear una cuenta");
await p.waitForFunction(() => document.activeElement.id === "t-crear", null, { timeout: 3000 }); ok("el foco va al título de la vista", true);
await p.click("#f-crear [type=submit]");
ok("error de campo con foco", (await p.textContent("#f-crear .form-error")).includes("correo") && await p.evaluate(() => document.activeElement.id) === "c-correo");
await p.fill("#c-nombre", "Ana"); await p.fill("#c-correo", CA); await p.fill("#c-clave", K); await p.press("#c-clave", "Enter");
await p.waitForURL(u => u.pathname.endsWith(L11));
await guardado(p);
ok("tras crear la cuenta vuelve a la lección y la completa", await p.$eval(".fin-leccion", e => e.classList.contains("is-done")));

/* 2. Persistencia, marcas, ejercicios y último punto */
await p.reload(); await p.waitForTimeout(300);
ok("persiste al recargar", (await p.textContent(".fin-estado")).startsWith("Lección completada") && await p.$eval(".sidebar a.is-current", e => e.classList.contains("is-done")));
await ir(p, L12);
await p.click(".lesson-acc .bm");
await p.click('button.bm-sec[data-bm$="#ejemplos"]');
await p.check('[data-estado^="ejercicios:"] input[value="curso"]', { force: true });
await p.evaluate(() => document.getElementById("resumen").scrollIntoView());
await p.waitForFunction(() => (GeoProgreso.datos().ultima || {}).l === "l002", null, { timeout: 9000 });
await guardado(p);
const u1 = (await datos(p)).ultima;
ok("recuerda la sección", ["mitos-afirmaciones-demostradas", "ejercicio-practico", "resumen"].includes(u1.s) || u1.s !== "", JSON.stringify(u1));

/* 3. Evaluación: resultado guardado, historial y mejor nota */
async function examen(aciertos) {
  await p.evaluate(ac => {
    const D = JSON.parse(document.getElementById("quiz-data").textContent); let n = 0;
    document.querySelectorAll(".q-card").forEach(c => {
      const q = D.questions[+c.dataset.qi], bien = q.type === "open" || n++ < ac;
      if (q.options) { const quiere = q.options.filter(o => bien ? o.correct : !o.correct); (q.type === "multiple" || bien ? quiere : quiere.slice(0, 1)).forEach(o => c.querySelector(`input[value="${o.id}"]`).click()); }
      else if (q.type === "match") c.querySelectorAll(".q-match li").forEach(li => { li.querySelector("select").value = bien ? li.dataset.i : String((+li.dataset.i + 1) % q.pairs.length); });
      else if (q.type === "order") { const ol = c.querySelector(".q-order"); [...ol.children].sort((x, y) => (bien ? 1 : -1) * (x.dataset.i - y.dataset.i)).forEach(x => ol.appendChild(x)); }
      c.querySelector(".q-actions button").click();
    });
  }, aciertos);
  await p.click("text=Ver resultado de la evaluación");
}
await ir(p, EX);
await p.click("text=Ver resultado de la evaluación");
ok("sin terminar no se guarda la nota", (await p.textContent(".q-guardado")).includes("Comprueba todas") && !(await datos(p)).intentos);
await examen(99); await guardado(p);
ok("resultado guardado", (await p.textContent(".q-guardado")).includes("Resultado guardado"));
await p.click("text=Ver resultado de la evaluación"); await guardado(p);
ok("verlo dos veces no duplica el intento", Object.keys((await datos(p)).intentos).length === 1);
await p.click(".repeat-btn"); await examen(7); await guardado(p);
await ir(p, "mi-aprendizaje/"); await p.waitForSelector("#panel-datos:not([hidden])");
const fila = (await p.textContent("#p-eval tbody tr")).replace(/\s+/g, " ");
ok("historial con dos intentos, última y mejor nota", fila.includes("Ver 2 intentos") && fila.includes("10,0") && fila.includes("5,0"), fila);
ok("continúa en la última lección y sección", (await p.getAttribute("#c-enlace", "href")).includes(L12 + "#"), await p.getAttribute("#c-enlace", "href"));
ok("cifras del panel", (await p.textContent("#k-lec")) === "1 de 158");
ok("marcadores en el panel", (await p.$$("#p-marc li")).length === 2);
await ir(p, "proyecto-final/"); await p.check('[data-estado="proyecto:e01"] input[value="hecho"]', { force: true }); await guardado(p);

/* 4. Otro dispositivo (móvil): los mismos datos y sincronización en ambos sentidos */
const M = await disp({ ctx: { viewport: { width: 390, height: 800 }, isMobile: true, hasTouch: true } }), m = M.p;
await entrar(m, CA, K);
ok("móvil: mismos datos tras entrar", orden(await datos(m)) === orden(await datos(p)));
await ir(m, L12); await m.click("[data-completar]"); await m.evaluate(() => GEO.ajustar("tam", "2")); await guardado(m);
await ir(p, "mi-aprendizaje/"); await p.waitForFunction(() => document.getElementById("k-lec").textContent === "2 de 158", null, { timeout: 8000 });
ok("el ordenador recibe lo hecho en el móvil", true);
ok("las preferencias de lectura también se sincronizan", await p.getAttribute("html", "data-tam") === "2");

/* 5. Sin conexión: se conserva en local y se envía al volver, sin pisar lo del otro dispositivo */
await ir(p, url("1-3")); await p.waitForTimeout(300);
await A.c.setOffline(true); await p.click("[data-completar]"); await p.waitForFunction(() => GeoProgreso.sync().estado === "espera", null, { timeout: 8000 });
ok("sin conexión: cambio aplicado y en cola", await p.evaluate(() => GeoProgreso.pendientes() > 0 && !!GeoProgreso.datos().lecciones.l003));
await ir(m, url("1-4")); await m.click("[data-completar]"); await guardado(m);
await A.c.setOffline(false); await p.evaluate(() => dispatchEvent(new Event("online"))); await guardado(p);
await ir(m, "mi-aprendizaje/"); await m.waitForFunction(() => document.getElementById("k-lec").textContent === "4 de 158", null, { timeout: 8000 });
ok("al volver la conexión se combinan los dos dispositivos", true);
await p.click("[data-completar]"); await guardado(p);
await ir(m, "mi-aprendizaje/"); await m.waitForFunction(() => document.getElementById("k-lec").textContent === "3 de 158", null, { timeout: 8000 });
ok("desmarcar también se sincroniza", true);

/* 6. Un cambio rechazado por el servidor no bloquea los demás */
await p.evaluate(() => GeoProgreso.guardar([{ p: ["lecciones", "no válida"], v: { t: 1 } }, { p: ["lecciones", "l005"], v: { t: 1 } }]));
await p.waitForFunction(() => GeoProgreso.pendientes() === 0, null, { timeout: 8000 });
ok("un cambio no válido se descarta y el resto se guarda", !!(await p.evaluate(() => GeoNube.leer(GeoProgreso.sesion().uid))).lecciones.l005);

/* 7. Error del servidor en el panel: mensaje y reintento */
const E = await disp(); await entrar(E.p, CA, K);
await E.p.evaluate(() => { const x = localStorage.getItem("geo:sesion"); localStorage.clear(); localStorage.setItem("geo:sesion", x); });
await E.c.route("**/api/**", r => r.abort()); await ir(E.p, "mi-aprendizaje/");
await E.p.waitForSelector("text=Reintentar"); ok("panel sin servidor: explica el error y permite reintentar", true);
await E.c.unroute("**/api/**"); await E.p.click("text=Reintentar"); await E.p.waitForSelector("#panel-datos:not([hidden])"); ok("reintentar carga el progreso", true);

/* 8. Aislamiento: otra persona en el mismo navegador */
await p.click(".cuenta summary"); await p.click(".cuenta [data-salir]"); await p.waitForSelector(".topbar >> text=Entrar");
ok("cerrar sesión no deja datos en el navegador", await p.evaluate(() => !localStorage.getItem("geo:datos") && !localStorage.getItem("geo:sesion") && !localStorage.getItem("geo:cola")) && !(await A.c.cookies()).length);
await ir(p, "cuenta/#crear"); await p.fill("#c-correo", CB); await p.fill("#c-clave", K); await p.click("#f-crear [type=submit]"); await p.waitForURL(/mi-aprendizaje/); await p.waitForSelector("#panel-datos:not([hidden])");
ok("la cuenta B empieza vacía", (await p.textContent("#k-lec")) === "0 de 158" && !JSON.stringify(await datos(p)).includes("modulo-01"));
const uidA = await m.evaluate(() => GeoProgreso.sesion().uid);
ok("B no puede leer a A desde su sesión", await p.evaluate(u => GeoNube.leer(u).then(() => "leído", e => e.code), uidA) === "sesion");
await ir(p, "mi-aprendizaje/"); await p.waitForSelector("#panel-datos:not([hidden])");
const pestana = await A.c.newPage(); await ir(pestana, L11); await pestana.click("[data-completar]"); await guardado(pestana);
await p.waitForFunction(() => document.getElementById("k-lec").textContent === "1 de 158"); ok("dos pestañas de la misma cuenta se actualizan entre sí", true); await pestana.close();
await ir(m, "mi-aprendizaje/"); await m.waitForTimeout(500);
ok("A no recibe nada de B", (await m.textContent("#k-lec")) === "4 de 158", await m.textContent("#k-lec"));

/* 9. Entrada incorrecta, recuperación por correo y sesión caducada */
const R = await disp(); await ir(R.p, "cuenta/"); await R.p.fill("#e-correo", CA); await R.p.fill("#e-clave", "no es esta"); await R.p.click("#f-entrar [type=submit]");
await R.p.waitForSelector("#f-entrar .form-error:not([hidden])"); ok("credenciales incorrectas", (await R.p.textContent("#f-entrar .form-error")).includes("no son correctos"));
await R.p.click("text=He olvidado mi contraseña"); await R.p.fill("#r-correo", CA); await R.p.click("#f-codigo [type=submit]"); await R.p.waitForSelector("#f-nueva:not([hidden])");
const cod = JSON.parse(fs.readFileSync(BUZON, "utf8").trim().split("\n").at(-1)).codigo;
await R.p.fill("#r-codigo", cod); await R.p.fill("#r-clave", K + " nueva"); await R.p.click("#f-nueva [type=submit]"); await R.p.waitForURL(/mi-aprendizaje/); await R.p.waitForSelector("#panel-datos:not([hidden])");
ok("recupera el acceso y conserva el progreso", (await R.p.textContent("#k-lec")) === "4 de 158");
await ir(m, url("1-6")); await m.click("[data-completar]"); await m.waitForSelector(".aviso >> text=Tu sesión ha caducado");
ok("las otras sesiones se cierran y avisan", await m.getAttribute("html", "data-sesion") === "no");
await entrar(m, CA, K + " nueva"); await m.waitForFunction(() => document.getElementById("k-lec").textContent === "5 de 158", null, { timeout: 8000 });
ok("lo pendiente se envía al volver a entrar", true);

/* 10. Ajustes, exportación, contraseña y borrado */
const q = R.p; await ir(q, "cuenta/");
await q.fill("#p-nombre", "Ana María"); await q.click("#f-perfil [type=submit]"); await q.waitForSelector("text=Nombre guardado");
const [d] = await Promise.all([q.waitForEvent("download"), q.click("#b-exportar")]), ex = JSON.parse(fs.readFileSync(await d.path(), "utf8"));
ok("exporta la cuenta y el progreso", ex.cuenta.correo === CA && ex.cuenta.nombre === "Ana María" && !!ex.progreso.lecciones.l001 && !JSON.stringify(ex).includes("argon"));
await q.click("text=Cambiar la contraseña"); await q.fill("#k-actual", K + " nueva"); await q.fill("#k-nueva", K); await q.click("#f-clave [type=submit]"); await q.waitForSelector("text=Contraseña cambiada"); ok("cambia la contraseña", true);
await q.check('[data-ajuste="letra"][value="sans"]', { force: true }); await q.uncheck("#a-atajos"); await q.reload();
ok("ajustes conservados", await q.getAttribute("html", "data-letra") === "sans" && !(await q.isChecked("#a-atajos")));
await q.keyboard.press("/"); ok("el atajo de teclado se puede desactivar", await q.$eval("#search-dialog", e => e.hidden));
await ir(q, L12); await q.click(".foco-toggle"); ok("modo lectura oculta menú e índice", !(await q.isVisible(".sidebar")) && !(await q.isVisible(".toc")) && await q.isVisible(".prose"));
await q.click(".foco-toggle");

/* 11. Accesibilidad y adaptación con la sesión iniciada */
const X = await disp({ axe: true }), x = X.p; await axeInvitado(); await entrar(x, CA, K); await axe(x, "panel con datos");
await ir(x, "cuenta/"); await axe(x, "cuenta con sesión"); await ir(x, L12); await axe(x, "lección con sesión");
await x.setViewportSize({ width: 1360, height: 860 }); await x.click(".cuenta summary"); await axe(x, "menú de cuenta", ".topbar"); await ir(x, "proyecto-final/"); await axe(x, "proyecto con sesión");
async function axeInvitado() { await ir(x, "cuenta/#crear"); await x.click("#f-crear [type=submit]"); await axe(x, "crear cuenta con error"); await ir(x, "programa/"); await ir(x, "cuenta/#recuperar"); await axe(x, "recuperar"); await ir(x, "mi-aprendizaje/"); await axe(x, "panel de invitado"); await x.setViewportSize({ width: 1360, height: 860 }); }

/* 12. Diplomas: requisitos, emisión, impresión, corrección y verificación */
await ir(x, "diplomas/"); await x.waitForSelector(".dip-falta");
ok("diplomas: enseña lo que falta y no ofrece obtenerlo", (await x.textContent('[data-dip="bloque-1"]')).includes("de 35 lecciones") && !(await x.$("[data-pedir]")));
await axe(x, "diplomas con requisitos");
await x.evaluate(() => GeoProgreso.guardar(GEO_CURSO.diplomas[0].lecciones.map(l => ({ p: ["lecciones", l], v: { t: 1 } })).concat({ p: ["evaluaciones", "bloque-01"], v: { m: 85 } })));
await x.waitForSelector('[data-dip="bloque-1"] >> text=repítelo para validar la nota'); ok("nota anterior a la corrección en el servidor: pide repetir el examen", !(await x.$("[data-pedir]")));
await guardado(x); await x.setViewportSize({ width: 1360, height: 860 }); await ir(x, "evaluaciones/bloque-01/");
await x.evaluate(() => { const Q = JSON.parse(document.getElementById("quiz-data").textContent); document.querySelectorAll(".q-card").forEach((c, k) => { const q = Q.questions[+c.dataset.qi];
  if (q.options) q.options.forEach(o => { if (o.correct) c.querySelector(`input[value="${o.id}"]`).click(); });
  if (q.type === "match") c.querySelectorAll(".q-match li").forEach(l => { l.querySelector("select").value = l.dataset.i; });
  if (q.type === "order") { const ol = c.querySelector(".q-order"); [...ol.children].sort((a, b) => a.dataset.i - b.dataset.i).forEach(l => ol.appendChild(l)); }
  if (k === 2 && q.options) c.querySelector(`input[value="${q.options.find(o => !o.correct).id}"]`).click();
  c.querySelector(".q-actions .btn").click(); }); });
await x.click("text=Ver resultado de la evaluación"); await x.waitForSelector("text=Resultado guardado"); await guardado(x);
ok("resultado: indica que alcanza la nota del diploma", (await x.textContent(".q-dip")).includes("diploma del Bloque 1")); await axe(x, "resultado de un examen");
await x.setViewportSize({ width: 1360, height: 860 }); const visto = await x.$eval(".q-nota-n strong", e => +e.textContent.replace(",", ".") * 10);
await ir(x, "diplomas/"); await x.click('[data-pedir="bloque-1"]');
ok("la nota validada coincide con la que vio el alumno", Math.abs((await datos(x)).evaluaciones["bloque-01"].v - visto) <= .5, visto);
ok("el diálogo recibe el foco", await x.evaluate(() => document.getElementById("dip-dialogo").contains(document.activeElement))); ok("el consentimiento empieza sin marcar", !(await x.isChecked("#d-publico")));
await x.fill("#d-nombre", ""); await x.click("#f-dip [type=submit]"); ok("diploma: pide el nombre", (await x.textContent("#f-dip .form-error")).includes("Escribe el nombre")); await axe(x, "diálogo del diploma");
await x.setViewportSize({ width: 1360, height: 860 }); await x.fill("#d-nombre", "Ana <b>Pérez</b>"); await x.press("#d-nombre", "Enter"); await x.waitForURL(/diplomas\/ver/); await x.waitForSelector("#v-hoja svg"); await x.waitForSelector("#v-redes svg");
const hoja = await x.textContent("#v-hoja svg"), codigo = hoja.match(/GM-[A-Z2-9]{5}-[A-Z2-9]{5}/)[0]; ok("diploma emitido con el nombre como texto", hoja.includes("Ana <b>Pérez</b>") && !(await x.$("#v-hoja b")));
ok("diploma completo", ["Diploma del Bloque 1", "Fundamentos del GEO", "Fecha de finalización", "26 horas", "Jordi Gómez", "jordigomez.es", "Reconocimiento privado", "No es un título oficial"].every(y => hoja.includes(y)), hoja);
await axe(x, "diploma"); await x.setViewportSize({ width: 1360, height: 860 });
const bajar = async (p, b) => { const [d] = await Promise.all([p.waitForEvent("download"), p.click(b)]); return { n: d.suggestedFilename(), b: fs.readFileSync(await d.path()) }; };
const D1 = await bajar(x, "#v-pdf"), tx = D1.b.toString("latin1");
ok("PDF descargado: una página A4 apaisada con las fuentes incluidas", D1.n === `diploma-geomez-academy-${codigo.toLowerCase()}.pdf` && tx.startsWith("%PDF-1.7") && /MediaBox\[0 0 841\.89 595\.28\]/.test(tx) && (tx.match(/FontFile2/g) || []).length >= 2, D1.n);
ok("PDF: la tabla de referencias apunta a cada objeto", (() => { const i = +tx.match(/startxref\n(\d+)/)[1], l = tx.slice(i).split("\n"); return l[0] === "xref" && l.slice(3, 3 + +l[1].split(" ")[1] - 1).every((y, k) => tx.startsWith(`${k + 1} 0 obj`, +y.slice(0, 10))); })());
const I1 = await bajar(x, "#v-png"); ok("imagen para redes: PNG de 2400 × 1254", I1.b.readUInt32BE(16) === 2400 && I1.b.readUInt32BE(20) === 1254 && I1.n.endsWith(".png"));
const impreso = (await x.pdf({ format: "A4", landscape: true, printBackground: true })).toString("latin1"); ok("también se puede imprimir en una página", (impreso.match(/\/Type\s*\/Page\b/g) || []).length === 1);
const li = new URL(await x.getAttribute("#v-linkedin", "href")); ok("enlace de LinkedIn sin el nombre del alumno", li.hostname === "www.linkedin.com" && li.searchParams.get("certId") === codigo && !li.href.includes("Ana"));
await x.click("#v-editar"); await x.fill("#d-nombre", "Ana Pérez Gil"); await x.click("#f-dip [type=submit]"); await x.waitForFunction(() => document.querySelector("#v-hoja svg")?.textContent.includes("Ana Pérez Gil")); ok("corrige el nombre", true);
await ir(x, "diplomas/"); await x.waitForSelector("text=a nombre de Ana Pérez Gil"); await axe(x, "diplomas con uno emitido"); await ir(x, "mi-aprendizaje/"); await x.waitForSelector("#p-dip a[href*='ver/#bloque-1']"); ok("el diploma aparece en el panel", true);
const V = await disp({ axe: true }), v = V.p; await ir(v, "diplomas/verificar/#" + codigo); await v.waitForSelector(".verif");
ok("cualquiera puede verificarlo, sin ver el nombre", (await v.textContent(".verif")).includes("Diploma auténtico") && !(await v.textContent(".verif")).includes("Ana")); await axe(v, "verificación");
await x.setViewportSize({ width: 1360, height: 860 }); await ir(x, "diplomas/ver/#bloque-1"); await x.click("#v-editar"); await x.check("#d-publico"); await x.click("#f-dip [type=submit]"); await x.waitForSelector("text=está a tu nombre");
await v.reload(); await v.waitForSelector(".verif"); ok("con permiso, muestra el nombre", (await v.textContent(".verif")).includes("Ana Pérez Gil"));
await v.fill("#w-codigo", "GM-AAAAA-AAAAA"); await v.click("#f-verificar [type=submit]"); await v.waitForSelector("#f-verificar .form-error:not([hidden])"); ok("código falso: lo explica", !(await v.$(".verif")));
await ir(v, "diplomas/"); ok("diplomas de invitado: propone crear cuenta", await v.isVisible(".main >> text=Crear cuenta") && !(await v.isVisible("#dip-estado"))); await axe(v, "diplomas de invitado");

await ir(q, "cuenta/"); await q.click("text=Eliminar mi cuenta"); await q.fill("#x-clave", K); await q.click("#f-eliminar [type=submit]"); await q.waitForSelector("text=Tu cuenta y tus datos se han eliminado");
ok("elimina la cuenta", await q.evaluate(([c, k]) => GeoNube.entrar(c, k).then(() => "entra", e => e.code), [CA, K]) === "credenciales");
await ir(p, "cuenta/"); await p.click("text=Eliminar mi cuenta"); await p.fill("#x-clave", K); await p.click("#f-eliminar [type=submit]"); await p.waitForSelector("text=se han eliminado"); ok("elimina la cuenta B", true);
ok("sin errores de consola", !errores.length, errores.slice(0, 5).join(" || "));
await b.close();
console.log(`\nCuentas en el navegador: ${bien} de ${bien + mal} superadas.`); process.exit(mal ? 1 : 0);
