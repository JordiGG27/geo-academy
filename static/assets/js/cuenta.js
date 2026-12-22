/* GEOmez Academy: página de cuenta (acceso, perfil, preferencias y datos personales). */
(function () {
  "use strict";
  var P = window.GeoProgreso, N = window.GeoNube, root = window.GEO.root, html = document.documentElement;
  function $(id) { return document.getElementById(id); }
  function val(id) { return $(id).value; }

  /* ---------- vistas de acceso: #entrar, #crear y #recuperar */
  var VISTAS = ["entrar", "crear", "recuperar"];
  function vista(foco) {
    var v = location.hash.slice(1);
    if (VISTAS.indexOf(v) < 0) { if (location.hash) return; v = "entrar"; }
    VISTAS.forEach(function (x) { $(x).hidden = x !== v; });
    if (foco && html.getAttribute("data-sesion") === "no") $("t-" + v).focus();
  }
  window.addEventListener("hashchange", function () { vista(true); });
  document.addEventListener("change", function (e) {
    var id = e.target.getAttribute && e.target.getAttribute("data-ver");
    if (id) $(id).type = e.target.checked ? "text" : "password";
  });

  /* ---------- formularios */
  function error(f, e, campo) {
    var p = f.querySelector(".form-error");
    p.textContent = ""; p.hidden = !e;
    f.querySelectorAll("[aria-invalid]").forEach(function (i) { i.removeAttribute("aria-invalid"); });
    if (!e) return;
    p.textContent = e;
    var i = campo && $(campo);
    if (i) { i.setAttribute("aria-invalid", "true"); i.focus(); }
  }
  // Comprueba los campos en el navegador; el servidor vuelve a comprobarlos
  function revisar(f) {
    var malo = Array.prototype.find.call(f.querySelectorAll("input"), function (i) { return !i.validity.valid; });
    if (!malo) return true;
    var et = f.querySelector('label[for="' + malo.id + '"]').textContent.toLowerCase(), v = malo.validity;
    error(f, v.valueMissing ? "Falta un dato: " + et + "." : v.typeMismatch ? "Escribe un correo electrónico válido, como nombre@dominio.com." :
      v.tooShort ? "La contraseña debe tener al menos 10 caracteres." : "Revisa este campo: " + et + ".", malo.id);
    return false;
  }
  var CAMPO = { "f-crear": { correo: "c-correo", existe: "c-correo", clave: "c-clave", nombre: "c-nombre" }, "f-entrar": { credenciales: "e-clave" },
    "f-codigo": { correo: "r-correo" }, "f-nueva": { codigo: "r-codigo", clave: "r-clave" }, "f-clave": { clave_actual: "k-actual", clave: "k-nueva" }, "f-eliminar": { clave_actual: "x-clave" }, "f-perfil": { nombre: "p-nombre" } };
  function formulario(id, ocupado, accion) {
    var f = $(id);
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      if (f.getAttribute("aria-busy") === "true") return;
      error(f, null);
      if (!revisar(f)) return;
      var b = f.querySelector("[type=submit]"), t = b.textContent;
      f.setAttribute("aria-busy", "true"); b.textContent = ocupado;
      accion().catch(function (x) {
        if (x.code === "sesion") { P.cerrarLocal(true); $("t-entrar").focus(); }
        error(f, x.message, (CAMPO[id] || {})[x.code]);
      }).then(function () { f.removeAttribute("aria-busy"); b.textContent = t; });
    });
  }
  function dentro(u) {   // sesión abierta: añade lo pendiente y vuelve a donde estaba
    return P.abrir(u).catch(function () { return 0; }).then(function () {
      location.href = P.volver() || root + "mi-aprendizaje/";
    });
  }
  formulario("f-entrar", "Entrando…", function () { return N.entrar(val("e-correo"), val("e-clave")).then(dentro); });
  formulario("f-crear", "Creando la cuenta…", function () { return N.registrar(val("c-nombre"), val("c-correo"), val("c-clave")).then(dentro); });
  function pasoCodigo(si, texto) { $("f-codigo").hidden = si; $("f-nueva").hidden = !si; $("r-enviado").textContent = texto || ""; if (si) $("r-codigo").focus(); else $("r-correo").focus(); }
  formulario("f-codigo", "Enviando…", function () {
    return N.pedirCodigo(val("r-correo")).then(function () {
      pasoCodigo(true, "Si hay una cuenta con el correo " + val("r-correo").trim() + ", en unos minutos recibirá un código. Caduca en 30 minutos. Mira también en la carpeta de correo no deseado.");
    });
  });
  $("r-tengo").addEventListener("click", function () { var f = $("f-codigo"); error(f, null); if (revisar(f)) pasoCodigo(true, "Escribe el código que recibiste en " + val("r-correo").trim() + "."); });
  $("r-otro").addEventListener("click", function () { error($("f-nueva"), null); pasoCodigo(false); });
  formulario("f-nueva", "Guardando…", function () { return N.usarCodigo(val("r-correo"), val("r-codigo"), val("r-clave")).then(dentro); });

  /* ---------- perfil */
  function pintar() {
    var s = P.sesion(); if (!s) return;
    if (document.activeElement !== $("p-nombre")) $("p-nombre").value = s.nombre || "";
    $("p-correo").textContent = s.correo; $("k-correo").value = s.correo;
  }
  formulario("f-perfil", "Guardando…", function () { return N.cambiarNombre(P.sesion().uid, val("p-nombre")).then(function (u) { P.renombrar(u.nombre); P.aviso("Nombre guardado."); }); });
  formulario("f-clave", "Cambiando…", function () {
    return N.cambiarClave(P.sesion().uid, val("k-actual"), val("k-nueva")).then(function () { $("f-clave").reset(); $("f-clave").closest("details").open = false; P.aviso("Contraseña cambiada."); });
  });
  $("b-todas").addEventListener("click", function () {
    var b = this; b.disabled = true;
    P.refrescar(false).catch(function () {}).then(function () { return N.salirDeTodas(); }).then(function () { P.cerrarLocal(false); location.href = root + "cuenta/#entrar"; vista(true); }, function (e) { P.aviso(e.message); }).then(function () { b.disabled = false; });
  });
  $("b-exportar").addEventListener("click", function () {
    var b = this; b.disabled = true;
    P.refrescar(true).then(function () { return N.yo(); }).then(function (u) {
      var a = document.createElement("a"), url = URL.createObjectURL(new Blob([JSON.stringify({ exportado: new Date().toISOString(), cuenta: { nombre: u.nombre, correo: u.correo, alta: u.alta }, progreso: P.datos(), leyenda: { lecciones: window.GEO_CURSO.lessons.map(function (l) { return { id: l.id, titulo: l.c + " " + l.t }; }) } }, null, 2)], { type: "application/json" }));
      a.href = url; a.download = "geomez-academy-mis-datos.json"; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
    }).catch(function (e) { P.aviso(e.message); }).then(function () { b.disabled = false; });
  });
  formulario("f-eliminar", "Eliminando…", function () {
    return N.eliminarCuenta(P.sesion().uid, val("x-clave")).then(function () {
      P.cerrarLocal(false); $("f-eliminar").reset(); $("f-eliminar").closest("details").open = false;
      var a = $("acceso-aviso"); a.textContent = "Tu cuenta y tus datos se han eliminado."; a.hidden = false;
      history.replaceState(null, "", location.pathname); vista(false); window.scrollTo(0, 0); $("t-entrar").focus();
    });
  });

  /* ---------- preferencias de lectura */
  function pintarAjustes() {
    var a = window.GEO.ajustes, def = { tema: "claro", letra: "serif", tam: "1" };
    document.querySelectorAll("[data-ajuste]").forEach(function (i) { var k = i.getAttribute("data-ajuste"); i.checked = i.value === (a[k] || def[k]); });
    $("a-atajos").checked = a.atajos !== false;
  }
  $("f-ajustes").addEventListener("submit", function (e) { e.preventDefault(); });
  $("f-ajustes").addEventListener("change", function (e) {
    var k = e.target.getAttribute("data-ajuste");
    if (k) window.GEO.ajustar(k, e.target.value); else window.GEO.ajustar("atajos", e.target.checked);
  });
  document.addEventListener("geo:ajustes", pintarAjustes);
  document.addEventListener("geo:progreso", pintar);
  pintarAjustes(); pintar(); vista(false);
})();
