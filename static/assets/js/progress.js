/* GEOmez Academy: progreso del alumno.
   - Sin sesión no se guarda nada de forma permanente: la acción queda en espera en esta pestaña
     (sessionStorage) y se añade a la cuenta si el alumno inicia sesión.
   - Con sesión, cada cambio se aplica al momento sobre una copia local y se envía al servidor elemento a elemento.
     Si no hay conexión, el cambio queda en cola y se envía después.
   Las peticiones al servidor están aisladas en cloud.js. */
(function () {
  "use strict";
  var N = window.GeoNube;
  var html = document.documentElement, root = document.body.getAttribute("data-root") || "";
  var K = { sesion: "geo:sesion", datos: "geo:datos", cola: "geo:cola", espera: "geo:espera", volver: "geo:volver" };
  var MAX_INTENTOS = 10, FRESCO = 10000;

  /* ---------- almacenamiento local tolerante a fallos */
  function leerLS(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } }
  function ponerLS(k, v) { try { if (v == null) localStorage.removeItem(k); else localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } }
  function leerSS(k) { try { return JSON.parse(sessionStorage.getItem(k)); } catch (e) { return null; } }
  function ponerSS(k, v) { try { if (v == null) sessionStorage.removeItem(k); else sessionStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* sin almacenamiento */ } }
  function azar() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 8); }

  var sesion = leerLS(K.sesion), guardada = leerLS(K.datos);
  if (sesion && !sesion.uid) sesion = null;
  var doc = sesion && guardada && guardada.uid === sesion.uid ? guardada.doc : null;   // null: aún no se ha leído
  var sync = { estado: "ok", texto: "" };

  /* ---------- operaciones: { id, p: ruta, v: valor } o { id, p: ruta, x: 1 } para borrar */
  function aplicar(d, op, borrar) {
    var o = d, p = op.p, i;
    for (i = 0; i < p.length - 1; i++) o = (o[p[i]] && typeof o[p[i]] === "object") ? o[p[i]] : (o[p[i]] = {});
    if (op.x) { if (borrar) delete o[p[i]]; else o[p[i]] = undefined; } else {
      var v = JSON.parse(JSON.stringify(op.v)); delete v.r;                                  // las respuestas solo viajan al servidor
      o[p[i]] = p[0] === "evaluaciones" ? Object.assign({}, o[p[i]], v) : v;              // conserva la nota validada
    }
  }
  function cola() { return leerLS(K.cola) || []; }
  function emitir() { document.dispatchEvent(new CustomEvent("geo:progreso")); }
  function ponerSync(e, t) { sync = { estado: e, texto: t || "" }; document.dispatchEvent(new CustomEvent("geo:sync", { detail: sync })); }

  function guardar(ops, opciones) {
    ops = ops.map(function (o) { return o.x ? { id: azar(), p: o.p, x: 1 } : { id: azar(), p: o.p, v: o.v }; });
    if (!sesion) {
      ponerSS(K.espera, (leerSS(K.espera) || []).concat(ops).slice(-60));
      return false;
    }
    var g = leerLS(K.datos);
    if (g && g.uid === sesion.uid) doc = g.doc;        // otra pestaña pudo guardar algo
    doc = doc || { v: 1 };
    ops.forEach(function (o) { aplicar(doc, o, true); });
    ponerLS(K.datos, { uid: sesion.uid, doc: doc, leido: (g && g.leido) || 0 });
    if (!ponerLS(K.cola, cola().concat(ops))) ponerSync("error", "Este navegador no permite guardar datos.");
    emitir();
    if (opciones && opciones.ya) { clearTimeout(temporizador); enviar().catch(function () {}); } else programarEnvio(600);
    return true;
  }

  /* ---------- servidor */
  function motivo(e) {
    var c = e && e.code;
    if (c === "sesion") return "sesion";
    if (c === "demasiados") return "pausa";
    if (c === "formato" || c === "tope" || c === "tamano") return "rechazo";
    return "red";
  }
  function fallo(e) {
    var m = motivo(e);
    if (m === "sesion") {
      cerrarLocal(true);
      aviso("Tu sesión ha caducado. Vuelve a entrar para seguir guardando tu progreso.", { enlace: "Iniciar sesión", href: root + "cuenta/" });
      return;
    }
    if (m === "rechazo") ponerSync("error", "El servidor no ha aceptado el último cambio y no se ha guardado: " + e.message);
    else if (m === "pausa") ponerSync("espera", "Has hecho muchos cambios seguidos. Están en este dispositivo y se enviarán en unos minutos.");
    else ponerSync("espera", "Sin conexión con el servidor. Tus cambios están en este dispositivo y se enviarán al recuperarla.");
    reintento = Math.min((reintento || 5000) * 2, 300000);
    if (cola().length) programarEnvio(m === "pausa" ? 300000 : reintento);
  }
  var turno = Promise.resolve(), temporizador = null, reintento = 0;
  function enTurno(f) { var p = turno.then(f); turno = p.catch(function () {}); return p; }   // lecturas y escrituras, de una en una
  function programarEnvio(ms) {
    clearTimeout(temporizador);
    temporizador = setTimeout(function () { enviar().catch(function () {}); }, ms);
  }
  function quitarDeCola(ops) {
    var hechas = {}; ops.forEach(function (o) { hechas[o.id] = 1; });
    var resto = cola().filter(function (o) { return !hechas[o.id]; });
    ponerLS(K.cola, resto.length ? resto : null);
    return resto.length;
  }
  function limpias(ops) {   // solo el último cambio de cada elemento
    var ult = {}; ops.forEach(function (o) { ult[o.p.join("|")] = o.x ? { p: o.p, x: 1 } : { p: o.p, v: o.v }; });
    return Object.keys(ult).map(function (k) { return ult[k]; });
  }
  function enviarUnaAUna(ops, uid) {   // si el servidor rechaza un lote, aísla el cambio que no es válido y conserva los demás
    var malo = null;
    return ops.reduce(function (p, o) {
      return p.then(function () { return N.guardar(uid, limpias([o])); }).catch(function (e) { if (motivo(e) !== "rechazo") throw e; malo = e; }).then(function () { quitarDeCola([o]); });
    }, Promise.resolve()).then(function () { if (malo) throw malo; });
  }
  function enviar() {
    return enTurno(function () {
      var ops = cola().slice(0, 400), uid = sesion && sesion.uid;
      if (!uid || !ops.length) return null;
      ponerSync("guardando", "Guardando…");
      return N.guardar(uid, limpias(ops)).then(function () { return quitarDeCola(ops); }, function (e) {
        if (motivo(e) !== "rechazo") throw e;
        return enviarUnaAUna(ops, uid).then(function () { return cola().length; });
      }).then(function (quedan) {
        reintento = 0; ponerSync("ok", "Progreso guardado");
        if (quedan) programarEnvio(200);
      });
    }).catch(function (e) { fallo(e); throw e; });
  }
  function leer() {
    return enTurno(function () {
      var uid = sesion && sesion.uid;
      if (!uid) return null;
      return N.leer(uid).then(function (d) {
        if (!sesion || sesion.uid !== uid) return;
        doc = d || { v: 1 };
        cola().forEach(function (o) { aplicar(doc, o, true); });
        ponerLS(K.datos, { uid: sesion.uid, doc: doc, leido: Date.now() });
        if (doc.ajustes) adoptarAjustes(doc.ajustes);
        if (!cola().length) ponerSync("ok", "Progreso guardado");
        emitir();
      });
    }).catch(function (e) { fallo(e); throw e; });
  }
  function refrescar(forzar) {
    if (!sesion) return Promise.resolve();
    var g = leerLS(K.datos), p = cola().length ? enviar() : Promise.resolve();
    return p.then(function () { return forzar || !doc || !g || Date.now() - g.leido > FRESCO ? leer() : null; });
  }

  /* ---------- sesión */
  function abrir(u) {      // tras iniciar sesión: lee la cuenta y añade lo que estaba en espera
    var mismo = leerLS(K.datos), otra = !mismo || mismo.uid !== u.uid;
    if (otra) { ponerLS(K.cola, null); ponerLS(K.datos, null); }
    sesion = { uid: u.uid, nombre: u.nombre, correo: u.correo }; doc = null;
    ponerLS(K.sesion, sesion); html.setAttribute("data-sesion", "si");
    var espera = leerSS(K.espera) || [];
    if (espera.length) { ponerSS(K.espera, null); guardar(espera); doc = null; }
    return (cola().length ? enviar() : Promise.resolve()).then(leer).then(function () { return espera.length; });
  }
  function cerrarLocal(conservarCola) {
    var g = leerLS(K.sesion), ajena = g && sesion && g.uid !== sesion.uid;   // en otra pestaña ha entrado otra persona
    sesion = null; doc = null;
    if (ajena) { location.reload(); return; }
    ponerLS(K.sesion, null);
    if (!conservarCola) { ponerLS(K.datos, null); ponerLS(K.cola, null); }
    html.setAttribute("data-sesion", "no"); clearTimeout(temporizador);
    emitir();
  }
  function salir() {
    return (cola().length ? enviar() : Promise.resolve()).then(function () { return true; }, function () {
      return window.confirm("Hay cambios que todavía no se han podido enviar. Si cierras la sesión ahora, se perderán. ¿Cerrar de todos modos?");
    }).then(function (seguir) {
      if (!seguir) return false;
      return N.salir().then(function () { cerrarLocal(false); return true; });
    });
  }

  /* ---------- ajustes */
  function adoptarAjustes(x) {
    var a = window.GEO.ajustes;
    ["tema", "letra", "tam", "atajos"].forEach(function (k) { if (x[k] !== undefined) a[k] = x[k]; });
    window.GEO.guardarAjustes(); window.GEO.aplicarAjustes();
    document.dispatchEvent(new CustomEvent("geo:ajustes"));
  }
  document.addEventListener("geo:ajuste-cambiado", function (e) {
    if (sesion && e.detail.k !== "foco") guardar([{ p: ["ajustes", e.detail.k], v: e.detail.v }]);
  });

  /* ---------- consultas */
  function m(k) { return (doc && doc[k]) || {}; }
  function intentosDe(id) {
    var I = m("intentos");
    return Object.keys(I).filter(function (k) { return I[k].e === id; }).map(function (k) { return { id: k, e: id, n: I[k].n, d: I[k].d, t: I[k].t }; }).sort(function (a, b) { return b.t - a.t; });
  }
  function mejor(id) {
    var xs = intentosDe(id).map(function (i) { return Math.round(i.n / i.d * 100); }), r = m("evaluaciones")[id];
    if (r && typeof r.m === "number") xs.push(r.m);
    return xs.length ? Math.max.apply(null, xs) : null;
  }
  function siguiente() {   // por dónde continuar: { l: lección, s: sección, tipo }
    var L = (window.GEO_CURSO || { lessons: [] }).lessons, hechas = m("lecciones"), u = doc && doc.ultima, i;
    var pos = u ? L.findIndex(function (x) { return x.id === u.l; }) : -1;
    if (pos >= 0 && !hechas[u.l]) return { l: L[pos], s: u.s || "", tipo: "seguir" };
    for (i = 1; i <= L.length; i++) { var x = L[(pos + i + L.length) % L.length]; if (!hechas[x.id]) return { l: x, s: "", tipo: pos < 0 ? "empezar" : "siguiente" }; }
    return null;
  }

  /* ---------- acciones */
  function completar(id, si) { return guardar([si ? { p: ["lecciones", id], v: { t: Date.now() } } : { p: ["lecciones", id], x: 1 }]); }
  function marcar(clave, si) { return guardar([si ? { p: ["marcadores", clave], v: { t: Date.now() } } : { p: ["marcadores", clave], x: 1 }]); }
  function estadoDe(grupo, id, s) { return guardar([s ? { p: [grupo, id], v: { s: s, t: Date.now() } } : { p: [grupo, id], x: 1 }]); }
  function registrarIntento(r) {
    var ops = [{ p: ["intentos", r.intento], v: r.r ? { e: r.e, n: r.n, d: r.d, t: Date.now(), r: r.r } : { e: r.e, n: r.n, d: r.d, t: Date.now() } }];
    var previos = intentosDe(r.e).filter(function (i) { return i.id !== r.intento; }), top = mejor(r.e), pct = Math.round(r.n / r.d * 100);
    if (!sesion || top == null || pct > top) ops.push({ p: ["evaluaciones", r.e], v: { m: pct } });
    previos.slice(MAX_INTENTOS - 1).forEach(function (i) { ops.push({ p: ["intentos", i.id], x: 1 }); });
    return guardar(ops, { ya: true });
  }

  /* ---------- avisos */
  function aviso(texto, o) {
    var z = document.querySelector(".avisos"); if (!z) return;
    o = o || {};
    z.textContent = "";
    var d = document.createElement("div"), p = document.createElement("p"); d.className = "aviso"; p.textContent = texto; d.appendChild(p);
    if (o.enlace) { var a = document.createElement("a"); a.href = o.href; a.textContent = o.enlace; if (o.alPulsar) a.addEventListener("click", o.alPulsar); d.appendChild(a); }
    var b = document.createElement("button"); b.type = "button"; b.className = "icon-btn"; b.setAttribute("aria-label", "Cerrar aviso");
    b.innerHTML = '<svg class="icon" aria-hidden="true"><use href="#i-x"></use></svg>'; b.addEventListener("click", function () { d.remove(); });
    d.appendChild(b); z.appendChild(d);
    if (!o.enlace) setTimeout(function () { d.remove(); }, 6000);
  }
  function recordarVuelta() { if (!/\/cuenta\/$/.test(location.pathname)) ponerSS(K.volver, location.pathname + location.hash); }
  function pedirSesion(texto) { recordarVuelta(); aviso(texto, { enlace: "Iniciar sesión", href: root + "cuenta/" }); }

  window.GeoProgreso = {
    sesion: function () { return sesion; }, datos: function () { return doc; }, sync: function () { return sync; }, pendientes: function () { return cola().length; },
    abrir: abrir, renombrar: function (n) { sesion.nombre = n; ponerLS(K.sesion, sesion); emitir(); }, salir: salir, cerrarLocal: cerrarLocal, refrescar: refrescar, guardar: guardar,
    completar: completar, marcar: marcar, estadoDe: estadoDe, mejor: mejor, intentosDe: intentosDe, siguiente: siguiente, aviso: aviso, recordarVuelta: recordarVuelta,
    volver: function () { var v = leerSS(K.volver); ponerSS(K.volver, null); return typeof v === "string" && /^\/(?!\/)/.test(v) ? v : null; }
  };

  /* ================================================================ interfaz común a todas las páginas */
  function $(s, c) { return (c || document).querySelector(s); }
  function $$(s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); }
  var leccion = document.body.getAttribute("data-leccion");

  function pintar() {
    var L = m("lecciones");
    // menú de cuenta
    var n = $(".cuenta-nombre"), ini = $(".cuenta-inicial"), quien = sesion && (sesion.nombre || sesion.correo || "Mi cuenta");
    if (n && quien) { n.textContent = quien; ini.textContent = quien.trim().charAt(0).toUpperCase(); }
    // lecciones completadas en menú, módulos y programa
    $$("[data-l]").forEach(function (e) {
      var si = !!L[e.getAttribute("data-l")], v = $(".hecho-txt", e);
      e.classList.toggle("is-done", si);
      if (si && !v) { v = document.createElement("span"); v.className = "visually-hidden hecho-txt"; v.textContent = " (completada)"; e.appendChild(v); } else if (!si && v) v.remove();
    });
    var aqui = sesion && doc && doc.ultima && doc.ultima.l;
    $$("[data-ml]").forEach(function (e) {   // tramos del mapa del curso
      var id = e.getAttribute("data-ml");
      e.setAttribute("class", "mt" + (L[id] ? " is-done" : "") + (id === aqui ? " is-here" : ""));
    });
    $$("[data-md]").forEach(function (e) {   // piezas del símbolo: cada bloque se rellena con sus lecciones
      var ids = e.getAttribute("data-md").split(" "), k = sesion && doc ? ids.filter(function (i) { return L[i]; }).length : 0;
      e.setAttribute("stroke-dasharray", k / ids.length * 100 + " 200");
      e.ownerSVGElement.classList.toggle("con-datos", !!(sesion && doc));
    });
    $$("[data-ls]").forEach(function (e) {   // recuentos: data-ls = ids separados por espacios
      var ids = e.getAttribute("data-ls").split(" "), k = ids.filter(function (i) { return L[i]; }).length;
      e.textContent = sesion && doc ? k + "/" + ids.length : e.getAttribute("data-def") || "";
      e.classList.toggle("is-full", k === ids.length);
    });
    $$("[data-barra]").forEach(function (e) {
      var ids = e.getAttribute("data-barra").split(" "), k = ids.filter(function (i) { return L[i]; }).length;
      e.hidden = !(sesion && doc); if (e.hidden) return;
      $("progress", e).value = k; $("progress", e).max = ids.length;
      $("span", e).textContent = k + " de " + ids.length + " lecciones completadas";
    });
    $$("[data-e]").forEach(function (e) {
      var b = sesion && doc ? mejor(e.getAttribute("data-e")) : null;
      e.textContent = b == null ? e.getAttribute("data-def") || "" : (b / 10).toFixed(1).replace(".", ",");
    });
    $$("[data-bm]").forEach(function (b) {
      var si = !!m("marcadores")[b.getAttribute("data-bm")], t = $("span", b), que = b.getAttribute("data-que");
      b.classList.toggle("is-on", si); b.setAttribute("aria-pressed", si ? "true" : "false");
      if (t && !t.classList.contains("visually-hidden")) t.textContent = si ? "Guardada para revisar" : "Guardar para revisar";
      if (que) b.title = (si ? "Quitar de tus marcadores: " : "Guardar para revisar: ") + que;
    });
    $$("[data-completar]").forEach(function (b) {
      var si = !!L[b.getAttribute("data-completar")];
      b.textContent = si ? "Desmarcar" : "Marcar como completada";
      b.classList.toggle("btn-primary", !si); b.classList.toggle("btn-secondary", si);
      var caja = b.closest(".fin-leccion"), tx = $(".fin-estado", caja); caja.classList.toggle("is-done", si);
      tx.textContent = si ? "Lección completada" + fecha(L[b.getAttribute("data-completar")].t) : "¿Has terminado esta lección?";
    });
    $$("[data-estado]").forEach(function (f) {
      var p = f.getAttribute("data-estado").split(":"), r = m(p[0])[p[1]], v = r ? r.s : "";
      $$("input", f).forEach(function (i) { i.checked = i.value === v; });
      f.setAttribute("data-valor", v);
    });
    var c = $("[data-continuar]");
    if (c && sesion && doc && window.GEO_CURSO) {
      var s = siguiente();
      if (s) {
        c.href = root + s.l.u + (s.s ? "#" + s.s : "");
        c.textContent = { seguir: "Continuar: ", siguiente: "Siguiente: ", empezar: "Empezar: " }[s.tipo] + s.l.c + " " + s.l.t;
      }
    }
  }
  function fecha(t) { return t ? " el " + new Date(t).toLocaleDateString("es-ES", { day: "numeric", month: "long", year: "numeric" }) : ""; }

  ["pointerover", "pointerout", "focusin", "focusout"].forEach(function (t) {   // portada: el pie nombra la pieza señalada
    var z = $(".hero-marca"); if (!z) return;
    z.addEventListener(t, function (e) { var a = e.target.closest("[data-pie]"), pie = $(".hero-pie"); pie.textContent = a && /over|in$/.test(t) ? a.getAttribute("data-pie") : pie.getAttribute("data-def"); });
  });

  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("[data-completar], [data-bm], [data-salir], [data-guardar-vuelta]");
    if (!b) return;
    if (b.hasAttribute("data-guardar-vuelta")) { recordarVuelta(); return; }
    if (b.hasAttribute("data-salir")) {
      b.disabled = true;
      salir().then(function (ok) { b.disabled = false; if (ok) location.href = root || "./"; }, function () { b.disabled = false; aviso("No se ha podido cerrar la sesión. Comprueba la conexión e inténtalo de nuevo."); });
      return;
    }
    if (b.hasAttribute("data-completar")) {
      var id = b.getAttribute("data-completar"), si = !m("lecciones")[id];
      if (!completar(id, si)) pedirSesion("Inicia sesión para guardar esta lección como completada. La añadiremos a tu progreso al entrar.");
      return;
    }
    var k = b.getAttribute("data-bm"), poner = !m("marcadores")[k];
    if (!marcar(k, poner)) pedirSesion("Inicia sesión para guardar marcadores. Añadiremos este a tu cuenta al entrar.");
    else aviso(poner ? "Guardado en tus marcadores." : "Quitado de tus marcadores.");
  });
  document.addEventListener("change", function (e) {
    var f = e.target.closest && e.target.closest("[data-estado]"); if (!f) return;
    var p = f.getAttribute("data-estado").split(":");
    if (!estadoDe(p[0], p[1], e.target.value)) pedirSesion("Inicia sesión para guardar el estado de tu trabajo. Lo añadiremos a tu cuenta al entrar.");
  });
  document.addEventListener("geo:resultado", function (e) {
    var ok = registrarIntento(e.detail), nota = $(".q-guardado");
    if (!nota) return;
    if (ok) nota.innerHTML = 'Resultado guardado en tu historial. <a href="' + root + 'mi-aprendizaje/#evaluaciones">Ver historial</a>';
    else { recordarVuelta(); nota.innerHTML = '<a href="' + root + 'cuenta/">Inicia sesión</a> para guardar este resultado en tu historial. Si no, se perderá al cerrar la pestaña.'; }
  });

  /* ---------- sincronización visible */
  function pintarSync() { $$(".sync").forEach(function (e) { e.setAttribute("data-s", sync.estado); $("span", e).textContent = sync.texto || "Progreso guardado"; }); }
  document.addEventListener("geo:sync", function () { pintarSync(); if (sync.estado === "error") aviso(sync.texto); });

  /* ---------- lección: estado del ejercicio, marcadores de sección y último punto de lectura */
  function segmentado(grupo, id, titulo) {
    var f = document.createElement("fieldset"); f.className = "segmentado"; f.setAttribute("data-estado", grupo + ":" + id);
    var n = "st-" + grupo + "-" + id;
    f.innerHTML = "<legend>" + titulo + "</legend>" + [["", "Sin empezar"], ["curso", "En curso"], ["hecho", "Hecho"]].map(function (o) {
      return '<label><input type="radio" name="' + n + '" value="' + o[0] + '"' + (o[0] ? "" : " checked") + "><span>" + o[1] + "</span></label>"; }).join("");
    return f;
  }
  if (leccion) {
    var ej = document.getElementById("ejercicio-practico");
    if (ej) ej.insertAdjacentElement("afterend", segmentado("ejercicios", leccion, "Estado de este ejercicio"));
    $$(".prose > h2[id]").forEach(function (h) {
      var t = h.textContent, b = document.createElement("button");
      b.type = "button"; b.className = "bm-sec solo-sesion"; b.setAttribute("data-bm", leccion + "#" + h.id); b.setAttribute("data-que", t); b.setAttribute("aria-pressed", "false");
      b.innerHTML = '<svg class="icon" aria-hidden="true"><use href="#i-bookmark"></use></svg><span class="visually-hidden">Guardar para revisar: </span>';
      b.querySelector("span").textContent += t;
      var caja = document.createElement("div"); caja.className = "h2-fila"; h.parentNode.insertBefore(caja, h); caja.appendChild(h); caja.appendChild(b);
    });
    var tits = $$(".prose h2[id], .prose h3[id]"), actual = "", ultimaEnviada = 0, anotada = null;
    var seccion = function () {
      var s = ""; for (var i = 0; i < tits.length; i++) { if (tits[i].getBoundingClientRect().top < 140) s = tits[i].id; else break; } return s;
    };
    var anotar = function (ya) {
      if (!sesion) return;
      actual = seccion();
      if (anotada === actual) return;
      if (!ya && ultimaEnviada && Date.now() - ultimaEnviada < 60000) return;
      anotada = actual; ultimaEnviada = Date.now();
      guardar([{ p: ["ultima"], v: { l: leccion, s: actual, t: Date.now() } }], { ya: ya });
    };
    setTimeout(function () { if (!document.hidden) anotar(true); }, 3000);
    var reloj = null;
    window.addEventListener("scroll", function () { clearTimeout(reloj); reloj = setTimeout(function () { if (ultimaEnviada) anotar(false); }, 1500); }, { passive: true });
    document.addEventListener("visibilitychange", function () { if (document.hidden && ultimaEnviada) anotar(true); });
    window.addEventListener("pagehide", function () { if (ultimaEnviada) anotar(true); });
  }
  $$("[data-segmentado]").forEach(function (x) { var p = x.getAttribute("data-segmentado").split(":"); x.replaceWith(segmentado(p[0], p[1], x.textContent)); });

  /* ---------- arranque */
  document.addEventListener("geo:progreso", pintar);
  window.addEventListener("online", function () { reintento = 0; if (sesion && cola().length) programarEnvio(0); });
  document.addEventListener("visibilitychange", function () { if (!document.hidden && sesion) refrescar(false).catch(function () {}); });
  window.addEventListener("storage", function (e) {
    if (e.key === K.sesion) { var s = leerLS(K.sesion); if ((s && s.uid) !== (sesion && sesion.uid)) location.reload(); }
    else if (e.key === K.datos && sesion) { var g = leerLS(K.datos); if (g && g.uid === sesion.uid) { doc = g.doc; emitir(); } }
  });
  pintar(); pintarSync();
  if (sesion) refrescar(document.body.classList.contains("page-dashboard")).catch(function () {});
})();
