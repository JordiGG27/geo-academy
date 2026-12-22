/* GEOmez Academy: cliente de la API de cuentas (api/index.php). Es el único archivo que hace peticiones de red.
   La sesión viaja en una cookie que JavaScript no puede leer. Para cambiar de proveedor basta con
   reescribir este archivo con la misma interfaz. */
(function () {
  "use strict";
  var root = document.body.getAttribute("data-root") || "";
  function pedir(accion, datos, final) {
    var corte = new AbortController(), t = setTimeout(function () { corte.abort(); }, 15000);
    return fetch(root + "api/?a=" + accion, {
      method: "POST", credentials: "same-origin", cache: "no-store", keepalive: !!final, signal: corte.signal,
      headers: { "Content-Type": "application/json", "X-Geo": "1" }, body: JSON.stringify(datos || {})
    }).then(function (r) {
      return r.json().catch(function () { return { error: "interno", mensaje: "El servidor no ha respondido como se esperaba. Inténtalo de nuevo en unos minutos." }; })
        .then(function (j) { if (r.ok && j.ok) return j; throw fallo(j.error || "interno", j.mensaje); });
    }, function () {
      throw fallo("red", "No hay conexión con el servidor. Comprueba tu conexión e inténtalo de nuevo.");
    }).finally(function () { clearTimeout(t); });
  }
  function fallo(codigo, mensaje) { var e = new Error(mensaje || codigo); e.code = codigo; return e; }
  function usuario(j) { return j.usuario; }
  window.GeoNube = {
    registrar: function (nombre, correo, clave) { return pedir("registrar", { nombre: nombre, correo: correo, clave: clave }).then(usuario); },
    entrar: function (correo, clave) { return pedir("entrar", { correo: correo, clave: clave }).then(usuario); },
    pedirCodigo: function (correo) { return pedir("pedir-codigo", { correo: correo }); },
    usarCodigo: function (correo, codigo, clave) { return pedir("usar-codigo", { correo: correo, codigo: codigo, clave: clave }).then(usuario); },
    yo: function () { return pedir("yo").then(usuario); },
    salir: function () { return pedir("salir"); },
    salirDeTodas: function () { return pedir("salir-todas"); },
    cambiarNombre: function (uid, nombre) { return pedir("nombre", { uid: uid, nombre: nombre }).then(usuario); },
    cambiarClave: function (uid, actual, clave) { return pedir("cambiar-clave", { uid: uid, actual: actual, clave: clave }); },
    eliminarCuenta: function (uid, actual) { return pedir("eliminar", { uid: uid, actual: actual }); },
    leer: function (uid) { return pedir("leer", { uid: uid }).then(function (j) { return j.datos; }); },
    guardar: function (uid, ops) { return pedir("guardar", { uid: uid, ops: ops }, true); },
    emitirDiploma: function (uid, id, nombre, publico) { return pedir("diploma", { uid: uid, id: id, nombre: nombre.normalize("NFC"), publico: !!publico }); },
    verificarDiploma: function (codigo) { return pedir("verificar", { codigo: codigo }).then(function (j) { return j.diploma; }); }
  };
})();
