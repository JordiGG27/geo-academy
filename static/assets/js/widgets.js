/* Componentes interactivos de las lecciones — GEOmez Academy.
   Tipos: timeline, classifier, bars, compare, estimator.
   Los datos llegan en <script type="application/json" id="wdata-ID">. No guarda nada. */
(function () {
  "use strict";

  function el(tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function num(n, d) { return Number(n).toLocaleString("es-ES", { minimumFractionDigits: d, maximumFractionDigits: d }); }
  var uid = 0;
  function nextId(p) { uid += 1; return p + "-" + uid; }

  function frame(mount, data, kindLabel) {
    var box = el("section", "sim widget");
    box.setAttribute("aria-label", data.title || kindLabel);
    var head = el("div", "sim-head");
    head.appendChild(el("p", "sim-title", esc(data.title || kindLabel)));
    head.appendChild(el("span", "sim-badge", esc(data.badge || kindLabel)));
    box.appendChild(head);
    var body = el("div", "sim-body");
    if (data.intro) body.appendChild(el("p", "widget-intro", data.intro));
    box.appendChild(body);
    mount.innerHTML = "";
    mount.appendChild(box);
    return body;
  }

  function filterBar(body, filters, onChange, label) {
    var bar = el("div", "w-filters");
    bar.setAttribute("role", "group");
    bar.setAttribute("aria-label", label || "Filtrar");
    var all = [{ id: "*", label: "Todos" }].concat(filters);
    all.forEach(function (f, i) {
      var b = el("button", "chip", esc(f.label));
      b.type = "button";
      b.setAttribute("aria-pressed", i === 0 ? "true" : "false");
      b.addEventListener("click", function () {
        bar.querySelectorAll("button").forEach(function (x) { x.setAttribute("aria-pressed", "false"); });
        b.setAttribute("aria-pressed", "true");
        onChange(f.id);
      });
      bar.appendChild(b);
    });
    body.appendChild(bar);
    return bar;
  }

  /* ---------- Línea temporal ---------- */
  function timeline(mount, d) {
    var body = frame(mount, d, "Línea temporal");
    var cats = {};
    (d.filters || []).forEach(function (f) { cats[f.id] = f.label; });
    var list = el("ol", "w-timeline");
    var status = el("p", "w-status");
    status.setAttribute("aria-live", "polite");
    if (d.filters && d.filters.length) {
      filterBar(body, d.filters, function (id) {
        var n = 0;
        list.querySelectorAll("li").forEach(function (li) {
          var show = id === "*" || li.getAttribute("data-cat") === id;
          li.hidden = !show;
          if (show) n += 1;
        });
        status.textContent = n + " hitos visibles";
      }, "Filtrar hitos por tipo");
    }
    d.events.forEach(function (ev) {
      var li = el("li", "w-tl-item");
      li.setAttribute("data-cat", ev.cat || "");
      var det = el("details", "w-tl-det");
      var sum = el("summary", null, '<time class="w-tl-date">' + esc(ev.date) + '</time> <span class="w-tl-label">' + esc(ev.label) + "</span>" +
        (ev.cat && cats[ev.cat] ? ' <span class="tag">' + esc(cats[ev.cat]) + "</span>" : ""));
      det.appendChild(sum);
      var inner = el("div", "w-tl-body");
      inner.innerHTML = "<p>" + ev.text + "</p>" +
        (ev.evidence ? '<p class="w-meta">Nivel de evidencia: <span class="evidence-badge ev-' + esc(ev.evidence) + '">' + esc(ev.evidence) + "</span></p>" : "") +
        (ev.source ? '<p class="w-meta">Fuente: <a href="' + esc(ev.source.url) + '" rel="noopener" target="_blank">' + esc(ev.source.t) + "</a></p>" : "");
      det.appendChild(inner);
      li.appendChild(det);
      list.appendChild(li);
    });
    body.appendChild(status);
    body.appendChild(list);
    if (d.caveat) body.appendChild(el("p", "w-caveat", d.caveat));
  }

  /* ---------- Clasificador (A/B/C/D u otras categorías) ---------- */
  function classifier(mount, d) {
    var body = frame(mount, d, "Clasificador");
    var form = el("div", "w-class");
    var groups = [];
    d.items.forEach(function (it, i) {
      var fs = el("fieldset", "w-class-item");
      var lg = el("legend", null, '<span class="w-num">' + (i + 1) + ".</span> " + it.text);
      fs.appendChild(lg);
      var opts = el("div", "w-class-opts");
      var name = nextId("wc");
      d.options.forEach(function (o) {
        var lab = el("label", "w-opt");
        var inp = document.createElement("input");
        inp.type = "radio"; inp.name = name; inp.value = o.id;
        lab.appendChild(inp);
        lab.appendChild(el("span", null, "<strong>" + esc(o.id) + "</strong> " + esc(o.label)));
        opts.appendChild(lab);
      });
      fs.appendChild(opts);
      var fb = el("div", "w-fb");
      fb.hidden = true;
      fs.appendChild(fb);
      form.appendChild(fs);
      groups.push({ fs: fs, name: name, it: it, fb: fb });
    });
    body.appendChild(form);
    var actions = el("div", "w-actions");
    var check = el("button", "btn btn-primary btn-small", "Comprobar");
    check.type = "button";
    var reset = el("button", "btn btn-secondary btn-small", "Reiniciar");
    reset.type = "button";
    actions.appendChild(check); actions.appendChild(reset);
    body.appendChild(actions);
    var result = el("div", "w-result");
    result.setAttribute("aria-live", "polite");
    body.appendChild(result);
    var labels = {};
    d.options.forEach(function (o) { labels[o.id] = o.label; });

    check.addEventListener("click", function () {
      var ok = 0, answered = 0;
      groups.forEach(function (g) {
        var sel = g.fs.querySelector("input:checked");
        g.fs.classList.remove("is-ok", "is-ko");
        if (!sel) {
          g.fb.hidden = false;
          g.fb.className = "w-fb is-pending";
          g.fb.innerHTML = "<p>Sin responder.</p>";
          return;
        }
        answered += 1;
        var good = sel.value === g.it.answer;
        if (good) ok += 1;
        g.fs.classList.add(good ? "is-ok" : "is-ko");
        g.fb.hidden = false;
        g.fb.className = "w-fb " + (good ? "is-ok" : "is-ko");
        g.fb.innerHTML = "<p><strong>" + (good ? "Correcto" : "Respuesta propuesta: " + esc(g.it.answer) + " (" + esc(labels[g.it.answer] || "") + ")") + ".</strong> " + g.it.why + "</p>";
      });
      result.innerHTML = "<p><strong>" + ok + " de " + groups.length + "</strong> coinciden con la clasificación propuesta" +
        (answered < groups.length ? " (" + (groups.length - answered) + " sin responder)" : "") + ".</p>" + (d.caveat ? '<p class="w-caveat">' + d.caveat + "</p>" : "");
    });
    reset.addEventListener("click", function () {
      groups.forEach(function (g) {
        g.fs.querySelectorAll("input").forEach(function (x) { x.checked = false; });
        g.fs.classList.remove("is-ok", "is-ko");
        g.fb.hidden = true;
      });
      result.innerHTML = "";
    });
  }

  /* ---------- Lector guiado de datos (barras con vistas) ---------- */
  function bars(mount, d) {
    var body = frame(mount, d, "Lector de datos");
    var viewBar = el("div", "w-filters");
    viewBar.setAttribute("role", "group");
    viewBar.setAttribute("aria-label", "Vista de datos");
    body.appendChild(viewBar);
    var desc = el("div", "w-view-desc");
    body.appendChild(desc);
    var chart = el("div", "w-bars");
    body.appendChild(chart);
    var detail = el("div", "w-detail");
    detail.setAttribute("aria-live", "polite");
    body.appendChild(detail);

    function show(v) {
      desc.innerHTML = v.text ? "<p>" + v.text + "</p>" : "";
      var rows = v.rows.slice();
      if (v.sort !== false) rows.sort(function (a, b) { return b.value - a.value; });
      var max = v.max || Math.max.apply(null, rows.map(function (r) { return Math.abs(r.value); }).concat(v.baseline ? [Math.abs(v.baseline.value)] : []));
      var html = "";
      if (v.baseline) {
        html += '<div class="bar-row is-baseline"><span>' + esc(v.baseline.label) + '</span><span class="bar-track" aria-hidden="true"><span class="bar-fill" data-w="' + (Math.abs(v.baseline.value) / max * 100).toFixed(1) + '"></span></span><span class="bar-val">' + num(v.baseline.value, v.decimals || 1) + (v.unit || "") + "</span></div>";
      }
      rows.forEach(function (r, i) {
        var delta = v.baseline ? (r.value - v.baseline.value) / v.baseline.value * 100 : null;
        var neg = r.value < 0 || (delta !== null && delta < 0);
        html += '<button type="button" class="bar-row bar-btn' + (neg ? " is-neg" : "") + '" data-i="' + i + '"><span>' + esc(r.label) + '</span><span class="bar-track" aria-hidden="true"><span class="bar-fill" data-w="' + (Math.abs(r.value) / max * 100).toFixed(1) + '"></span></span><span class="bar-val">' + (r.value > 0 && v.signed ? "+" : "") + num(r.value, v.decimals || 1) + (v.unit || "") +
          (delta !== null ? '<span class="bar-delta">' + (delta >= 0 ? "+" : "") + num(delta, 0) + " %</span>" : "") + "</span></button>";
      });
      chart.innerHTML = html;
      chart.querySelectorAll(".bar-fill").forEach(function (f) { f.style.width = f.getAttribute("data-w") + "%"; });
      chart.querySelectorAll(".bar-btn").forEach(function (b) {
        b.addEventListener("click", function () {
          chart.querySelectorAll(".bar-btn").forEach(function (x) { x.classList.remove("is-sel"); });
          b.classList.add("is-sel");
          var r = rows[+b.getAttribute("data-i")];
          detail.innerHTML = '<p><strong>' + esc(r.label) + ".</strong> " + (r.note || "Sin comentario adicional.") + "</p>";
        });
      });
      detail.innerHTML = v.hint ? '<p class="w-hint">' + esc(v.hint) + "</p>" : '<p class="w-hint">Selecciona una barra para leer la interpretación.</p>';
    }
    d.views.forEach(function (v, i) {
      var b = el("button", "chip", esc(v.label));
      b.type = "button";
      b.setAttribute("aria-pressed", i === 0 ? "true" : "false");
      b.addEventListener("click", function () {
        viewBar.querySelectorAll("button").forEach(function (x) { x.setAttribute("aria-pressed", "false"); });
        b.setAttribute("aria-pressed", "true");
        show(v);
      });
      viewBar.appendChild(b);
    });
    if (d.views.length < 2) viewBar.hidden = true;
    show(d.views[0]);
    if (d.caveat) body.appendChild(el("p", "w-caveat", d.caveat));
  }

  /* ---------- Comparador por dimensiones ---------- */
  function compare(mount, d) {
    var body = frame(mount, d, "Comparador");
    var wrap = el("div", "table-wrap");
    wrap.setAttribute("tabindex", "0");
    var t = el("table", d.columns.length > 2 ? "w-compare w-wide" : "w-compare");
    t.innerHTML = "<thead><tr><th scope=\"col\">Dimensión</th>" + d.columns.map(function (c, ci) { return '<th scope="col" data-col="' + ci + '">' + esc(c) + "</th>"; }).join("") + (d.showLevel ? '<th scope="col">Evidencia</th>' : "") + "</tr></thead>";
    var tb = el("tbody");
    d.rows.forEach(function (r) {
      var tr = el("tr");
      tr.setAttribute("data-cat", r.cat || "");
      tr.innerHTML = '<th scope="row">' + esc(r.dim) + "</th>" + (r.cells || [r.a, r.b]).map(function (c, ci) { return '<td data-col="' + ci + '">' + c + "</td>"; }).join("") + (d.showLevel ? '<td><span class="evidence-badge ev-' + esc(r.level || "C") + '">' + esc(r.level || "") + "</span></td>" : "");
      tb.appendChild(tr);
    });
    t.appendChild(tb);
    var status = el("p", "w-status");
    status.setAttribute("aria-live", "polite");
    if (d.columnToggle) {
      // Casillas para mostrar u ocultar columnas (p. ej. plataformas de una matriz).
      var fs = el("fieldset", "w-coltoggle");
      fs.appendChild(el("legend", "", "Columnas visibles"));
      d.columns.forEach(function (c, ci) {
        var lab = el("label", "sim-check");
        var cb = el("input");
        cb.type = "checkbox"; cb.checked = true;
        cb.setAttribute("data-col", String(ci));
        cb.addEventListener("change", function () {
          t.querySelectorAll('[data-col="' + ci + '"]').forEach(function (x) { x.hidden = !cb.checked; });
        });
        lab.appendChild(cb);
        lab.appendChild(document.createTextNode(" " + c));
        fs.appendChild(lab);
      });
      body.appendChild(fs);
    }
    if (d.filters) {
      filterBar(body, d.filters, function (id) {
        var n = 0;
        tb.querySelectorAll("tr").forEach(function (tr) {
          var s = id === "*" || tr.getAttribute("data-cat") === id;
          tr.hidden = !s;
          if (s) n += 1;
        });
        status.textContent = n + " dimensiones visibles";
      }, "Filtrar dimensiones");
    }
    body.appendChild(status);
    wrap.appendChild(t);
    body.appendChild(wrap);
    if (d.caveat) body.appendChild(el("p", "w-caveat", d.caveat));
  }

  /* ---------- Estimador de escenarios (impacto en clics) ---------- */
  function estimator(mount, d) {
    var body = frame(mount, d, "Estimador");
    var grid = el("div", "sim-grid");
    function field(id, label, val, min, max, step, hint) {
      var f = el("div", "sim-field");
      var iid = nextId("we");
      f.innerHTML = '<label for="' + iid + '">' + esc(label) + '</label><input type="number" id="' + iid + '" value="' + val + '" min="' + min + '" max="' + max + '" step="' + step + '" inputmode="decimal">' + (hint ? '<p class="hint">' + esc(hint) + "</p>" : "");
      grid.appendChild(f);
      return f.querySelector("input");
    }
    var fi = d.fields;
    var inImp = field("imp", fi.impressions.label, fi.impressions.value, 0, 1e9, 100, fi.impressions.hint);
    var inCtr = field("ctr", fi.ctr.label, fi.ctr.value, 0, 100, 0.1, fi.ctr.hint);
    var inShare = field("share", fi.share.label, fi.share.value, 0, 100, 1, fi.share.hint);
    body.appendChild(grid);
    var pres = el("fieldset", "w-presets");
    pres.appendChild(el("legend", null, "Escenarios de reducción del CTR cuando aparece una respuesta generativa"));
    d.scenarios.forEach(function (sc, i) {
      var lab = el("label", "w-opt");
      var inp = document.createElement("input");
      inp.type = "checkbox"; inp.value = String(i); inp.checked = sc.checked !== false;
      lab.appendChild(inp);
      lab.appendChild(el("span", null, "<strong>" + num(sc.reduction, 0) + " %</strong> · " + esc(sc.label)));
      pres.appendChild(lab);
    });
    body.appendChild(pres);
    var out = el("div", "w-result");
    out.setAttribute("aria-live", "polite");
    body.appendChild(out);
    function calc() {
      var imp = Math.max(0, parseFloat(inImp.value) || 0);
      var ctr = Math.min(100, Math.max(0, parseFloat(inCtr.value) || 0)) / 100;
      var share = Math.min(100, Math.max(0, parseFloat(inShare.value) || 0)) / 100;
      var base = imp * ctr;
      var rows = [];
      pres.querySelectorAll("input:checked").forEach(function (c) {
        var sc = d.scenarios[+c.value];
        var lost = imp * share * ctr * sc.reduction / 100;
        rows.push({ sc: sc, lost: lost, after: base - lost });
      });
      if (!rows.length) { out.innerHTML = "<p>Marca al menos un escenario.</p>"; return; }
      var html = "<p>Clics actuales estimados: <strong>" + num(base, 0) + "</strong> al mes.</p><div class=\"table-wrap\" tabindex=\"0\"><table><thead><tr><th scope=\"col\">Escenario</th><th scope=\"col\">Clics perdidos</th><th scope=\"col\">Clics resultantes</th><th scope=\"col\">Variación total</th></tr></thead><tbody>";
      rows.forEach(function (r) {
        html += "<tr><td>" + esc(r.sc.label) + "</td><td>" + num(r.lost, 0) + "</td><td>" + num(r.after, 0) + "</td><td>" + (base ? "−" + num(r.lost / base * 100, 1) + " %" : "—") + "</td></tr>";
      });
      html += "</tbody></table></div>";
      var lo = Math.min.apply(null, rows.map(function (r) { return r.lost; }));
      var hi = Math.max.apply(null, rows.map(function (r) { return r.lost; }));
      html += "<p>Rango del escenario: entre <strong>" + num(lo, 0) + "</strong> y <strong>" + num(hi, 0) + "</strong> clics menos al mes. Es una extrapolación de estudios con muestras y periodos concretos, no una previsión.</p>";
      out.innerHTML = html;
    }
    [inImp, inCtr, inShare].forEach(function (x) { x.addEventListener("input", calc); });
    pres.addEventListener("change", calc);
    calc();
    if (d.caveat) body.appendChild(el("p", "w-caveat", d.caveat));
  }

  var TYPES = { timeline: timeline, classifier: classifier, bars: bars, compare: compare, estimator: estimator };
  document.querySelectorAll(".widget-mount[data-widget]").forEach(function (m) {
    var id = m.getAttribute("data-widget");
    var src = document.getElementById("wdata-" + id);
    if (!src) return;
    try {
      var d = JSON.parse(src.textContent);
      if (TYPES[d.type]) TYPES[d.type](m, d);
    } catch (e) {
      m.innerHTML = '<p class="noscript-note">No se ha podido cargar este ejercicio interactivo.</p>';
    }
  });
})();
