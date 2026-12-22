/* Analizador de registros (logs) de acceso para rastreadores — GEOmez Academy (simplificación educativa).
   Lee líneas en formato «combined» de Apache/Nginx, identifica agentes por su token en el user-agent,
   comprueba la IP contra una lista de rangos CIDR y resume peticiones, códigos y rutas.
   El registro de ejemplo es ficticio: usa direcciones de documentación (RFC 5737) y rangos SIMULADOS,
   no los publicados por los proveedores. Todo se procesa en el navegador; no se envía ni se guarda nada. */
(function () {
  "use strict";

  var TOKENS = [
    ["Claude-SearchBot", "Anthropic", "Búsqueda"], ["Claude-User", "Anthropic", "Usuario"], ["ClaudeBot", "Anthropic", "Entrenamiento"],
    ["OAI-SearchBot", "OpenAI", "Búsqueda"], ["ChatGPT-User", "OpenAI", "Usuario"], ["GPTBot", "OpenAI", "Entrenamiento"],
    ["Perplexity-User", "Perplexity", "Usuario"], ["PerplexityBot", "Perplexity", "Búsqueda"],
    ["Googlebot", "Google", "Búsqueda"], ["bingbot", "Microsoft", "Búsqueda"], ["Applebot", "Apple", "Búsqueda"]
  ];
  var RE = /^(\S+) \S+ \S+ \[([^\]]+)\] "(\S+) (\S+)[^"]*" (\d{3}) (\S+)(?: "([^"]*)" "([^"]*)")?/;

  function ip4(s) { var p = s.split("."); if (p.length !== 4) return null; var n = 0; for (var i = 0; i < 4; i++) { var x = +p[i]; if (!(x >= 0 && x <= 255) || p[i] === "") return null; n = n * 256 + x; } return n; }
  function inCidr(ip, cidr) {
    var parts = cidr.split("/"), base = ip4(parts[0]), bits = parts.length > 1 ? +parts[1] : 32, a = ip4(ip);
    if (a === null || base === null || !(bits >= 0 && bits <= 32)) return false;
    var size = Math.pow(2, 32 - bits);
    return Math.floor(a / size) === Math.floor(base / size);
  }
  function parseRanges(text) {
    var r = {};
    String(text || "").split(/\n/).forEach(function (l) {
      var m = l.trim().match(/^([A-Za-z-]+)\s+(\d+\.\d+\.\d+\.\d+(?:\/\d+)?)$/);
      if (!m) return;
      var k = m[1].toLowerCase();
      (r[k] = r[k] || []).push(m[2]);
    });
    return r;
  }
  function agentOf(ua) {
    for (var i = 0; i < TOKENS.length; i++) if (ua.toLowerCase().indexOf(TOKENS[i][0].toLowerCase()) >= 0) return TOKENS[i];
    return null;
  }

  function analyze(logText, rangesText) {
    var ranges = parseRanges(rangesText), agents = {}, bad = 0, total = 0, other = 0;
    String(logText || "").split(/\n/).forEach(function (line) {
      line = line.trim(); if (!line) return;
      var m = line.match(RE);
      if (!m) { bad++; return; }
      total++;
      var ua = m[8] || "", ag = agentOf(ua);
      if (!ag) { other++; return; }
      var key = ag[0], rk = ranges[key.toLowerCase()];
      var ver = rk ? (rk.some(function (c) { return inCidr(m[1], c); }) ? "ok" : "ko") : "na";
      var a = agents[key] = agents[key] || { token: key, owner: ag[1], func: ag[2], n: 0, ok: 0, ko: 0, na: 0, codes: { "2xx": 0, "3xx": 0, "4xx": 0, "5xx": 0 }, paths: {}, robots: 0, spoof: [] };
      a.n++; a[ver]++;
      var cls = m[5].charAt(0) + "xx"; if (a.codes[cls] !== undefined) a.codes[cls]++;
      a.paths[m[4]] = (a.paths[m[4]] || 0) + 1;
      if (m[4] === "/robots.txt") a.robots++;
      if (ver === "ko" && a.spoof.indexOf(m[1]) < 0) a.spoof.push(m[1]);
    });
    var list = Object.keys(agents).map(function (k) { return agents[k]; }).sort(function (x, y) { return y.n - x.n; });
    return { total: total, bad: bad, other: other, agents: list };
  }

  window.GeoLogs = { analyze: analyze, inCidr: inCidr, parseRanges: parseRanges };

  var mounts = document.querySelectorAll('.sim-mount[data-sim="logs"]');
  if (!mounts.length) return;

  var RANGES = [
    "# Rangos SIMULADOS para el ejemplo (direcciones de documentación RFC 5737).",
    "# Para tus registros, sustitúyelos por los publicados por cada proveedor.",
    "Googlebot 192.0.2.0/26",
    "bingbot 192.0.2.64/27",
    "OAI-SearchBot 198.51.100.0/27",
    "GPTBot 198.51.100.32/27",
    "ChatGPT-User 198.51.100.64/27",
    "ClaudeBot 198.51.100.96/28",
    "Claude-SearchBot 198.51.100.112/28",
    "PerplexityBot 203.0.113.0/27",
    "Perplexity-User 203.0.113.32/27"
  ].join("\n");

  function ua(tok, ver) {
    if (tok === "Googlebot") return "Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)";
    if (tok === "bingbot") return "Mozilla/5.0 (compatible; bingbot/2.0; +http://www.bing.com/bingbot.htm)";
    return "Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; " + tok + "/" + (ver || "1.0") + ")";
  }
  /* Registro de ejemplo determinista: [ip, minuto, método, ruta, código, bytes, agente] */
  var ROWS = [
    ["192.0.2.10", 1, "/robots.txt", 200, "Googlebot"], ["192.0.2.10", 1, "/productos/valvula-bola-dn50", 200, "Googlebot"], ["192.0.2.11", 2, "/productos/valvula-bola-dn40", 200, "Googlebot"],
    ["192.0.2.12", 3, "/productos/?orden=precio", 200, "Googlebot"], ["192.0.2.12", 4, "/productos/?orden=nombre", 200, "Googlebot"], ["192.0.2.13", 5, "/catalogo-2019.pdf", 404, "Googlebot"],
    ["192.0.2.70", 6, "/robots.txt", 200, "bingbot"], ["192.0.2.70", 6, "/productos/valvula-bola-dn50", 200, "bingbot"], ["192.0.2.71", 7, "/blog/elegir-valvula-vapor", 200, "bingbot"],
    ["198.51.100.5", 8, "/robots.txt", 200, "OAI-SearchBot"], ["198.51.100.5", 8, "/productos/valvula-bola-dn50", 403, "OAI-SearchBot"], ["198.51.100.6", 9, "/blog/elegir-valvula-vapor", 403, "OAI-SearchBot"],
    ["198.51.100.6", 10, "/preguntas-frecuentes", 403, "OAI-SearchBot"],
    ["198.51.100.40", 11, "/robots.txt", 200, "GPTBot"], ["198.51.100.40", 12, "/blog/normativa-presion", 200, "GPTBot"], ["198.51.100.41", 13, "/blog/elegir-valvula-vapor", 200, "GPTBot"],
    ["198.51.100.70", 14, "/productos/valvula-bola-dn50", 200, "ChatGPT-User"], ["198.51.100.71", 15, "/tarifas-2026", 404, "ChatGPT-User"],
    ["198.51.100.100", 16, "/robots.txt", 200, "ClaudeBot"], ["198.51.100.100", 17, "/blog/normativa-presion", 200, "ClaudeBot"],
    ["198.51.100.115", 18, "/robots.txt", 200, "Claude-SearchBot"], ["198.51.100.115", 18, "/productos/valvula-bola-dn50", 200, "Claude-SearchBot"], ["198.51.100.116", 19, "/preguntas-frecuentes", 200, "Claude-SearchBot"],
    ["203.0.113.4", 20, "/robots.txt", 200, "PerplexityBot"], ["203.0.113.4", 21, "/productos/valvula-bola-dn50", 200, "PerplexityBot"], ["203.0.113.5", 22, "/blog/elegir-valvula-vapor", 301, "PerplexityBot"],
    ["203.0.113.40", 23, "/preguntas-frecuentes", 200, "Perplexity-User"], ["203.0.113.41", 24, "/area-clientes/pedidos", 302, "Perplexity-User"],
    ["203.0.113.200", 25, "/productos/valvula-bola-dn50", 200, "GPTBot"], ["203.0.113.200", 25, "/wp-login.php", 404, "GPTBot"], ["203.0.113.201", 26, "/.env", 404, "Googlebot"],
    ["192.0.2.14", 27, "/productos/valvula-bola-dn65", 503, "Googlebot"], ["192.0.2.14", 28, "/productos/valvula-bola-dn80", 503, "Googlebot"],
    ["198.51.100.220", 29, "/", 200, "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36"]
  ];
  var SAMPLE = ROWS.map(function (r) {
    var mm = ("0" + r[1]).slice(-2);
    var agent = r[4].indexOf("Mozilla/") === 0 ? r[4] : ua(r[4]);
    return r[0] + ' - - [14/Dec/2026:10:' + mm + ':00 +0100] "GET ' + r[2] + ' HTTP/1.1" ' + r[3] + " " + (r[3] === 200 ? 18452 : 512) + ' "-" "' + agent + '"';
  }).join("\n");

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  mounts.forEach(function (mount, mi) {
    var id = "log-" + mi;
    mount.innerHTML =
      '<div class="sim" role="region" aria-labelledby="' + id + '-title">' +
      '<div class="sim-head"><svg class="icon" aria-hidden="true"><use href="#i-flask-conical"></use></svg><p class="sim-title" id="' + id + '-title">Analizador de registros para rastreadores de IA</p><span class="sim-badge">Simplificación educativa</span></div>' +
      '<div class="sim-body">' +
      '<p class="small">El registro de ejemplo es ficticio (sitio valvulas.example, direcciones de documentación). Puedes pegar líneas de tu propio registro en formato <em>combined</em>: se procesan en tu navegador y no se envían a ningún sitio. Antes de compartir capturas, recuerda que las IP de personas son datos personales.</p>' +
      '<div class="sim-field"><label for="' + id + '-log">Registro de acceso</label><textarea id="' + id + '-log" class="input mono" rows="10" spellcheck="false">' + esc(SAMPLE) + "</textarea></div>" +
      '<div class="sim-field"><label for="' + id + '-rg">Rangos para verificar (agente y CIDR por línea)</label><textarea id="' + id + '-rg" class="input mono" rows="6" spellcheck="false">' + esc(RANGES) + '</textarea><p class="hint">Sin rangos para un agente, sus visitas quedan «sin verificar». La verificación real usa los archivos JSON o el DNS inverso de cada proveedor (lección 5.10).</p></div>' +
      '<div class="q-actions"><button type="button" class="btn btn-primary btn-small" id="' + id + '-run">Analizar</button><button type="button" class="btn btn-secondary btn-small" id="' + id + '-reset">Restaurar ejemplo</button></div>' +
      '<div class="sim-explain" id="' + id + '-out" aria-live="polite"></div>' +
      "</div></div>";
    var $ = function (s) { return mount.querySelector(s); };
    var L = $("#" + id + "-log"), G = $("#" + id + "-rg"), out = $("#" + id + "-out");

    function run() {
      var r = analyze(L.value, G.value), findings = [];
      r.agents.forEach(function (a) {
        if (a.ko) findings.push(a.token + ": " + a.ko + " petición(es) desde IP fuera de los rangos (" + a.spoof.join(", ") + "). Probable suplantación: no las cuentes como visitas del proveedor.");
        if (a.codes["4xx"] && a.func === "Búsqueda") {
          if (a.codes["4xx"] >= a.n / 2) findings.push(a.token + ": " + a.codes["4xx"] + " de " + a.n + " peticiones con 4xx. Si son 403, revisa reglas de WAF o CDN que bloqueen un agente que quieres permitir (lección 5.8).");
        }
        if (a.codes["5xx"]) findings.push(a.token + ": " + a.codes["5xx"] + " respuesta(s) 5xx. Los errores de servidor reducen el ritmo de rastreo de Google (S093).");
        if (a.func === "Usuario") findings.push(a.token + ": " + a.n + " visita(s) a petición de usuarios. Son un indicio indirecto de que un asistente consultó esas páginas para responder, no una medida de visibilidad.");
      });
      var paramHits = r.agents.reduce(function (s, a) { return s + Object.keys(a.paths).filter(function (p) { return p.indexOf("?") >= 0; }).reduce(function (t, p) { return t + a.paths[p]; }, 0); }, 0);
      if (paramHits) findings.push(paramHits + " petición(es) de rastreadores a URL con parámetros. Comprueba si son variantes de orden o filtro sin valor (lección 5.4).");
      out.innerHTML =
        '<div class="stat-row"><div><strong>' + r.total + '</strong><span class="small">líneas válidas</span></div><div><strong>' + r.agents.reduce(function (s, a) { return s + a.n; }, 0) + '</strong><span class="small">de rastreadores identificados</span></div><div><strong>' + r.other + '</strong><span class="small">otras</span></div><div><strong>' + r.bad + '</strong><span class="small">no reconocidas</span></div></div>' +
        '<div class="table-wrap" tabindex="0"><table><thead><tr><th scope="col">Agente</th><th scope="col">Función</th><th scope="col" class="num">Peticiones</th><th scope="col" class="num">Verificadas</th><th scope="col" class="num">Fuera de rango</th><th scope="col" class="num">Sin verificar</th><th scope="col" class="num">2xx</th><th scope="col" class="num">3xx</th><th scope="col" class="num">4xx</th><th scope="col" class="num">5xx</th><th scope="col">Rutas más pedidas</th></tr></thead><tbody>' +
        r.agents.map(function (a) {
          var top = Object.keys(a.paths).sort(function (x, y) { return a.paths[y] - a.paths[x]; }).slice(0, 3).map(function (p) { return esc(p) + " (" + a.paths[p] + ")"; }).join("<br>");
          return '<tr><th scope="row">' + esc(a.token) + '<br><span class="small muted">' + esc(a.owner) + "</span></th><td>" + esc(a.func) + '</td><td class="num">' + a.n + '</td><td class="num">' + a.ok + '</td><td class="num' + (a.ko ? " ko" : "") + '">' + a.ko + '</td><td class="num">' + a.na + '</td><td class="num">' + a.codes["2xx"] + '</td><td class="num">' + a.codes["3xx"] + '</td><td class="num' + (a.codes["4xx"] ? " ko" : "") + '">' + a.codes["4xx"] + '</td><td class="num' + (a.codes["5xx"] ? " ko" : "") + '">' + a.codes["5xx"] + '</td><td class="small mono">' + top + "</td></tr>";
        }).join("") + "</tbody></table></div>" +
        '<p class="sim-subtitle">Hallazgos</p>' + (findings.length ? "<ul>" + findings.map(function (f) { return "<li>" + esc(f) + "</li>"; }).join("") + "</ul>" : "<p>Sin hallazgos destacados.</p>") +
        '<p class="small">Limitaciones: el user-agent se puede falsificar; sin rangos o DNS inverso no se sabe si una visita es auténtica. Los asistentes que navegan con un navegador corriente no se distinguen del tráfico humano por el agente.</p>';
    }
    $("#" + id + "-run").addEventListener("click", run);
    $("#" + id + "-reset").addEventListener("click", function () { L.value = SAMPLE; G.value = RANGES; run(); });
    run();
  });
})();
