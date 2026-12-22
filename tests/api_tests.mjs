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
r = await A.pedir("registrar", { correo: ca, clave: K }); t("la cuenta nueva con el mismo correo empieza vacía", r.usuario.uid !== ua && JSON.stringify((await A.pedir("leer", { uid: r.usuario.uid })).datos) === '{"v":1}');
await A.pedir("eliminar", { uid: r.usuario.uid, actual: K });
t("B no se ha visto afectada", (await B.pedir("yo")).s === 200);
let ult; for (let i = 0; i < 11; i++) ult = await X.pedir("entrar", { correo: cb, clave: "mala mala mala" });
t("límite de intentos de entrada", ult.s === 429);
await B.pedir("eliminar", { uid: ub, actual: K + "2" });
console.log(`API: ${ok} correctas, ${ko} fallos`); process.exit(ko ? 1 : 0);
