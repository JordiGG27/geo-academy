/* Pruebas de la API de cuentas contra un servidor local. Uso: node tests/api_tests.mjs http://localhost:8765 /tmp/geo/correos.jsonl
   Nunca contra producción: crea cuentas y agota límites de uso. Ver TESTING.md. */
import fs from "node:fs";
const [, , BASE = "http://localhost:8765", BUZON = "/tmp/geo/correos.jsonl"] = process.argv;
if (!/^http:\/\/localhost:/.test(BASE)) { console.error("Solo en localhost"); process.exit(2); }
let ok = 0, ko = 0;
const t = (n, c, x) => { if (c) ok++; else { ko++; console.log("FALLO", n, x === undefined ? "" : JSON.stringify(x)); } };
const cab = { "Content-Type": "application/json", "X-Geo": "1", Origin: BASE };
class Cliente {
  cookie = "";
  async pedir(a, d = {}, h = {}, metodo = "POST") {
    const r = await fetch(`${BASE}/api/?a=${a}`, { method: metodo, headers: { ...cab, Cookie: this.cookie, ...h }, body: metodo === "GET" ? undefined : typeof d === "string" ? d : JSON.stringify(d) });
    const sc = r.headers.get("set-cookie"); if (sc) { this.setCookie = sc; this.cookie = sc.split(";")[0]; }
    return { s: r.status, h: r.headers, ...(await r.json()) };
  }
}
const s = Date.now().toString(36), A = new Cliente(), B = new Cliente(), X = new Cliente(), K = "caballo grapa correcto";
const ca = `ana-${s}@ejemplo.test`, cb = `blas-${s}@ejemplo.test`;

// registro y validación
let r = await A.pedir("registrar", { nombre: "  Ana <b>Pérez</b> ", correo: ` ${ca.toUpperCase()} `, clave: K });
t("registro", r.s === 200 && r.usuario.correo === ca && r.usuario.nombre === "Ana <b>Pérez</b>", r);
const ua = r.usuario.uid;
t("cookie segura", /__Host-geo=[0-9a-f]{64}/.test(A.setCookie) && /secure/i.test(A.setCookie) && /httponly/i.test(A.setCookie) && /samesite=strict/i.test(A.setCookie), A.setCookie);
t("sin caché", /no-store/.test(r.h.get("cache-control")));
t("no devuelve la contraseña ni el id", !JSON.stringify(r).includes("$argon") && !("clave" in r.usuario) && !("id" in r.usuario));
r = await B.pedir("registrar", { nombre: "", correo: cb, clave: K + "2" }); const ub = r.usuario.uid; t("segundo registro", r.s === 200);
t("correo repetido", (await X.pedir("registrar", { correo: ca, clave: K })).error === "existe");
t("correo no válido", (await X.pedir("registrar", { correo: "no", clave: K })).error === "correo");
t("contraseña corta", (await X.pedir("registrar", { correo: `z${ca}`, clave: "corta" })).error === "clave");
t("contraseña fácil", (await X.pedir("registrar", { correo: `z${ca}`, clave: "1234567890" })).error === "clave");
t("tipos inesperados", (await X.pedir("registrar", { correo: ["a"], clave: { a: 1 } })).s === 422);

// protección de las peticiones
t("GET rechazado", (await A.pedir("yo", {}, {}, "GET")).s === 405);
t("otro origen", (await A.pedir("leer", { uid: ua }, { Origin: "https://malo.test" })).s === 403);
t("sin origen", (await fetch(`${BASE}/api/?a=yo`, { method: "POST", headers: { "X-Geo": "1", Cookie: A.cookie } })).status === 403);
t("sin cabecera propia", (await A.pedir("yo", {}, { "X-Geo": "" })).s === 403);
t("JSON roto", (await A.pedir("yo", "{")).s === 400);
t("acción desconocida", (await A.pedir("nada")).s === 404);
t("petición enorme", (await A.pedir("guardar", { uid: ua, ops: "x".repeat(210000) })).s === 413);

// progreso y aislamiento
const op = (p, v) => (v === undefined ? { p, x: 1 } : { p, v });
r = await A.pedir("guardar", { uid: ua, ops: [op(["lecciones", "l001"], { t: 5 }), op(["intentos", "a1"], { e: "modulo-01", n: 12, d: 14, t: 7 }), op(["evaluaciones", "modulo-01"], { m: 86 }), op(["ultima"], { l: "l002", s: "ejemplos", t: 10 }), op(["marcadores", "l001#resumen"], { t: 6 }), op(["proyecto", "e01"], { s: "curso", t: 8 }), op(["ajustes", "tema"], "oscuro"), op(["ajustes", "atajos"], false)] });
t("guardar", r.s === 200, r);
const da = (await A.pedir("leer", { uid: ua })).datos;
t("leer", da.lecciones.l001.t === 5 && da.intentos.a1.n === 12 && da.ultima.l === "l002" && da.marcadores["l001#resumen"].t === 6 && da.ajustes.atajos === false && da.ajustes.tema === "oscuro", da);
t("B empieza vacío", JSON.stringify((await B.pedir("leer", { uid: ub })).datos) === '{"v":1}');
for (const [a, d] of [["leer", {}], ["guardar", { ops: [op(["lecciones", "l001"], { t: 1 })] }], ["nombre", { nombre: "x" }], ["cambiar-clave", { actual: K + "2", clave: K + "9" }], ["eliminar", { actual: K + "2" }]]) {
  const y = await B.pedir(a, { uid: ua, ...d }); t(`B no puede «${a}» en A y su sesión sigue abierta`, y.s === 409 && (await B.pedir("yo")).s === 200, y);
  t(`sin sesión no se puede «${a}»`, (await new Cliente().pedir(a, { uid: ua, ...d })).s === 401);
}
t("cookie inventada", (await X.pedir("yo", {}, { Cookie: "__Host-geo=" + "a".repeat(64) })).s === 401);
t("A sigue intacta", JSON.stringify((await A.pedir("leer", { uid: ua })).datos) === JSON.stringify(da));
r = await A.pedir("guardar", { uid: ua, ops: [op(["lecciones", "l003"], { t: 1 }), op(["lecciones", "l004"], { t: "x" })] });
t("un cambio no válido anula el lote", r.error === "formato" && !(await A.pedir("leer", { uid: ua })).datos.lecciones.l003);
for (const o of [op(["clave", "a"], 1), op(["lecciones", "a b"], { t: 1 }), op(["lecciones", "'; DROP TABLE usuarios"], { t: 1 }), op(["lecciones", "l1"], { t: 1, html: "x" }), op(["intentos", "z"], { e: "m", n: 9, d: 4, t: 1 }), op(["ajustes", "otro"], "x"), op(["ultima"], { l: "<script>", s: "", t: 1 }), op(["proyecto", "e01"], { s: "otro", t: 1 }), null])
  t("rechaza " + JSON.stringify(o), (await A.pedir("guardar", { uid: ua, ops: [o] })).s === 422);
await A.pedir("guardar", { uid: ua, ops: [op(["evaluaciones", "modulo-01"], { m: 40 }), op(["ultima"], { l: "l009", s: "", t: 3 }), op(["lecciones", "l001"])] });
const d2 = (await A.pedir("leer", { uid: ua })).datos;
t("conserva la mejor nota y la lectura más reciente, y borra", d2.evaluaciones["modulo-01"].m === 86 && d2.ultima.l === "l002" && !d2.lecciones, d2);
await Promise.all(Array.from({ length: 12 }, (_, i) => A.pedir("guardar", { uid: ua, ops: [op(["lecciones", "c" + i], { t: i })] })));
t("12 escrituras a la vez", Object.keys((await A.pedir("leer", { uid: ua })).datos.lecciones).length === 12);
r = await A.pedir("guardar", { uid: ua, ops: Array.from({ length: 101 }, (_, i) => op(["proyecto", "p" + i], { s: "hecho", t: 1 })) });
t("tope por grupo", r.error === "tope", r);

// sesiones y contraseña
const A2 = new Cliente();
t("entrar en otro dispositivo", (await A2.pedir("entrar", { correo: ca, clave: K })).usuario?.uid === ua);
t("mismos datos", JSON.stringify((await A2.pedir("leer", { uid: ua })).datos) === JSON.stringify((await A.pedir("leer", { uid: ua })).datos));
const m1 = await X.pedir("entrar", { correo: ca, clave: "otra cosa distinta" }), m2 = await X.pedir("entrar", { correo: "nadie@ejemplo.test", clave: "otra cosa distinta" });
t("el error no revela si existe la cuenta", m1.mensaje === m2.mensaje && m1.s === m2.s);
t("cambiar clave: actual incorrecta", (await A.pedir("cambiar-clave", { uid: ua, actual: "no", clave: K + "3" })).error === "clave_actual");
t("cambiar clave", (await A.pedir("cambiar-clave", { uid: ua, actual: K, clave: K + "3" })).s === 200);
t("cierra las otras sesiones y conserva esta", (await A2.pedir("yo")).s === 401 && (await A.pedir("yo")).s === 200);
t("la clave vieja ya no vale", (await A2.pedir("entrar", { correo: ca, clave: K })).s === 403);

// diplomas: el servidor comprueba los requisitos con el progreso guardado
const curso = JSON.parse(fs.readFileSync("dist/assets/js/course.js", "utf8").replace(/^[^{]*/, "").replace(/;\s*$/, ""));
const req = i => curso.diplomas.find(d => d.id === i), b1 = req("bloque-1"), dip = (c, u, id, nombre = "Ana Pérez") => c.pedir("diploma", { uid: u, id, nombre });
/* Respuestas a un examen a partir de las preguntas publicadas: "fallos" indica cuántas se contestan mal. */
const preguntas = e => JSON.parse(fs.readFileSync(`dist/evaluaciones/${e}/index.html`, "utf8").match(/id="quiz-data">(.*?)<\/script>/s)[1]).questions;
const responder = (e, fallos = 0) => preguntas(e).map(q => q.type === "open" ? null : fallos-- > 0 ? [] : q.options ? q.options.filter(o => o.correct).map(o => o.id).reverse() : [...(q.pairs || q.items)].map((_, i) => i));
let ni = 0; const examen = (c, u, e, fallos, extra = {}) => c.pedir("guardar", { uid: u, ops: [op(["intentos", "x" + ++ni], { e, n: 0, d: 1, t: 7, r: responder(e, fallos), ...extra })] });
const puntuables = e => preguntas(e).filter(q => q.type !== "open").length, pct = (e, f) => Math.round((puntuables(e) - f) / puntuables(e) * 100), justo = e => { let f = 0; while (pct(e, f + 1) >= 70) f++; return f; };
const lecciones = async (c, u, ids) => { for (let i = 0; i < ids.length; i += 40) t("guardar lecciones", (await c.pedir("guardar", { uid: u, ops: ids.slice(i, i + 40).map(l => op(["lecciones", l], { t: 1 })) })).s === 200); };
t("diploma sin sesión", (await X.pedir("diploma", { uid: ua, id: "bloque-1", nombre: "X Y" })).s === 401);
t("diploma sin requisitos", (await dip(A, ua, "bloque-1")).error === "requisitos");
t("diploma que no existe", (await dip(A, ua, "bloque-9")).s === 404 && (await dip(A, ua, ["a"])).s === 404);
await lecciones(A, ua, b1.lecciones);
await A.pedir("guardar", { uid: ua, ops: [op(["evaluaciones", "bloque-01"], { m: 100 }), op(["intentos", "falso"], { e: "bloque-01", n: 15, d: 15, t: 7 })] });
t("una nota escrita por el navegador no vale", (await dip(A, ua, "bloque-1")).error === "requisitos");
await A.pedir("guardar", { uid: ua, ops: [op(["evaluaciones", "bloque-01"], { m: 100, v: 100, t: 1 })] });
t("el navegador no puede marcar una nota como validada", (await A.pedir("leer", { uid: ua })).datos.evaluaciones["bloque-01"].v === undefined && (await dip(A, ua, "bloque-1")).error === "requisitos");
for (const r of ["x", [["a", { b: 1 }]], Array(200).fill(["a"]), [["x".repeat(5000)]]]) { const y = await examen(A, ua, "bloque-01", 0, { r }); t("respuestas con otro formato", y.s === 200 || y.s === 422, y); }
const lim = justo("bloque-01");
await examen(A, ua, "bloque-01", lim + 1, { n: 99, d: 99 }); let e1 = (await A.pedir("leer", { uid: ua })).datos;
t("el servidor corrige y no se fía de los aciertos enviados", e1.evaluaciones["bloque-01"].v === pct("bloque-01", lim + 1) && e1.intentos["x" + ni].n === puntuables("bloque-01") - lim - 1, e1.evaluaciones);
t("no guarda las respuestas", !JSON.stringify(e1.intentos).includes('"r"'));
t("por debajo de 7 no se emite", (await dip(A, ua, "bloque-1")).error === "requisitos");
await examen(A, ua, "bloque-01", lim); await examen(A, ua, "bloque-01", 9);
t("conserva la mejor nota validada", (await A.pedir("leer", { uid: ua })).datos.evaluaciones["bloque-01"].v === pct("bloque-01", lim));
await A.pedir("guardar", { uid: ua, ops: [op(["lecciones", b1.lecciones[3]])] });
t("con una lección pendiente no se emite", (await dip(A, ua, "bloque-1")).error === "requisitos");
await lecciones(A, ua, [b1.lecciones[3]]);
t("el diploma exige nombre", (await dip(A, ua, "bloque-1", " ")).error === "nombre");
r = await dip(A, ua, "bloque-1"); const d1 = r.diploma;
t("se emite al alcanzar la nota", r.s === 200 && /^GM-[A-HJKMNP-Z2-9]{5}-[A-HJKMNP-Z2-9]{5}$/.test(d1.c) && d1.p === false && !("m" in d1) && d1.h === 26 && Math.abs(Date.now() - d1.f) < 60000, r);
r = await dip(A, ua, "bloque-1", "Ana <i>Pérez</i> Gil");
t("corregir el nombre conserva código y fecha", r.diploma.n === "Ana <i>Pérez</i> Gil" && r.diploma.c === d1.c && r.diploma.f === d1.f, r);
for (const n of ["Ana P", "Ana Pérez Gil"]) r = await dip(A, ua, "bloque-1", n);
t("tres correcciones del nombre como máximo", r.s === 200 && (r = await dip(A, ua, "bloque-1", "Otra Persona")).error === "correcciones", r);
await A.pedir("guardar", { uid: ua, ops: [op(["lecciones", b1.lecciones[0]])] });
t("un diploma emitido se conserva", (await A.pedir("leer", { uid: ua })).datos.diplomas["bloque-1"].c === d1.c && (await dip(A, ua, "bloque-1", "Ana Pérez Gil")).s === 200);
t("el cliente no puede escribir diplomas", !(await A.pedir("guardar", { uid: ua, ops: [op(["diplomas", "curso"], { n: "Falso" })] })).ok?.length && !(await A.pedir("leer", { uid: ua })).datos.diplomas.curso);
t("B no ve ni obtiene los diplomas de A", !(await B.pedir("leer", { uid: ub })).datos.diplomas && (await dip(B, ua, "bloque-1")).s !== 200 && (await dip(B, ub, "bloque-1")).error === "requisitos");
r = await X.pedir("verificar", { codigo: " " + d1.c.toLowerCase().replaceAll("-", " ") });
t("verificar sin cuenta y con otro formato", r.diploma?.c === d1.c && !JSON.stringify(r).includes("ejemplo.test") && Object.keys(r.diploma).sort().join() === "c,f,h,p,t", r);
t("sin consentimiento no enseña el nombre", !JSON.stringify(r).includes("Ana"), r);
await A.pedir("diploma", { uid: ua, id: "bloque-1", nombre: "Ana Pérez Gil", publico: true });
t("con consentimiento sí", (await X.pedir("verificar", { codigo: d1.c })).diploma.n === "Ana Pérez Gil");
await A.pedir("diploma", { uid: ua, id: "bloque-1", nombre: "Ana Pérez Gil", publico: "sí" });
t("y se puede retirar", !("n" in (await X.pedir("verificar", { codigo: d1.c })).diploma));
r = await Promise.all([1, 2, 3].map(() => dip(A, ua, "bloque-1", "Ana Pérez Gil"))); t("pedirlo a la vez no lo duplica", r.every(y => y.diploma?.c === d1.c));
t("código falso", (await X.pedir("verificar", { codigo: "GM-AAAAA-AAAAA" })).s === 404 && (await X.pedir("verificar", { codigo: ["x"] })).s === 404 && (await X.pedir("verificar", { codigo: "' OR 1=1" })).s === 404);
const cur = req("curso"), pro = curso.project.map(x => op(["proyecto", x.id], { s: "hecho", t: 1 }));
await lecciones(A, ua, cur.lecciones);
await A.pedir("guardar", { uid: ua, ops: [...pro.slice(1), op(["proyecto", curso.project[0].id], { s: "curso", t: 1 })] }); await examen(A, ua, "final", 1);
t("el del curso exige todos los entregables", (await dip(A, ua, "curso")).error === "requisitos");
await A.pedir("guardar", { uid: ua, ops: [pro[0]] });
r = await dip(A, ua, "curso"); t("diploma del curso", r.diploma?.h === 119 && r.diploma.t === "Generative Engine Optimization (GEO)" && r.diploma.c !== d1.c, r);
await examen(A, ua, "modulo-18", 0);
t("bloque 5 exige sus dos exámenes", (await dip(A, ua, "bloque-5")).error === "requisitos");
await examen(A, ua, "modulo-19", 0);
t("bloque 5 con los dos", (await dip(A, ua, "bloque-5")).s === 200);

// recuperación
const correos = () => (fs.existsSync(BUZON) ? fs.readFileSync(BUZON, "utf8").trim().split("\n").filter(Boolean).map(JSON.parse) : []);
const n0 = correos().length;
t("pedir código sin cuenta responde igual", (await X.pedir("pedir-codigo", { correo: "nadie@ejemplo.test" })).s === 200 && correos().length === n0);
await X.pedir("pedir-codigo", { correo: ca }); const cod = correos().at(-1);
t("correo con código", cod.para === ca && /^\d{8}$/.test(cod.codigo) && cod.texto.includes(cod.codigo));
t("código incorrecto", (await X.pedir("usar-codigo", { correo: ca, codigo: cod.codigo === "00000000" ? "1" : "00000000", clave: K + "4" })).error === "codigo");
t("el código de A no sirve para B", (await X.pedir("usar-codigo", { correo: cb, codigo: cod.codigo, clave: K + "4" })).error === "codigo");
r = await X.pedir("usar-codigo", { correo: ca, codigo: cod.codigo.slice(0, 4) + " " + cod.codigo.slice(4), clave: K + "4" });
t("recuperar", r.usuario?.uid === ua && (await A.pedir("yo")).s === 401, r);
t("el código es de un solo uso", (await A2.pedir("usar-codigo", { correo: ca, codigo: cod.codigo, clave: K + "5" })).error === "codigo");
await X.pedir("pedir-codigo", { correo: ca }); const c2 = correos().at(-1).codigo;
for (let i = 0; i < 5; i++) await A2.pedir("usar-codigo", { correo: ca, codigo: "1", clave: K + "5" });
t("código anulado tras 5 fallos", (await A2.pedir("usar-codigo", { correo: ca, codigo: c2, clave: K + "5" })).error === "codigo");
await X.pedir("pedir-codigo", { correo: ca });
t("límite de códigos por correo", (await X.pedir("pedir-codigo", { correo: ca })).s === 429);

// cierre y borrado
t("cerrar sesión", (await A2.pedir("entrar", { correo: ca, clave: K + "4" })).s === 200 && (await A2.pedir("salir")).s === 200 && (await A2.pedir("yo")).s === 401);
t("salir de todas", (await X.pedir("salir-todas")).s === 200 && (await X.pedir("yo")).s === 401);
await A.pedir("entrar", { correo: ca, clave: K + "4" });
t("eliminar pide la contraseña", (await A.pedir("eliminar", { uid: ua, actual: "no" })).error === "clave_actual");
t("eliminar", (await A.pedir("eliminar", { uid: ua, actual: K + "4" })).s === 200 && (await A.pedir("entrar", { correo: ca, clave: K + "4" })).s === 403);
t("al eliminar la cuenta el diploma deja de verificarse", (await X.pedir("verificar", { codigo: d1.c })).s === 404);
r = await A.pedir("registrar", { correo: ca, clave: K }); t("la cuenta nueva con el mismo correo empieza vacía", r.usuario.uid !== ua && JSON.stringify((await A.pedir("leer", { uid: r.usuario.uid })).datos) === '{"v":1}');
await A.pedir("eliminar", { uid: r.usuario.uid, actual: K });
t("B no se ha visto afectada", (await B.pedir("yo")).s === 200);
let uv; for (let i = 0; i < 61; i++) uv = await X.pedir("verificar", { codigo: "GM-AAAAA-AAAAA" });
t("límite de verificaciones", uv.s === 429);
let ult; for (let i = 0; i < 11; i++) ult = await X.pedir("entrar", { correo: cb, clave: "mala mala mala" });
t("límite de intentos de entrada", ult.s === 429);
await B.pedir("eliminar", { uid: ub, actual: K + "2" });
console.log(`API: ${ok} correctas, ${ko} fallos`); process.exit(ko ? 1 : 0);
