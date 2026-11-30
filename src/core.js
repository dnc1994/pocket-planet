(() => {
'use strict';
const $ = s => document.querySelector(s);
if (!window.THREE) { $('#fatal').hidden = false; return; }
const T = THREE, V3 = T.Vector3, P = Math.PI, TAU = P * 2;
const canvas = $('#view');
let renderer;
try { renderer = new T.WebGLRenderer({ canvas, antialias: true, alpha: true }); }
catch (e) { $('#fatal').hidden = false; return; }

/* ============ constants and small helpers ============ */
const N = 18, H = N / 2, DAYLEN = 300, SAVE_KEY = 'pocket-planet-iso-v1';
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const rand = Math.random, rr = (a, b) => a + rand() * (b - a), pickOne = a => a[Math.floor(rand() * a.length)];
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const lerp = (a, b, k) => a + (b - a) * k;
const smooth = (a, b, x) => { x = clamp((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); };
const eOutBack = x => 1 + 2.70158 * Math.pow(x - 1, 3) + 1.70158 * Math.pow(x - 1, 2);
const eOutCubic = x => 1 - Math.pow(1 - x, 3);
const col = hex => new T.Color(hex).convertSRGBToLinear();
function mulberry32(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const cw = c => c - H + 0.5;                 // cell index -> world coordinate of its centre
const cellAt = w => Math.floor(w + H);       // world coordinate -> cell index
const ix = (x, z) => x * N + z;
const inB = (x, z) => x >= 0 && z >= 0 && x < N && z < N;
const DIR4 = [[1, 0], [-1, 0], [0, 1], [0, -1]];

const C = { trunk:'#8b6b5c', leaf:'#5fb590', leaf2:'#7ac8a2', pine:'#4a9a8a', pink:'#f5b3c8', pink2:'#f9cbd8',
  wood:'#ab8568', wood2:'#d9b896', dark:'#4a3d6b', ink:'#3a2d5c', stone:'#b3a9cf', stone2:'#9a90bb', stone3:'#d6cdee',
  cream:'#fff3df', coral:'#f08f80', gold:'#ffd27a', yellow:'#f7c955', peach:'#f4a97f', lilac:'#c4b2ee', green:'#6cc59a',
  brass:'#d8a65e', white:'#ffffff', mint:'#a9e6cf', blue:'#7fb6ee', red:'#ea6f6f', sand:'#f6dcbc' };

/* ============ renderer, scene, lights ============ */
renderer.outputEncoding = T.sRGBEncoding;
renderer.setClearColor(0x000000, 0);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = T.PCFSoftShadowMap;
const scene = new T.Scene();
const world = new T.Group(); scene.add(world);
const camera = new T.OrthographicCamera(-1, 1, 1, -1, 0.1, 220);
const hemi = new T.HemisphereLight(col('#d2d0ff'), col('#5f4f92'), 0.55); scene.add(hemi);
const sun = new T.DirectionalLight(col('#fff1d8'), 1.0); scene.add(sun); scene.add(sun.target);
sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048);
Object.assign(sun.shadow.camera, { left: -13.5, right: 13.5, top: 13.5, bottom: -13.5, near: 1, far: 70 });
sun.shadow.bias = -0.0005; sun.shadow.normalBias = 0.03;
const DAYCOL = col('#fff1d8'), DUSKCOL = col('#ffb089'), NIGHTCOL = col('#8fa4ff');

function dotTexture(stops) {
  const c = document.createElement('canvas'); c.width = c.height = 64;
  const g = c.getContext('2d'), gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  stops.forEach(([o, a]) => gr.addColorStop(o, `rgba(255,255,255,${a})`));
  g.fillStyle = gr; g.fillRect(0, 0, 64, 64);
  return new T.CanvasTexture(c);
}
const glowTex = dotTexture([[0, 1], [0.25, 0.55], [0.6, 0.13], [1, 0]]);

/* ============ mesh helpers ============ */
const geoCache = {}, matCache = {};
const G = (key, make) => geoCache[key] || (geoCache[key] = make());
const ico = (r, d = 0) => G(`i${r}_${d}`, () => new T.IcosahedronGeometry(r, d));
const cyl = (rt, rb, h, s = 6) => G(`c${rt}_${rb}_${h}_${s}`, () => new T.CylinderGeometry(rt, rb, h, s));
const cone = (r, h, s = 6) => G(`k${r}_${h}_${s}`, () => new T.ConeGeometry(r, h, s));
const box = (w, h, d) => G(`b${w}_${h}_${d}`, () => new T.BoxGeometry(w, h, d));
const torus = (r, t, rs, ts, arc) => G(`t${r}_${t}_${rs}_${ts}_${arc || 0}`, () => new T.TorusGeometry(r, t, rs, ts, arc || TAU));
const dome = (r, s = 10) => G(`d${r}_${s}`, () => new T.SphereGeometry(r, s, 5, 0, TAU, 0, P / 2));
const M = hex => matCache[hex] || (matCache[hex] = new T.MeshStandardMaterial({ color: col(hex), flatShading: true, roughness: 0.9, metalness: 0 }));
const basicM = hex => matCache['b' + hex] || (matCache['b' + hex] = new T.MeshBasicMaterial({ color: col(hex) }));
const tM = (hex, op) => matCache['t' + hex + op] || (matCache['t' + hex + op] = new T.MeshStandardMaterial({ color: col(hex), transparent: true, opacity: op, roughness: 0.4, flatShading: true, depthWrite: false }));
const glowM = (base, emis) => new T.MeshStandardMaterial({ color: col(base), emissive: col(emis), emissiveIntensity: 0, flatShading: true, roughness: 0.7 });
const addM = (hex, op) => new T.MeshBasicMaterial({ color: col(hex), transparent: true, opacity: op, blending: T.AdditiveBlending, depthWrite: false, side: T.DoubleSide });
function add(g, geo, mat, p, r, s) {
  const m = new T.Mesh(geo, mat);
  if (p) m.position.set(p[0], p[1], p[2]);
  if (r) m.rotation.set(r[0], r[1], r[2]);
  if (s != null) { if (typeof s === 'number') m.scale.setScalar(s); else m.scale.set(s[0], s[1], s[2]); }
  m.castShadow = m.receiveShadow = !mat.transparent; g.add(m); return m;
}
function grp(g, x, y, z) { const n = new T.Group(); n.position.set(x || 0, y || 0, z || 0); g.add(n); return n; }
function glow(g, hex, size, x, y, z) {
  const s = new T.Sprite(new T.SpriteMaterial({ map: glowTex, color: col(hex), blending: T.AdditiveBlending, transparent: true, depthWrite: false, opacity: 0 }));
  s.scale.setScalar(size); s.position.set(x, y, z); g.add(s); return s;
}
const poolGeo = new T.CircleGeometry(1, 24);
function pool(g, hex, size) {
  const m = new T.Mesh(poolGeo, new T.MeshBasicMaterial({ map: glowTex, color: col(hex), blending: T.AdditiveBlending, transparent: true, depthWrite: false, opacity: 0 }));
  m.rotation.x = -P / 2; m.position.y = 0.03; m.scale.setScalar(size); g.add(m); return m;
}
// a few puffs that rise and fade on a loop; returns its per-frame function
function puffs(g, x, y, z, n, hex, rise, size) {
  const ms = []; for (let i = 0; i < n; i++) ms.push(add(g, ico(size || 0.05, 1), tM(hex || '#ffffff', 0.55), [x, y, z]));
  return t => ms.forEach((m, i) => { const k = (t * 0.35 + i / n) % 1; m.position.set(x + Math.sin(k * 5 + i * 2) * 0.05, y + k * (rise || 0.4), z + Math.cos(k * 4 + i) * 0.03); m.scale.setScalar((0.45 + k) * (1 - k * k) + 0.001); });
}
function flowers(g, pts, petals, heart, tall) {
  pts.forEach(([x, z, h], i) => {
    add(g, cyl(0.012, 0.016, h, 4), M(C.green), [x, h / 2, z]);
    add(g, ico(0.06), M(petals[i % petals.length]), [x, h + 0.01, z], null, tall ? [0.75, 1.25, 0.75] : [1, 0.45, 1]);
    if (heart) add(g, ico(0.025), M(heart), [x, h + 0.035, z]);
  });
}
const PATCH = [[0, 0, 0.22], [0.25, 0.13, 0.15], [-0.21, 0.19, 0.18], [0.13, -0.25, 0.24], [-0.25, -0.15, 0.14], [0.02, 0.3, 0.12]];
function star5(g, mat, r) {
  add(g, ico(r, 1), mat);
  for (let i = 0; i < 5; i++) { const a = i / 5 * TAU + P / 2; add(g, cone(r * 0.75, r * 2, 4), mat, [Math.cos(a) * r * 1.5, Math.sin(a) * r * 1.5, 0], [0, 0, a - P / 2], [1, 1, 0.6]); }
}
function buildWhale(g) {
  const b = M('#86a9ee'), u = M('#eef2ff');
  add(g, ico(0.5, 2), b, null, null, [1.9, 0.9, 1]);
  add(g, ico(0.46, 2), u, [0.06, -0.13, 0], null, [1.75, 0.72, 0.9]);
  add(g, cone(0.3, 0.95, 7), b, [-1.15, 0.05, 0], [0, 0, P / 2], [1, 1, 0.8]);
  const tail = grp(g, -1.6, 0.08, 0);
  add(tail, cone(0.17, 0.5, 4), b, [-0.06, 0, 0.2], [P / 2, 0, 0.5], [1, 1, 0.3]);
  add(tail, cone(0.17, 0.5, 4), b, [-0.06, 0, -0.2], [-P / 2, 0, 0.5], [1, 1, 0.3]);
  add(g, cone(0.12, 0.45, 4), b, [0.3, -0.3, 0.45], [1.9, 0, 0], [1, 1, 0.3]);
  add(g, cone(0.12, 0.45, 4), b, [0.3, -0.3, -0.45], [-1.9, 0, 0], [1, 1, 0.3]);
  add(g, ico(0.035), M(C.ink), [0.72, 0.06, 0.34]); add(g, ico(0.035), M(C.ink), [0.72, 0.06, -0.34]);
  return tail;
}
let S = null;   // saved game state, filled in at boot
