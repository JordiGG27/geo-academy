/* «Profundizar con IA»: genera localmente un prompt para copiarlo en el asistente que prefiera el alumno.
   No se conecta a ningún servicio ni realiza llamadas de red. */
(function () {
  "use strict";
  var mount = document.querySelector(".ia-mount");
  var ctxEl = document.getElementById("ia-context");
  if (!mount || !ctxEl) return;
  var ctx = JSON.parse(ctxEl.textContent);

  mount.innerHTML =
    '<div class="ia-box">' +
    '<p>Si te queda una duda, esta herramienta prepara un prompt con el contexto de la lección para que lo pegues en Claude, ChatGPT, Gemini u otro asistente. <strong>La plataforma no envía nada a ningún servicio</strong>: el texto se genera en tu navegador y tú decides si lo usas.</p>' +
    '<label for="ia-question">Tu pregunta sobre esta lección</label>' +
    '<textarea id="ia-question" class="input" rows="3" placeholder="Ejemplo: ¿Por qué BM25 satura la frecuencia de término y cómo afecta eso a una ficha técnica muy larga?"></textarea>' +
    '<fieldset class="ia-options"><legend class="visually-hidden">Opciones</legend>' +
    '<label class="sim-check"><input type="checkbox" id="ia-level" checked> Pedir primero una explicación sencilla y después una técnica</label>' +
    '<label class="sim-check"><input type="checkbox" id="ia-exercise"> Pedir un ejercicio para comprobar que lo he entendido</label>' +
    '</fieldset>' +
    '<div class="ia-actions"><button type="button" class="btn btn-primary btn-small" id="ia-generate">Generar prompt</button></div>' +
    '<div id="ia-result" hidden>' +
    '<label for="ia-output">Prompt generado (puedes editarlo antes de copiarlo)</label>' +
    '<textarea id="ia-output" class="input ia-output" rows="14"></textarea>' +
    '<div class="ia-actions"><button type="button" class="btn btn-secondary btn-small copy-ia"><svg class="icon" aria-hidden="true"><use href="#i-copy"></use></svg><span>Copiar prompt</span></button></div>' +
    '</div>' +
    '<p class="ia-note">Consejo: verifica siempre las fuentes que te proponga el asistente. Los modelos de lenguaje pueden inventar referencias o datos.</p>' +
    '</div>';

  var q = mount.querySelector("#ia-question");
  var out = mount.querySelector("#ia-output");
  var res = mount.querySelector("#ia-result");

  function build() {
    var question = q.value.trim();
    var lines = [];
    lines.push("Actúa como profesor universitario especializado en Generative Engine Optimization (GEO), recuperación de información y SEO técnico. Estoy estudiando el curso «" + ctx.course + "».");
    lines.push("");
    lines.push("## Contexto de la lección");
    lines.push("- " + ctx.block.replace(/^/, "Bloque: "));
    lines.push("- " + ctx.module);
    lines.push("- " + ctx.lesson);
    if (ctx.objectives && ctx.objectives.length) {
      lines.push("- Objetivos de la lección:");
      ctx.objectives.forEach(function (o) { lines.push("  - " + o); });
    }
    if (ctx.concepts && ctx.concepts.length) lines.push("- Conceptos estudiados: " + ctx.concepts.join(", ") + ".");
    lines.push("- Mi perfil: profesional de agencia con experiencia en SEO (Search Console, GA4, Ahrefs, Semrush, Screaming Frog, datos estructurados, WordPress y comercio electrónico). No necesito explicaciones básicas de marketing digital.");
    lines.push("");
    lines.push("## Mi pregunta");
    lines.push(question || "[Escribe aquí tu pregunta]");
    lines.push("");
    lines.push("## Cómo quiero que respondas");
    if (mount.querySelector("#ia-level").checked) {
      lines.push("1. Empieza con una explicación sencilla, con una analogía si ayuda.");
      lines.push("2. Después da una explicación técnica avanzada.");
    } else {
      lines.push("1. Responde directamente con una explicación técnica avanzada.");
    }
    lines.push("3. Incluye al menos un ejemplo aplicado a un caso profesional (por ejemplo, una empresa industrial, un comercio electrónico o un negocio local).");
    lines.push("4. Distingue claramente entre lo que está confirmado oficialmente, lo respaldado por estudios empíricos, las hipótesis razonables y la especulación. Clasifica cada afirmación importante con un nivel A (confirmado oficialmente), B (evidencia empírica), C (hipótesis) o D (especulación).");
    lines.push("5. No afirmes que ninguna técnica garantiza aparecer en ChatGPT, Gemini, Claude, Perplexity o Google AI Overviews.");
    lines.push("6. Cita fuentes verificables (documentación oficial, artículos académicos) con título, autor u organización, fecha y URL. Si no estás seguro de que una fuente exista, dilo expresamente en lugar de inventarla.");
    lines.push("7. Indica las limitaciones de tu respuesta y qué debería comprobar yo por mi cuenta.");
    if (mount.querySelector("#ia-exercise").checked) {
      lines.push("8. Termina con un ejercicio breve para comprobar que lo he entendido y dame la solución razonada por separado, al final.");
    }
    lines.push("");
    lines.push("Responde en castellano. Mantén los términos técnicos en inglés cuando sean habituales en el sector, explicando su significado.");
    return lines.join("\n");
  }

  mount.querySelector("#ia-generate").addEventListener("click", function () {
    out.value = build();
    res.hidden = false;
    out.focus();
  });
  mount.querySelector(".copy-ia").addEventListener("click", function (e) {
    window.GEO.copyText(out.value, e.currentTarget);
  });
})();
