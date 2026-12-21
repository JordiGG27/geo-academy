/* Filtro local de listas (glosario y biblioteca). */
(function () {
  "use strict";
  function norm(s) { return (s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, ""); }
  var text = document.querySelector("input[data-filter-target]");
  if (!text) return;
  var container = document.querySelector(text.getAttribute("data-filter-target"));
  var items = Array.prototype.slice.call(container.querySelectorAll(text.getAttribute("data-filter-items")));
  var facets = Array.prototype.slice.call(document.querySelectorAll("select[data-facet]"));
  var count = document.querySelector(".filter-count");
  var headings = Array.prototype.slice.call(container.querySelectorAll(".gl-letter"));
  function apply() {
    var q = norm(text.value).trim().split(/\s+/).filter(Boolean);
    var shown = 0;
    items.forEach(function (it) {
      var hay = norm(it.getAttribute("data-search"));
      var ok = q.every(function (t) { return hay.indexOf(t) >= 0; });
      facets.forEach(function (f) { if (f.value && it.getAttribute("data-" + f.getAttribute("data-facet")) !== f.value) ok = false; });
      it.hidden = !ok; if (ok) shown++;
    });
    headings.forEach(function (h) {
      var n = h.nextElementSibling, any = false;
      while (n && !n.classList.contains("gl-letter")) { if (!n.hidden) any = true; n = n.nextElementSibling; }
      h.hidden = !any;
    });
    if (count) count.textContent = (q.length || facets.some(function (f) { return f.value; })) ? shown + " de " + items.length + " resultados" : "";
  }
  text.addEventListener("input", apply);
  facets.forEach(function (f) { f.addEventListener("change", apply); });
})();
