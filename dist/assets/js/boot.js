/* GEOmez Academy: preferencias de lectura y pista de sesión, antes de pintar la página (evita parpadeos).
   Las preferencias se guardan en este navegador; con sesión iniciada, también en la cuenta. */
(function () {
  "use strict";
  var h = document.documentElement, a = {}, s = null;
  try { a = JSON.parse(localStorage.getItem("geo:ajustes")) || {}; s = JSON.parse(localStorage.getItem("geo:sesion")); } catch (e) { /* almacenamiento bloqueado: valores por defecto */ }
  var oscuro = matchMedia("(prefers-color-scheme: dark)");
  var GEO = window.GEO = {
    ajustes: a,
    aplicarAjustes: function () {
      var tema = a.tema === "oscuro" || (a.tema === "sistema" && oscuro.matches) ? "dark" : "light", antes = h.getAttribute("data-theme");
      h.setAttribute("data-theme", tema);
      h.setAttribute("data-letra", a.letra === "sans" ? "sans" : "serif");
      h.setAttribute("data-tam", a.tam === "2" || a.tam === "3" ? a.tam : "1");
      h.toggleAttribute("data-foco", a.foco === true);
      if (antes && antes !== tema) document.dispatchEvent(new CustomEvent("geo:theme", { detail: tema }));
    },
    guardarAjustes: function () { try { localStorage.setItem("geo:ajustes", JSON.stringify(a)); } catch (e) { /* solo dura esta página */ } },
    ajustar: function (k, v) {
      a[k] = v; GEO.guardarAjustes(); GEO.aplicarAjustes();
      document.dispatchEvent(new CustomEvent("geo:ajuste-cambiado", { detail: { k: k, v: v } }));
      document.dispatchEvent(new CustomEvent("geo:ajustes"));
    }
  };
  GEO.aplicarAjustes();
  if (oscuro.addEventListener) oscuro.addEventListener("change", function () { if (a.tema === "sistema") { GEO.aplicarAjustes(); document.dispatchEvent(new CustomEvent("geo:ajustes")); } });
  h.setAttribute("data-sesion", s && s.uid ? "si" : "no");
})();
