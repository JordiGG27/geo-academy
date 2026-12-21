/* Definiciones emergentes de términos del glosario dentro de las lecciones. */
(function () {
  "use strict";
  var dataEl = document.getElementById("page-terms");
  if (!dataEl) return;
  var terms = JSON.parse(dataEl.textContent);
  var tip = null, hideTimer = null;
  function hide() { if (tip) { tip.remove(); tip = null; } }
  function show(a) {
    var t = terms[a.getAttribute("data-term")];
    if (!t) return;
    clearTimeout(hideTimer); hide();
    tip = document.createElement("div");
    tip.className = "term-tip"; tip.setAttribute("role", "tooltip"); tip.id = "term-tip";
    var strong = document.createElement("strong"); strong.textContent = t.term;
    var p = document.createElement("span"); p.textContent = t.def;
    var link = document.createElement("a"); link.href = a.href; link.textContent = "Ver en el glosario →";
    var br = document.createElement("div"); br.style.marginTop = "6px"; br.appendChild(link);
    tip.appendChild(strong); tip.appendChild(p); tip.appendChild(br);
    document.body.appendChild(tip);
    a.setAttribute("aria-describedby", "term-tip");
    var r = a.getBoundingClientRect();
    var left = Math.min(window.scrollX + r.left, window.scrollX + document.documentElement.clientWidth - tip.offsetWidth - 12);
    tip.style.left = Math.max(8, left) + "px";
    var top = window.scrollY + r.bottom + 6;
    if (r.bottom + tip.offsetHeight + 12 > window.innerHeight) top = window.scrollY + r.top - tip.offsetHeight - 6;
    tip.style.top = top + "px";
    tip.addEventListener("mouseenter", function () { clearTimeout(hideTimer); });
    tip.addEventListener("mouseleave", function () { hideTimer = setTimeout(hide, 200); });
  }
  document.querySelectorAll("a.term[data-term]").forEach(function (a) {
    a.addEventListener("mouseenter", function () { show(a); });
    a.addEventListener("focus", function () { show(a); });
    a.addEventListener("mouseleave", function () { hideTimer = setTimeout(hide, 250); });
    a.addEventListener("blur", function () { hideTimer = setTimeout(hide, 250); });
  });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") hide(); });
})();
