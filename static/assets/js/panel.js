/* GEOmez Academy: panel «Mi aprendizaje». Pinta los datos de progress.js; no hace peticiones propias. */
(function () {
  "use strict";
  var P = window.GeoProgreso, C = window.GEO_CURSO, root = window.GEO.root;
  function $(id) { return document.getElementById(id); }
  var est = $("panel-estado"), datos = $("panel-datos"), L = {}, M = {}, X = {};
  C.lessons.forEach(function (l) { L[l.id] = l; }); C.modules.forEach(function (m) { M[m.n] = m; }); C.exams.forEach(function (e) { X[e.id] = e; });

  function el(tag, props, hijos) {
    var e = document.createElement(tag); props = props || {};
    Object.keys(props).forEach(function (k) { if (k === "text") e.textContent = props[k]; else if (k === "class") e.className = props[k]; else e.setAttribute(k, props[k]); });
    (hijos || []).forEach(function (h) { e.appendChild(typeof h === "string" ? document.createTextNode(h) : h); });
    return e;
  }
  function fecha(t) { return new Date(t).toLocaleDateString("es-ES", { day: "numeric", month: "short", year: "numeric" }); }
  function nota(n, d) { return (n / d * 10).toFixed(1).replace(".", ","); }
  function pon(id, nodos) { var z = $(id); z.textContent = ""; nodos.forEach(function (n) { z.appendChild(n); }); }
  function vacio(texto, enlace, href) { return el("p", { "class": "vacio" }, [texto + " "].concat(enlace ? [el("a", { href: root + href, text: enlace })] : [])); }
  function horas(min) { return String(Math.round(min / 6) / 10).replace(".", ","); }

  function continuar(d, hechas) {
    var s = P.siguiente();
    var n = C.lessons.filter(function (l) { return hechas[l.id]; }), min = n.reduce(function (a, l) { return a + l.min; }, 0), total = C.lessons.reduce(function (a, l) { return a + l.min; }, 0);
    var completos = C.modules.filter(function (m) { return C.lessons.every(function (l) { return l.m !== m.n || hechas[l.id]; }); }).length;
    // con alguna lección pendiente nunca se muestra 100 %
    $("k-pct").textContent = (n.length === C.lessons.length ? 100 : Math.min(99, Math.round(min / total * 100))) + " %";
    $("k-lec").textContent = n.length + " de " + C.lessons.length;
    $("k-mod").textContent = completos + " de " + C.modules.length;
    $("k-horas").textContent = horas(min) + " de " + Math.round(total / 60);
    if (!s) {
      $("h-continuar").textContent = "Has completado las " + C.lessons.length + " lecciones"; $("c-titulo").textContent = "Remata con el examen y el proyecto final";
      $("c-detalle").textContent = ""; $("c-enlace").textContent = "Hacer el examen final"; $("c-enlace").href = root + X.final.u; return;
    }
    $("h-continuar").textContent = { seguir: "Continúa donde lo dejaste", siguiente: "Tu siguiente lección", empezar: "Tu primera lección" }[s.tipo];
    $("c-titulo").textContent = s.l.c + " " + s.l.t;
    $("c-detalle").textContent = "Módulo " + s.l.m + ". " + M[s.l.m].t + ". " + s.l.min + " min" + (s.tipo === "seguir" && d.ultima.t ? ". Última visita: " + fecha(d.ultima.t) : "") + ".";
    $("c-enlace").textContent = { seguir: "Continuar", siguiente: "Ir a la lección", empezar: "Empezar" }[s.tipo];
    $("c-enlace").href = root + s.l.u + (s.s ? "#" + s.s : "");
  }

  function evaluaciones(d) {
    var ids = {}; Object.keys(d.evaluaciones || {}).forEach(function (e) { ids[e] = 1; }); Object.keys(d.intentos || {}).forEach(function (k) { ids[d.intentos[k].e] = 1; });
    var filas = Object.keys(ids).map(function (id) { return { id: id, ref: X[id] || L[id], xs: P.intentosDe(id) }; }).filter(function (f) { return f.ref; })
      .sort(function (a, b) { return (b.xs[0] ? b.xs[0].t : 0) - (a.xs[0] ? a.xs[0].t : 0); });
    if (!filas.length) return pon("p-eval", [vacio("Todavía no has terminado ninguna evaluación. Al acabar una, la nota aparecerá aquí.", "Hacer la evaluación inicial", X.inicial.u)]);
    var cuerpo = el("tbody", {}, filas.map(function (f) {
      var x = X[f.id], t = x ? x.t : "Preguntas de la lección " + f.ref.c + " " + f.ref.t, u = f.xs[0];
      var celda = el("td", {}, [el("a", { href: root + f.ref.u + (x ? "" : "#evaluacion"), text: t })]);
      if (f.xs.length > 1) celda.appendChild(el("details", { "class": "hist" }, [el("summary", { text: "Ver " + f.xs.length + " intentos" }),
        el("ul", {}, f.xs.map(function (i) { return el("li", { text: fecha(i.t) + ": " + nota(i.n, i.d) + " (" + i.n + " de " + i.d + ")" }); }))]));
      return el("tr", {}, [celda, el("td", { "class": "num", text: u ? nota(u.n, u.d) : "–" }), el("td", { "class": "num", text: (P.mejor(f.id) / 10).toFixed(1).replace(".", ",") }), el("td", { "class": "num", text: u ? fecha(u.t) : "–" })]);
    }));
    pon("p-eval", [el("div", { "class": "table-wrap", tabindex: "0", role: "region", "aria-label": "Historial de notas" }, [el("table", {}, [el("thead", {}, [el("tr", {}, ["Evaluación", "Última nota", "Mejor nota", "Último intento"].map(function (t, i) { return el("th", i ? { scope: "col", "class": "num", text: t } : { scope: "col", text: t }); }))]), cuerpo])])]);
  }

  function diplomas(d) {
    var D = d.diplomas || {}, mios = C.diplomas.filter(function (q) { return D[q.id]; });
    var enlace = el("p", {}, [el("a", { href: root + "diplomas/", text: mios.length ? "Ver todos los diplomas y sus requisitos" : "Ver los requisitos" })]);
    if (!mios.length) return pon("p-dip", [el("p", { "class": "vacio", text: "Obtendrás uno al terminar cada bloque y aprobar su examen, y otro por el curso completo." }), enlace]);
    pon("p-dip", [el("ul", { "class": "lista-marc" }, mios.map(function (q) { return el("li", {}, [el("div", {}, [el("a", { href: root + "diplomas/ver/#" + q.id, text: q.nombre }), el("small", { text: "Emitido el " + fecha(D[q.id].f) })])]); })), enlace]);
  }

  function marcador(k) {   // l001 | l001#sección | g:término | s:fuente
    var p = k.split("#"), l = L[p[0]], id = k.slice(2);
    if (l) return { t: l.c + " " + l.t, s: p[1] ? "Sección: " + p[1].replace(/-/g, " ") : "Lección", u: l.u + (p[1] ? "#" + p[1] : "") };
    if (k.indexOf("g:") === 0 && C.terms[id]) return { t: C.terms[id], s: "Glosario", u: "glosario/#" + id };
    if (k.indexOf("s:") === 0 && C.sources[id]) return { t: C.sources[id], s: "Biblioteca", u: "biblioteca/#" + id };
    return null;
  }
  function marcadores(d) {
    var ks = Object.keys(d.marcadores || {}).filter(marcador).sort(function (a, b) { return d.marcadores[b].t - d.marcadores[a].t; });
    if (!ks.length) return pon("p-marc", [vacio("Guarda aquí lecciones, secciones, términos o fuentes con el icono de marcador que verás junto a cada uno.")]);
    pon("p-marc", [el("ul", { "class": "lista-marc" }, ks.map(function (k) {
      var m = marcador(k), b = el("button", { type: "button", "class": "icon-btn", "data-quitar": k, "aria-label": "Quitar de tus marcadores: " + m.t, title: "Quitar" });
      b.innerHTML = '<svg class="icon" aria-hidden="true"><use href="#i-trash-2"></use></svg>';
      return el("li", {}, [el("div", {}, [el("a", { href: root + m.u, text: m.t }), el("small", { text: m.s })]), b]);
    }))]);
  }
  $("p-marc").addEventListener("click", function (e) {
    var b = e.target.closest("[data-quitar]"); if (!b) return;
    P.marcar(b.getAttribute("data-quitar"), false); P.aviso("Quitado de tus marcadores."); $("h-marc").focus();
  });

  function trabajos(d) {
    var e = d.ejercicios || {}, ids = Object.keys(e).filter(function (k) { return L[k]; }), curso = ids.filter(function (k) { return e[k].s === "curso"; }), hechos = ids.length - curso.length;
    if (!ids.length) pon("p-ejer", [vacio("Cada lección tiene un ejercicio práctico. Márcalo como «En curso» o «Hecho» en la propia lección y lo verás aquí.")]);
    else {
      var z = [el("p", { text: hechos + (hechos === 1 ? " hecho y " : " hechos y ") + curso.length + " en curso, de " + C.lessons.length + "." })];
      if (curso.length) z.push(el("ul", { "class": "plain-list" }, curso.map(function (k) { return el("li", {}, [el("a", { href: root + L[k].u + "#ejercicio-practico", text: L[k].c + " " + L[k].t })]); })));
      pon("p-ejer", z);
    }
    var y = d.proyecto || {}, n = function (s) { return C.project.filter(function (x) { return y[x.id] && y[x.id].s === s; }).length; };
    $("p-proy").textContent = n("hecho") || n("curso") ? n("hecho") + " de " + C.project.length + " entregables hechos y " + n("curso") + " en curso." : "Todavía no has empezado. El proyecto aplica la metodología completa a una empresa real.";
  }

  function pintar() {
    var d = P.datos(); if (!P.sesion() || !d) return;
    est.hidden = true; datos.hidden = false;
    continuar(d, d.lecciones || {}); diplomas(d); evaluaciones(d); marcadores(d); trabajos(d);
  }
  function cargar() {
    if (!P.sesion() || P.datos()) return;
    est.className = "panel-estado"; est.textContent = "Cargando tu progreso…";
    P.refrescar(true).catch(function (e) {
      if (!P.sesion() || P.datos()) return;
      est.classList.add("is-error"); est.textContent = "No hemos podido cargar tu progreso. " + e.message + " ";
      var b = el("button", { type: "button", "class": "btn btn-secondary btn-small", text: "Reintentar" }); b.addEventListener("click", cargar); est.appendChild(b);
    });
  }
  document.addEventListener("geo:progreso", pintar);
  pintar(); cargar();
  if (location.hash && !datos.hidden) { var h = $(location.hash.slice(1)); if (h) h.scrollIntoView(); }
})();
