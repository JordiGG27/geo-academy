// Imágenes PNG de la marca a partir de los SVG de static/assets/marca/ (ejecuta antes src/devtools/marca.py).
// Uso: node src/devtools/imagenes_marca.mjs <node_modules con playwright-core> [carpeta para el kit completo]
import { createRequire } from "node:module";
import fs from "node:fs"; import path from "node:path"; import { fileURLToPath } from "node:url";
const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../.."), M = raiz + "/static/assets/marca/", I = raiz + "/static/assets/images/", kit = process.argv[3];
const { chromium } = createRequire(path.resolve(process.argv[2]) + "/x.js")("playwright-core");
const b = await chromium.launch({ executablePath: "/usr/bin/google-chrome", args: ["--no-sandbox"] }), p = await b.newPage();
const svg = (n) => fs.readFileSync(M + n + ".svg", "utf8").replace(/<\?xml.*?\?>/, "");
const fuente = fs.readFileSync(raiz + "/static/assets/fonts/outfit-diploma-400.ttf").toString("base64");
async function foto(html, css, w, h, salida, fondo) {
  await p.setViewportSize({ width: w, height: h });
  await p.setContent(`<style>@font-face{font-family:O;src:url(data:font/ttf;base64,${fuente})}*{margin:0;box-sizing:border-box}body{width:${w}px;height:${h}px;font-family:O;overflow:hidden;${fondo ? "background:" + fondo : ""}}${css}</style>${html}`);
  await p.evaluate(() => document.fonts.ready);
  await p.screenshot({ path: salida, omitBackground: !fondo });
}
const piezas = JSON.parse(fs.readFileSync(raiz + "/data/marca.json", "utf8")).piezas;
const simbolo = piezas.map((d, i) => `<path d="${d}" fill="${i === 4 ? "#1fcfcd" : "#fff"}"/>`).join("");
await foto(`<div class="t">${svg("geomez-academy-horizontal-oscuro")}<p>Formación avanzada en<br>Generative Engine Optimization</p><small>Creado por Jordi Gómez, jordigomez.es</small></div><svg class="s" viewBox="0 0 64 64">${simbolo}</svg><i></i>`,
  "body{color:#fff}.t{position:absolute;left:80px;top:80px;bottom:80px;display:flex;flex-direction:column}.t svg{height:76px;width:auto;align-self:flex-start}p{margin-top:auto;font-size:46px;line-height:1.2;letter-spacing:-.01em}small{margin-top:26px;font-size:24px;color:#c0ccda}.s{position:absolute;right:-70px;top:75px;width:480px}i{position:absolute;left:50px;top:0;bottom:0;border-left:1.5px solid #17365a}",
  1200, 630, I + "geomez-academy-social.png", "#002144");
await foto(`<svg viewBox="0 0 64 64">${simbolo}</svg>`, "svg{position:absolute;left:26px;top:26px;width:128px}", 180, 180, I + "icono-180.png", "#002144");
if (kit) {
  fs.mkdirSync(kit, { recursive: true });
  for (const f of fs.readdirSync(M).filter((x) => x.endsWith(".svg"))) {
    const s = svg(f.slice(0, -4)), v = s.match(/viewBox="([^"]+)"/)[1].split(/\s+/).map(Number), h = 512, w = Math.round(h * v[2] / v[3]);
    await foto(s, "svg{display:block;width:100%;height:100%}", w, h, path.join(kit, f.replace(".svg", ".png")));
  }
}
await b.close();
