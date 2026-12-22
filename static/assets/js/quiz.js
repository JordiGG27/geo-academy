/* GEOmez Academy: motor de evaluaciones.
   Las respuestas viven en memoria. Al ver el resultado con todas las preguntas comprobadas se emite
   el evento geo:resultado; progress.js lo guarda en el historial si hay una sesión iniciada. */
(function () {
  "use strict";
  var dataEl = document.getElementById("quiz-data");
  var mount = document.querySelector(".quiz-mount");
  if (!dataEl || !mount) return;
  var QUIZ = JSON.parse(dataEl.textContent);
  var TYPE_LABEL = { single: "Respuesta única", multiple: "Respuesta múltiple", truefalse: "Verdadero o falso", match: "Asociación de conceptos", order: "Ordenación de procesos", open: "Pregunta abierta" };
  var H1 = document.body.hasAttribute("data-eval") ? "h2" : "h3", H2 = H1 === "h2" ? "h3" : "h4";   // en un examen el resultado cuelga del título de la página
  var EVAL = document.body.getAttribute("data-eval") || QUIZ.id;
  var state;

  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  function start() {
    state = { intento: "a" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), results: {}, order: shuffle(QUIZ.questions.map(function (q, i) { return i; })) };
    mount.innerHTML = "";
    var wrap = el("div", "quiz");
    var gradable = QUIZ.questions.filter(function (q) { return q.type !== "open"; }).length;
    var bar = el("div", "quiz-bar");
    bar.innerHTML = "<span><strong>" + esc(QUIZ.title) + "</strong><br>" + QUIZ.questions.length + " preguntas (" + gradable + " autocorregibles)</span><span class=\"quiz-progress\" aria-live=\"polite\">0 de " + gradable + " comprobadas</span>" + tira();
    wrap.appendChild(bar);
    state.order.forEach(function (qi, n) { wrap.appendChild(renderQuestion(QUIZ.questions[qi], qi, n + 1)); });
    var fin = el("div", "q-actions");
    var finBtn = el("button", "btn btn-primary", "Ver resultado de la evaluación");
    finBtn.type = "button";
    finBtn.addEventListener("click", showSummary);
    fin.appendChild(finBtn);
    wrap.appendChild(fin);
    var sum = el("div", "q-summary-mount"); sum.setAttribute("aria-live", "polite");
    wrap.appendChild(sum);
    mount.appendChild(wrap);
  }

  /* Un tramo por pregunta, en el orden en que se ven: acierto lleno, fallo a media altura, abierta punteada */
  function tira() {
    return "<span class=\"q-tira\" aria-hidden=\"true\">" + state.order.map(function (qi) {
      var r = state.results[qi], q = QUIZ.questions[qi];
      return "<i class=\"" + (r ? (r.open ? "abierta" : r.correct ? "bien" : "mal") : q.type === "open" ? "abierta" : "") + "\"></i>";
    }).join("") + "</span>";
  }

  function renderQuestion(q, qi, n) {
    var card = el("section", "q-card");
    card.setAttribute("aria-labelledby", "q" + qi + "-h");
    card.dataset.qi = qi;
    var head = el("div", "q-head");
    head.id = "q" + qi + "-h";
    head.innerHTML = "<span>Pregunta " + n + "</span><span class=\"q-type\">" + esc(q.label || TYPE_LABEL[q.type]) + "</span>" + (q.type === "multiple" ? "<span>Marca todas las correctas</span>" : "");
    card.appendChild(head);
    card.appendChild(el("div", "q-prompt", q.prompt));
    if (q.data) card.appendChild(el("div", "q-data", q.data));
    var body = el("div", "q-body");
    card.appendChild(body);
    var name = "q" + qi + "-" + Math.random().toString(36).slice(2, 7);

    if (q.type === "single" || q.type === "multiple" || q.type === "truefalse") {
      var opts = q.type === "truefalse" ? q.options : shuffle(q.options);
      var ul = el("div", "q-options");
      ul.setAttribute("role", q.type === "multiple" ? "group" : "radiogroup");
      ul.setAttribute("aria-labelledby", head.id);
      opts.forEach(function (o) {
        var li = el("div", "q-option");
        li.dataset.id = o.id;
        var lab = el("label");
        var inp = document.createElement("input");
        inp.type = q.type === "multiple" ? "checkbox" : "radio";
        inp.name = name; inp.value = o.id;
        lab.appendChild(inp);
        lab.appendChild(el("span", null, o.text));
        li.appendChild(lab);
        ul.appendChild(li);
      });
      body.appendChild(ul);
    } else if (q.type === "match") {
      var rights = shuffle(q.pairs.map(function (p, i) { return { i: i, t: p.right }; }));
      var ml = el("ul", "q-match");
      q.pairs.forEach(function (p, i) {
        var li = el("li"); li.dataset.i = i;
        var left = el("span", null, p.left); left.id = name + "-l" + i;
        var sel = document.createElement("select"); sel.className = "input";
        sel.setAttribute("aria-labelledby", left.id);
        sel.appendChild(new Option("Elige…", ""));
        rights.forEach(function (r) { var tmp = document.createElement("div"); tmp.innerHTML = r.t; sel.appendChild(new Option(tmp.textContent, String(r.i))); });
        li.appendChild(left); li.appendChild(sel); ml.appendChild(li);
      });
      body.appendChild(ml);
    } else if (q.type === "order") {
      var items = q.items.map(function (t, i) { return { i: i, t: t }; });
      var sh = shuffle(items), guard = 0;
      while (sh.every(function (x, k) { return x.i === k; }) && guard++ < 10) sh = shuffle(items);
      var ol = el("ol", "q-order");
      ol.setAttribute("aria-label", "Elementos a ordenar. Usa los botones para mover cada paso.");
      sh.forEach(function (it) { ol.appendChild(orderItem(it, ol)); });
      renumber(ol);
      body.appendChild(ol);
    } else if (q.type === "open") {
      var lab2 = el("label", "visually-hidden", "Tu respuesta"); lab2.setAttribute("for", name + "-ta");
      var ta = document.createElement("textarea"); ta.className = "input"; ta.id = name + "-ta"; ta.rows = 5;
      ta.placeholder = "Escribe tu respuesta. Este texto no se guarda ni se envía: sirve para que la compares con la solución orientativa.";
      var w = el("div", "q-open"); w.appendChild(lab2); w.appendChild(ta); body.appendChild(w);
    }

    var actions = el("div", "q-actions");
    var btn = el("button", "btn btn-secondary btn-small", q.type === "open" ? "Ver solución orientativa y rúbrica" : "Comprobar respuesta");
    btn.type = "button";
    btn.addEventListener("click", function () { check(q, qi, card, btn); });
    actions.appendChild(btn);
    card.appendChild(actions);
    var fb = el("div", "q-feedback-mount"); fb.setAttribute("aria-live", "polite");
    card.appendChild(fb);
    return card;
  }

  function orderItem(it, ol) {
    var li = el("li"); li.dataset.i = it.i;
    li.appendChild(el("span", "ord-n"));
    li.appendChild(el("span", "ord-text", it.t));
    var b = el("span", "ord-btns");
    var up = el("button", null, "↑"); up.type = "button"; up.setAttribute("aria-label", "Subir");
    var dn = el("button", null, "↓"); dn.type = "button"; dn.setAttribute("aria-label", "Bajar");
    up.addEventListener("click", function () { if (li.previousElementSibling) { ol.insertBefore(li, li.previousElementSibling); renumber(ol); up.focus(); } });
    dn.addEventListener("click", function () { if (li.nextElementSibling) { ol.insertBefore(li.nextElementSibling, li); renumber(ol); dn.focus(); } });
    b.appendChild(up); b.appendChild(dn); li.appendChild(b);
    return li;
  }
  function renumber(ol) { Array.prototype.forEach.call(ol.children, function (li, k) { li.querySelector(".ord-n").textContent = (k + 1) + "."; }); }

  function check(q, qi, card, btn) {
    var fbMount = card.querySelector(".q-feedback-mount");
    var correct = null, answered = true, resp = null;
    if (q.type === "single" || q.type === "multiple" || q.type === "truefalse") {
      var chosen = Array.prototype.map.call(card.querySelectorAll("input:checked"), function (i) { return i.value; });
      if (!chosen.length) { answered = false; }
      else {
        resp = chosen;
        var right = q.options.filter(function (o) { return o.correct; }).map(function (o) { return o.id; });
        correct = chosen.length === right.length && chosen.every(function (c) { return right.indexOf(c) >= 0; });
        card.querySelectorAll(".q-option").forEach(function (li) {
          var o = q.options.filter(function (x) { return x.id === li.dataset.id; })[0];
          var picked = chosen.indexOf(o.id) >= 0;
          if (o.correct) li.classList.add("is-right"); else if (picked) li.classList.add("is-wrong");
          if (o.why) {
            var why = el("p", "q-option-why", "<strong>" + (o.correct ? "Correcta" : "Incorrecta") + (picked ? ", la marcaste" : "") + ":</strong> " + o.why);
            li.appendChild(why);
          }
        });
      }
    } else if (q.type === "match") {
      var sels = card.querySelectorAll(".q-match select");
      if (Array.prototype.some.call(sels, function (s) { return !s.value; })) answered = false;
      else {
        correct = true; resp = Array.prototype.map.call(sels, function (s) { return +s.value; });
        card.querySelectorAll(".q-match li").forEach(function (li) {
          var ok = li.querySelector("select").value === li.dataset.i;
          li.classList.add(ok ? "is-right" : "is-wrong");
          if (!ok) { correct = false; var tmp = document.createElement("div"); tmp.innerHTML = q.pairs[+li.dataset.i].right; li.appendChild(el("span", "q-option-why", "<strong>Correcto:</strong> " + esc(tmp.textContent))); }
        });
      }
    } else if (q.type === "order") {
      correct = true; resp = Array.prototype.map.call(card.querySelectorAll(".q-order li"), function (li) { return +li.dataset.i; });
      card.querySelectorAll(".q-order li").forEach(function (li, k) {
        var ok = +li.dataset.i === k;
        li.classList.add(ok ? "is-right" : "is-wrong");
        if (!ok) correct = false;
      });
    }

    if (!answered) {
      fbMount.innerHTML = "";
      fbMount.appendChild(el("div", "q-feedback neutral", "<p class=\"q-verdict\">Responde antes de comprobar.</p><p>Piensa tu respuesta primero: comprobarla sin intentarlo reduce mucho lo que aprendes.</p>"));
      return;
    }

    // bloquear la pregunta
    card.querySelectorAll("input, select, .ord-btns button").forEach(function (x) { x.disabled = true; });
    btn.disabled = true;

    var fb;
    if (q.type === "open") {
      fb = el("div", "q-feedback neutral");
      var html = "<p class=\"q-verdict\">Solución orientativa</p>" + (q.model || "");
      if (q.rubric && q.rubric.length) {
        html += "<p class=\"q-sub\">Rúbrica de autoevaluación</p><p class=\"small muted\">Marca lo que tu respuesta incluye. No se guarda ni cuenta para la nota.</p><ul class=\"q-rubric\">" +
          q.rubric.map(function (r, i) { return "<li><label><input type=\"checkbox\"> <span>" + r + "</span></label></li>"; }).join("") + "</ul>";
      }
      fb.innerHTML = html + extras(q);
      card.querySelectorAll("textarea").forEach(function (t) { t.readOnly = true; });
      state.results[qi] = { open: true };
    } else {
      card.classList.add(correct ? "is-correct" : "is-incorrect");
      fb = el("div", "q-feedback " + (correct ? "ok" : "ko"));
      fb.innerHTML = "<p class=\"q-verdict\">" + (correct ? "✓ Correcto" : "✗ Incorrecto") + "</p>" +
        (q.explanation ? "<p class=\"q-sub\">Por qué</p>" + q.explanation : "") +
        (q.type === "order" && !correct ? "<p class=\"q-sub\">Orden correcto</p><ol>" + q.items.map(function (t) { return "<li>" + t + "</li>"; }).join("") + "</ol>" : "") +
        extras(q);
      state.results[qi] = { correct: correct, r: resp };
    }
    fbMount.innerHTML = "";
    fbMount.appendChild(fb);
    updateProgress();
  }

  function extras(q) {
    var h = "";
    if (q.review && q.review.length) h += "<p class=\"q-sub\">Conceptos para repasar</p><ul>" + q.review.map(function (r) { return "<li><a href=\"" + r.url + "\">" + esc(r.term) + "</a></li>"; }).join("") + "</ul>";
    if (q.lessonLinks && q.lessonLinks.length) h += "<p class=\"q-sub\">Lecciones relacionadas</p><ul>" + q.lessonLinks.map(function (l) { return "<li>" + (l.available ? "<a href=\"" + l.url + "\">" + esc(l.title) + "</a>" : esc(l.title) + " <span class=\"tag tag-muted\">en preparación</span>") + "</li>"; }).join("") + "</ul>";
    return h;
  }

  function updateProgress() {
    var gradable = QUIZ.questions.filter(function (q) { return q.type !== "open"; }).length;
    var done = Object.keys(state.results).filter(function (k) { return !state.results[k].open; }).length;
    var p = mount.querySelector(".quiz-progress");
    if (p) p.textContent = done + " de " + gradable + " comprobadas";
    var t = mount.querySelector(".quiz-bar .q-tira"); if (t) t.outerHTML = tira();
  }

  function falta(total, ok) { var x = 0; while (Math.round((ok + x) / total * 100) < QUIZ.dip.min) x++; return x === 1 ? "falta 1 acierto" : "faltan " + x + " aciertos"; }

  function showSummary() {
    var gradable = [], ok = 0, ko = 0, pending = 0, review = {}, lessons = {};
    QUIZ.questions.forEach(function (q, qi) {
      if (q.type === "open") return;
      gradable.push(qi);
      var r = state.results[qi];
      if (!r) { pending++; }
      else if (r.correct) ok++;
      else ko++;
      if (!r || !r.correct) {
        (q.review || []).forEach(function (c) { review[c.url] = c.term; });
        (q.lessonLinks || []).forEach(function (l) { lessons[l.url] = l; });
      }
    });
    var total = gradable.length;
    var pct = total ? Math.round(ok / total * 100) : 0;
    var grade = total ? (ok / total * 10).toFixed(1).replace(".", ",") : "—";
    var reco;
    if (pct >= 90) reco = "Dominas los contenidos evaluados. Puedes avanzar; revisa igualmente las explicaciones de las preguntas que hayas dudado.";
    else if (pct >= 70) reco = "Buen nivel. Repasa los conceptos de las preguntas falladas antes de avanzar.";
    else if (pct >= 50) reco = "Comprensión parcial. Te recomendamos releer las secciones indicadas abajo y repetir la evaluación.";
    else reco = "Conviene repasar la lección antes de continuar. Empieza por la explicación sencilla de cada concepto y vuelve a intentarlo.";
    var fallos = state.order.map(function (qi, k) { return { qi: qi, n: k + 1 }; }).filter(function (x) { var r = state.results[x.qi]; return QUIZ.questions[x.qi].type !== "open" && (!r || !r.correct); });
    var html = "<div class=\"q-summary\" tabindex=\"-1\"><div class=\"q-nota\"><" + H1 + ">Tu resultado</" + H1 + ">" +
      "<p class=\"q-nota-n\"><strong>" + grade + "</strong> sobre 10</p>" + tira() +
      "<p>" + ok + " de " + total + " preguntas correctas (" + pct + " %)" + (pending ? ", " + pending + " sin responder" : "") + ".</p>" +
      (QUIZ.dip ? "<p class=\"q-dip\">" + (pct >= QUIZ.dip.min ? "Alcanza la nota que pide " + esc(QUIZ.dip.t) + "." : "Para " + esc(QUIZ.dip.t) + " necesitas un " + (QUIZ.dip.min / 10) + ": te " + falta(total, ok) + ".") + "</p>" : "") + "</div>" +
      "<div class=\"q-repaso\"><" + H2 + ">Qué hacer ahora</" + H2 + "><p>" + reco + "</p>";
    if (fallos.length) html += "<" + H2 + ">Preguntas que revisar</" + H2 + "><p class=\"q-saltos\">" + fallos.map(function (x) { return "<a href=\"#q" + x.qi + "-h\" aria-label=\"Ir a la pregunta " + x.n + "\">" + x.n + "</a>"; }).join("") + "</p>";
    var rk = Object.keys(review);
    if (rk.length) html += "<" + H2 + ">Conceptos</" + H2 + "><ul class=\"q-enlaces\">" + rk.map(function (u) { return "<li><a href=\"" + u + "\">" + esc(review[u]) + "</a></li>"; }).join("") + "</ul>";
    var lk = Object.keys(lessons);
    if (lk.length) html += "<" + H2 + ">Lecciones</" + H2 + "><ul class=\"q-enlaces\">" + lk.map(function (u) { var l = lessons[u]; return "<li>" + (l.available ? "<a href=\"" + u + "\">" + esc(l.title) + "</a>" : esc(l.title)) + "</li>"; }).join("") + "</ul>";
    if (QUIZ.questions.some(function (q) { return q.type === "open"; })) html += "<p class=\"small\">Las preguntas abiertas no se puntúan: compáralas con su solución orientativa y su rúbrica.</p>";
    html += "<p class=\"q-guardado\">" + (pending ? "Comprueba todas las preguntas para que el resultado pueda guardarse en tu historial." : "") + "</p>" +
      "<div class=\"q-actions\"><button type=\"button\" class=\"btn btn-primary repeat-btn\">Repetir la evaluación</button></div></div></div>";
    var sm = mount.querySelector(".q-summary-mount");
    sm.innerHTML = html;
    sm.querySelector(".repeat-btn").addEventListener("click", function () { start(); mount.scrollIntoView({ behavior: "smooth", block: "start" }); });
    var box = sm.querySelector(".q-summary"); box.focus();
    if (total && !pending) document.dispatchEvent(new CustomEvent("geo:resultado", { detail: { intento: state.intento, e: EVAL, n: ok, d: total, r: document.body.hasAttribute("data-eval") ? QUIZ.questions.map(function (q, i) { return (state.results[i] || {}).r || null; }) : undefined } }));
  }

  start();
})();
