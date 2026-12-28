/* Matrix — « Spectral Drape » : nappe de points lumineuse qui ondule en 3D.
   Réécriture originale en WebGL, inspirée du principe du composant React Bits Pro
   (aucun code source du composant n'est repris). Le fond reste purement décoratif :
   aucune interaction au pointeur, aucun survol, aucun clic. Animation calme, limitée
   au hero visible et à l'onglet actif ; image fixe en mouvement réduit. */
(() => {
  'use strict';

  const root = document.querySelector('[data-spectral-drape]');
  if (!root) return;
  const canvas = root.querySelector('canvas');
  if (!canvas) return;

  const options = {
    alpha: true,
    antialias: false,
    depth: false,
    stencil: false,
    premultipliedAlpha: true,
    preserveDrawingBuffer: false,
    powerPreference: 'low-power'
  };
  const gl = canvas.getContext('webgl', options) || canvas.getContext('experimental-webgl', options);
  if (!gl) {
    root.classList.add('is-fallback');
    return;
  }

  const VERTEX = [
    'precision highp float;',
    'attribute vec2 aGrid;',
    'uniform float uTime, uDpr, uAspect, uDotPx;',
    'uniform float uStrands, uAmplitude, uFrequency, uThickness, uDepth, uFlow;',
    'uniform float uColorShift, uZoom, uSeed, uIntensity;',
    'uniform float uTilt, uTurn, uRoll;',
    'uniform vec3 uBody, uHighlight;',
    'varying vec3 vColor;',
    'varying float vAlpha;',
    '',
    'const float PI = 3.14159265359;',
    '',
    'vec3 rotZ(vec3 p, float a) { float c = cos(a), s = sin(a); return vec3(c * p.x - s * p.y, s * p.x + c * p.y, p.z); }',
    'vec3 rotX(vec3 p, float a) { float c = cos(a), s = sin(a); return vec3(p.x, c * p.y - s * p.z, s * p.y + c * p.z); }',
    'vec3 rotY(vec3 p, float a) { float c = cos(a), s = sin(a); return vec3(c * p.x + s * p.z, p.y, -s * p.x + c * p.z); }',
    'float hash(float n) { return fract(sin(n * 127.1 + uSeed * 311.7 + 0.5) * 43758.5453123); }',
    '',
    'void main() {',
    '  float u = aGrid.x;',
    '  float v = aGrid.y;',
    '  float t = uTime * uFlow * 0.5;',
    '  float strands = clamp(uStrands, 1.0, 12.0);',
    '  float sigma = (0.045 + 0.055 * clamp(uThickness, 0.0, 2.0)) * (0.9 + 0.8 / strands);',
    '  float freq = 0.9 + 1.5 * clamp(uFrequency, 0.0, 2.5);',
    '  float height = 0.0;',
    '  float sway = 0.0;',
    '  for (int i = 0; i < 12; i++) {',
    '    float fi = float(i);',
    '    if (fi >= strands) break;',
    '    float r1 = hash(fi + 1.0);',
    '    float r2 = hash(fi + 23.0);',
    '    float r3 = hash(fi + 57.0);',
    '    float base = mix(-1.08, 1.08, (fi + 0.5) / strands) + (r1 - 0.5) * (1.4 / strands);',
    '    float phase = r2 * 6.2831853;',
    '    float center = base',
    '      + uAmplitude * 0.24 * sin(u * freq * 1.9 + phase + t * (0.55 + 0.4 * r3))',
    '      + uAmplitude * 0.08 * sin(u * freq * 3.4 + phase * 1.6 - t * 0.42 + fi * 0.7);',
    '    float d = (v - center) / sigma;',
    '    float g = exp(-0.5 * d * d);',
    '    float lift = 0.62 + 0.38 * sin(fi * 2.3 + phase);',
    '    float h = g * lift;',
    '    height += h;',
    '    sway += h * sin(u * 2.4 + fi * 1.1 + t * 0.6);',
    '  }',
    '  height = min(height, 1.5);',
    '  float crest = smoothstep(0.16, 1.0, height);',
    '  sway *= 0.055 * uAmplitude;',
    '',
    '  float x = u * 1.42 + sway;',
    '  float y = v * 1.04 - 0.06 * sin(u * 1.7 + t * 0.5);',
    '  float z = (height - 0.38) * 0.78 * uDepth - 0.10 * u * u * uDepth;',
    '  y += 0.05 * height * uDepth;',
    '',
    '  vec3 p = vec3(x, y, z);',
    '  p = rotZ(p, radians(uRoll));',
    '  p = rotX(p, radians(uTilt));',
    '  p = rotY(p, radians(uTurn));',
    '',
    '  float fov = 1.9;',
    '  float dist = 3.0;',
    '  float persp = fov / (dist - p.z);',
    '  float fitX = max(1.0, uAspect * 0.92) / max(uAspect, 0.2) * 1.55;',
    '  vec2 ndc = vec2(p.x * persp * uZoom * fitX, p.y * persp * uZoom * 1.16);',
    '  gl_Position = vec4(ndc, 0.0, 1.0);',
    '',
    '  float depthN = clamp((p.z + 1.2) / 2.2, 0.0, 1.0);',
    '  float mixAmt = clamp(0.08 + crest * 0.64 + uColorShift * 0.30 * (u * 0.5 + 0.5), 0.0, 1.0);',
    '  vColor = mix(uBody, uHighlight, mixAmt);',
    '  float edge = smoothstep(-1.02, -0.86, u) * smoothstep(1.02, 0.86, u)',
    '    * smoothstep(-1.04, -0.90, v) * smoothstep(1.04, 0.90, v);',
    '  float fade = mix(0.42, 1.0, depthN);',
    '  vAlpha = uIntensity * edge * fade * (0.34 + 0.66 * crest);',
    '  gl_PointSize = uDotPx * uDpr * (0.72 + 0.5 * crest) * (persp / (fov / dist)) * (0.88 + 0.24 * depthN);',
    '}'
  ].join('\n');

  const FRAGMENT = [
    'precision mediump float;',
    'varying vec3 vColor;',
    'varying float vAlpha;',
    'uniform float uSoftness;',
    'void main() {',
    '  vec2 q = gl_PointCoord - 0.5;',
    '  float r = length(q) * 2.0;',
    '  if (r > 1.0) discard;',
    '  float crisp = 1.0 - smoothstep(0.62, 1.0, r);',
    '  float glow = exp(-r * r * 3.4) * (1.0 - smoothstep(0.78, 1.0, r));',
    '  float a = mix(crisp, glow, clamp(uSoftness, 0.0, 1.0));',
    '  float alpha = a * vAlpha;',
    '  gl_FragColor = vec4(vColor * alpha, alpha);',
    '}'
  ].join('\n');

  function compile(type, source) {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      gl.deleteShader(shader);
      return null;
    }
    return shader;
  }

  const vs = compile(gl.VERTEX_SHADER, VERTEX);
  const fs = compile(gl.FRAGMENT_SHADER, FRAGMENT);
  const program = vs && fs ? gl.createProgram() : null;
  if (!program) {
    root.classList.add('is-fallback');
    return;
  }
  gl.attachShader(program, vs);
  gl.attachShader(program, fs);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    root.classList.add('is-fallback');
    return;
  }
  gl.useProgram(program);

  const attrGrid = gl.getAttribLocation(program, 'aGrid');
  const U = {};
  [
    'uTime', 'uDpr', 'uAspect', 'uDotPx', 'uStrands', 'uAmplitude', 'uFrequency',
    'uThickness', 'uDepth', 'uFlow', 'uColorShift', 'uZoom', 'uSeed', 'uIntensity',
    'uTilt', 'uTurn', 'uRoll', 'uBody', 'uHighlight', 'uSoftness'
  ].forEach((name) => { U[name] = gl.getUniformLocation(program, name); });

  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.enableVertexAttribArray(attrGrid);
  gl.vertexAttribPointer(attrGrid, 2, gl.FLOAT, false, 0, 0);
  gl.disable(gl.DEPTH_TEST);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE);
  gl.clearColor(0, 0, 0, 0);

  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
  const reduceQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

  const state = {
    count: 0,
    columns: 0,
    width: 0,
    height: 0,
    t: 0,
    raf: 0,
    last: 0,
    visible: true,
    lost: false,
    config: null
  };

  function parseColor(value, fallback) {
    const text = (value || '').trim();
    if (!text) return fallback;
    if (text.startsWith('#')) {
      let hex = text.slice(1);
      if (hex.length === 3) hex = hex.split('').map((c) => c + c).join('');
      if (hex.length >= 6) {
        return [
          parseInt(hex.slice(0, 2), 16) / 255,
          parseInt(hex.slice(2, 4), 16) / 255,
          parseInt(hex.slice(4, 6), 16) / 255
        ];
      }
    }
    const rgb = text.match(/rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)/i);
    if (rgb) return [Number(rgb[1]) / 255, Number(rgb[2]) / 255, Number(rgb[3]) / 255];
    return fallback;
  }

  function readConfig() {
    const cs = getComputedStyle(root);
    const num = (name, fallback) => {
      const value = parseFloat(cs.getPropertyValue(name));
      return Number.isFinite(value) ? value : fallback;
    };
    const body = parseColor(cs.getPropertyValue('--sd-body'), [0.47, 0.34, 1]);
    const highlight = parseColor(cs.getPropertyValue('--sd-highlight'), [0.93, 0.89, 1]);
    return {
      body,
      highlight,
      density: clamp(num('--sd-density', 0.95), 0.2, 2.5),
      dotSize: clamp(num('--sd-dot-size', 1), 0.2, 3),
      strands: clamp(num('--sd-strands', 8), 1, 12),
      amplitude: clamp(num('--sd-amplitude', 1), 0, 2.5),
      frequency: clamp(num('--sd-frequency', 1), 0, 2.5),
      thickness: clamp(num('--sd-thickness', 0.7), 0, 2),
      depth: clamp(num('--sd-depth', 1), 0, 2.5),
      softness: clamp(num('--sd-softness', 0.6), 0, 1),
      intensity: clamp(num('--sd-intensity', 0.9), 0, 2),
      colorShift: clamp(num('--sd-color-shift', 0.3), 0, 1),
      tilt: num('--sd-tilt', -40),
      turn: num('--sd-turn', -45),
      roll: num('--sd-roll', 110),
      zoom: clamp(num('--sd-zoom', 1), 0.2, 4),
      flow: clamp(num('--sd-flow', 1), 0, 4),
      speed: clamp(num('--sd-speed', 1), 0, 4),
      seed: num('--sd-seed', 0),
      dprCap: clamp(num('--sd-dpr', 2), 1, 3),
      staticTime: num('--sd-static-time', 4.2)
    };
  }

  function applyConfig() {
    const c = state.config;
    gl.uniform3fv(U.uBody, c.body);
    gl.uniform3fv(U.uHighlight, c.highlight);
    gl.uniform1f(U.uStrands, c.strands);
    gl.uniform1f(U.uAmplitude, c.amplitude);
    gl.uniform1f(U.uFrequency, c.frequency);
    gl.uniform1f(U.uThickness, c.thickness);
    gl.uniform1f(U.uDepth, c.depth);
    gl.uniform1f(U.uFlow, c.flow);
    gl.uniform1f(U.uColorShift, c.colorShift);
    gl.uniform1f(U.uZoom, c.zoom);
    gl.uniform1f(U.uSeed, c.seed);
    gl.uniform1f(U.uIntensity, c.intensity);
    gl.uniform1f(U.uSoftness, c.softness);
    gl.uniform1f(U.uTilt, c.tilt);
    gl.uniform1f(U.uTurn, c.turn);
    gl.uniform1f(U.uRoll, c.roll);
    gl.uniform1f(U.uDotPx, 1.75 * c.dotSize);
  }

  function buildGrid(n) {
    const count = n * n;
    if (state.columns === n && state.count === count) return;
    const grid = new Float32Array(count * 2);
    let p = 0;
    for (let j = 0; j < n; j++) {
      const v = (j / (n - 1)) * 2 - 1;
      for (let i = 0; i < n; i++) {
        grid[p++] = (i / (n - 1)) * 2 - 1;
        grid[p++] = v;
      }
    }
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, grid, gl.STATIC_DRAW);
    state.columns = n;
    state.count = count;
  }

  function resize() {
    const rect = root.getBoundingClientRect();
    const cssW = Math.max(1, Math.round(rect.width));
    const cssH = Math.max(1, Math.round(rect.height));
    const c = state.config;
    let scale = Math.min(window.devicePixelRatio || 1, c.dprCap);
    const maxPixels = 3.6e6;
    if (cssW * cssH * scale * scale > maxPixels) {
      scale = Math.sqrt(maxPixels / (cssW * cssH));
    }
    const w = Math.max(1, Math.round(cssW * scale));
    const h = Math.max(1, Math.round(cssH * scale));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
    gl.viewport(0, 0, w, h);
    gl.uniform1f(U.uDpr, scale);
    gl.uniform1f(U.uAspect, cssW / cssH);
    const densityScale = cssW < 720 ? 0.66 : cssW < 1100 ? 0.86 : 1;
    const n = clamp(Math.round(184 * Math.sqrt(c.density) * densityScale), 48, 280);
    buildGrid(n);
    state.width = w;
    state.height = h;
  }

  function draw() {
    if (state.lost || !state.count) return;
    gl.uniform1f(U.uTime, state.t);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.drawArrays(gl.POINTS, 0, state.count);
  }

  function renderStatic() {
    state.t = state.config.staticTime;
    draw();
  }

  function frame(now) {
    state.raf = 0;
    if (!state.visible || document.hidden || state.lost) return;
    const dt = state.last ? Math.min(0.05, (now - state.last) / 1000) : 0.016;
    state.last = now;
    state.t += dt * state.config.speed;
    draw();
    state.raf = requestAnimationFrame(frame);
  }

  function start() {
    if (state.lost) return;
    if (reduceQuery.matches) {
      if (!state.raf) renderStatic();
      return;
    }
    if (state.raf || !state.visible || document.hidden) return;
    state.last = 0;
    state.raf = requestAnimationFrame(frame);
  }

  function stop() {
    if (state.raf) cancelAnimationFrame(state.raf);
    state.raf = 0;
  }

  function refresh() {
    state.config = readConfig();
    applyConfig();
    resize();
    if (reduceQuery.matches) {
      stop();
      renderStatic();
    } else {
      if (state.t === 0) state.t = state.config.staticTime;
      start();
    }
  }

  canvas.addEventListener('webglcontextlost', (event) => {
    event.preventDefault();
    state.lost = true;
    stop();
    root.classList.add('is-fallback');
  });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stop();
    else start();
  });

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        state.visible = entry.isIntersecting;
        if (state.visible) start();
        else stop();
      });
    }, { threshold: 0.01 });
    observer.observe(root);
  }

  if ('ResizeObserver' in window) {
    let resizeRaf = 0;
    const ro = new ResizeObserver(() => {
      if (resizeRaf) return;
      resizeRaf = requestAnimationFrame(() => {
        resizeRaf = 0;
        if (state.lost) return;
        resize();
        if (reduceQuery.matches) renderStatic();
      });
    });
    ro.observe(root);
  } else {
    window.addEventListener('resize', () => {
      if (state.lost) return;
      resize();
      if (reduceQuery.matches) renderStatic();
    }, { passive: true });
  }

  const onMotionChange = () => {
    stop();
    if (reduceQuery.matches) renderStatic();
    else start();
  };
  if (reduceQuery.addEventListener) reduceQuery.addEventListener('change', onMotionChange);
  else if (reduceQuery.addListener) reduceQuery.addListener(onMotionChange);

  refresh();
})();
