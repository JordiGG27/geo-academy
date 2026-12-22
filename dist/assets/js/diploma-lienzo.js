/* GEOmez Academy: dibujo del diploma.
   Una sola descripción de la pieza (escena) y tres salidas idénticas: SVG en pantalla, PDF vectorial con las
   fuentes incluidas y PNG para redes. Sin librerías y sin enviar nada fuera del navegador. */
(function () {
  "use strict";
  var root = window.GEO.root, V = document.body.getAttribute("data-v") || "", D = null, TTF = {}, listo = null, PESOS = [400, 500, 700], FAM = "GEOmez Diploma";
  var MARINO = "#002144", TINTA = "#252525", GRIS = "#5b6470", TURQ = "#12b5b5", TURQ2 = "#1fcfcd", PETROL = "#005c75", NS = "http://www.w3.org/2000/svg";

  function traer(u) { return fetch(root + u + "?v=" + V).then(function (r) { if (!r.ok) throw new Error("No se ha podido cargar el diseño del diploma."); return r; }); }
  function cargar() {   // datos de la marca y fuentes, una sola vez
    if (listo) return listo;
    listo = Promise.all([traer("assets/js/diploma-datos.json").then(function (r) { return r.json(); })].concat(PESOS.map(function (w) {
      return traer("assets/fonts/outfit-diploma-" + w + ".ttf").then(function (r) { return r.arrayBuffer(); }).then(function (b) {
        TTF[w] = new Uint8Array(b); var f = new FontFace(FAM, b.slice(0), { weight: String(w) }); document.fonts.add(f); return f.load();
      });
    }))).then(function (r) { D = r[0]; });
    listo.catch(function () { listo = null; });
    return listo;
  }
  var medidor = document.createElement("canvas").getContext("2d");
  function fuente(w, tam) { return w + " " + tam + 'px "' + FAM + '", Outfit, sans-serif'; }
  function ancho(s, w, tam) { medidor.font = fuente(w, 100); return medidor.measureText(s).width * tam / 100; }

  /* ---------- escena */
  function circulo(cx, cy, r) {
    var k = r * .5523, p = [cx + r, cy, cx + r, cy + k, cx + k, cy + r, cx, cy + r, cx - k, cy + r, cx - r, cy + k, cx - r, cy, cx - r, cy - k, cx - k, cy - r, cx, cy - r, cx + k, cy - r, cx + r, cy - k, cx + r, cy].map(function (v) { return v.toFixed(2); });
    return "M" + p.slice(0, 2).join(" ") + [2, 8, 14, 20].map(function (i) { return "C" + p.slice(i, i + 6).join(" "); }).join("") + "Z";
  }
  function simbolo(x, y, lado, c1, c2) {
    var tr = [lado / 64, x, y];
    return [{ k: "path", d: D.piezas.slice(0, 4).join(""), c: c1, tr: tr }, { k: "path", d: D.piezas[4], c: c2, tr: tr }];
  }
  /* Sello: un trazo por lección del programa, tan largo como su duración, en cinco grupos (los bloques).
     Sigue el trazo de la G, en sentido antihorario, para que el Bloque 5 quede junto al cursor. */
  function sello(cx, cy, R, bloque, c1, c2, tenue) {
    var C = window.GEO_CURSO, b = {}, L = C.lessons, max = 0, hueco = 2.4, paso = 2 * Math.PI / (L.length + 5 * hueco), a = -.2 - hueco / 2 * paso, previo = 1, g = {};
    C.modules.forEach(function (m) { b[m.n] = m.b; }); L.forEach(function (l) { max = Math.max(max, l.min); });
    L.forEach(function (l) {
      var n = b[l.m]; if (n !== previo) { a -= hueco * paso; previo = n; }
      a -= paso / 2;
      var r0 = R * .8, r1 = r0 + R * (.07 + .13 * l.min / max), co = Math.cos(a), se = Math.sin(a), col = bloque ? (n === bloque ? c2 : tenue) : (n === 5 ? c2 : c1);
      g[col] = (g[col] || "") + "M" + (cx + r0 * co).toFixed(2) + " " + (cy + r0 * se).toFixed(2) + "L" + (cx + r1 * co).toFixed(2) + " " + (cy + r1 * se).toFixed(2);
      a -= paso / 2;
    });
    return Object.keys(g).map(function (c) { return { k: "linea", d: g[c], c: c, a: R * .0155 }; }).concat([{ k: "linea", d: circulo(cx, cy, R * .73), c: c1, a: R * .006 }], simbolo(cx - R * .5, cy - R * .5, R, c1, c2));
  }
  function logotipo(x, y, alto, c1, c2) { return simbolo(x, y, alto, c1, c2).concat([{ k: "path", d: D.rotulo, c: c1, tr: [alto / 64, x, y] }]); }
  function txt(s, x, y, tam, w, c, o) { return Object.assign({ k: "txt", s: s, x: x, y: y, tam: tam, w: w, c: c, al: "start" }, o || {}); }
  /** Nombre en una línea si cabe con buen tamaño; si no, en dos. y es la base de la última línea. */
  function nombre(s, x, y, max, tam, min, c) {
    var t = Math.min(tam, tam * max / ancho(s, 500, tam)); if (t >= min) return [txt(s, x, y, t, 500, c)];
    var p = s.split(" "), mejor = null, i;
    for (i = 1; i < p.length; i++) { var u = p.slice(0, i).join(" "), v = p.slice(i).join(" "), m = Math.max(ancho(u, 500, 100), ancho(v, 500, 100)); if (!mejor || m < mejor.m) mejor = { m: m, u: u, v: v }; }
    if (!mejor) return [txt(s, x, y, t, 500, c)];
    t = Math.min(tam * .8, 100 * max / mejor.m);
    return [txt(mejor.u, x, y - t * 1.08, t, 500, c), txt(mejor.v, x, y, t, 500, c)];
  }
  function fecha(t) { return t ? new Date(t).toLocaleDateString("es-ES", { day: "numeric", month: "long", year: "numeric" }) : "Al completarlo"; }
  function bloqueDe(id) { var m = /^bloque-(\d)$/.exec(id); return m ? +m[1] : 0; }
  function titular(id) { return bloqueDe(id) ? "Diploma del Bloque " + bloqueDe(id) : "Diploma de Finalización"; }

  /** x: { id, n, t, h, f, c }. tipo: "a4" (puntos) o "redes" (1200 × 627, la proporción que usa LinkedIn). */
  function escena(x, tipo) {
    var b = bloqueDe(x.id), o;
    if (tipo === "redes") {
      o = [{ k: "rect", x: 0, y: 0, w: 1200, h: 627, c: MARINO }, { k: "linea", d: "M64 0L64 627M1136 0L1136 627M724 0L724 627", c: "#17365a", a: 1.5 }];
      o = o.concat(logotipo(90, 62, 58, "#ffffff", TURQ2), sello(930, 313, 176, b, "#ffffff", TURQ2, "#33527a"));
      o.push(txt(titular(x.id) + (x.f ? "" : " (muestra)"), 96, 252, 26, 400, TURQ2));
      o = o.concat(nombre(x.n, 96, 336, 600, 66, 46, "#ffffff"));
      o.push(txt(x.t, 96, 392, Math.min(32, 32 * 600 / ancho(x.t, 500, 32)), 500, "#ffffff"));
      o.push(txt(x.h + " horas de formación", 96, 434, 22, 400, "#c0ccda"), txt("Jordi Gómez", 96, 540, 22, 500, "#ffffff"), txt("jordigomez.es", 96, 568, 19, 400, "#c0ccda"), txt("ID " + x.c, 700, 568, 19, 400, "#c0ccda", { al: "end" }));
      return { w: 1200, h: 627, o: o };
    }
    var W = 841.89, H = 595.28;
    o = [{ k: "rect", x: 0, y: 0, w: W, h: H, c: "#ffffff" }, { k: "linea", d: "M40 0L40 595.28M801.89 0L801.89 595.28M546 0L546 432", c: "#e1e6eb", a: .75 }];
    o = o.concat(logotipo(62, 48, 40, MARINO, TURQ), sello(674, 226, 101, b, MARINO, TURQ, "#ccd4dd"));
    o.push(txt(titular(x.id) + (x.f ? "" : " (muestra)"), 66, 190, 19, 400, PETROL));
    o = o.concat(nombre(x.n, 66, 256, 452, 50, 35, MARINO));
    o.push(txt("ha completado " + (b ? "el bloque" : "el programa y superado las evaluaciones de"), 66, 294, 14, 400, "#474747"));
    o.push(txt(x.t, 66, 328, Math.min(25, 25 * 452 / ancho(x.t, 500, 25)), 500, TINTA));
    if (!b) o.push(txt("20 módulos, 158 lecciones, examen final y proyecto profesional".replace("20", window.GEO_CURSO.modules.length).replace("158", window.GEO_CURSO.lessons.length), 66, 354, 12.5, 400, "#474747"));
    o.push({ k: "rect", x: 66, y: 432, w: 709.89, h: 1.6, c: MARINO });
    [["Fecha de finalización", fecha(x.f), 66], ["Duración del programa", x.h + " horas", 232], ["Identificador", x.c, 380]].forEach(function (d) { o.push(txt(d[0], d[2], 458, 9.5, 400, GRIS), txt(d[1], d[2], 475, 13, 500, TINTA)); });
    o.push(txt("Responsable de la formación", 775.89, 458, 9.5, 400, GRIS, { al: "end" }), txt("Jordi Gómez", 775.89, 475, 13, 500, TINTA, { al: "end" }), txt("jordigomez.es", 775.89, 491, 11, 400, PETROL, { al: "end", url: "https://jordigomez.es" }));
    o.push(txt("Reconocimiento privado de finalización expedido por GEOmez Academy. No es un título oficial ni una acreditación universitaria.", 66, 536, 8.5, 400, GRIS),
      txt("Autenticidad: geo.jordigomez.es/diplomas/verificar", 66, 549, 8.5, 400, GRIS, { url: "https://geo.jordigomez.es/diplomas/verificar/#" + x.c }));
    return { w: W, h: H, o: o };
  }

  /* ---------- salida SVG */
  function svg(e, etiqueta) {
    var s = document.createElementNS(NS, "svg"); s.setAttribute("viewBox", "0 0 " + e.w + " " + e.h); s.setAttribute("role", "img"); s.setAttribute("aria-label", etiqueta);
    e.o.forEach(function (i) {
      var n = document.createElementNS(NS, { rect: "rect", path: "path", linea: "path", txt: "text" }[i.k]), a = {};
      if (i.k === "rect") a = { x: i.x, y: i.y, width: i.w, height: i.h, fill: i.c };
      else if (i.k === "path") a = { d: i.d, fill: i.c, transform: "translate(" + i.tr[1] + " " + i.tr[2] + ") scale(" + i.tr[0] + ")" };
      else if (i.k === "linea") a = { d: i.d, fill: "none", stroke: i.c, "stroke-width": i.a };
      else { a = { x: i.x, y: i.y, "font-size": i.tam, "font-weight": i.w, "font-family": '"' + FAM + '", Outfit, sans-serif', fill: i.c, "text-anchor": i.al }; n.textContent = i.s; }
      Object.keys(a).forEach(function (k) { n.setAttribute(k, a[k]); }); s.appendChild(n);
    });
    return s;
  }

  /* ---------- salida PNG */
  function png(e, escala) {
    var c = document.createElement("canvas"), x = c.getContext("2d"); c.width = Math.round(e.w * escala); c.height = Math.round(e.h * escala);
    e.o.forEach(function (i) {
      x.setTransform(escala, 0, 0, escala, 0, 0); x.fillStyle = x.strokeStyle = i.c;
      if (i.k === "rect") x.fillRect(i.x, i.y, i.w, i.h);
      else if (i.k === "path") { x.translate(i.tr[1], i.tr[2]); x.scale(i.tr[0], i.tr[0]); x.fill(new Path2D(i.d)); }
      else if (i.k === "linea") { x.lineWidth = i.a; x.stroke(new Path2D(i.d)); }
      else { x.font = fuente(i.w, i.tam); x.textAlign = i.al; x.fillText(i.s, i.x, i.y); }
    });
    return new Promise(function (si, no) { c.toBlob(function (b) { if (b) si(b); else no(new Error("El navegador no ha podido crear la imagen.")); }, "image/png"); });
  }

  /* ---------- salida PDF 1.7: trazos vectoriales y texto real con las fuentes incrustadas */
  function num(v) { return String(Math.round(v * 1000) / 1000); }
  function rgb(c) { return [1, 3, 5].map(function (i) { return num(parseInt(c.substr(i, 2), 16) / 255); }).join(" "); }
  function hex4(v) { return ("000" + v.toString(16)).slice(-4); }
  function utf16(s) { var h = "FEFF"; for (var i = 0; i < s.length; i++) h += hex4(s.charCodeAt(i)); return "<" + h + ">"; }
  function trazo(d) {   // M, L, H, V, Q, C y Z absolutos: los únicos que genera src/devtools/marca.py
    var o = "", x = 0, y = 0, sx = 0, sy = 0, re = /([MLHVQCZ])([^MLHVQCZ]*)/g, m;
    while ((m = re.exec(d))) {
      var p = (m[2].match(/-?\d*\.?\d+/g) || []).map(Number), i = 0, c = m[1];
      if (c === "Z") { o += "h\n"; x = sx; y = sy; continue; }
      while (i < p.length) {
        if (c === "M" || c === "L") { x = p[i++]; y = p[i++]; o += num(x) + " " + num(y) + (c === "M" ? " m\n" : " l\n"); if (c === "M") { sx = x; sy = y; c = "L"; } }
        else if (c === "H") { x = p[i++]; o += num(x) + " " + num(y) + " l\n"; }
        else if (c === "V") { y = p[i++]; o += num(x) + " " + num(y) + " l\n"; }
        else {
          var q = c === "C" ? p.slice(i, i + 6) : [x + 2 / 3 * (p[i] - x), y + 2 / 3 * (p[i + 1] - y), p[i + 2] + 2 / 3 * (p[i] - p[i + 2]), p[i + 3] + 2 / 3 * (p[i + 1] - p[i + 3]), p[i + 2], p[i + 3]];
          i += c === "C" ? 6 : 4; o += q.map(num).join(" ") + " c\n"; x = q[4]; y = q[5];
        }
      }
    }
    return o;
  }
  function sinGlifo(s, w) { return Array.from(s).some(function (c) { return !D.fuentes[w].g[c]; }); }
  function comprimir(b) {
    if (!window.CompressionStream) return Promise.resolve(null);
    return new Response(new Blob([b]).stream().pipeThrough(new CompressionStream("deflate"))).arrayBuffer().then(function (r) { return new Uint8Array(r); });
  }
  function pdf(e, meta) {
    var enc = new TextEncoder(), usados = {}, enlaces = [], c = "1 0 0 -1 0 " + num(e.h) + " cm\n";
    if (e.o.some(function (i) { return i.k === "txt" && sinGlifo(i.s, i.w); })) return Promise.reject(Object.assign(new Error("El nombre tiene caracteres que esta tipografía no incluye."), { code: "glifo" }));
    e.o.forEach(function (i) {
      if (i.k === "rect") c += rgb(i.c) + " rg " + [i.x, i.y, i.w, i.h].map(num).join(" ") + " re f\n";
      else if (i.k === "path") c += "q " + rgb(i.c) + " rg " + num(i.tr[0]) + " 0 0 " + num(i.tr[0]) + " " + num(i.tr[1]) + " " + num(i.tr[2]) + " cm\n" + trazo(i.d) + "f Q\n";
      else if (i.k === "linea") c += rgb(i.c) + " RG " + num(i.a) + " w\n" + trazo(i.d) + "S\n";
      else {
        var g = D.fuentes[i.w].g, L = Array.from(i.s), an = ancho(i.s, i.w, i.tam), x = i.al === "end" ? i.x - an : i.x, tj = "";
        usados[i.w] = usados[i.w] || {};
        L.forEach(function (ch, k) {   // el ajuste entre letras (kerning) es el que aplica el navegador
          usados[i.w][ch] = g[ch]; tj += "<" + hex4(g[ch][0]) + ">";
          if (k < L.length - 1) { var aj = (ancho(ch, i.w, 1000) + ancho(L[k + 1], i.w, 1000)) - ancho(ch + L[k + 1], i.w, 1000); if (Math.abs(aj) > .5) tj += num(aj); }
        });
        c += "BT " + rgb(i.c) + " rg /F" + i.w + " " + num(i.tam) + " Tf 1 0 0 -1 " + num(x) + " " + num(i.y) + " Tm [" + tj + "] TJ ET\n";
        if (i.url) enlaces.push({ r: [x, e.h - i.y - i.tam * .3, x + an, e.h - i.y + i.tam * .9], u: i.url });
      }
    });
    var pesos = Object.keys(usados);
    return Promise.all([comprimir(enc.encode(c))].concat(pesos.map(function (w) { return comprimir(TTF[w]); }))).then(function (z) {
      var obj = [], partes = [], pos = 0, tabla = [];
      function poner(o) { obj.push(o); return obj.length; }
      function flujo(dic, bruto, comp) { return { dic: dic + (comp ? "/Filter/FlateDecode" : "") + "/Length " + (comp || bruto).length, b: comp || bruto }; }
      poner("<</Type/Catalog/Pages 2 0 R/Lang(es-ES)/ViewerPreferences<</DisplayDocTitle true>>>>"); poner("<</Type/Pages/Kids[3 0 R]/Count 1>>"); poner(null);
      var cont = poner(flujo("", enc.encode(c), z[0])), F = "";
      pesos.forEach(function (w, i) {
        var f = D.fuentes[w], gl = Object.keys(usados[w]), n = "GEOMEZ+Outfit-" + w;
        var ar = poner(flujo("/Length1 " + TTF[w].length, TTF[w], z[i + 1]));
        var de = poner("<</Type/FontDescriptor/FontName/" + n + "/Flags 32/FontBBox[" + f.caja.join(" ") + "]/ItalicAngle 0/Ascent " + f.asc + "/Descent " + f.desc + "/CapHeight " + f.cap + "/StemV " + Math.round(w / 5) + "/FontFile2 " + ar + " 0 R>>");
        var cid = poner("<</Type/Font/Subtype/CIDFontType2/BaseFont/" + n + "/CIDSystemInfo<</Registry(Adobe)/Ordering(Identity)/Supplement 0>>/CIDToGIDMap/Identity/DW 500/W[" + gl.map(function (g) { return usados[w][g][0] + "[" + usados[w][g][1] + "]"; }).join("") + "]/FontDescriptor " + de + " 0 R>>");
        var cm = "/CIDInit /ProcSet findresource begin 12 dict begin begincmap /CMapName /U def /CMapType 2 def 1 begincodespacerange <0000> <FFFF> endcodespacerange\n";
        for (var k = 0; k < gl.length; k += 100) { var t = gl.slice(k, k + 100); cm += t.length + " beginbfchar\n" + t.map(function (g) { return "<" + hex4(usados[w][g][0]) + "> <" + hex4(g.charCodeAt(0)) + ">"; }).join("\n") + "\nendbfchar\n"; }
        var tu = poner(flujo("", enc.encode(cm + "endcmap end end")));
        F += "/F" + w + " " + poner("<</Type/Font/Subtype/Type0/BaseFont/" + n + "/Encoding/Identity-H/DescendantFonts[" + cid + " 0 R]/ToUnicode " + tu + " 0 R>>") + " 0 R";
      });
      var an = enlaces.map(function (l) { return poner("<</Type/Annot/Subtype/Link/Border[0 0 0]/Rect[" + l.r.map(num).join(" ") + "]/A<</S/URI/URI(" + l.u + ")>>>>") + " 0 R"; }).join(" ");
      obj[2] = "<</Type/Page/Parent 2 0 R/MediaBox[0 0 " + num(e.w) + " " + num(e.h) + "]/Resources<</Font<<" + F + ">>>>/Contents " + cont + " 0 R/Annots[" + an + "]>>";
      var info = poner("<</Title" + utf16(meta.titulo) + "/Author" + utf16("GEOmez Academy") + "/Subject" + utf16(meta.asunto) + "/Creator" + utf16("GEOmez Academy, geo.jordigomez.es") + ">>");
      function anade(x) { var b = typeof x === "string" ? enc.encode(x) : x; partes.push(b); pos += b.length; }
      anade("%PDF-1.7\n"); anade(new Uint8Array([37, 226, 227, 207, 211, 10]));
      obj.forEach(function (o, i) {
        tabla.push(pos); anade((i + 1) + " 0 obj\n");
        if (typeof o === "string") anade(o); else { anade("<<" + o.dic + ">>\nstream\n"); anade(o.b); anade("\nendstream"); }
        anade("\nendobj\n");
      });
      var x0 = pos;
      anade("xref\n0 " + (obj.length + 1) + "\n0000000000 65535 f \n" + tabla.map(function (p) { return ("0000000000" + p).slice(-10) + " 00000 n \n"; }).join("") + "trailer\n<</Size " + (obj.length + 1) + "/Root 1 0 R/Info " + info + " 0 R>>\nstartxref\n" + x0 + "\n%%EOF\n");
      return new Blob(partes, { type: "application/pdf" });
    });
  }
  window.GeoDiploma = { cargar: cargar, escena: escena, svg: svg, pdf: pdf, png: png, titular: titular, fecha: fecha };
})();
