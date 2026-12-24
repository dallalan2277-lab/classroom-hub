// 색 가루: 소리 하나가 가루 한 무더기. 소리가 나면 그 자리의 가루가 튀어 오르고 막이 출렁인다.
// 좌표는 북 가운데가 (0,0), 헤드 반지름 .93, 조임쇠 1.006 (Blender 단위와 같음, y는 위가 +).
export const SHAPE = { disc: 0, burst: 1, cluster: 2, tick: 3, tail: 4, dot: 5, slab: 6 };
const MAXP = 320, WAVES = 6;

const VS = `#version 300 es
precision highp float; precision highp sampler2D;
in vec4 aJ; in vec2 aK;                 // aJ: 모양 안의 자리(난수 4), aK: 무더기 번호, 낱알 난수
uniform sampler2D uP; uniform vec2 uC; uniform float uU, uT, uPx, uShadow; uniform vec2 uRes;
out vec3 vC; out float vA; out float vH;
const float TAU = 6.2831853;
void main(){
  int i = int(aK.x + .5);
  vec4 a = texelFetch(uP, ivec2(i,0), 0), b = texelFetch(uP, ivec2(i,1), 0), h = texelFetch(uP, ivec2(i,2), 0);
  if (b.a <= .004 || aJ.w > b.a * 1.02) { gl_Position = vec4(2.,2.,2.,1.); gl_PointSize = 0.; return; }
  float s = h.z, ang = aJ.x * TAU; vec2 p;
  if (s < .5) { float r = pow(aJ.y, .62); p = vec2(cos(ang), sin(ang)) * r * (r > .93 ? 1.16 : 1.); }
  else if (s < 1.5) { float ray = floor(aJ.x * 11.); ang = (ray + .5 + (aJ.z - .5) * .42) / 11. * TAU; float r = pow(aJ.y, .72); r = r * (.72 + .5 * fract(sin(ray * 12.9898 + aK.x) * 43758.5)); p = vec2(cos(ang), sin(ang)) * r * 1.12; }
  else if (s < 2.5) { float q = floor(aJ.z * 5.); vec2 c = q < .5 ? vec2(0.) : .66 * vec2(cos(q * TAU / 4. + .5), sin(q * TAU / 4. + .5)); p = c + vec2(cos(ang), sin(ang)) * sqrt(aJ.y) * .36; }
  else if (s < 3.5) { p = vec2((aJ.x - .5) * .44, (aJ.y - .5) * 2.); p.x *= 1. - .35 * p.y * p.y; }
  else if (s < 4.5) { float u = aJ.x < .42 ? 0. : pow(aJ.z, 1.7); p = vec2((aJ.y - .5) * .4 + u * 3.1, (fract(aJ.x * 7.13) - .5) * 2. * mix(1., .16, u)); }
  else if (s < 5.5) { float r = sqrt(aJ.y); p = vec2(cos(ang), sin(ang)) * r; }
  else { p = vec2((aJ.x - .5) * 2., (aJ.y - .5) * 2.); }
  float cr = cos(a.w), sr = sin(a.w);
  vec2 q = vec2(cr * p.x - sr * p.y, sr * p.x + cr * p.y) * a.z;
  // 튀어 오르기: 낱알마다 솟는 힘이 다르고, 떨어진 뒤 제자리로 모인다
  float dt = uT - h.x, z = 0.;
  if (dt > 0. && dt < 1.1) {
    float w = h.y * (.32 + .9 * aJ.w * aJ.w + .25 * aK.y), T = .13 + .26 * w, f = dt / T;
    z = f < 1. ? w * 4. * f * (1. - f) : (f < 1.5 ? w * .22 * 4. * (f - 1.) * 2. * (1.5 - f) * 2. * .5 : 0.);
    float out1 = 1. - exp(-dt * 13.), back = smoothstep(.14, .85, dt);
    vec2 d = normalize(q + (aJ.xz - .5) * .02 * a.z + 1e-5);
    float side = (aK.y - .5) * 1.6; d = vec2(d.x - d.y * side, d.y + d.x * side);
    q += d * h.y * (.035 + .13 * aJ.z * aJ.z) * (.35 + a.z * 5.) * out1 * (1. - back);
  }
  vec2 wpos = a.xy + q;
  vec2 px = uC + vec2(wpos.x, -wpos.y) * uU;
  if (uShadow > .5) px += vec2(.055, .075) * z * uU + vec2(.6, .9) * uPx;
  else px += vec2(0., -.02) * z * uU;
  gl_Position = vec4(px / uRes * 2. - 1., 0., 1.); gl_Position.y *= -1.;
  float base = (1.9 + 2.5 * aK.y * aK.y + 1.5 * fract(aJ.z * 9.7)) * uPx * h.w * clamp(a.z / .075, .62, 1.35);
  gl_PointSize = base * (1. + z * 1.5) * (uShadow > .5 ? 1.35 + z * 1.2 : 1.) + (uShadow > .5 ? 1. : 0.);
  float tone = .80 + .34 * fract(aJ.y * 17.3 + aJ.x * 3.1);
  vC = b.rgb * tone; vH = z; vA = uShadow > .5 ? .34 / (1. + z * 2.6) : 1.;
}`;
const FS = `#version 300 es
precision highp float; in vec3 vC; in float vA; in float vH; uniform float uShadow, uDim; out vec4 o;
void main(){ vec2 p = gl_PointCoord * 2. - 1.; float r = dot(p, p); if (r > 1.) discard;
  if (uShadow > .5) { float k = vA * (1. - r); o = vec4(vec3(.05,.06,.09) * k, k) * (1. - .5 * uDim); return; }
  float l = .5 - .5 * (p.x * .6 + p.y * .8); vec3 c = vC * (.74 + .42 * l) + .10 * smoothstep(.55, 1., l); c = mix(c, c * 1.25, uDim); float e = smoothstep(1., .62, r); o = vec4(c * e, e); }`;
// 막의 출렁임: 친 자리에서 퍼지는 물결의 기울기만 밝고 어둡게 얹는다
const VS2 = `#version 300 es
in vec2 aQ; uniform vec2 uC, uRes; uniform float uU; out vec2 vW;
void main(){ vW = aQ * .945; vec2 px = uC + vec2(vW.x, -vW.y) * uU; gl_Position = vec4(px / uRes * 2. - 1., 0., 1.); gl_Position.y *= -1.; }`;
const FS2 = `#version 300 es
precision highp float; in vec2 vW; uniform float uT, uDim; uniform vec4 uW[${WAVES}]; uniform vec2 uV[${WAVES}]; out vec4 o;
void main(){ float R = length(vW); if (R > .935) discard; vec2 g = vec2(0.);
  for (int i = 0; i < ${WAVES}; i++) { float t = uT - uW[i].z; if (t < 0. || t > 1.1) continue;
    vec2 d = vW - uW[i].xy; float r = length(d) + 1e-4; float k = uV[i].x, c = 1.55; float front = r - c * t;
    float env = exp(-t * uV[i].y) * exp(-front * front * 9.) + .55 * exp(-t * uV[i].y * 1.25) * exp(-r * r * 7.);
    g += d / r * cos(k * (r - c * t)) * env * uW[i].w; }
  g *= smoothstep(.935, .80, R); float l = dot(g, normalize(vec2(-.55, .83)));
  float a = clamp(abs(l), 0., .62); vec3 c = l > 0. ? vec3(1.) : vec3(.10, .12, .17); o = vec4(c * a, a) * (l > 0. ? .95 : .62) * (1. - .35 * uDim); }`;

const hex = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16) / 255);

export function createGrains(canvas, { tier = 2, force2d = false } = {}) {
  let gl = null;
  if (!force2d) { try { gl = canvas.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: false, depth: false, stencil: false, powerPreference: 'low-power' }); } catch { gl = null; } }
  const piles = new Map(), free = []; for (let i = MAXP - 1; i >= 0; i--) free.push(i);
  const waves = []; let cx = 0, cy = 0, U = 100, W = 1, H = 1, dpr = 1, dim = 0, lost = false;
  const N = [34, 80, 150, 220][tier], GR = [1.9, 1.36, 1, .86][tier];
  const base = {
    get kind() { return gl ? 'webgl' : '2d'; }, piles, last: -9, cheap: 0,
    view(c, y, u) { cx = c; cy = y; U = u; },
    resize(w, h, ratio) { dpr = ratio; W = Math.max(1, Math.round(w * dpr)); H = Math.max(1, Math.round(h * dpr)); if (canvas.width !== W || canvas.height !== H) { canvas.width = W; canvas.height = H; } },
    set dim(v) { dim = v; },
    // 무더기 놓기·옮기기. 자리·크기·양은 목표로 부드럽게 간다.
    put(id, o) {
      let p = piles.get(id);
      if (!p) { if (!free.length) return null; p = { i: free.pop(), x: o.x, y: o.y, s: o.s ?? .05, r: o.r ?? 0, a: 0, c: [0, 0, 0], tx: o.x, ty: o.y, ts: o.s ?? .05, tr: o.r ?? 0, ta: 1, hit: -9, v: 0, shape: 0, px: 1, ease: 9 }; piles.set(id, p); }
      if (o.x != null) { p.tx = o.x; p.ty = o.y; } if (o.s != null) p.ts = o.s; if (o.r != null) { let d = o.r - p.r; d -= Math.round(d / 6.2831853) * 6.2831853; p.tr = p.r + d; } if (o.a != null) p.ta = o.a;
      if (o.color) p.c = typeof o.color === 'string' ? hex(o.color) : o.color; if (o.shape != null) p.shape = typeof o.shape === 'string' ? SHAPE[o.shape] : o.shape; if (o.px) p.px = o.px; if (o.ease) p.ease = o.ease;
      if (o.snap) { p.x = p.tx; p.y = p.ty; p.s = p.ts; p.r = p.tr; p.a = p.ta; } p.dead = false; return p;
    },
    drop(id, now) { const p = piles.get(id); if (!p) return; p.ta = 0; p.dead = true; if (now) { piles.delete(id); free.push(p.i); } },
    clear(prefix) { for (const k of [...piles.keys()]) if (!prefix || k.startsWith(prefix)) base.drop(k); },
    hit(id, vel, t) { const p = piles.get(id); if (p) { p.hit = t; p.v = vel; base.last = t; } },
    // 막 물결. k가 크면 잔물결(높은 소리), 작으면 큰 출렁임(낮은 소리)
    wave(x, y, power, k, damp, t) { base.last = t; waves.unshift({ x, y, power, k, damp, t }); if (waves.length > WAVES) waves.length = WAVES; },
    step(dt) { let busy = false; for (const [id, p] of piles) { const q = 1 - Math.exp(-dt * p.ease); p.x += (p.tx - p.x) * q; p.y += (p.ty - p.y) * q; p.s += (p.ts - p.s) * q; p.r += (p.tr - p.r) * q; p.a += (p.ta - p.a) * (1 - Math.exp(-dt * (p.ta > p.a ? 11 : 16))); if (Math.abs(p.tx - p.x) + Math.abs(p.ty - p.y) + Math.abs(p.ta - p.a) > .002) busy = true; if (p.dead && p.a < .01) { piles.delete(id); free.push(p.i); } } return busy; },
  };
  if (!gl) return flat(base, canvas, () => ({ cx, cy, U, W, H, dpr, waves }));

  let pr, pw, tex, vao, vao2, loc, loc2, bad = false, wait = 0; const data = new Float32Array(MAXP * 3 * 4), uw = new Float32Array(WAVES * 4), uv = new Float32Array(WAVES * 2);
  const comp = (v, f) => { const p = gl.createProgram(); for (const [t, s] of [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]]) { const sh = gl.createShader(t); gl.shaderSource(sh, s); gl.compileShader(sh); if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS) && !gl.isContextLost()) console.error(gl.getShaderInfoLog(sh)); gl.attachShader(p, sh); } gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS) && !gl.isContextLost()) { console.error(gl.getProgramInfoLog(p)); bad = true; } return p; };
  function init() {
    pr = comp(VS, FS); pw = comp(VS2, FS2);
    loc = {}; for (const n of ['uP', 'uC', 'uU', 'uT', 'uPx', 'uShadow', 'uRes', 'uDim']) loc[n] = gl.getUniformLocation(pr, n);
    loc2 = {}; for (const n of ['uC', 'uU', 'uT', 'uRes', 'uDim', 'uW', 'uV']) loc2[n] = gl.getUniformLocation(pw, n);
    let s = 7; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
    const a = new Float32Array(MAXP * N * 6); for (let i = 0, k = 0; i < MAXP; i++) for (let j = 0; j < N; j++) { a[k++] = rnd(); a[k++] = rnd(); a[k++] = rnd(); a[k++] = (j + rnd()) / N; a[k++] = i; a[k++] = rnd(); }
    vao = gl.createVertexArray(); gl.bindVertexArray(vao); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, a, gl.STATIC_DRAW);
    const j = gl.getAttribLocation(pr, 'aJ'), k = gl.getAttribLocation(pr, 'aK'); gl.enableVertexAttribArray(j); gl.vertexAttribPointer(j, 4, gl.FLOAT, false, 24, 0); gl.enableVertexAttribArray(k); gl.vertexAttribPointer(k, 2, gl.FLOAT, false, 24, 16);
    vao2 = gl.createVertexArray(); gl.bindVertexArray(vao2); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW); const q = gl.getAttribLocation(pw, 'aQ'); gl.enableVertexAttribArray(q); gl.vertexAttribPointer(q, 2, gl.FLOAT, false, 0, 0); gl.bindVertexArray(null);
    tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tex); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA32F, MAXP, 3, 0, gl.RGBA, gl.FLOAT, data); for (const p of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, p, gl.NEAREST); for (const p of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, p, gl.CLAMP_TO_EDGE);
  }
  // 그림 장치가 고장 났거나 끝내 돌아오지 않으면 같은 자리에 새 화면을 놓고 점으로 그린다
  const fall = () => { if (!gl) return; const n = canvas.cloneNode(false); canvas.replaceWith(n); canvas = n; gl = null; canvas.width = W; canvas.height = H; flat(base, canvas, () => ({ cx, cy, U, W, H, dpr, waves })); base.last = performance.now() / 1000; };
  const check = () => { if (!lost || !gl) return; if (document.hidden) document.addEventListener('visibilitychange', () => { wait = setTimeout(check, 3000); }, { once: true }); else fall(); };
  canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); lost = true; clearTimeout(wait); wait = setTimeout(check, 3000); });
  canvas.addEventListener('webglcontextrestored', () => { clearTimeout(wait); if (!gl) return; bad = false; init(); lost = false; if (bad) fall(); else base.last = performance.now() / 1000; }); // 멈춰 있어도 한 번은 다시 그린다
  base.frame = (t) => {
    if (lost) return; gl.viewport(0, 0, W, H); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    let live = false; uw.fill(0); uv.fill(0); waves.forEach((w, i) => { const on = t - w.t < 1.1; live = live || on; uw[i * 4] = w.x; uw[i * 4 + 1] = w.y; uw[i * 4 + 2] = on ? w.t - T0(t) : -99; uw[i * 4 + 3] = w.power; uv[i * 2] = w.k; uv[i * 2 + 1] = w.damp; }); for (let i = waves.length; i < WAVES; i++) uw[i * 4 + 2] = -99;
    const T = t - T0(t);
    if (live && tier > 0 && base.cheap < 2) { gl.useProgram(pw); gl.bindVertexArray(vao2); gl.uniform2f(loc2.uC, cx * dpr, cy * dpr); gl.uniform1f(loc2.uU, U * dpr); gl.uniform2f(loc2.uRes, W, H); gl.uniform1f(loc2.uT, T); gl.uniform1f(loc2.uDim, dim); gl.uniform4fv(loc2.uW, uw); gl.uniform2fv(loc2.uV, uv); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); }
    if (!piles.size) return; let top = 0;
    for (const p of piles.values()) { const i = p.i * 4, j = i + MAXP * 4, k = j + MAXP * 4; if (p.i > top) top = p.i; data[i] = p.x; data[i + 1] = p.y; data[i + 2] = p.s; data[i + 3] = p.r; data[j] = p.c[0]; data[j + 1] = p.c[1]; data[j + 2] = p.c[2]; data[j + 3] = p.a; data[k] = p.hit - T0(t); data[k + 1] = p.v; data[k + 2] = p.shape; data[k + 3] = p.px; }
    for (const i of free) if (i <= top) data[i * 4 + 3 + MAXP * 4] = 0;
    gl.useProgram(pr); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, tex); gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, MAXP, 3, gl.RGBA, gl.FLOAT, data);
    gl.bindVertexArray(vao); gl.uniform1i(loc.uP, 0); gl.uniform2f(loc.uC, cx * dpr, cy * dpr); gl.uniform1f(loc.uU, U * dpr); gl.uniform2f(loc.uRes, W, H); gl.uniform1f(loc.uT, T); gl.uniform1f(loc.uDim, dim); gl.uniform1f(loc.uPx, dpr * Math.min(2, Math.max(.62, U / 270)) * GR);
    const n = (top + 1) * N; if (base.cheap < 1) { gl.uniform1f(loc.uShadow, 1); gl.drawArrays(gl.POINTS, 0, n); } gl.uniform1f(loc.uShadow, 0); gl.drawArrays(gl.POINTS, 0, n);
  };
  init(); if (bad) { fall(); return base; }
  let t0 = null; function T0(t) { if (t0 === null || t - t0 > 600) t0 = Math.floor(t) - 5; return t0; } // 셰이더 정밀도: 작은 수로
  base.dispose = () => { const e = gl.getExtension('WEBGL_lose_context'); if (e) e.loseContext(); };
  return base;
}

// WebGL이 없을 때: 같은 자리에 점 몇 개로
function flat(base, canvas, view) {
  const g = canvas.getContext('2d'); let s = 7; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647; const J = Array.from({ length: 22 }, () => [rnd(), rnd(), rnd()]);
  base.frame = (t) => {
    const { cx, cy, U, W, H, dpr, waves } = view(); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, W, H); g.setTransform(dpr, 0, 0, dpr, cx * dpr, cy * dpr);
    for (const w of waves) { const d = t - w.t; if (d < 0 || d > .6) continue; g.strokeStyle = `rgba(20,24,34,${.20 * w.power * (1 - d / .6)})`; g.lineWidth = 2; g.beginPath(); g.arc(w.x * U, -w.y * U, Math.min(.9, .06 + d * 1.4) * U, 0, 7); g.stroke(); }
    for (const p of base.piles.values()) {
      if (p.a < .02) continue; const d = t - p.hit, z = d > 0 && d < .34 ? p.v * 4 * (d / .34) * (1 - d / .34) : 0, c = p.c.map((v) => Math.round(v * 255)); g.fillStyle = `rgb(${c})`; g.globalAlpha = p.a;
      for (const [a, b, q] of J) { let x, y; if (p.shape === 3) { x = (a - .5) * .4; y = (b - .5) * 2; } else if (p.shape === 4) { x = a * 2.4; y = (b - .5) * 2 * (1 - a * .8); } else if (p.shape === 6) { x = a * 2 - 1; y = b * 2 - 1; } else { const r = Math.sqrt(b); x = Math.cos(a * 6.283) * r; y = Math.sin(a * 6.283) * r; }
        const co = Math.cos(p.r), si = Math.sin(p.r), k = p.s * (1 + z * .6); g.beginPath(); g.arc((p.x + (co * x - si * y) * k) * U, -(p.y + (si * x + co * y) * k) * U - z * 6 * q, Math.max(1.4, p.s * U * .16 * p.px), 0, 7); g.fill(); }
      g.globalAlpha = 1; }
  };
  base.dispose = () => {}; return base;
}
