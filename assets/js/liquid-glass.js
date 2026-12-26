/* Matrix V8 — Liquid Glass
   1) Reflet spéculaire qui suit le pointeur sur les surfaces en verre (.card, .book-card, etc.).
   2) Verre liquide réel en WebGL2 derrière la carte système du hero : réfraction des lumières
      sur le bord, dispersion chromatique, biseau, liseré spéculaire, reflet lié au pointeur.
   Sans dépendance. Si WebGL2 manque, le rendu CSS existant reste en place. */
(function () {
  "use strict";
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- 1. Reflet du pointeur sur les surfaces en verre ---------- */
  var GLASS_SEL = ".card, .flow-step, .test-guarantee, .test-scale, .faq, .book-card, .sticky-cta, .channels, .cookie-banner";
  var pending = null, sheenRaf = 0;
  function applySheen() {
    sheenRaf = 0;
    var e = pending; pending = null;
    if (!e || !e.target || !e.target.closest) return;
    var el = e.target.closest(GLASS_SEL);
    if (!el) return;
    var r = el.getBoundingClientRect();
    if (!r.width || !r.height) return;
    el.style.setProperty("--lgx", Math.round(e.clientX - r.left) + "px");
    el.style.setProperty("--lgy", Math.round(e.clientY - r.top) + "px");
  }
  window.addEventListener("pointermove", function (e) {
    if (e.pointerType === "touch") return;
    pending = e;
    if (!sheenRaf) sheenRaf = requestAnimationFrame(applySheen);
  }, { passive: true });

  /* ---------- 2. Verre liquide WebGL2 (hero) ---------- */
  var host = document.querySelector(".hero-visual");
  var card = host && host.querySelector(".sys-card");
  if (!host || !card) return;

  var canvas = document.createElement("canvas");
  canvas.className = "lg-canvas";
  canvas.setAttribute("aria-hidden", "true");
  var gl = canvas.getContext("webgl2", { alpha: true, premultipliedAlpha: false, antialias: false, depth: false, stencil: false, preserveDrawingBuffer: true, powerPreference: "low-power" });
  if (!gl) return;

  var VERT = "#version 300 es\n" +
    "void main() {\n" +
    "  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));\n" +
    "  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);\n" +
    "}\n";

  var FRAG = "#version 300 es\n" +
    "precision highp float;\n" +
    "uniform vec2 uSize;    // toile, px CSS\n" +
    "uniform vec2 uCenter;  // centre de la carte, px CSS\n" +
    "uniform vec2 uHalf;    // demi-taille de la carte\n" +
    "uniform float uRadius;\n" +
    "uniform float uEdge;   // épaisseur du bord réfractant\n" +
    "uniform float uBend;   // force de réfraction\n" +
    "uniform float uDpr;\n" +
    "uniform float uTime;\n" +
    "uniform vec2 uPtr;\n" +
    "uniform float uPtrA;\n" +
    "uniform vec2 uLight;\n" +
    "out vec4 outColor;\n" +
    "float gauss(vec2 d, float s) { return exp(-dot(d, d) / (2.0 * s * s)); }\n" +
    // Lumières d'ambiance (orbs violets, indigo, cyan, vert) + nappe lente
    "vec3 ambient(vec2 p) {\n" +
    "  vec2 q = p - uCenter;\n" +
    "  vec2 h = uHalf;\n" +
    "  vec3 c = vec3(0.0);\n" +
    "  vec2 o1 = h * vec2(0.62, -0.70) + vec2(16.0 * sin(uTime * 0.21), 12.0 * cos(uTime * 0.17));\n" +
    "  c += vec3(0.50, 0.34, 1.00) * gauss(q - o1, 150.0) * 0.70;\n" +
    "  vec2 o2 = h * vec2(-0.70, 0.66) + vec2(14.0 * cos(uTime * 0.15), 12.0 * sin(uTime * 0.19));\n" +
    "  c += vec3(0.24, 0.38, 1.00) * gauss(q - o2, 160.0) * 0.42;\n" +
    "  vec2 o3 = h * vec2(-0.12, 0.84) + vec2(20.0 * sin(uTime * 0.12 + 1.3), 6.0 * cos(uTime * 0.16));\n" +
    "  c += vec3(0.24, 0.80, 0.98) * gauss(q - o3, 64.0) * 0.22;\n" +
    "  vec2 o4 = h * vec2(0.46, 0.90) + vec2(10.0 * sin(uTime * 0.14 + 0.5), 6.0 * sin(uTime * 0.18));\n" +
    "  c += vec3(0.28, 0.86, 0.58) * gauss(q - o4, 70.0) * 0.13;\n" +
    "  float beam = q.x * 0.52 + q.y * 0.34 + 46.0 * sin(uTime * 0.10 + 0.6);\n" +
    "  c += vec3(0.55, 0.48, 1.00) * 0.11 * exp(-beam * beam / (2.0 * 95.0 * 95.0));\n" +
    "  float ring = (length(q * vec2(1.0, 0.70)) - 318.0) / 9.0;\n" +
    "  c += vec3(0.60, 0.54, 1.00) * 0.10 * exp(-ring * ring);\n" +
    "  return c;\n" +
    "}\n" +
    // Champ de distance d'une boîte arrondie + normale sortante
    "float field(vec2 p, out vec2 n) {\n" +
    "  vec2 q = p - uCenter;\n" +
    "  vec2 w = abs(q) - uHalf + uRadius;\n" +
    "  vec2 s = vec2(q.x < 0.0 ? -1.0 : 1.0, q.y < 0.0 ? -1.0 : 1.0);\n" +
    "  if (w.x > 0.0 || w.y > 0.0) {\n" +
    "    vec2 m = max(w, 0.0);\n" +
    "    n = normalize(s * m);\n" +
    "    return length(m) - uRadius;\n" +
    "  }\n" +
    "  n = (w.x > w.y) ? vec2(s.x, 0.0) : vec2(0.0, s.y);\n" +
    "  return max(w.x, w.y) - uRadius;\n" +
    "}\n" +
    "void main() {\n" +
    "  vec2 p = gl_FragCoord.xy / uDpr;\n" +
    "  p.y = uSize.y - p.y;\n" +
    "  vec2 n;\n" +
    "  float d = field(p, n);\n" +
    "  vec3 amb = ambient(p);\n" +
    "  float win = smoothstep(0.0, 64.0, min(min(p.x, p.y), min(uSize.x - p.x, uSize.y - p.y)));\n" +
    "  amb *= win;\n" +
    "  float cov = 1.0 - smoothstep(-1.1, 1.1, d);\n" +
    "  vec3 col = vec3(0.0);\n" +
    "  if (d < 1.2) {\n" +
    "    float band = smoothstep(-uEdge, 0.0, d);\n" +
    "    float bend = pow(band, 2.2) * uBend * (1.0 + 0.12 * sin(d * 0.55 + uTime * 1.3));\n" +
    "    vec2 sp = p + n * bend;\n" +
    "    vec2 perp = vec2(-n.y, n.x);\n" +
    "    vec3 soft = (ambient(sp + perp * 9.0) + ambient(sp - perp * 9.0) + ambient(sp + n * 9.0) + ambient(sp - n * 9.0)) * 0.25;\n" +
    "    vec3 refr = vec3(ambient(p + n * bend * 0.90).r, ambient(p + n * bend).g, ambient(p + n * bend * 1.12).b);\n" +
    "    refr = mix(soft, refr, 0.62);\n" +
    "    float yN = clamp((p.y - (uCenter.y - uHalf.y)) / (2.0 * uHalf.y), 0.0, 1.0);\n" +
    "    vec3 body = mix(vec3(0.020, 0.019, 0.050), vec3(0.050, 0.042, 0.115), yN);\n" +
    "    float ndl = dot(n, uLight);\n" +
    "    float rim = smoothstep(-uEdge, -uEdge * 0.30, d);\n" +
    "    float spec = pow(max(ndl, 0.0), 2.6) * rim;\n" +
    "    float shade = max(-ndl, 0.0) * rim;\n" +
    "    col = body + refr * (0.60 + 0.42 * rim);\n" +
    "    col *= 1.0 - 0.30 * shade;\n" +
    "    col += vec3(0.86, 0.84, 1.00) * spec * 0.85;\n" +
    "    col += vec3(0.60, 0.54, 1.00) * rim * 0.10;\n" +
    "    float line = smoothstep(-2.4, 0.0, d);\n" +
    "    col += vec3(1.0) * line * (0.14 + 0.44 * clamp(ndl, 0.0, 1.0));\n" +
    "    col += vec3(0.72, 0.68, 1.00) * gauss(p - uPtr, 95.0) * uPtrA * 0.22;\n" +
    "  }\n" +
    "  float maxc = max(amb.r, max(amb.g, amb.b));\n" +
    "  vec3 ambN = amb / max(maxc, 1e-3);\n" +
    "  float ambA = clamp(maxc, 0.0, 0.92);\n" +
    "  outColor = vec4(mix(ambN, col, cov), mix(ambA, 1.0, cov));\n" +
    "}\n";

  function compile(type, src) {
    var sh = gl.createShader(type);
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
      if (window.console && console.warn) console.warn("liquid-glass:", gl.getShaderInfoLog(sh));
      gl.deleteShader(sh);
      return null;
    }
    return sh;
  }
  var vs = compile(gl.VERTEX_SHADER, VERT);
  var fs = compile(gl.FRAGMENT_SHADER, FRAG);
  if (!vs || !fs) return;
  var prog = gl.createProgram();
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
    if (window.console && console.warn) console.warn("liquid-glass:", gl.getProgramInfoLog(prog));
    return;
  }
  gl.useProgram(prog);
  var U = {};
  ["uSize", "uCenter", "uHalf", "uRadius", "uEdge", "uBend", "uDpr", "uTime", "uPtr", "uPtrA", "uLight"].forEach(function (name) {
    U[name] = gl.getUniformLocation(prog, name);
  });
  var vao = gl.createVertexArray();
  gl.bindVertexArray(vao);

  var rect = { w: 1, h: 1, pad: 88, half: [1, 1], center: [1, 1] };
  var radius = 28, edge = 28, bend = 44;
  var ptr = { x: 0, y: 0, tx: 0, ty: 0, a: 0, ta: 0 };
  var light = { x: -0.5, y: -0.86 };
  var pointer = null;
  var visible = true, raf = 0, last = 0, time = 0, booted = false;

  function measure() {
    var h = host.getBoundingClientRect();
    var c = card.getBoundingClientRect();
    if (c.width < 2 || c.height < 2) return;
    var pad = Math.round(Math.max(56, Math.min(112, Math.min(c.width, c.height) * 0.2)));
    var cssW = Math.round(c.width + pad * 2);
    var cssH = Math.round(c.height + pad * 2);
    var dpr = Math.min(window.devicePixelRatio || 1, 1.75);
    while (cssW * cssH * dpr * dpr > 2400000) dpr *= 0.85;
    canvas.width = Math.max(2, Math.round(cssW * dpr));
    canvas.height = Math.max(2, Math.round(cssH * dpr));
    canvas.style.width = cssW + "px";
    canvas.style.height = cssH + "px";
    canvas.style.left = Math.round(c.left - h.left - pad) + "px";
    canvas.style.top = Math.round(c.top - h.top - pad) + "px";
    radius = parseFloat(window.getComputedStyle(card).borderTopLeftRadius) || 28;
    edge = Math.max(18, Math.min(40, radius * 1.15));
    bend = Math.max(24, Math.min(56, radius * 1.7));
    rect = { w: cssW, h: cssH, pad: pad, half: [c.width / 2, c.height / 2], center: [pad + c.width / 2, pad + c.height / 2] };
    gl.viewport(0, 0, canvas.width, canvas.height);
    ptr.tx = rect.center[0]; ptr.ty = rect.center[1] - rect.half[1] * 0.55;
    if (!booted) { ptr.x = ptr.tx; ptr.y = ptr.ty; }
    if (!raf) draw(0);
  }

  function draw(dt) {
    if (dt > 0) {
      time += Math.min(dt, 0.05);
      ptr.x += (ptr.tx - ptr.x) * 0.12;
      ptr.y += (ptr.ty - ptr.y) * 0.12;
      ptr.a += (ptr.ta - ptr.a) * 0.10;
    }
    var lx = ptr.x - rect.center[0], ly = ptr.y - rect.center[1];
    var ll = Math.sqrt(lx * lx + ly * ly) || 1;
    var k = Math.min(1, Math.max(0, ptr.a)) * 0.8;
    var tx = -0.5 * (1 - k) + (lx / ll) * k;
    var ty = -0.86 * (1 - k) + (ly / ll) * k;
    var tl = Math.sqrt(tx * tx + ty * ty) || 1;
    light.x += (tx / tl - light.x) * 0.2;
    light.y += (ty / tl - light.y) * 0.2;
    gl.uniform2f(U.uSize, rect.w, rect.h);
    gl.uniform2f(U.uCenter, rect.center[0], rect.center[1]);
    gl.uniform2f(U.uHalf, rect.half[0], rect.half[1]);
    gl.uniform1f(U.uRadius, radius);
    gl.uniform1f(U.uEdge, edge);
    gl.uniform1f(U.uBend, bend);
    gl.uniform1f(U.uDpr, canvas.width / rect.w);
    gl.uniform1f(U.uTime, reduced ? 0 : time);
    gl.uniform2f(U.uPtr, ptr.x, ptr.y);
    gl.uniform1f(U.uPtrA, ptr.a);
    gl.uniform2f(U.uLight, light.x, light.y);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  function frame(ts) {
    raf = 0;
    if (!visible || document.hidden || reduced) return;
    var dt = last ? (ts - last) / 1000 : 0;
    last = ts;
    draw(dt);
    raf = requestAnimationFrame(frame);
  }
  function play() {
    if (reduced || raf || !visible || document.hidden) return;
    last = 0;
    raf = requestAnimationFrame(frame);
  }
  function stop() {
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
  }

  // Le verre dessiné remplace le fond CSS de la carte
  function activate() {
    host.classList.add("lg-on");
    card.classList.add("lg-on");
    host.insertBefore(canvas, host.firstChild);
    booted = true;
  }

  window.addEventListener("pointermove", function (e) {
    if (e.pointerType === "touch") return;
    var r = canvas.getBoundingClientRect();
    var x = e.clientX - r.left, y = e.clientY - r.top;
    var dx = x - rect.center[0], dy = y - rect.center[1];
    var near = Math.max(Math.abs(dx) - rect.half[0], Math.abs(dy) - rect.half[1]);
    ptr.tx = x; ptr.ty = y;
    ptr.ta = near < 70 ? 1 : Math.max(0, 0.55 - (near - 70) / 260);
  }, { passive: true });
  window.addEventListener("pointerleave", function () {
    ptr.tx = rect.center[0]; ptr.ty = rect.center[1] - rect.half[1] * 0.55; ptr.ta = 0;
  });

  var ro = "ResizeObserver" in window ? new ResizeObserver(function () { measure(); }) : null;
  if (ro) { ro.observe(card); ro.observe(host); }
  window.addEventListener("resize", measure);
  document.addEventListener("visibilitychange", function () {
    if (document.hidden) stop(); else { measure(); play(); }
  });
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (entries) {
      visible = entries[0].isIntersecting;
      if (visible) { measure(); play(); } else stop();
    }, { threshold: 0.02 }).observe(host);
  }
  canvas.addEventListener("webglcontextlost", function (e) {
    e.preventDefault();
    stop();
    host.classList.remove("lg-on");
    card.classList.remove("lg-on");
    if (canvas.parentNode) canvas.parentNode.removeChild(canvas);
  });

  activate();
  measure();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(measure);
  play();
})();
