/* GEOmez Academy: diplomas (lista, vista imprimible y verificación).
   Los requisitos los comprueba el servidor al emitir; aquí solo se muestra lo que falta. */
(function () {
  "use strict";
  var P = window.GeoProgreso, N = window.GeoNube, C = window.GEO_CURSO, root = window.GEO.root;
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
    if (!P.sesion() || P.datos()) return;
    P.refrescar(true).catch(function (e) {
      if (!P.sesion() || P.datos()) return;
      est.classList.add("is-error"); est.hidden = false; est.textContent = "No hemos podido cargar tus diplomas. " + e.message + " ";
      var b = el("button", { type: "button", "class": "btn btn-secondary btn-small", text: "Reintentar" });
      b.addEventListener("click", function () { est.classList.remove("is-error"); est.textContent = "Cargando…"; cargar(est, alCargar); }); est.appendChild(b);
    });
  }

  /* ---------- lista */
  function lista() {
    var est = $("dip-estado"), dlg = $("dip-dialogo"), f = $("f-dip"), actual = null, EX = {};
    C.exams.forEach(function (x) { EX[x.id] = x; });
    function requisitos(q, d) {
      var L = d.lecciones || {}, n = q.lecciones.filter(function (i) { return L[i]; }).length;
      var r = [{ si: n === q.lecciones.length, t: n + " de " + q.lecciones.length + " lecciones completadas" }];
      q.examenes.forEach(function (e) {
        var m = P.mejor(e);
        r.push({ si: m != null && m >= C.dipMinimo, t: EX[e].t + ": " + (m == null ? "sin hacer" : "tu mejor nota es " + nota(m)), u: EX[e].u });
      });
      if (q.proyecto) { var k = C.project.filter(function (x) { var y = (d.proyecto || {})[x.id]; return y && y.s === "hecho"; }).length; r.push({ si: k === C.project.length, t: k + " de " + C.project.length + " entregables del proyecto hechos", u: "proyecto-final/" }); }
      return r;
    }
    function pintar() {
      var d = P.datos(); if (!P.sesion() || !d) return;
      est.hidden = true;
      C.diplomas.forEach(function (q) {
        var li = document.querySelector('[data-dip="' + q.id + '"]'), det = li.querySelector(".dip-detalle"), acc = li.querySelector(".dip-accion"), mio = (d.diplomas || {})[q.id], foco = acc.contains(document.activeElement);
        det.textContent = ""; acc.textContent = ""; li.classList.toggle("is-mio", !!mio);
        if (mio) {
          det.appendChild(el("p", { text: "Emitido el " + fecha(mio.f) + " a nombre de " + mio.n + "." }));
          acc.appendChild(el("a", { "class": "btn btn-primary", href: root + "diplomas/ver/#" + q.id, "aria-describedby": "dip-" + q.id, text: "Ver diploma" }));
          var c = el("button", { type: "button", "class": "btn btn-secondary btn-small", "data-pedir": q.id, "aria-describedby": "dip-" + q.id, text: "Corregir nombre" }); acc.appendChild(c);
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
    document.querySelector(".dips").addEventListener("click", function (e) {
      var b = e.target.closest("[data-pedir]"); if (!b) return;
      actual = b.getAttribute("data-pedir"); error(f, null);
      var mio = (P.datos().diplomas || {})[actual];
      $("d-nombre").value = mio ? mio.n : P.sesion().nombre || "";
      f.querySelector("[type=submit]").textContent = mio ? "Guardar nombre" : "Obtener diploma";
      dlg.showModal();
    });
    $("d-cancelar").addEventListener("click", function () { dlg.close(); });
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      if (f.getAttribute("aria-busy") === "true") return;
      if ($("d-nombre").value.trim().length < 2) return error(f, "Escribe el nombre que quieres que aparezca.");
      error(f, null); f.setAttribute("aria-busy", "true");
      var nuevo = !(P.datos().diplomas || {})[actual];
      P.refrescar(false).then(function () { return N.emitirDiploma(P.sesion().uid, actual, $("d-nombre").value); }).then(function () { return P.refrescar(true); }).then(function () {
        dlg.close();
        if (nuevo) location.href = root + "diplomas/ver/#" + actual; else P.aviso("Nombre corregido en el diploma.");
      }).catch(function (x) { error(f, x.message); }).then(function () { f.removeAttribute("aria-busy"); });
    });
    document.addEventListener("geo:progreso", pintar); pintar(); cargar(est);
  }

  /* ---------- diploma */
  function ver() {
    var est = $("ver-estado"), caja = $("ver");
    function pintar() {
      var d = P.datos(); if (!P.sesion() || !d) return;
      var x = (d.diplomas || {})[location.hash.slice(1)];
      caja.hidden = !x; est.hidden = !!x;
      if (!x) { est.textContent = "Todavía no tienes este diploma. "; est.appendChild(el("a", { href: root + "diplomas/", text: "Ver qué falta" })); return; }
      $("v-nombre").textContent = x.n; $("v-nombre").classList.toggle("largo", x.n.length > 28);
      $("v-titulo").textContent = x.t; $("v-horas").textContent = x.h + " horas"; $("v-nota").textContent = nota(x.m) + " sobre 10";
      $("v-fecha").textContent = fecha(x.f); $("v-codigo").textContent = x.c;
      document.title = "Diploma " + x.t + ", " + x.n;   // nombre propuesto al guardar en PDF
    }
    $("v-imprimir").addEventListener("click", function () { window.print(); });
    $("v-copiar").addEventListener("click", function () {
      var u = new URL(root + "diplomas/verificar/", location.href).href + "#" + $("v-codigo").textContent;
      navigator.clipboard.writeText(u).then(function () { P.aviso("Enlace copiado."); }, function () { P.aviso("No se ha podido copiar. El enlace es " + u); });
    });
    window.addEventListener("hashchange", pintar); document.addEventListener("geo:progreso", pintar); pintar(); cargar(est);
  }

  /* ---------- verificación */
  function verificar() {
    var f = $("f-verificar"), z = $("w-resultado");
    f.addEventListener("submit", function (e) {
      e.preventDefault(); z.textContent = "";
      if (!$("w-codigo").value.trim()) return error(f, "Escribe el código del diploma.");
      error(f, null); z.textContent = "Comprobando…";
      N.verificarDiploma($("w-codigo").value).then(function (x) {
        z.textContent = "";
        var filas = [["Nombre", x.n], ["Formación", x.t], ["Estudio estimado", x.h + " horas"], ["Nota", nota(x.m) + " sobre 10"], ["Fecha", fecha(x.f)], ["Código", x.c]];
        z.appendChild(el("div", { "class": "verif" }, [el("p", { text: "Diploma emitido por GEOmez Academy" }), el("dl", {}, filas.reduce(function (a, r) { return a.concat([el("dt", { text: r[0] }), el("dd", { text: r[1] })]); }, []))]));
      }, function (x) { z.textContent = ""; error(f, x.message); });
    });
    if (location.hash.length > 4) { $("w-codigo").value = decodeURIComponent(location.hash.slice(1)); f.requestSubmit(); }
  }
  if ($("dip-dialogo")) lista(); else if ($("ver")) ver(); else verificar();
})();
