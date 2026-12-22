/* GEOmez Academy: funciones comunes (tema, menú, modo lectura, copiar, índice lateral y buscador).
   No hace peticiones de red salvo cargar archivos del propio sitio. */
(function () {
  "use strict";
  var doc = document.documentElement;
  var root = document.body.getAttribute("data-root") || "";

  /* ---------- tema claro / oscuro y modo lectura (las preferencias las gestiona boot.js) */
  var themeBtn = document.querySelector(".theme-toggle"), focoBtn = document.querySelector(".foco-toggle");
  function pintarAjustes() {
    var o = doc.getAttribute("data-theme") === "dark", f = doc.hasAttribute("data-foco");
    if (themeBtn) { themeBtn.setAttribute("aria-pressed", o ? "true" : "false"); themeBtn.setAttribute("aria-label", o ? "Activar modo claro" : "Activar modo oscuro"); themeBtn.title = o ? "Modo claro" : "Modo oscuro"; }
    if (focoBtn) { focoBtn.setAttribute("aria-pressed", f ? "true" : "false"); focoBtn.setAttribute("aria-label", f ? "Salir del modo lectura" : "Activar modo lectura"); focoBtn.title = f ? "Salir del modo lectura" : "Modo lectura: oculta el menú y el índice"; }
  }
  if (themeBtn) themeBtn.addEventListener("click", function () { window.GEO.ajustar("tema", doc.getAttribute("data-theme") === "dark" ? "claro" : "oscuro"); });
  if (focoBtn) focoBtn.addEventListener("click", function () { window.GEO.ajustar("foco", !doc.hasAttribute("data-foco")); });
  document.addEventListener("geo:ajustes", pintarAjustes);
  pintarAjustes();

  /* ---------- menú de cuenta: se cierra con Escape o al pulsar fuera */
  var cuenta = document.querySelector("details.cuenta");
  if (cuenta) {
    document.addEventListener("click", function (e) { if (cuenta.open && !cuenta.contains(e.target)) cuenta.open = false; });
    cuenta.addEventListener("keydown", function (e) { if (e.key === "Escape" && cuenta.open) { cuenta.open = false; cuenta.querySelector("summary").focus(); } });
  }

  /* ---------- menú lateral en móvil */
  var navBtn = document.querySelector(".nav-toggle");
  var backdrop = document.querySelector(".sidebar-backdrop");
  function setNav(open) {
    document.body.classList.toggle("nav-open", open);
    if (navBtn) {
      navBtn.setAttribute("aria-expanded", open ? "true" : "false");
      navBtn.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
    }
    if (backdrop) backdrop.hidden = !open;
  }
  function cerrarNav() { setNav(false); if (navBtn) navBtn.focus(); }
  var navClose = document.querySelector(".nav-close");
  if (navBtn) navBtn.addEventListener("click", function () { setNav(true); if (navClose) navClose.focus(); });
  if (navClose) navClose.addEventListener("click", cerrarNav);
  if (backdrop) backdrop.addEventListener("click", cerrarNav);

  // desplazar el menú hasta la página actual
  var cur = document.querySelector(".sidebar .is-current");
  if (cur && cur.scrollIntoView) {
    var sb = document.querySelector(".sidebar");
    if (sb) sb.scrollTop = Math.max(0, cur.offsetTop - sb.clientHeight / 3);
  }

  /* ---------- copiar al portapapeles */
  function copyText(text, btn) {
    function done(ok) {
      if (!btn) return;
      var label = btn.querySelector("span");
      var prev = label ? label.textContent : "";
      btn.classList.toggle("is-done", ok);
      if (label) label.textContent = ok ? "Copiado" : "No se pudo copiar";
      setTimeout(function () { btn.classList.remove("is-done"); if (label) label.textContent = prev; }, 1800);
    }
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(function () { done(true); }, function () { fallback(); });
    } else { fallback(); }
    function fallback() {
      var ta = document.createElement("textarea");
      ta.value = text; ta.setAttribute("readonly", ""); ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      var ok = false;
      try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
      document.body.removeChild(ta); done(ok);
    }
  }
  window.GEO.copyText = copyText;
  window.GEO.root = root;
  document.addEventListener("click", function (e) {
    var btn = e.target.closest && e.target.closest(".copy-btn");
    if (!btn) return;
    var block = btn.closest(".code-block");
    var code = block && block.querySelector("pre");
    if (code) copyText(code.innerText.replace(/\n$/, ""), btn);
  });

  /* ---------- índice lateral: resaltar la sección visible */
  var tocLinks = Array.prototype.slice.call(document.querySelectorAll(".toc a[href^='#']"));
  if (tocLinks.length && "IntersectionObserver" in window) {
    var map = {};
    tocLinks.forEach(function (a) { map[decodeURIComponent(a.getAttribute("href").slice(1))] = a; });
    var visible = {};
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { visible[en.target.id] = en.isIntersecting ? en.boundingClientRect.top : undefined; });
      var best = null, bestTop = Infinity;
      Object.keys(visible).forEach(function (id) {
        if (visible[id] !== undefined && visible[id] < bestTop) { bestTop = visible[id]; best = id; }
      });
      if (best) {
        tocLinks.forEach(function (a) { a.classList.remove("is-active"); });
        map[best].classList.add("is-active");
      }
    }, { rootMargin: "-70px 0px -60% 0px" });
    Object.keys(map).forEach(function (id) { var el = document.getElementById(id); if (el) obs.observe(el); });
  }

  /* ---------- buscador interno (índice local cargado bajo demanda) */
  var dialog = document.getElementById("search-dialog");
  var input = document.getElementById("search-input");
  var list = document.getElementById("search-results");
  var trigger = document.querySelector(".search-trigger");
  var lastFocus = null, loading = false, selected = -1;

  function norm(s) {
    return (s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9ñ.\- ]+/g, " ");
  }
  function loadIndex(cb) {
    if (window.GEO_SEARCH_INDEX) return cb();
    if (loading) return;
    loading = true;
    var s = document.createElement("script");
    s.src = root + "assets/js/search-index.js?v=" + document.body.getAttribute("data-v");
    s.onload = function () {
      window.GEO_SEARCH_INDEX.forEach(function (p) { p._t = norm(p.t); p._x = norm(p.x); p._k = norm(p.k); });
      cb();
    };
    s.onerror = function () { list.innerHTML = '<li class="search-empty">No se pudo cargar el índice de búsqueda.</li>'; };
    document.head.appendChild(s);
  }
  function escapeHtml(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function snippet(p, terms) {
    var x = p.x || ""; var nx = norm(x);
    var pos = -1;
    for (var i = 0; i < terms.length && pos < 0; i++) pos = nx.indexOf(terms[i]);
    var start = Math.max(0, pos - 60);
    var text = (start > 0 ? "…" : "") + x.substr(start, 180) + (x.length > start + 180 ? "…" : "");
    var html = escapeHtml(text);
    terms.forEach(function (t) {
      if (t.length < 2) return;
      // resaltar respetando acentos: construimos una expresión tolerante
      var re = new RegExp("(" + t.split("").map(function (ch) {
        var m = { a: "[aáàä]", e: "[eéèë]", i: "[iíìï]", o: "[oóòö]", u: "[uúùü]", n: "[nñ]" }[ch];
        return m || ch.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      }).join("") + ")", "gi");
      html = html.replace(re, "<mark>$1</mark>");
    });
    return html;
  }
  function search(q) {
    var terms = norm(q).split(/\s+/).filter(function (t) { return t.length > 0; });
    if (!terms.length) { list.innerHTML = ""; return; }
    var res = [];
    window.GEO_SEARCH_INDEX.forEach(function (p) {
      var score = 0, all = true;
      terms.forEach(function (t) {
        var inT = p._t.indexOf(t) >= 0, inX = p._x.indexOf(t) >= 0, inK = p._k.indexOf(t) >= 0;
        if (!inT && !inX && !inK) { all = false; return; }
        if (inT) score += (p._t.indexOf(t) === 0 || p._t.indexOf(" " + t) >= 0) ? 12 : 8;
        if (inK) score += 2;
        if (inX) score += Math.min(5, p._x.split(t).length - 1);
      });
      if (all && score > 0) res.push({ p: p, s: score + (p.k === "Glosario" ? 1 : 0) });
    });
    res.sort(function (a, b) { return b.s - a.s; });
    res = res.slice(0, 30);
    selected = res.length ? 0 : -1;
    if (!res.length) { list.innerHTML = '<li class="search-empty">Sin resultados para «' + escapeHtml(q) + '». Prueba con otro término.</li>'; return; }
    list.innerHTML = res.map(function (r, i) {
      return '<li role="presentation"><a role="option" id="sr-' + i + '" href="' + root + r.p.url + '" aria-selected="' + (i === 0) + '">' +
        '<span class="sr-kind">' + escapeHtml(r.p.k) + '</span><span class="sr-title">' + escapeHtml(r.p.t) + '</span>' +
        '<span class="sr-snippet">' + snippet(r.p, terms) + '</span></a></li>';
    }).join("");
    input.setAttribute("aria-activedescendant", "sr-0");
  }
  function openSearch() {
    if (!dialog) return;
    lastFocus = document.activeElement;
    dialog.hidden = false;
    document.body.style.overflow = "hidden";
    input.value = "";
    list.innerHTML = "";
    input.focus();
    loadIndex(function () { if (input.value) search(input.value); });
  }
  function closeSearch() {
    dialog.hidden = true;
    document.body.style.overflow = "";
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  function move(d) {
    var items = list.querySelectorAll("a[role='option']");
    if (!items.length) return;
    selected = (selected + d + items.length) % items.length;
    items.forEach(function (a, i) { a.setAttribute("aria-selected", i === selected ? "true" : "false"); });
    items[selected].scrollIntoView({ block: "nearest" });
    input.setAttribute("aria-activedescendant", items[selected].id);
  }
  if (trigger) trigger.addEventListener("click", openSearch);
  if (dialog) {
    dialog.addEventListener("click", function (e) { if (e.target === dialog) closeSearch(); });
    dialog.querySelector(".search-close").addEventListener("click", closeSearch);
    input.addEventListener("input", function () { if (window.GEO_SEARCH_INDEX) search(input.value); });
    input.addEventListener("keydown", function (e) {
      if (e.key === "ArrowDown") { e.preventDefault(); move(1); }
      else if (e.key === "ArrowUp") { e.preventDefault(); move(-1); }
      else if (e.key === "Enter") {
        var a = list.querySelectorAll("a[role='option']")[selected];
        if (a) { e.preventDefault(); window.location.href = a.href; }
      }
    });
    dialog.addEventListener("keydown", function (e) {
      if (e.key === "Escape") { e.preventDefault(); closeSearch(); }
      if (e.key === "Tab") { // mantener el foco dentro del diálogo
        var f = dialog.querySelectorAll("input, button, a[href]");
        var first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
  }
  document.addEventListener("keydown", function (e) {
    var tag = (e.target.tagName || "").toLowerCase();
    var typing = tag === "input" || tag === "textarea" || tag === "select" || e.target.isContentEditable;
    if (!typing && ((e.key === "/" && window.GEO.ajustes.atajos !== false) || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k"))) {
      if (dialog && dialog.hidden) { e.preventDefault(); openSearch(); }
    }
    if (e.key === "Escape" && document.body.classList.contains("nav-open")) cerrarNav();
  });
})();
