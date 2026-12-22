/* GEOmez Academy: diplomas (lista, descarga y verificación).
   Los requisitos los comprueba el servidor al emitir; aquí solo se muestra lo que falta. */
(function () {
  "use strict";
  var P = window.GeoProgreso, N = window.GeoNube, C = window.GEO_CURSO, G = window.GeoDiploma, root = window.GEO.root;
  function $(id) { return document.getElementById(id); }
  function el(tag, props, hijos) {
    var e = document.createElement(tag); props = props || {};
    Object.keys(props).forEach(function (k) { if (k === "text") e.textContent = props[k]; else e.setAttribute(k, props[k]); });
    (hijos || []).forEach(function (h) { e.appendChild(h); });
    return e;
  }
  function fecha(t) { return new Date(t).toLocaleDateString("es-ES", { day: "numeric", month: "long", year: "numeric" }); }
  function nota(m) { return (m / 10).toFixed(1).replace(".", ","); }
  function error(f, t) { var p = f.querySelector(".form-error"), i = f.querySelector("input"); p.textContent = t || ""; p.hidden = !t; if (t) { i.setAttribute("aria-invalid", "true"); i.focus(); } else i.removeAttribute("aria-invalid"); }
  function cargar(est, alCargar) {
    if (!P.sesion()) return;
    P.refrescar(true).catch(function (e) {   // siempre recién leído: los requisitos dependen de notas que pone el servidor
      if (!P.sesion() || P.datos()) return;
      est.classList.add("is-error"); est.hidden = false; est.textContent = "No hemos podido cargar tus diplomas. " + e.message + " ";
      var b = el("button", { type: "button", "class": "btn btn-secondary btn-small", text: "Reintentar" });
      b.addEventListener("click", function () { est.classList.remove("is-error"); est.textContent = "Cargando…"; cargar(est, alCargar); }); est.appendChild(b);
    });
  }

  /* ---------- nombre y visibilidad: el mismo diálogo para pedirlo y para corregirlo */
  function dialogo(alGuardar) {
    var dlg = $("dip-dialogo"), f = $("f-dip"), actual = null;
    $("d-cancelar").addEventListener("click", function () { dlg.close(); });
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      if (f.getAttribute("aria-busy") === "true") return;
      if ($("d-nombre").value.trim().length < 2) return error(f, "Escribe el nombre y los apellidos que quieres que aparezcan.");
      error(f, null); f.setAttribute("aria-busy", "true");
      var nuevo = !(P.datos().diplomas || {})[actual];
      P.refrescar(false).then(function () { return N.emitirDiploma(P.sesion().uid, actual, $("d-nombre").value, $("d-publico").checked); }).then(function () { return P.refrescar(true); }).then(function () {
        dlg.close(); alGuardar(actual, nuevo);
      }).catch(function (x) { error(f, x.message); }).then(function () { f.removeAttribute("aria-busy"); });
    });
    return function (id) {
      var mio = (P.datos().diplomas || {})[id]; actual = id; error(f, null);
      $("d-nombre").value = mio ? mio.n : P.sesion().nombre || ""; $("d-publico").checked = !!(mio && mio.p);
      f.querySelector("[type=submit]").textContent = mio ? "Guardar" : "Obtener diploma";
      dlg.showModal();
    };
  }
  function descargar(blob, nombre) {
    var a = el("a", { href: URL.createObjectURL(blob), download: nombre }); document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 60000);
  }
  function archivo(x) { return "diploma-geomez-academy-" + x.c.toLowerCase(); }

  /* ---------- lista */
  function lista() {
    var est = $("dip-estado"), EX = {}, muestra = null;
    var pedir = dialogo(function (id, nuevo) { if (nuevo) location.href = root + "diplomas/ver/#" + id; else P.aviso("Diploma actualizado."); });
    C.exams.forEach(function (x) { EX[x.id] = x; });
    function requisitos(q, d) {
      var L = d.lecciones || {}, n = q.lecciones.filter(function (i) { return L[i]; }).length;
      var r = [{ si: n === q.lecciones.length, t: n + " de " + q.lecciones.length + " lecciones completadas" }];
      q.examenes.forEach(function (e) {
        var v = ((d.evaluaciones || {})[e] || {}).v, m = P.mejor(e);   // v: nota corregida por el servidor
        r.push({ si: v >= C.dipMinimo, t: EX[e].t + ": " + (v != null ? "tu mejor nota es " + nota(v) : m == null ? "sin hacer" : "repítelo para validar la nota, que es anterior a la corrección en el servidor"), u: EX[e].u });
      });
      if (q.proyecto) { var k = C.project.filter(function (x) { var y = (d.proyecto || {})[x.id]; return y && y.s === "hecho"; }).length; r.push({ si: k === C.project.length, t: k + " de " + C.project.length + " entregables del proyecto hechos", u: "proyecto-final/" }); }
      return r;
    }
    function pintarMuestra() {
      var d = P.datos(), q = C.diplomas.filter(function (x) { return x.proyecto; })[0], x = P.sesion() && d && (d.diplomas || {})[q.id], n = P.sesion() && P.sesion().nombre;
      var y = x ? Object.assign({ id: q.id }, x) : { id: q.id, n: n || "Nombre y apellidos", t: q.nombre, h: q.horas, c: "GM-XXXXX-XXXXX" };
      if (muestra === JSON.stringify(y)) return; muestra = JSON.stringify(y);
      G.cargar().then(function () { var z = $("dip-muestra"); z.textContent = ""; z.appendChild(G.svg(G.escena(y, "a4"), x ? "Tu Diploma de Finalización, a nombre de " + x.n : "Muestra del Diploma de Finalización")); }).catch(function () { muestra = null; });
    }
    function pintar() {
      pintarMuestra();
      var d = P.datos(); if (!P.sesion() || !d) return;
      est.hidden = true;
      C.diplomas.forEach(function (q) {
        var li = document.querySelector('[data-dip="' + q.id + '"]'), det = li.querySelector(".dip-detalle"), acc = li.querySelector(".dip-accion"), mio = (d.diplomas || {})[q.id], foco = acc.contains(document.activeElement);
        det.textContent = ""; acc.textContent = ""; li.classList.toggle("is-mio", !!mio);
        if (mio) {
          det.appendChild(el("p", { text: "Finalizado el " + fecha(mio.f) + ", a nombre de " + mio.n + "." }));
          acc.appendChild(el("a", { "class": "btn btn-primary", href: root + "diplomas/ver/#" + q.id, "aria-describedby": "dip-" + q.id, text: "Ver y descargar" }));
          acc.appendChild(el("button", { type: "button", "class": "btn btn-secondary", "data-pedir": q.id, "aria-describedby": "dip-" + q.id, text: "Cambiar nombre o visibilidad" }));
        } else {
          var r = requisitos(q, d), listo = r.every(function (x) { return x.si; });
          det.appendChild(el("ul", { "class": "dip-falta" }, r.map(function (x) {
            return el("li", x.si ? { "class": "is-done" } : {}, [el("span", { "class": "marca", "aria-hidden": "true" }), x.u && !x.si ? el("a", { href: root + x.u, text: x.t }) : el("span", { text: x.t }), el("span", { "class": "visually-hidden", text: x.si ? " (cumplido)" : " (pendiente)" })]);
          })));
          if (listo) acc.appendChild(el("button", { type: "button", "class": "btn btn-primary", "data-pedir": q.id, "aria-describedby": "dip-" + q.id, text: "Obtener diploma" }));
        }
        if (foco && acc.firstChild) acc.firstChild.focus();
      });
    }
    document.querySelector(".main").addEventListener("click", function (e) { var b = e.target.closest("[data-pedir]"); if (b) pedir(b.getAttribute("data-pedir")); });
    document.addEventListener("geo:progreso", pintar); pintar(); cargar(est);
  }

  /* ---------- diploma */
  function ver() {
    var est = $("ver-estado"), caja = $("ver"), actual = null, pintado = null;
    var pedir = dialogo(function () { P.aviso("Diploma actualizado."); });
    function verificacion() { return new URL(root + "diplomas/verificar/", location.href).href + "#" + actual.c; }
    function pintar() {
      var d = P.datos(); if (!P.sesion() || !d) return;
      var id = location.hash.slice(1), x = Object.prototype.hasOwnProperty.call(d.diplomas || {}, id) ? d.diplomas[id] : null;
      caja.hidden = !x; est.hidden = !!x;
      if (!x) { est.textContent = "Todavía no tienes este diploma. "; est.appendChild(el("a", { href: root + "diplomas/", text: "Ver qué falta" })); return; }
      actual = Object.assign({ id: id }, x);
      $("v-publico").textContent = x.p ? "Quien tenga el identificador " + x.c + " puede comprobar que es auténtico y que está a tu nombre." : "Quien tenga el identificador " + x.c + " puede comprobar que es auténtico. Tu nombre no se muestra porque no lo has autorizado.";
      var t = new Date(x.f), q = new URLSearchParams({ startTask: "CERTIFICATION_NAME", name: G.titular(id) + (id === "curso" ? " en " : ": ") + x.t, organizationName: "GEOmez Academy", issueYear: t.getFullYear(), issueMonth: t.getMonth() + 1, certUrl: verificacion(), certId: x.c });
      $("v-linkedin").href = "https://www.linkedin.com/profile/add?" + q;
      document.title = G.titular(id) + ", " + x.n;
      if (pintado === JSON.stringify(actual)) return; pintado = JSON.stringify(actual);
      G.cargar().then(function () {
        [["v-hoja", "a4", G.titular(id) + " en " + x.t + " a nombre de " + x.n + ". Finalizado el " + fecha(x.f) + ". " + x.h + " horas. Identificador " + x.c + "."], ["v-redes", "redes", "Vista previa de la imagen para redes"]].forEach(function (k) { var z = $(k[0]); z.textContent = ""; z.appendChild(G.svg(G.escena(actual, k[1]), k[2])); });
      }).catch(function (e) { pintado = null; P.aviso(e.message); });
    }
    function boton(id, f) {
      $(id).addEventListener("click", function () {
        var b = $(id); if (b.getAttribute("aria-busy") === "true") return; b.setAttribute("aria-busy", "true");
        G.cargar().then(f).catch(function (e) {
          if (e.code === "glifo") { P.aviso("Tu nombre usa letras que esta tipografía no incluye. En la ventana de impresión, elige «Guardar como PDF»."); window.print(); } else P.aviso("No se ha podido crear el archivo. " + e.message);
        }).then(function () { b.removeAttribute("aria-busy"); });
      });
    }
    boton("v-pdf", function () {
      return G.pdf(G.escena(actual, "a4"), { titulo: G.titular(actual.id) + ", " + actual.n, asunto: actual.t + ". Identificador " + actual.c }).then(function (b) { descargar(b, archivo(actual) + ".pdf"); });
    });
    boton("v-png", function () { return G.png(G.escena(actual, "redes"), 2).then(function (b) { descargar(b, archivo(actual) + ".png"); }); });
    $("v-editar").addEventListener("click", function () { pedir(actual.id); });
    $("v-copiar").addEventListener("click", function () {
      navigator.clipboard.writeText(verificacion()).then(function () { P.aviso("Enlace copiado."); }, function () { P.aviso("No se ha podido copiar. El enlace es " + verificacion()); });
    });
    window.addEventListener("hashchange", pintar); document.addEventListener("geo:progreso", pintar); pintar(); cargar(est);
  }

  /* ---------- verificación */
  function verificar() {
    var f = $("f-verificar"), z = $("w-resultado");
    f.addEventListener("submit", function (e) {
      e.preventDefault(); z.textContent = "";
      if (!$("w-codigo").value.trim()) return error(f, "Escribe el identificador del diploma.");
      error(f, null); z.textContent = "Comprobando…";
      N.verificarDiploma($("w-codigo").value).then(function (x) {
        z.textContent = "";
        var filas = [["Formación", x.t], ["Alumno", x.n || "No ha autorizado mostrar su nombre"], ["Finalizado", fecha(x.f)], ["Duración", x.h + " horas"], ["Identificador", x.c]];
        z.appendChild(el("div", { "class": "verif" }, [el("p", { text: "Diploma auténtico, expedido por GEOmez Academy" }), el("dl", {}, filas.reduce(function (a, r) { return a.concat([el("dt", { text: r[0] }), el("dd", { text: r[1] })]); }, []))]));
      }, function (x) { z.textContent = ""; error(f, x.message); });
    });
    if (location.hash.length > 4) { $("w-codigo").value = decodeURIComponent(location.hash.slice(1)); f.requestSubmit(); }
  }
  if ($("ver")) ver(); else if ($("dip-dialogo")) lista(); else verificar();
})();
