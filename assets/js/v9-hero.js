/* Matrix™ — Refonte V9
   Fond de hero : formes de métal liquide en WebGL2 (SDF 2D, environnement
   réfléchi procédural, lumière directionnelle, grain). Écrit de zéro, sans
   bibliothèque. Repli : image fixe (metal-poster*.webp) et, sans WebGL2,
   le fond CSS reste seul. Pause hors écran / onglet masqué. Mouvement réduit :
   l'animation ne démarre pas, l'image fixe suffit. */
(function () {
  "use strict";

  var canvas = document.getElementById("hero-metal");
  var hero = document.querySelector(".hero");
  if (!canvas || !hero) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  var gl = null;
  try {
    gl = canvas.getContext("webgl2", { alpha: false, antialias: false, depth: false, stencil: false, powerPreference: "high-performance", preserveDrawingBuffer: true });
  } catch (e) { gl = null; }
  if (!gl) return;

  var VERT = [
    "#version 300 es",
    "in vec2 a_pos;",
    "void main(){ gl_Position = vec4(a_pos, 0.0, 1.0); }"
  ].join("\n");

  var FRAG = [
    "#version 300 es",
    "precision highp float;",
    "uniform vec2 u_res;",
    "uniform float u_time;",
    "uniform vec2 u_mouse;",
    "out vec4 outColor;",
    "",
    "float hash21(vec2 p){ p = fract(p * vec2(123.34, 345.45)); p += dot(p, p + 34.345); return fract(p.x * p.y); }",
    "float sdEllipse(vec2 p, vec2 r){ float k0 = length(p / r); float k1 = length(p / (r * r)); return k0 * (k0 - 1.0) / max(k1, 1e-4); }",
    "float smin(float a, float b, float k){ float h = clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0); return mix(b, a, h) - k * h * (1.0 - h); }",
    "vec2 rot(vec2 p, float a){ float c = cos(a), s = sin(a); return mat2(c, -s, s, c) * p; }",
    "",
    "// Distance signée des formes de métal liquide, en unités de hauteur de scène.",
    "float shapes(vec2 frag){",
    "  float A = u_res.x / u_res.y;",
    "  float t = u_time;",
    "  float k = mix(0.135, 0.30, clamp((A - 0.42) / 0.95, 0.0, 1.0));",
    "  float px = frag.x / u_res.y;",
    "  float rx = (u_res.x - frag.x) / u_res.y;",
    "  float py = (frag.y - 0.5 * u_res.y) / u_res.y;",
    "",
    "  // Ruban gauche : anneau elliptique qui respire, soudé à un lobe bas-gauche.",
    "  vec2 pl = vec2(px / k + 0.10 + 0.035 * sin(t * 0.22), py * 1.55 - 0.02 - 0.05 * sin(t * 0.17));",
    "  pl = rot(pl, 0.08 * sin(t * 0.13));",
    "  float dL = abs(sdEllipse(pl, vec2(0.62, 0.98 + 0.05 * sin(t * 0.19)))) - 0.29;",
    "  vec2 pl2 = rot(vec2(px / k - 0.38, py * 1.55 - 0.92), 0.20 * sin(t * 0.11));",
    "  float dL2 = sdEllipse(pl2, vec2(0.40, 0.34 + 0.04 * sin(t * 0.27)));",
    "  dL = smin(dL, dL2, 0.16) * k;",
    "",
    "  // Ruban droit : anneau plus haut, lobe en haut à droite, phase décalée.",
    "  vec2 pr = vec2(rx / k + 0.08 + 0.04 * sin(t * 0.19 + 1.7), py * 1.55 + 0.03 + 0.05 * sin(t * 0.14 + 0.8));",
    "  pr = rot(pr, -0.10 * sin(t * 0.12 + 0.6));",
    "  float dR = abs(sdEllipse(pr, vec2(0.66, 1.02 + 0.05 * sin(t * 0.17 + 2.0)))) - 0.30;",
    "  vec2 pr2 = rot(vec2(rx / k - 0.42, py * 1.55 + 0.86), -0.16 * sin(t * 0.10 + 2.2));",
    "  float dR2 = sdEllipse(pr2, vec2(0.38, 0.30 + 0.04 * sin(t * 0.24 + 1.2)));",
    "  dR = smin(dR, dR2, 0.16) * k;",
    "",
    "  return min(dL, dR);",
    "}",
    "",
    "// Studio procédural : softbox claire, bande sombre, rebond violet discret.",
    "vec3 env(vec2 q){",
    "  float y = q.y;",
    "  vec2 m = u_mouse * 0.22;",
    "  vec3 col = mix(vec3(0.015, 0.016, 0.019), vec3(0.09, 0.095, 0.108), smoothstep(-0.9, 0.9, y));",
    "  float a1 = (y - 0.26 - m.y) / 0.11;",
    "  col += vec3(0.95, 0.96, 0.98) * exp(-a1 * a1) * 1.05;",
    "  float a2 = (y + 0.42 + m.y * 0.5) / 0.16;",
    "  col += vec3(0.50, 0.52, 0.56) * exp(-a2 * a2) * 0.65;",
    "  float a3 = (q.x - 0.42 - m.x) / 0.28;",
    "  float a4 = y / 0.75;",
    "  col += vec3(0.78, 0.80, 0.84) * exp(-a3 * a3) * exp(-a4 * a4) * 0.5;",
    "  float a5 = (y - 0.62 - m.y) / 0.09;",
    "  col *= 1.0 - 0.55 * exp(-a5 * a5);",
    "  float a6 = (q.x + 0.30) / 0.16;",
    "  col *= 1.0 - 0.45 * exp(-a6 * a6);",
    "  float a7 = (y + 0.15) / 0.4;",
    "  col += vec3(0.36, 0.18, 0.85) * 0.22 * smoothstep(0.35, 1.0, q.x) * exp(-a7 * a7);",
    "  return col;",
    "}",
    "",
    "void main(){",
    "  vec2 frag = gl_FragCoord.xy;",
    "  float t = u_time;",
    "  float d = shapes(frag);",
    "  float aa = max(fwidth(d), 1e-5);",
    "  float mask = smoothstep(aa, -aa, d);",
    "",
    "  vec2 uv = frag / u_res;",
    "  vec2 vv = (uv - vec2(0.5, 0.46)) * vec2(1.15, 1.0);",
    "  vec3 bg = vec3(0.019, 0.019, 0.023) + vec3(0.011, 0.011, 0.014) * exp(-dot(vv, vv) / 0.27);",
    "  vec3 col = bg;",
    "",
    "  if (mask > 0.001) {",
    "    vec2 g = normalize(vec2(dFdx(d), dFdy(d)) + vec2(1e-6));",
    "    float A = u_res.x / u_res.y;",
    "    float k = mix(0.135, 0.30, clamp((A - 0.42) / 0.95, 0.0, 1.0));",
    "    float ed = max(-d, 0.0);",
    "    float depth = clamp(ed / (0.29 * k), 0.0, 1.0);",
    "    float nz = sqrt(max(1.0 - (1.0 - depth) * (1.0 - depth), 0.0));",
    "    float tilt = (1.0 - nz) * 1.18;",
    "    vec3 N = normalize(vec3(g * tilt, max(nz, 0.05)));",
    "    vec3 R = vec3(2.0 * N.z * N.x, 2.0 * N.z * N.y, 2.0 * N.z * N.z - 1.0);",
    "",
    "    // Reflet du studio, très léger décalage chromatique sur les bords.",
    "    vec3 refl = env(R.xy * 0.9);",
    "    refl.r *= 1.0 + 0.35 * (1.0 - nz);",
    "    refl.b *= 1.0 - 0.18 * (1.0 - nz);",
    "",
    "    // Argent brossé : fines stries verticales, très discrètes.",
    "    float py = (frag.y - 0.5 * u_res.y) / u_res.y;",
    "    float px = frag.x / u_res.y;",
    "    float brushed = 0.955 + 0.045 * sin(py * 520.0 + sin(px * 21.0) * 1.7);",
    "    vec3 metal = refl * brushed;",
    "",
    "    // Lumière directionnelle : spéculaire nette + large halo.",
    "    vec3 L = normalize(vec3(0.38, 0.72, 0.58));",
    "    vec3 H = normalize(L + vec3(0.0, 0.0, 1.0));",
    "    float ndh = max(dot(N, H), 0.0);",
    "    float spec2 = ndh * ndh; spec2 *= spec2; spec2 *= spec2; spec2 *= spec2; spec2 *= spec2; spec2 *= spec2; spec2 *= spec2;",
    "    metal += vec3(0.95, 0.96, 1.0) * (spec2 * 0.85 + pow(ndh, 9.0) * 0.10);",
    "",
    "    // Fresnel : liseré argenté et touche violette sur les bords.",
    "    float rim = 1.0 - clamp(N.z, 0.0, 1.0);",
    "    metal += vec3(0.62, 0.65, 0.72) * pow(rim, 2.2) * 0.5;",
    "    metal += vec3(0.34, 0.19, 0.82) * pow(rim, 3.5) * 0.22;",
    "",
    "    // Biseau sombre sur le bord de la forme.",
    "    metal *= mix(0.32, 1.0, smoothstep(0.0, 0.016, ed));",
    "    col = mix(bg, metal, mask);",
    "  }",
    "",
    "  float g2 = hash21(frag + fract(t) * vec2(37.0, 17.0));",
    "  col += (g2 - 0.5) * 0.028;",
    "  outColor = vec4(clamp(col, 0.0, 1.0), 1.0);",
    "}"
  ].join("\n");

  function compile(type, src) {
    var sh = gl.createShader(type);
    if (!sh) return null;
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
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
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
  gl.useProgram(prog);
  gl.deleteShader(vs);
  gl.deleteShader(fs);

  var buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  var loc = gl.getAttribLocation(prog, "a_pos");
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

  var uRes = gl.getUniformLocation(prog, "u_res");
  var uTime = gl.getUniformLocation(prog, "u_time");
  var uMouse = gl.getUniformLocation(prog, "u_mouse");

  var w = 0, h = 0;
  var mouse = { x: 0, y: 0, tx: 0, ty: 0 };
  var running = false;
  var timer = 0;
  var start = 0;
  var frames = 0;
  var visible = true;
  var slow = false;
  var lastCost = 0;

  function resize() {
    var cw = Math.max(hero.clientWidth, 1);
    var ch = Math.max(hero.clientHeight, 1);
    var isSmall = cw < 760;
    var dpr = Math.min(window.devicePixelRatio || 1, isSmall ? 1.25 : 1.5);
    if (slow) dpr *= 0.7;
    var nw = Math.round(cw * dpr);
    var nh = Math.round(ch * dpr);
    if (nw !== w || nh !== h) {
      w = nw; h = nh;
      canvas.width = w;
      canvas.height = h;
      gl.viewport(0, 0, w, h);
    }
  }

  function draw(now) {
    if (!start) start = now;
    var t0 = performance.now();
    mouse.x += (mouse.tx - mouse.x) * 0.045;
    mouse.y += (mouse.ty - mouse.y) * 0.045;
    gl.uniform2f(uRes, w, h);
    gl.uniform1f(uTime, (now - start) / 1000);
    gl.uniform2f(uMouse, mouse.x, mouse.y);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    lastCost = performance.now() - t0;
    frames += 1;
    if (frames === 2) canvas.classList.add("is-live");
    if (!slow && frames >= 3 && lastCost > 60) {
      slow = true;
    }
  }

  function tick(now) {
    if (!running) return;
    draw(now);
    // Cadence adaptative : 60 i/s si rapide, sinon ~3 i/s pour ne pas saturer
    // les rendus logiciels ou les appareils très lents.
    if (slow) timer = window.setTimeout(function () { tick(performance.now()); }, 280);
    else timer = window.requestAnimationFrame(tick);
  }

  function startLoop() {
    if (running || !visible || document.hidden) return;
    running = true;
    if (slow) timer = window.setTimeout(function () { tick(performance.now()); }, 120);
    else timer = window.requestAnimationFrame(tick);
  }
  function stopLoop() {
    running = false;
    if (timer) {
      if (slow) window.clearTimeout(timer); else window.cancelAnimationFrame(timer);
      timer = 0;
    }
  }

  resize();
  try { draw(performance.now()); } catch (e) { return; }
  if (slow) resize();

  if ("ResizeObserver" in window) {
    new ResizeObserver(function () {
      resize();
      if (!running) { try { draw(performance.now()); } catch (e) {} }
    }).observe(hero);
  } else {
    window.addEventListener("resize", resize);
  }

  hero.addEventListener("pointermove", function (e) {
    var r = hero.getBoundingClientRect();
    mouse.tx = ((e.clientX - r.left) / r.width - 0.5) * 2;
    mouse.ty = -((e.clientY - r.top) / r.height - 0.5) * 2;
  }, { passive: true });
  hero.addEventListener("pointerleave", function () { mouse.tx = 0; mouse.ty = 0; }, { passive: true });

  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (entries) {
      visible = entries[0].isIntersecting;
      if (visible) startLoop(); else stopLoop();
    }, { threshold: 0.01 }).observe(hero);
  } else {
    visible = true;
  }

  document.addEventListener("visibilitychange", function () {
    if (document.hidden) stopLoop();
    else if (visible) startLoop();
  });

  canvas.addEventListener("webglcontextlost", function (e) {
    e.preventDefault();
    stopLoop();
    canvas.classList.remove("is-live");
  });

  startLoop();
})();
