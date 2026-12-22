/* Núcleo de grafos para los simuladores del módulo 6 — GEOmez Academy.
   Disposición por fuerzas determinista (Fruchterman-Reingold simplificado, sin aleatoriedad) y dibujo en SVG.
   Los colores dependen de clases CSS (g-t-<tipo>); no se usan estilos en línea (CSP). */
(function () {
  "use strict";
  var SVGNS = "http://www.w3.org/2000/svg";

  function sv(tag, attrs, text) {
    var e = document.createElementNS(SVGNS, tag);
    for (var a in attrs) e.setAttribute(a, attrs[a]);
    if (text != null) e.textContent = text;
    return e;
  }

  /* nodes: [{id, label, type}], edges: [{s, t, label}] (s y t son id de nodo). Devuelve {id: {x, y}}. */
  function layout(nodes, edges, W, H, iters) {
    var n = nodes.length, pos = {}, idx = {};
    if (!n) return pos;
    iters = iters || 300;
    var cx = W / 2, cy = H / 2, R = Math.min(W, H) * 0.38;
    nodes.forEach(function (nd, i) {
      idx[nd.id] = i;
      var a = (2 * Math.PI * i) / n - Math.PI / 2;
      pos[nd.id] = { x: n === 1 ? cx : cx + R * Math.cos(a), y: n === 1 ? cy : cy + R * Math.sin(a) };
    });
    var k = Math.sqrt((W * H) / Math.max(n, 1)) * 1.1, t = Math.min(W, H) / 8, pad = 60, padX = 95;
    for (var it = 0; it < iters; it++) {
      var disp = {};
      nodes.forEach(function (v) { disp[v.id] = { x: 0, y: 0 }; });
      for (var i = 0; i < n; i++) for (var j = i + 1; j < n; j++) {
        var a1 = pos[nodes[i].id], b1 = pos[nodes[j].id], dx = a1.x - b1.x, dy = a1.y - b1.y;
        var d = Math.sqrt(dx * dx + dy * dy) || 0.01, f = (k * k) / d;
        disp[nodes[i].id].x += (dx / d) * f; disp[nodes[i].id].y += (dy / d) * f;
        disp[nodes[j].id].x -= (dx / d) * f; disp[nodes[j].id].y -= (dy / d) * f;
      }
      edges.forEach(function (e) {
        if (!(e.s in idx) || !(e.t in idx) || e.s === e.t) return;
        var a2 = pos[e.s], b2 = pos[e.t], dx2 = a2.x - b2.x, dy2 = a2.y - b2.y;
        var d2 = Math.sqrt(dx2 * dx2 + dy2 * dy2) || 0.01, f2 = (d2 * d2) / k;
        disp[e.s].x -= (dx2 / d2) * f2; disp[e.s].y -= (dy2 / d2) * f2;
        disp[e.t].x += (dx2 / d2) * f2; disp[e.t].y += (dy2 / d2) * f2;
      });
      nodes.forEach(function (v) {
        var dd = disp[v.id], len = Math.sqrt(dd.x * dd.x + dd.y * dd.y) || 0.01, p = pos[v.id];
        /* atracción suave hacia el centro para que los componentes sueltos no se escapen */
        p.x += (dd.x / len) * Math.min(len, t) + (cx - p.x) * 0.004;
        p.y += (dd.y / len) * Math.min(len, t) + (cy - p.y) * 0.004;
        p.x = Math.max(padX, Math.min(W - padX, p.x));
        p.y = Math.max(30, Math.min(H - 48, p.y));
      });
      t *= 0.985;
    }
    return pos;
  }

  function trunc(s, n) { s = String(s); return s.length > n ? s.slice(0, n - 1) + "…" : s; }

  /* Dibuja el grafo en un <svg> nuevo y lo devuelve. opts: {W, H, title, desc, highlight: {id: true}} */
  function render(nodes, edges, opts) {
    opts = opts || {};
    var W = opts.W || 820, H = opts.H || 500, uid = "g" + Math.floor(Math.random() * 1e9);
    var pos = layout(nodes, edges, W, H, opts.iters);
    var svg = sv("svg", { viewBox: "0 0 " + W + " " + H, role: "img", "aria-labelledby": uid + "-t " + uid + "-d", "class": "graph-svg" });
    svg.appendChild(sv("title", { id: uid + "-t" }, opts.title || "Grafo"));
    svg.appendChild(sv("desc", { id: uid + "-d" }, opts.desc || (nodes.length + " nodos y " + edges.length + " relaciones. La tabla siguiente contiene la misma información.")));
    var defs = sv("defs", {});
    var mk = sv("marker", { id: uid + "-a", viewBox: "0 0 10 10", refX: "10", refY: "5", markerWidth: "7", markerHeight: "7", orient: "auto-start-reverse" });
    mk.appendChild(sv("path", { d: "M0 0 L10 5 L0 10 z", "class": "g-arrow" }));
    defs.appendChild(mk); svg.appendChild(defs);
    svg.appendChild(sv("rect", { x: 1, y: 1, width: W - 2, height: H - 2, rx: 8, "class": "g-bg" }));
    var R = 20, hi = opts.highlight || {};
    edges.forEach(function (e) {
      var a = pos[e.s], b = pos[e.t];
      if (!a || !b || e.s === e.t) return;
      var dx = b.x - a.x, dy = b.y - a.y, d = Math.sqrt(dx * dx + dy * dy) || 1;
      var x1 = a.x + (dx / d) * R, y1 = a.y + (dy / d) * R, x2 = b.x - (dx / d) * (R + 2), y2 = b.y - (dy / d) * (R + 2);
      svg.appendChild(sv("line", { x1: x1.toFixed(1), y1: y1.toFixed(1), x2: x2.toFixed(1), y2: y2.toFixed(1), "class": "g-edge" + (hi[e.s] && hi[e.t] ? " g-hi" : ""), "marker-end": "url(#" + uid + "-a)" }));
      if (e.label) svg.appendChild(sv("text", { x: ((x1 + x2) / 2).toFixed(1), y: ((y1 + y2) / 2 - 4).toFixed(1), "text-anchor": "middle", "class": "g-elabel" }, trunc(e.label, 22)));
    });
    nodes.forEach(function (nd) {
      var p = pos[nd.id]; if (!p) return;
      var g = sv("g", { "class": "g-node g-t-" + String(nd.type || "otro").toLowerCase().replace(/[^a-z]/g, "") + (hi[nd.id] ? " g-hi" : "") });
      g.appendChild(sv("circle", { cx: p.x.toFixed(1), cy: p.y.toFixed(1), r: R }));
      g.appendChild(sv("text", { x: p.x.toFixed(1), y: (p.y + R + 14).toFixed(1), "text-anchor": "middle", "class": "g-label" }, trunc(nd.label, 26)));
      if (nd.type) g.appendChild(sv("text", { x: p.x.toFixed(1), y: (p.y + 4).toFixed(1), "text-anchor": "middle", "class": "g-type" }, String(nd.type).slice(0, 3)));
      svg.appendChild(g);
    });
    return svg;
  }

  window.GeoGraph = { layout: layout, render: render };
})();
