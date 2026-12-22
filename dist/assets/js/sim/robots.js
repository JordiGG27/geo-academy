/* Analizador y generador de robots.txt — GEOmez Academy (simplificación educativa).
   Lógica: RFC 9309 (S086) con la interpretación documentada por Google (S092):
   - grupos por user-agent (sin distinguir mayúsculas); varios grupos con el mismo agente se combinan;
   - si no hay grupo propio se usa la cadena de reserva documentada (p. ej. Applebot → Googlebot, S105) y después «*»;
   - gana la regla con la ruta más larga; en empate entre allow y disallow, allow;
   - comodines * y $; Disallow vacío no bloquea nada; /robots.txt siempre está permitido.
   No descarga nada: analiza solo el texto pegado. No guarda datos. */
(function () {
  "use strict";

  /* Agentes documentados. func: search (búsqueda/índice), train (entrenamiento), user (a petición del usuario), control (token sin rastreo propio). */
  var AGENTS = [
    { t: "Googlebot", o: "Google", func: "search", fb: [], note: "Búsqueda de Google, incluidos AI Overviews y AI Mode (S089, S004)." },
    { t: "Googlebot-Image", o: "Google", func: "search", fb: ["Googlebot"], note: "Google Imágenes; sin grupo propio sigue el grupo de Googlebot (S089, S092)." },
    { t: "Google-Extended", o: "Google", func: "control", fb: [], note: "No rastrea: indica si el contenido puede usarse para entrenar Gemini y para grounding fuera de la Búsqueda (S005, S089)." },
    { t: "Bingbot", o: "Microsoft", func: "search", fb: [], note: "Índice de Bing, que alimenta respuestas de Copilot (S073)." },
    { t: "OAI-SearchBot", o: "OpenAI", func: "search", fb: [], note: "Necesario para aparecer en ChatGPT search (S002)." },
    { t: "GPTBot", o: "OpenAI", func: "train", fb: [], note: "Entrenamiento de modelos de OpenAI (S002)." },
    { t: "ChatGPT-User", o: "OpenAI", func: "user", fb: [], warn: true, note: "Visitas iniciadas por el usuario; OpenAI indica que robots.txt puede no aplicarse (S002)." },
    { t: "Claude-SearchBot", o: "Anthropic", func: "search", fb: [], note: "Indexación para la búsqueda de Claude (S003)." },
    { t: "ClaudeBot", o: "Anthropic", func: "train", fb: [], note: "Entrenamiento (S003)." },
    { t: "Claude-User", o: "Anthropic", func: "user", fb: [], note: "A petición del usuario; Anthropic indica que respeta robots.txt (S003)." },
    { t: "PerplexityBot", o: "Perplexity", func: "search", fb: [], note: "Muestra y enlaza sitios en Perplexity (S006)." },
    { t: "Perplexity-User", o: "Perplexity", func: "user", fb: [], warn: true, note: "A petición del usuario; generalmente ignora robots.txt (S006)." },
    { t: "Applebot", o: "Apple", func: "search", fb: ["Googlebot"], note: "Spotlight, Siri y Safari; sin grupo propio sigue las reglas de Googlebot (S105)." },
    { t: "Applebot-Extended", o: "Apple", func: "control", fb: [], note: "No rastrea: controla el uso para entrenar modelos de Apple (S105)." }
  ];
  var FUNC = { search: "Búsqueda", train: "Entrenamiento", user: "Usuario", control: "Control de uso" };
  var KNOWN = { "user-agent": 1, allow: 1, disallow: 1, sitemap: 1 };
  var NOTES = {
    "crawl-delay": "Crawl-delay no forma parte de RFC 9309; Google lo ignora (S092), Anthropic lo admite (S003).",
    "noindex": "noindex en robots.txt no está admitido por Google (S092); usa meta robots o X-Robots-Tag.",
    "content-signal": "Content-signal es una propuesta de Cloudflare (S103), sin adopción documentada por los proveedores de IA.",
    "host": "Host no forma parte de RFC 9309."
  };

  function parse(text) {
    var groups = [], sitemaps = [], warnings = [], cur = null, lastWasUA = false;
    String(text || "").split(/\r\n|\r|\n/).forEach(function (raw, n) {
      var line = raw.replace(/#.*$/, "").trim();
      if (!line) return;
      var m = line.match(/^([A-Za-z-]+)\s*:\s*(.*)$/);
      if (!m) { warnings.push({ line: n + 1, msg: "Línea no válida: se ignora («" + raw.trim() + "»)." }); return; }
      var k = m[1].toLowerCase(), v = m[2].trim();
      if (k === "user-agent") {
        if (!cur || !lastWasUA) { cur = { agents: [], rules: [], line: n + 1 }; groups.push(cur); }
        cur.agents.push(v.toLowerCase());
        lastWasUA = true;
        return;
      }
      /* Solo allow y disallow cierran la lista de agentes: los demás campos se ignoran y no separan grupos (S092). */
      if (k === "sitemap") { sitemaps.push(v); return; }
      if (k === "allow" || k === "disallow") {
        lastWasUA = false;
        if (!cur) { warnings.push({ line: n + 1, msg: "Regla fuera de un grupo (no hay User-agent antes): se ignora." }); return; }
        if (k === "disallow" && v === "") { cur.rules.push({ type: "disallow", path: "", line: n + 1, empty: true }); return; }
        if (v.charAt(0) !== "/" && v.charAt(0) !== "*") warnings.push({ line: n + 1, msg: "La ruta «" + v + "» no empieza por «/»." });
        cur.rules.push({ type: k, path: v, line: n + 1 });
        return;
      }
      warnings.push({ line: n + 1, msg: NOTES[k] || ("Campo «" + m[1] + "» no reconocido por RFC 9309: se ignora.") });
    });
    return { groups: groups, sitemaps: sitemaps, warnings: warnings };
  }

  /* RFC 9309 §2.2.2: las rutas se comparan con los caracteres no ASCII codificados en porcentaje. */
  function normPath(p) {
    return String(p).replace(/[^\x00-\x7F]+/g, function (c) { try { return encodeURIComponent(c); } catch (e) { return c; } })
      .replace(/%[0-9a-f]{2}/gi, function (h) {
        var c = String.fromCharCode(parseInt(h.slice(1), 16));
        return /[A-Za-z0-9\-._~]/.test(c) ? c : h.toUpperCase();
      });
  }

  function patToRe(p) {
    p = normPath(p);
    var end = p.charAt(p.length - 1) === "$";
    if (end) p = p.slice(0, -1);
    var s = p.split("*").map(function (x) { return x.replace(/[.+?^${}()|[\]\\]/g, "\\$&"); }).join(".*");
    return new RegExp("^" + s + (end ? "$" : ""));
  }

  /* Grupos aplicables a un agente: los suyos; si no hay, los de su cadena de reserva; si no, «*». */
  function groupsFor(parsed, token) {
    var ag = AGENTS.filter(function (a) { return a.t === token; })[0];
    var chain = [token].concat(ag ? ag.fb : []);
    for (var i = 0; i < chain.length; i++) {
      var tk = chain[i].toLowerCase();
      var g = parsed.groups.filter(function (gr) { return gr.agents.indexOf(tk) >= 0; });
      if (g.length) return { groups: g, via: chain[i] };
    }
    var star = parsed.groups.filter(function (gr) { return gr.agents.indexOf("*") >= 0; });
    return { groups: star, via: star.length ? "*" : null };
  }

  function decide(parsed, token, path) {
    if (!path || path.charAt(0) !== "/") path = "/" + (path || "");
    path = normPath(path);
    var sel = groupsFor(parsed, token);
    if (path === "/robots.txt") return { allowed: true, rule: null, via: sel.via, reason: "robots.txt siempre es accesible." };
    var best = null;
    sel.groups.forEach(function (g) {
      g.rules.forEach(function (r) {
        if (r.empty) return;
        if (!patToRe(r.path).test(path)) return;
        var len = normPath(r.path).length;
        if (!best || len > best.len || (len === best.len && r.type === "allow" && best.r.type === "disallow")) best = { r: r, len: len };
      });
    });
    if (!best) return { allowed: true, rule: null, via: sel.via, reason: sel.via ? "Ninguna regla coincide: permitido." : "No hay grupo aplicable: permitido." };
    return { allowed: best.r.type === "allow", rule: best.r, via: sel.via, reason: (best.r.type === "allow" ? "Allow" : "Disallow") + ": " + best.r.path + " (línea " + best.r.line + ")" };
  }

  /* Genera robots.txt a partir de decisiones { token: "allow"|"block" }, rutas privadas y sitemap. Después se comprueba con decide(). */
  function generate(dec, priv, sitemap) {
    priv = (priv || []).map(function (p) { return p.trim(); }).filter(Boolean);
    var blocked = AGENTS.filter(function (a) { return dec[a.t] === "block"; }).map(function (a) { return a.t; });
    var out = ["# Generado con el simulador de GEOmez Academy (simplificación educativa). Revísalo antes de publicarlo."];
    if (blocked.length) {
      out.push("");
      blocked.forEach(function (t) { out.push("User-agent: " + t); });
      out.push("Disallow: /");
    }
    out.push("");
    out.push("User-agent: *");
    if (priv.length) priv.forEach(function (p) { out.push("Disallow: " + p); }); else out.push("Disallow:");
    var txt = out.join("\n");
    /* Agentes permitidos cuya cadena de reserva cae en un grupo bloqueado: necesitan grupo propio. */
    var fix = AGENTS.filter(function (a) { return dec[a.t] === "allow" && !decide(parse(txt), a.t, "/").allowed; }).map(function (a) { return a.t; });
    if (fix.length) {
      out.push("");
      fix.forEach(function (t) { out.push("User-agent: " + t); });
      if (priv.length) priv.forEach(function (p) { out.push("Disallow: " + p); });
      out.push("Allow: /");
    }
    if (sitemap) { out.push(""); out.push("Sitemap: " + sitemap.trim()); }
    return out.join("\n") + "\n";
  }

  /* Comprueba que el texto produce las decisiones pedidas en «/» y en cada ruta privada. */
  function verify(txt, dec, priv) {
    var p = parse(txt), errs = [];
    AGENTS.forEach(function (a) {
      if (!dec[a.t]) return;
      var root = decide(p, a.t, "/").allowed;
      if (root !== (dec[a.t] === "allow")) errs.push(a.t + " en /");
      (priv || []).forEach(function (pp) {
        pp = pp.trim(); if (!pp) return;
        var test = pp.replace(/\*/g, "x").replace(/\$$/, "");
        if (decide(p, a.t, test).allowed) errs.push(a.t + " en " + pp);
      });
    });
    return errs;
  }

  window.GeoRobots = { AGENTS: AGENTS, parse: parse, decide: decide, generate: generate, verify: verify };

  var mounts = document.querySelectorAll('.sim-mount[data-sim="robots"]');
  if (!mounts.length) return;

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  var SAMPLE = [
    "# Ejemplo: fabricante ficticio valvulas.example",
    "User-agent: *",
    "Disallow: /area-clientes/",
    "Disallow: /*?orden=",
    "Allow: /area-clientes/documentacion-publica/",
    "",
    "User-agent: GPTBot",
    "User-agent: ClaudeBot",
    "Disallow: /",
    "",
    "User-agent: Googlebot",
    "Disallow: /buscar",
    "",
    "User-agent: PerplexityBot",
    "Allow: /",
    "Crawl-delay: 5",
    "",
    "Sitemap: https://valvulas.example/sitemap.xml"
  ].join("\n");
  var SAMPLE_URLS = ["/", "/productos/valvula-bola-dn50", "/productos/?orden=precio", "/area-clientes/pedidos", "/area-clientes/documentacion-publica/fichas.pdf", "/buscar?q=dn50"].join("\n");
  var DEFAULT_SEL = ["Googlebot", "Applebot", "Bingbot", "OAI-SearchBot", "GPTBot", "Claude-SearchBot", "ClaudeBot", "PerplexityBot"];
  var PRESETS = {
    max: function (a) { return "allow"; },
    nottrain: function (a) { return a.func === "train" || a.func === "control" ? "block" : "allow"; },
    onlysearch: function (a) { return a.func === "search" ? "allow" : "block"; }
  };

  mounts.forEach(function (mount, mi) {
    var id = "rob-" + mi;
    var agentChecks = AGENTS.map(function (a, i) {
      return '<label class="sim-check"><input type="checkbox" value="' + esc(a.t) + '"' + (DEFAULT_SEL.indexOf(a.t) >= 0 ? " checked" : "") + "> " + esc(a.t) + "</label>";
    }).join("");
    var genRows = AGENTS.map(function (a, i) {
      return "<tr><th scope=\"row\">" + esc(a.t) + '</th><td>' + esc(a.o) + "</td><td>" + FUNC[a.func] + '</td><td><select class="input" data-gen="' + esc(a.t) + '" aria-label="Decisión para ' + esc(a.t) + '"><option value="allow">Permitir</option><option value="block">Bloquear</option></select></td><td class="small">' + esc(a.note) + "</td></tr>";
    }).join("");
    mount.innerHTML =
      '<div class="sim" role="region" aria-labelledby="' + id + '-title">' +
      '<div class="sim-head"><svg class="icon" aria-hidden="true"><use href="#i-flask-conical"></use></svg><p class="sim-title" id="' + id + '-title">Analizador y generador de robots.txt</p><span class="sim-badge">Simplificación educativa</span></div>' +
      '<div class="sim-body">' +
      '<p class="sim-subtitle">1. Analizar un robots.txt</p>' +
      '<p class="small">Pega un robots.txt y una lista de rutas. Todo se calcula en tu navegador: no se descarga ni se envía nada.</p>' +
      '<div class="sim-grid">' +
      '<div class="sim-field"><label for="' + id + '-txt">robots.txt</label><textarea id="' + id + '-txt" class="input mono" rows="14" spellcheck="false">' + esc(SAMPLE) + "</textarea></div>" +
      '<div class="sim-field"><label for="' + id + '-urls">Rutas que comprobar (una por línea)</label><textarea id="' + id + '-urls" class="input mono" rows="14" spellcheck="false">' + esc(SAMPLE_URLS) + "</textarea></div>" +
      "</div>" +
      '<fieldset class="w-coltoggle"><legend>Agentes</legend>' + agentChecks + "</fieldset>" +
      '<div class="q-actions"><button type="button" class="btn btn-primary btn-small" id="' + id + '-run">Analizar</button><button type="button" class="btn btn-secondary btn-small" id="' + id + '-reset">Restaurar ejemplo</button></div>' +
      '<div class="sim-results" id="' + id + '-out" aria-live="polite"></div>' +
      '<p class="sim-subtitle">2. Generar una política para bots de IA</p>' +
      '<p class="small">Elige una decisión por agente o aplica un punto de partida. El generador comprueba después su propio resultado con el analizador.</p>' +
      '<div class="q-actions"><button type="button" class="btn btn-secondary btn-small" data-preset="max">Permitir todo</button><button type="button" class="btn btn-secondary btn-small" data-preset="nottrain">Búsqueda sí, entrenamiento no</button><button type="button" class="btn btn-secondary btn-small" data-preset="onlysearch">Solo rastreadores de búsqueda</button></div>' +
      '<div class="table-wrap" tabindex="0"><table><thead><tr><th scope="col">Agente</th><th scope="col">Proveedor</th><th scope="col">Función</th><th scope="col">Decisión</th><th scope="col">Documentación</th></tr></thead><tbody>' + genRows + "</tbody></table></div>" +
      '<div class="sim-grid">' +
      '<div class="sim-field"><label for="' + id + '-priv">Rutas privadas para todos (una por línea)</label><textarea id="' + id + '-priv" class="input mono" rows="3" spellcheck="false">/area-clientes/\n/carrito/</textarea><p class="hint">robots.txt no es seguridad: protege estas rutas con autenticación.</p></div>' +
      '<div class="sim-field"><label for="' + id + '-sm">URL del sitemap (opcional)</label><input type="text" id="' + id + '-sm" class="input mono" value="https://valvulas.example/sitemap.xml"></div>' +
      "</div>" +
      '<div class="q-actions"><button type="button" class="btn btn-primary btn-small" id="' + id + '-gen">Generar robots.txt</button></div>' +
      '<div id="' + id + '-genout" aria-live="polite"></div>' +
      "</div></div>";

    var $ = function (s) { return mount.querySelector(s); };
    var txt = $("#" + id + "-txt"), urls = $("#" + id + "-urls"), out = $("#" + id + "-out"), genout = $("#" + id + "-genout");

    function run() {
      var p = parse(txt.value);
      var paths = urls.value.split(/\n/).map(function (s) { return s.trim(); }).filter(Boolean).slice(0, 30).map(function (u) {
        return u.replace(/^https?:\/\/[^/]+/i, "") || "/";
      });
      var sel = Array.prototype.slice.call(mount.querySelectorAll(".w-coltoggle input:checked")).map(function (c) { return c.value; });
      if (!sel.length || !paths.length) { out.innerHTML = '<p class="small">Selecciona al menos un agente y una ruta.</p>'; return; }
      var head = "<tr><th scope=\"col\">Agente</th><th scope=\"col\">Grupo aplicado</th>" + paths.map(function (u) { return '<th scope="col" class="mono small">' + esc(u) + "</th>"; }).join("") + "</tr>";
      var body = sel.map(function (t) {
        var a = AGENTS.filter(function (x) { return x.t === t; })[0];
        var via = groupsFor(p, t).via;
        var cells = paths.map(function (u) {
          var d = decide(p, t, u);
          return '<td class="' + (d.allowed ? "ok" : "ko") + '"><strong>' + (d.allowed ? "Permitido" : "Bloqueado") + '</strong><br><span class="small muted">' + esc(d.rule ? d.reason : "sin regla") + "</span></td>";
        }).join("");
        return '<tr><th scope="row">' + esc(t) + (a.warn ? ' <span class="tag tag-muted" title="Puede no respetar robots.txt">¡ojo!</span>' : "") + '<br><span class="small muted">' + FUNC[a.func] + "</span></th><td class=\"small\">" + (via ? esc(via === "*" ? "* (general)" : via === t ? "propio" : "de " + via) : "ninguno") + "</td>" + cells + "</tr>";
      }).join("");
      var warn = p.warnings.length ? '<p class="sim-subtitle">Avisos</p><ul class="small">' + p.warnings.map(function (w) { return "<li>Línea " + w.line + ": " + esc(w.msg) + "</li>"; }).join("") + "</ul>" : "";
      var users = sel.filter(function (t) { return AGENTS.filter(function (x) { return x.t === t; })[0].warn; });
      out.innerHTML = '<div class="table-wrap" tabindex="0"><table class="rob-table"><thead>' + head + "</thead><tbody>" + body + "</tbody></table></div>" +
        '<p class="small">Grupos: ' + p.groups.length + " · Sitemaps: " + p.sitemaps.length + ". Regla aplicada: la de ruta más larga; en empate, Allow (RFC 9309 y Google, S086, S092).</p>" +
        (users.length ? '<p class="small"><strong>Atención:</strong> ' + esc(users.join(", ")) + " pueden no respetar robots.txt según su documentación: el resultado indica lo que dice el archivo, no lo que ocurrirá.</p>" : "") + warn;
    }
    function presetApply(name) {
      mount.querySelectorAll("select[data-gen]").forEach(function (s) {
        var a = AGENTS.filter(function (x) { return x.t === s.getAttribute("data-gen"); })[0];
        s.value = PRESETS[name](a);
      });
    }
    function gen() {
      var dec = {};
      mount.querySelectorAll("select[data-gen]").forEach(function (s) { dec[s.getAttribute("data-gen")] = s.value; });
      var priv = $("#" + id + "-priv").value.split(/\n/).map(function (s) { return s.trim(); }).filter(Boolean);
      var t = generate(dec, priv, $("#" + id + "-sm").value);
      var errs = verify(t, dec, priv);
      var userAllowedWarn = AGENTS.filter(function (a) { return a.warn && dec[a.t] === "block"; }).map(function (a) { return a.t; });
      genout.innerHTML = '<div class="code-block"><pre><code>' + esc(t) + "</code></pre></div>" +
        '<div class="q-actions"><button type="button" class="btn btn-secondary btn-small" data-act="load">Analizar este archivo arriba</button></div>' +
        '<p class="small">' + (errs.length ? "<strong>La comprobación encontró discrepancias:</strong> " + esc(errs.join("; ")) : "Comprobación con el analizador: cada agente obtiene la decisión elegida en «/» y en las rutas privadas.") + "</p>" +
        (userAllowedWarn.length ? '<p class="small"><strong>Límite:</strong> ' + esc(userAllowedWarn.join(", ")) + " pueden no respetar robots.txt; para impedir esos accesos hacen falta reglas en el servidor o el WAF (lección 5.8).</p>" : "") +
        '<p class="small">Bloquear un token de control (Google-Extended, Applebot-Extended) no impide el rastreo: expresa una preferencia de uso. Ninguna combinación garantiza aparecer en un motor.</p>';
      genout.querySelector('[data-act="load"]').addEventListener("click", function () { txt.value = t; run(); txt.focus(); });
    }
    $("#" + id + "-run").addEventListener("click", run);
    $("#" + id + "-reset").addEventListener("click", function () { txt.value = SAMPLE; urls.value = SAMPLE_URLS; run(); });
    mount.querySelectorAll("[data-preset]").forEach(function (b) { b.addEventListener("click", function () { presetApply(b.getAttribute("data-preset")); gen(); }); });
    $("#" + id + "-gen").addEventListener("click", gen);
    presetApply("nottrain");
    run();
  });
})();
