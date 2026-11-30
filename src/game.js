/* ============ world state ============ */
const ground = new Array(N * N).fill(null), objGrid = new Array(N * N).fill(null);
const ents = [], pickables = [], visitors = [], motes = [], parts = [], fx = [], tilePops = [], placed = {};
const has = id => placed[id] > 0;
let t = 0, muted = false, todGlide = null, sel = null, islandR = 4;
const groundGroup = new T.Group(); world.add(groundGroup);
let tileGroups = {};
const waterMat = new T.MeshStandardMaterial({ color: col('#62bccb'), transparent: true, opacity: 0.86, roughness: 0.25, flatShading: true });
const proxyMat = new T.MeshBasicMaterial({ visible: false });
const nightOf = tod => smooth(0.6, 0.68, tod) * (1 - smooth(0.94, 1, tod));

/* ============ ground ============ */
function tileBody(g, def, alt, rnd) {
  add(g, box(1, 0.26, 1), M(def.water ? '#cdb894' : '#b88f78'), [0, -0.25, 0]).castShadow = false;
  if (def.water) add(g, box(1, 0.06, 1), waterMat, [0, -0.11, 0]);
  else add(g, box(1, 0.12, 1), M(alt ? def.top2 : def.top), [0, -0.06, 0]).castShadow = false;
  if (def.deco) def.deco(g, rnd, alt);
}
function edgeDepth(x, z) {
  for (let d = 1; d <= 3; d++) for (let a = -d; a <= d; a++) for (let b = -d; b <= d; b++) {
    if (Math.max(Math.abs(a), Math.abs(b)) !== d) continue;
    if (!inB(x + a, z + b) || !ground[ix(x + a, z + b)]) return d;
  }
  return 4;
}
function rebuildGround() {
  groundGroup.clear(); tileGroups = {}; islandR = 2;
  for (let x = 0; x < N; x++) for (let z = 0; z < N; z++) {
    const id = ground[ix(x, z)]; if (!id) continue;
    const g = new T.Group(); g.position.set(cw(x), 0, cw(z));
    tileBody(g, DEF[id], (x + z) & 1, mulberry32(x * 131 + z * 71 + 3));
    const d = edgeDepth(x, z), rnd = mulberry32(x * 57 + z * 91 + 1), h = Math.round((0.3 + d * 0.45 + rnd() * 0.4) * 10) / 10;
    add(g, cyl(0.7, 0.22, h, 4), M(d > 1 ? '#5f528c' : '#6f619d'), [0, -0.38 - h / 2, 0], [0, P / 4, 0]).castShadow = false;
    groundGroup.add(g); tileGroups[ix(x, z)] = g;
    islandR = Math.max(islandR, Math.hypot(cw(x), cw(z)));
  }
}
const groundCount = () => ground.reduce((a, g) => a + (g ? 1 : 0), 0);
function isEdgeSpot(x, z, skip) {   // an empty cell touching the island
  if (!inB(x, z) || ground[ix(x, z)]) return false;
  return DIR4.some(([a, b]) => inB(x + a, z + b) && ground[ix(x + a, z + b)] && !(skip && skip.x === x + a && skip.z === z + b));
}
function nearestCell(x, z, ok) {
  let best = null, bd = 1e9;
  for (let a = 0; a < N; a++) for (let b = 0; b < N; b++) { if (!ok(a, b)) continue; const d = (a - x) * (a - x) + (b - z) * (b - z) + rand() * 0.3; if (d < bd) { bd = d; best = { x: a, z: b }; } }
  return best;
}

/* ============ entities ============ */
const sizeOf = (k, def) => (k === 'item' ? def.size || 1 : 1);
function cellsOf(x, z, s) { const out = []; for (let i = 0; i < s; i++) for (let j = 0; j < s; j++) out.push([x + i, z + j]); return out; }
function canPlace(k, def, x, z) {
  const wet = k === 'item' && !!def.water;
  return cellsOf(x, z, sizeOf(k, def)).every(([a, b]) => { if (!inB(a, b)) return false; const g = ground[ix(a, b)]; return !!g && (k === 'capsule' || !!DEF[g].water === wet) && !objGrid[ix(a, b)]; });
}
function setOcc(e, on) { cellsOf(e.x, e.z, e.size).forEach(([a, b]) => { if (inB(a, b) && (on || objGrid[ix(a, b)] === e)) objGrid[ix(a, b)] = on ? e : null; }); }
const ecx = e => cw(e.x) + (e.size - 1) / 2, ecz = e => cw(e.z) + (e.size - 1) / 2;
function makeEntity(rec) {
  const item = rec.k === 'item', def = DEF[rec.id];
  const e = { k: rec.k, id: rec.id, def, x: rec.x, z: rec.z, rot: rec.r || 0, size: sizeOf(rec.k, def), root: new T.Group(), lift: 0, fallH: 0, fall: null, pop: 1, squash: 0, ph: rand() * 10, night: 0, st: Object.assign({}, rec.s || {}) };
  const g = new T.Group(); e.root.add(g);
  if (item) { g.scale.setScalar(def.scale || 1.12); e.upd = def.build(g) || null; } else { g.scale.setScalar(1.25); e.upd = buildCapsule(g, def.rar); }
  const hgt = item ? Math.max(0.3, def.sz * 1.1) : 0.65, w = e.size * 0.84;
  const proxy = new T.Mesh(box(1, 1, 1), proxyMat); proxy.scale.set(w, hgt, w); proxy.position.y = hgt / 2; proxy.userData.e = e;
  e.root.add(proxy); e.proxy = proxy; pickables.push(proxy);
  world.add(e.root); ents.push(e); setOcc(e, true); if (item) placed[e.id] = (placed[e.id] || 0) + 1; place(e);
  return e;
}
function place(e) {
  const gt = inB(e.x, e.z) && ground[ix(e.x, e.z)], y = (e.k === 'item' ? e.def.water : gt && DEF[gt].water) ? -0.08 : 0;
  e.root.position.set(ecx(e), y + e.lift + e.fallH, ecz(e)); e.root.rotation.y = e.rot * P / 2;
}
function removeEntity(e) {
  if (sel === e) select(null);
  if (e.def.dispose) e.def.dispose(e);
  world.remove(e.root); setOcc(e, false);
  ents.splice(ents.indexOf(e), 1); pickables.splice(pickables.indexOf(e.proxy), 1);
  if (e.k === 'item') placed[e.id]--;
}
const items = () => ents.filter(e => e.k === 'item');
const capsuleCost = () => Math.max(1, Math.round((10 + Math.min(50, Math.floor(S.drops * 0.75))) * (has('cocoaCart') ? 0.8 : 1)));
const visitorCap = () => clamp(1 + Math.floor(items().length / 4), 1, 6) + (has('greatOak') ? 1 : 0) + (has('lighthouse') ? 2 : 0);
const sellValue = def => RAR[def.rar].sell * (has('prizeBooth') ? 2 : 1);

/* ============ save ============ */
function serialize() {
  const g = []; for (let x = 0; x < N; x++) for (let z = 0; z < N; z++) if (ground[ix(x, z)]) g.push([x, z, ground[ix(x, z)]]);
  return { v: 2, dust: S.dust, drops: S.drops, stash: S.stash, found: S.found, sets: S.sets, tod: Math.round(S.tod * 1000) / 1000, favor: S.favor, pr: S.pr, pl: S.pl, scenes: S.scenes, muted, music: musicOn, t: Date.now(),
    loose: motes.reduce((a, m) => a + m.val, 0), ground: g,
    ents: ents.map(e => { const s = {}; for (const k in e.st) if (typeof e.st[k] === 'number') s[k] = Math.round(e.st[k] * 100) / 100; return { k: e.k, id: e.id, x: e.x, z: e.z, r: e.rot, s }; }) };
}
let saveTimer = 0;
function save() { try { localStorage.setItem(SAVE_KEY, JSON.stringify(serialize())); } catch (e) {} }
function loadSaved() { try { const d = JSON.parse(localStorage.getItem(SAVE_KEY)); return d && d.v === 2 ? d : null; } catch (e) { return null; } }

function clearWorld() {
  select(null); stopAim(); liveScenes.forEach(i => world.remove(i.g)); liveScenes = []; nearScenes = []; mSpan = null;
  while (ents.length) removeEntity(ents[0]);
  visitors.splice(0).forEach(v => world.remove(v.root));
  motes.splice(0).forEach(m => world.remove(m.g));
  parts.splice(0).forEach(p => world.remove(p.m));
  fx.splice(0).forEach(f => world.remove(f.m));
  ground.fill(null); objGrid.fill(null);
}
const START_MAP = ['.gggg.', 'gggwwg', 'gdggwg', 'gdgggg', 'gddgcg', '.gggg.'], START_KEY = { g: 'grass', w: 'water', d: 'dirt', c: 'clover' };
function startWorld(data) {
  clearWorld();
  const fresh = !data;
  S = fresh ? { dust: 30, drops: 0, stash: {}, found: {}, sets: [], tod: 0.36, favor: null, pr: 0, pl: 0, scenes: [] }
            : { dust: data.dust + (data.loose || 0), drops: data.drops || 0, stash: data.stash || {}, found: data.found || {}, sets: data.sets || [], tod: data.tod || 0, favor: data.favor || null, pr: data.pr || 0, pl: data.pl || 0, scenes: data.scenes || [] };
  if (fresh) {
    START_MAP.forEach((row, j) => row.split('').forEach((ch, i) => { if (START_KEY[ch]) { ground[ix(6 + i, 6 + j)] = START_KEY[ch]; S.found[START_KEY[ch]] = 1; } }));
    rebuildGround();
    [['roundTree', 6, 8, 0], ['tulips', 9, 10, 0], ['logBench', 8, 8, 1], ['lantern', 11, 9, 2], ['cairn', 7, 11, 0], ['lilyPads', 10, 7, 0], ['daisies', 8, 6, 0]].forEach(([id, x, z, r]) => { makeEntity({ k: 'item', id, x, z, r }); S.found[id] = 1; });
    makeEntity({ k: 'capsule', id: 'starWell', x: 9, z: 9 });
  } else {
    (data.ground || []).forEach(([x, z, id]) => { if (DEF[id] && inB(x, z)) ground[ix(x, z)] = id; });
    rebuildGround();
    (data.ents || []).forEach(r => { if (DEF[r.id] && inB(r.x, r.z)) makeEntity(r); });
  }
  pan.set(0, 0, 0); zoom = 1;
  spawnVisitor(true); spawnTimer = 4;
  if (!fresh && data.t) grantAway((Date.now() - data.t) / 1000, data.loose || 0);
  shownDust = S.dust; refreshHUD(); save();
}
function grantAway(seconds, loose) {
  let gain = loose;
  if (seconds > 90) gain += Math.floor(Math.min(seconds, 6 * 3600) * 0.006 * visitorCap() * (has('starPostbox') ? 2 : 1));
  if (seconds > 90 && gain > 0) {
    if (gain > loose) S.dust += gain - loose;
    toast(`<span class="label">While you were away</span><em>Travelers left ${gain} stardust</em>`, 'gold', 5200);
  }
}

/* ============ travelers ============ */
const SPECIES = [{ c: '#f7b79b', w: 55, mult: 1 }, { c: '#c7b5f2', w: 32, mult: 2 }, { c: '#ffe08f', w: 13, mult: 3, gold: 1 }];
const RABBIT = { c: '#ffffff', mult: 5, rabbit: 1 };
let spawnTimer = 4;
const fluffMat = new T.MeshStandardMaterial({ color: col('#ffffff'), transparent: true, opacity: 0.3, roughness: 1, flatShading: true, depthWrite: false });
function buildVisitor(sp) {
  const root = new T.Group(), g = new T.Group(); g.scale.setScalar(1.45); root.add(g);
  const body = add(g, ico(0.13, 1), M(sp.c), [0, 0.15, 0], null, [1, 1.15, 1]);
  add(g, ico(0.07, 1), M(C.cream), [0, 0.12, 0.085], null, [1, 1, 0.6]);
  add(g, ico(0.02), M(C.ink), [-0.05, 0.2, 0.115]); add(g, ico(0.02), M(C.ink), [0.05, 0.2, 0.115]);
  const feet = [add(g, ico(0.035), M(sp.c), [-0.06, 0.02, 0.03]), add(g, ico(0.035), M(sp.c), [0.06, 0.02, 0.03])];
  if (sp.rabbit) {
    [0.05, -0.05].forEach(x => { add(g, ico(0.035), M(C.white), [x, 0.36, 0], [0, 0, -x * 4], [0.7, 2.6, 0.5]); add(g, ico(0.02), M(C.pink), [x, 0.36, 0.014], [0, 0, -x * 4], [0.6, 2.4, 0.4]); });
    add(g, ico(0.04), M(C.white), [0, 0.1, -0.13]);
  } else { add(g, cyl(0.008, 0.008, 0.1, 4), M(C.ink), [0, 0.34, 0]); add(g, ico(0.028), basicM('#ffe08a'), [0, 0.4, 0]); }
  const puff = grp(g, 0, 0.4, 0);
  if (!sp.rabbit) {
    add(puff, cyl(0.006, 0.006, 0.42, 4), M(C.cream), [0, 0.21, 0]); add(puff, ico(0.2, 1), fluffMat, [0, 0.46, 0]);
    for (let i = 0; i < 11; i++) { const p = grp(puff, 0, 0.46, 0); p.rotation.order = 'YXZ'; p.rotation.y = i * 2.4; p.rotation.x = 0.25 + (i % 4) * 0.43; add(p, cyl(0.004, 0.004, 0.15, 3), M(C.white), [0, 0.075, 0]).castShadow = false; add(p, ico(0.022), M(C.white), [0, 0.16, 0]).castShadow = false; }
  }
  return { root, g, puff, body, feet };
}
function walkable(x, z) { if (!inB(x, z)) return false; const g = ground[ix(x, z)]; return !!g && !DEF[g].water && !objGrid[ix(x, z)]; }
function freeCells() { const out = []; for (let x = 0; x < N; x++) for (let z = 0; z < N; z++) if (walkable(x, z)) out.push([x, z]); return out; }
function rollSpecies() {
  const ws = SPECIES.map(s => s.w * (s.gold && has('torii') ? 3 : 1)); let roll = rand() * ws.reduce((a, b) => a + b, 0);
  for (let i = 0; i < SPECIES.length; i++) { if (roll < ws[i]) return SPECIES[i]; roll -= ws[i]; }
  return SPECIES[0];
}
function addVisitor(sp, x, z, state, life) {
  const v = Object.assign(buildVisitor(sp), { sp, x: cw(x), z: cw(z), face: rand() * TAU, faceTo: null, state, st: 0, wait: rr(0.6, 1.4), life, path: [], admire: null, last: null, dropped: false, dance: 0, beat: 0, pop: state === 'idle' ? 0 : 1, ph: rand() * 10 });
  v.puff.scale.setScalar(state === 'fall' ? 1 : 0.001); v.faceTo = v.face;
  world.add(v.root); visitors.push(v); return v;
}
function spawnVisitor(onGround) {
  const cells = freeCells(); if (!cells.length) return;
  const [x, z] = pickOne(cells);
  const v = addVisitor(rollSpecies(), x, z, onGround ? 'idle' : 'fall', rr(50, 75)); if (onGround) v.pop = 1;
}
function spawnRabbit(gate) {
  if (visitors.filter(v => v.sp.rabbit).length >= 3) return;
  const spot = adjCells(gate).filter(([a, b]) => walkable(a, b)); if (!spot.length) return;
  const [x, z] = pickOne(spot); addVisitor(RABBIT, x, z, 'idle', rr(24, 32));
  burst(cw(x), 0.3, cw(z), 8, '#dfe8ff', 1, 0.6); tone(1318, 0.5, 0.04); tone(1760, 0.6, 0.03, 0.08);
}
function tourGroup(e) {
  const spots = [], seen = {};
  for (let d = 1; d <= 3 && spots.length < 3; d++) for (let a = -d; a <= d; a++) for (let b = -d; b <= d; b++) { const x = e.x + a, z = e.z + b; if (!seen[ix(x, z)] && walkable(x, z) && spots.length < 3) { seen[ix(x, z)] = 1; spots.push([x, z]); } }
  spots.forEach(([x, z], i) => { addVisitor(rollSpecies(), x, z, 'idle', rr(45, 60)); burst(cw(x), 0.2, cw(z), 5, C.cream, 0.8, 0.5); });
  if (spots.length) { toast(`<span class="label">Hot-air balloon</span><em>${spots.length} more travelers have landed</em>`, 'gold'); tone(660, 0.5, 0.05); tone(880, 0.6, 0.05, 0.1); }
}
function makeGolden(v) {
  v.sp = SPECIES[2]; v.body.material = M(SPECIES[2].c); v.feet.forEach(f => { f.material = M(SPECIES[2].c); });
  burst(v.x, 0.3, v.z, 10, C.gold, 1.2, 0.8); fanfare(2);
}
function adjCells(e) { const out = [], s = e.size; for (let i = 0; i < s; i++) out.push([e.x + i, e.z - 1], [e.x + i, e.z + s], [e.x - 1, e.z + i], [e.x + s, e.z + i]); return out; }
function flood(sx, sz) {
  const dist = new Int16Array(N * N).fill(-1), prev = new Int16Array(N * N).fill(-1), q = [ix(sx, sz)]; dist[q[0]] = 0;
  for (let h = 0; h < q.length; h++) { const c = q[h], x = (c / N) | 0, z = c % N; for (const [a, b] of DIR4) { const nx = x + a, nz = z + b; if (!walkable(nx, nz)) continue; const ni = ix(nx, nz); if (dist[ni] < 0) { dist[ni] = dist[c] + 1; prev[ni] = c; q.push(ni); } } }
  return { dist, prev };
}
function plan(v) {
  const sx = clamp(cellAt(v.x), 0, N - 1), sz = clamp(cellAt(v.z), 0, N - 1), start = ix(sx, sz), { dist, prev } = flood(sx, sz), opts = [];
  if (rand() < 0.85) for (const e of ents) {
    if (e.k !== 'item' || e === v.last) continue;
    let best = -1; for (const [a, b] of adjCells(e)) { if (!inB(a, b)) continue; const i = ix(a, b); if (dist[i] >= 0 && (best < 0 || dist[i] < dist[best])) best = i; }
    if (best >= 0 && dist[best] <= 16) opts.push({ e, c: best, w: e.def.rar + (e.def.night && e.night > 0.5 ? 1.5 : 0) + (e.scene && e.scene.awake ? 2.5 : 0) });
  }
  let goal = -1, target = null;
  if (opts.length) { let roll = rand() * opts.reduce((a, o) => a + o.w, 0); for (const o of opts) { if (roll < o.w) { goal = o.c; target = o.e; break; } roll -= o.w; } }
  else { const reach = []; for (let i = 0; i < N * N; i++) if (dist[i] > 0 && dist[i] <= 4) reach.push(i); if (reach.length) goal = pickOne(reach); }
  v.st = 0; v.dropped = false;
  if (goal < 0) { v.state = 'idle'; v.wait = 1.5; return; }
  const path = []; for (let c = goal; c !== start && c >= 0; c = prev[c]) path.unshift(c);
  v.path = path; v.admire = target; v.state = path.length ? 'walk' : target ? 'admire' : 'idle'; v.wait = 1;
}
function payout(it, v) {
  let val = RAR[it.def.rar].val;
  if (ents.some(f => f.id === 'fountain' && f !== it && Math.abs(f.x - it.x) <= 1 && Math.abs(f.z - it.z) <= 1)) val += 1;
  if (it.def.night && it.night > 0.5) val *= has('sleepingStar') ? 3 : 2;
  if (it.scene && it.scene.awake) val *= 2;
  return Math.round(val * v.sp.mult);
}
function removeVisitor(v) { world.remove(v.root); visitors.splice(visitors.indexOf(v), 1); }
function updateVisitor(v, dt) {
  v.st += dt; let h = 0, rock = 0, puffTo = 0.001;
  const cxl = cellAt(v.x), czl = cellAt(v.z);
  if ((!inB(cxl, czl) || !ground[ix(cxl, czl)]) && v.state !== 'leave' && v.state !== 'fall') { v.state = 'leave'; v.st = 0; }
  if (v.dance > 0 && v.state !== 'fall' && v.state !== 'leave') {
    v.dance -= dt; h = Math.abs(Math.sin(t * 8 + v.ph)) * 0.18; v.face += dt * 5; v.faceTo = v.face; v.beat -= dt;
    if (v.beat <= 0) { v.beat = 1.3; spawnMote(v.x + rr(-0.3, 0.3), v.z + rr(-0.3, 0.3), v.sp.mult); }
  } else if (v.state === 'fall') {
    const k = Math.min(1, v.st / 5.5); h = (1 - eOutCubic(k)) * 8; rock = Math.sin(t * 1.6 + v.ph) * 0.22 * (1 - k); puffTo = 1;
    if (k >= 1) { v.state = 'idle'; v.st = 0; burst(v.x, 0.1, v.z, 4, C.cream, 0.5, 0.1); }
  } else if (v.state === 'idle') {
    if (v.st > v.wait) {
      if (v.life <= 0) { if (v.sp.rabbit) { burst(v.x, 0.3, v.z, 8, '#dfe8ff', 1, 0.6); removeVisitor(v); return; } v.state = 'leave'; v.st = 0; }
      else plan(v);
    }
  } else if (v.state === 'walk') {
    if (!v.path.length) { v.st = 0; if (v.admire) v.state = 'admire'; else { v.state = 'idle'; v.wait = rr(0.6, 2); } }
    else {
      const c = v.path[0], tx = cw((c / N) | 0), tz = cw(c % N);
      if (!walkable((c / N) | 0, c % N)) { v.state = 'idle'; v.st = 0; v.wait = 0.3; }
      else {
        const dx = tx - v.x, dz = tz - v.z, d = Math.hypot(dx, dz), step = (v.sp.rabbit ? 1.9 : 1.25) * dt;
        if (d <= step) { v.x = tx; v.z = tz; v.path.shift(); } else { v.x += dx / d * step; v.z += dz / d * step; v.faceTo = Math.atan2(dx, dz); }
        h = Math.abs(Math.sin(v.st * (v.sp.rabbit ? 6 : 8))) * (v.sp.rabbit ? 0.2 : 0.07);
      }
    }
  } else if (v.state === 'admire') {
    const it = v.admire;
    if (!it || ents.indexOf(it) < 0) { v.state = 'idle'; v.st = 0; v.wait = 0.5; }
    else {
      v.faceTo = Math.atan2(ecx(it) - v.x, ecz(it) - v.z);
      h = v.st < 1.7 ? Math.max(0, Math.sin(v.st * 5)) * 0.06 : 0;
      if (v.st > 1.5 && !v.dropped) {
        v.dropped = true; const val = payout(it, v);
        for (let i = 0; i < (it.id === 'blossom' ? 2 : 1); i++) spawnMote(v.x + rr(-0.28, 0.28), v.z + rr(-0.28, 0.28), val);
        burst(v.x, 0.35, v.z, it.scene && it.scene.awake ? 7 : 3, it.scene && it.scene.awake ? it.scene.sc.c[0] : C.gold, 0.7, 0.4);
      }
      if (v.st > 3) { v.last = it; v.state = 'idle'; v.st = 0; v.wait = rr(0.4, 1.2); if (it.id === 'teaTable' && !v.sp.gold && !v.sp.rabbit) makeGolden(v); }
    }
  } else if (v.state === 'leave') {
    const k = Math.min(1, v.st / 6.5); h = k * k * 10; rock = Math.sin(t * 1.6 + v.ph) * 0.2 * k; puffTo = 1;
    if (k >= 1) { removeVisitor(v); return; }
  }
  if (v.state !== 'fall' && v.state !== 'leave') v.life -= dt;
  if (v.pop < 1) v.pop = Math.min(1, v.pop + dt / 0.4);
  let df = v.faceTo - v.face; df = Math.atan2(Math.sin(df), Math.cos(df)); v.face += df * Math.min(1, dt * 9);
  v.puff.scale.setScalar(v.puff.scale.x + (puffTo - v.puff.scale.x) * Math.min(1, dt * 5));
  v.root.position.set(v.x, h, v.z); v.root.rotation.set(0, v.face, rock); v.root.scale.setScalar(v.pop < 1 ? Math.max(0.001, eOutBack(v.pop)) : 1);
}

/* ============ stardust, particles, effects ============ */
const moteGeo = new T.OctahedronGeometry(0.075, 0);
function spawnMote(x, z, val, fromY) {
  const g = new T.Group(), m = new T.Mesh(moteGeo, basicM('#ffe9a8')); m.scale.set(0.7, 1.5, 0.7); g.add(m);
  const m2 = new T.Mesh(moteGeo, basicM('#ffe9a8')); m2.scale.set(1.5, 0.7, 0.7); g.add(m2);
  glow(g, '#ffd98a', 0.9, 0, 0, 0).material.opacity = 0.7;
  world.add(g); motes.push({ g, x, z, val, born: t, drop: fromY || 0, size: 0.9 + Math.min(val, 8) * 0.08 });
  if (motes.length > 70) collectMote(motes[0], false);
}
const wp = new V3();
function screenOf(obj) { obj.getWorldPosition(wp); wp.project(camera); const r = canvas.getBoundingClientRect(); return { x: (wp.x * 0.5 + 0.5) * r.width + r.left, y: (-wp.y * 0.5 + 0.5) * r.height + r.top }; }
function collectMote(m, sound) {
  const i = motes.indexOf(m); if (i < 0) return;
  motes.splice(i, 1); const sp = screenOf(m.g); world.remove(m.g);
  S.dust += m.val; refreshHUD(); flyStar(sp.x, sp.y); if (sound !== false) chime();
}
function sweep(x, y, rad) {
  for (let i = motes.length - 1; i >= 0; i--) { const m = motes[i]; if (t - m.born < 0.5) continue; const sp = screenOf(m.g); if (Math.hypot(sp.x - x, sp.y - y) < rad) collectMote(m); }
}
const STAR_SVG = '<svg viewBox="0 0 24 24"><path d="M12 0c1 7 5 11 12 12-7 1-11 5-12 12-1-7-5-11-12-12 7-1 11-5 12-12z"/></svg>';
function flyStar(x, y) {
  if (reduce || document.querySelectorAll('.fly').length > 40) { bumpDust(); return; }
  const to = $('#dust svg').getBoundingClientRect(), el = document.createElement('div');
  el.className = 'fly'; el.innerHTML = STAR_SVG; document.body.appendChild(el);
  const tx = to.left + to.width / 2, ty = to.top + to.height / 2, mx = (x + tx) / 2, my = Math.min(y, ty) - 60;
  el.animate([{ transform: `translate(${x}px,${y}px) scale(1.3)` }, { transform: `translate(${mx}px,${my}px) scale(1)`, offset: 0.55 }, { transform: `translate(${tx}px,${ty}px) scale(.5)` }], { duration: 650, easing: 'ease-in-out' }).onfinish = () => { el.remove(); bumpDust(); };
}
function bumpDust() { const d = $('#dust'); d.classList.remove('bump'); void d.offsetWidth; d.classList.add('bump'); }
const partGeo = new T.IcosahedronGeometry(0.045, 0);
function burst(x, y, z, n, hex, speed, up) {
  for (let i = 0; i < n; i++) {
    const m = new T.Mesh(partGeo, basicM(hex)); m.position.set(x, y, z);
    const a = rand() * TAU, s = speed * rr(0.5, 1.2);
    world.add(m); parts.push({ m, vel: new V3(Math.cos(a) * s, speed * up * rr(0.8, 1.8), Math.sin(a) * s), life: 0, max: rr(0.6, 1.1) });
  }
}
function pillarFx(x, z, hex, big) {
  const m = new T.Mesh(G('fxp', () => new T.CylinderGeometry(0.42, 0.42, 9, 14, 1, true)), addM(hex, 0.4)); m.position.set(x, 4.5, z); world.add(m);
  fx.push({ m, life: 0, max: big ? 2.6 : 1.7, kind: 'pillar' });
  const r = new T.Mesh(torus(0.5, 0.008, 4, 40), addM(hex, 0.7)); r.rotation.x = P / 2; r.position.set(x, 0.06, z); world.add(r);
  fx.push({ m: r, life: 0, max: big ? 1.8 : 1.2, kind: 'ring', big });
}

/* ============ what the special things do ============ */
function plantSeed(e, manual) {
  const spots = [];
  for (let a = -2; a <= 2; a++) for (let b = -2; b <= 2; b++) if (canPlace('item', DEF.daisies, e.x + a, e.z + b)) spots.push([e.x + a, e.z + b]);
  if (!spots.length) { if (manual) toast('<em>No free land within two tiles of it</em>', '', 2600); return false; }
  const [x, z] = pickOne(spots), id = pickOne(['daisies', 'tulips', 'bush', 'daisies', 'tulips']);
  const n = makeEntity({ k: 'item', id, x, z, r: (rand() * 4) | 0 }); n.pop = 0; S.found[id] = (S.found[id] || 0) + 1;
  burst(ecx(e), 1.2, ecz(e), 6, '#8ff5d6', 1, 0.6); burst(cw(x), 0.2, cw(z), 8, '#8ff5d6', 0.9, 0.7); pillarFx(cw(x), cw(z), '#8ff5d6');
  tone(784, 0.6, 0.05); tone(1175, 0.8, 0.04, 0.12); refreshHUD(); save(); return true;
}
function scoopWell(e) {
  const n = Math.floor(e.st.fill || 0); if (n < 1) return;
  e.st.fill -= n; S.dust += n; e.squash = 0.5;
  const sp = screenOf(e.root); for (let i = 0; i < Math.min(n, 10); i++) setTimeout(() => { flyStar(sp.x + rr(-14, 14), sp.y - 30 + rr(-14, 14)); chime(); }, i * 70);
  burst(ecx(e), 0.5, ecz(e), 10, C.gold, 1, 0.9); refreshHUD(); save();
}
function ringBowl(e) {
  tone(196, 3.2, 0.12); tone(392, 2.8, 0.07, 0.02); tone(587.3, 2.4, 0.04, 0.05);
  const list = motes.slice().sort((a, b) => Math.hypot(a.x - ecx(e), a.z - ecz(e)) - Math.hypot(b.x - ecx(e), b.z - ecz(e)));
  list.forEach((m, i) => setTimeout(() => collectMote(m), 250 + i * 60));
  if (!list.length) toast('<em>No stardust is lying about just now</em>', '', 2400);
}
function flipDay() {
  const to = nightG > 0.5 ? 0.02 : 0.72; todGlide = { from: S.tod, to: to > S.tod ? to : to + 1, k: 0 };
  tone(nightG > 0.5 ? 523 : 392, 1.4, 0.07); tone(nightG > 0.5 ? 784 : 262, 1.8, 0.05, 0.15);
}
function playCarousel(e) {
  visitors.forEach(v => { v.dance = 7; v.beat = rand() * 1.2; });
  [0, 2, 4, 2, 0, 2, 4, 5, 4, 2, 0, 2, 4, 5].forEach((n, i) => { tone(PENTA[n], 0.5, 0.07, i * 0.45, 'triangle'); tone(PENTA[n] / 2, 0.5, 0.04, i * 0.45); });
  if (!visitors.length) toast('<em>The music plays, but nobody is here to dance</em>', '', 2800);
}
function whaleTick(e, dt) {
  let w = e.st.w;
  if (!w) { const root = new T.Group(), g = new T.Group(); root.add(g); g.scale.setScalar(1.2); const tail = buildWhale(g); root.traverse(o => { if (o.isMesh) o.receiveShadow = false; }); scene.add(root); w = e.st.w = { root, tail, a: rand() * TAU, lap: 0 }; }
  w.a += dt * 0.15; w.lap += dt * 0.15;
  const rad = islandR + 1.6;
  w.root.position.set(Math.cos(w.a) * rad, 5.6 + Math.sin(t * 0.7) * 0.4, Math.sin(w.a) * rad);
  w.root.rotation.set(0, -(w.a + P / 2), Math.sin(t * 0.7) * 0.08); w.tail.rotation.z = Math.sin(t * 2.4) * 0.35;
  if (w.lap >= TAU) {
    w.lap = 0; const cells = freeCells();
    for (let i = 0; i < 8 && cells.length; i++) { const [x, z] = pickOne(cells); setTimeout(() => spawnMote(cw(x) + rr(-0.3, 0.3), cw(z) + rr(-0.3, 0.3), 3, 5), i * 140); }
    tone(330, 1.6, 0.06, 0, 'triangle'); tone(247, 2, 0.05, 0.3, 'triangle');
  }
}
function cometStreak() {
  if (reduce) return;
  const el = document.createElement('div'); el.className = 'comet'; document.body.appendChild(el);
  el.animate([{ transform: 'translate(-12vw,4vh) rotate(22deg)', opacity: 0 }, { opacity: 1, offset: 0.25 }, { transform: 'translate(62vw,42vh) rotate(22deg)', opacity: 0 }], { duration: 1100, easing: 'ease-in' }).onfinish = () => el.remove();
}
function cometEvent(e) {
  cometStreak(); tone(1568, 0.9, 0.04); tone(1175, 1.1, 0.04, 0.2);
  setTimeout(() => { if (S) { launchCapsule(null); toast('<span class="label">Comet catcher</span><em>A comet left a capsule behind</em>', 'gold'); } }, 800);
}

/* ============ sound ============ */
let ac = null, master = null;
function ensureAudio() {
  if (muted) return;
  try {
    if (!ac) { const A = window.AudioContext || window.webkitAudioContext; if (!A) return; ac = new A(); master = ac.createGain(); master.gain.value = 0.5; master.connect(ac.destination); }
    if (ac.state === 'suspended') ac.resume();
  } catch (e) { ac = null; }
}
function tone(freq, dur, vol, delay, type) {
  if (!ac || muted) return;
  try {
    const t0 = ac.currentTime + (delay || 0), o = ac.createOscillator(), g = ac.createGain();
    o.type = type || 'sine'; o.frequency.value = freq;
    g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(vol, t0 + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(g); g.connect(master); o.start(t0); o.stop(t0 + dur + 0.05);
  } catch (e) {}
}
const PENTA = [523.25, 587.33, 659.25, 783.99, 880, 1046.5];
let lastChime = 0;
function chime() { const now = performance.now(); if (now - lastChime < 60) return; lastChime = now; const f = pickOne(PENTA); tone(f, 0.9, 0.09); tone(f * 2, 0.5, 0.025); }
function thud() { tone(140, 0.25, 0.14, 0, 'triangle'); }
function soft() { tone(392, 0.25, 0.05); }
function fanfare(rar) {
  [0, 2, 4, 5].slice(0, Math.min(4, rar + 1)).forEach((n, i) => tone(PENTA[n] * (rar > 2 ? 1 : 0.5), 1.1, 0.08, i * 0.1));
  if (rar >= 3) tone(PENTA[5] * 2, 1.6, 0.04, 0.45);
  if (rar === 4) [0, 2, 4, 5, 4, 5].forEach((n, i) => tone(PENTA[n] * 2, 1.4, 0.035, 0.7 + i * 0.14, 'triangle'));
}

/* ============ HUD ============ */
let shownDust = 0;
function refreshHUD() {
  if (!S) return;
  const cost = capsuleCost();
  $('#costN').textContent = cost; $('#bCall').classList.toggle('short', S.dust < cost);
  $('#satN').textContent = Object.values(S.stash).reduce((a, b) => a + b, 0);
  $('#almN').textContent = `${ITEMS.filter(d => S.found[d.id]).length}/${ITEMS.length}`;
}
function toast(html, cls, ms) {
  const el = document.createElement('div'); el.className = 'toast ' + (cls || ''); el.innerHTML = html;
  const boxEl = $('#toasts'); boxEl.appendChild(el);
  while (boxEl.children.length > 3) boxEl.firstChild.remove();
  setTimeout(() => { el.classList.add('out'); setTimeout(() => el.remove(), 420); }, ms || 3400);
}
let revealTimer = 0;
function showCard(cls, label, name, text, note, ms) {
  const el = $('#reveal'); el.className = cls; el.hidden = false;
  el.innerHTML = `<span class="label">${label}</span><em>${name}</em><p>${text}</p>${note ? `<small>${note}</small>` : ''}`;
  el.style.animation = 'none'; void el.offsetWidth; el.style.animation = '';
  clearTimeout(revealTimer); revealTimer = setTimeout(() => { el.hidden = true; }, ms || 7000);
}
function showReveal(def, first, note) {
  showCard('r' + def.rar, (first ? 'New find · ' : '') + RAR[def.rar].name, def.name, def.power, note, def.rar === 4 ? 9000 : 7000);
  if (def.rar === 4 && !reduce) $('#flash').animate([{ opacity: 0.9 }, { opacity: 0 }], { duration: 1500, easing: 'ease-out' });
}
$('#reveal').onclick = () => { $('#reveal').hidden = true; };
let hintTimer = 0, userMoved = false, tipIx = 0, tipClock = 0;
const TIPS = ['Drag the ground to look around. Scroll or pinch to zoom.', 'Ground tiles from capsules make your island bigger.', 'Night things wake after dark, and travelers pay double to see them.', 'Rare and legendary finds each do something. Tap one to read what.', 'Some things come alive when they touch. The Almanac keeps a riddle for every scene.', 'A line of light crosses the island and plays what it touches. Across is time, and front to back is pitch.', 'Where a capsule lands shapes what is inside it.'];
function refreshHint() {
  let h;
  if (aimOn) h = aimAt ? 'Tap the same tile again to land the capsule there.' : 'Choose where the capsule lands. Water pulls Shore finds, night pulls Night garden, and neighbours pull their own kind.';
  else if (mode === 'move') h = drag && drag.tile ? 'Set the tile down on any empty spot touching the island.' : 'Drop it on any free tile.';
  else if (ents.some(e => e.k === 'capsule' && e.fall == null)) h = 'A capsule has landed. Tap it to see what is inside.';
  else if (motes.length > 2) h = 'Travelers leave stardust by things they like. Sweep over it to gather it.';
  else if (sel) h = sel.g ? 'Tap the tile again and drag to move it, or store or sell it.' : 'Drag it to another tile, or use the buttons below.';
  else if (S.dust >= capsuleCost() && S.drops < 3) h = 'You have enough stardust to call a capsule.';
  else h = TIPS[tipIx % TIPS.length];
  const el = $('#hint'); if (el.textContent !== h) el.textContent = h;
}

/* ============ selection and actions ============ */
const selFrame = new T.Group(); selFrame.visible = false; world.add(selFrame);
{ const m = new T.MeshBasicMaterial({ color: col('#ffd98a'), transparent: true, opacity: 0.9, depthWrite: false });
  [[0, 0.5, 1, 0.05], [0, -0.5, 1, 0.05], [0.5, 0, 0.05, 1], [-0.5, 0, 0.05, 1]].forEach(([x, z, w, d]) => { const b = new T.Mesh(box(1, 1, 1), m); b.position.set(x, 0, z); b.scale.set(w + 0.05, 0.03, d + 0.05); selFrame.add(b); }); }
const cursor = new T.Mesh(box(1, 0.02, 1), new T.MeshBasicMaterial({ color: col('#a9e6cf'), transparent: true, opacity: 0.5, depthWrite: false })); cursor.visible = false; world.add(cursor);
const OKC = col('#9ff0c8'), BADC = col('#ff8f7c');
function frameAt(x, z, s) { selFrame.position.set(cw(x) + (s - 1) / 2, 0.03, cw(z) + (s - 1) / 2); selFrame.scale.set(s * 0.96, 1, s * 0.96); }
function select(o) {
  sel = o; selFrame.visible = !!o; $('#selbar').hidden = !o;
  if (!o) return;
  const d = o.def, bar = $('#selbar');
  bar.className = 'r' + d.rar;
  $('#selName').textContent = d.name;
  $('#selMeta').textContent = `${RAR[d.rar].name} · ${SETS.find(s => s.id === d.set).name}${o.g ? ' · ground' : d.water ? ' · floats' : d.night ? ' · wakes at night' : ''}`;
  $('#bTurn').hidden = !!o.g; $('#selPower').hidden = !d.power; $('#selPower').textContent = d.power || '';
  refreshSel();
}
function refreshSel() {
  if (!sel) return;
  const d = sel.def, act = $('#bAct');
  $('#selVal').textContent = sellValue(d);
  if (!sel.g) frameAt(sel.x, sel.z, sel.size); else frameAt(sel.x, sel.z, 1);
  if (d.act && !sel.g) { act.hidden = false; act.textContent = d.actLabel(sel); act.disabled = !d.actReady(sel); } else act.hidden = true;
  const line = sel.g ? '' : sceneLine(sel), sl = $('#selScene'); sl.hidden = !line; if (sl.textContent !== line) sl.textContent = line;
}
function selectTile(x, z) { select({ g: true, x, z, size: 1, def: DEF[ground[ix(x, z)]] }); }
$('#bAct').onclick = () => { if (sel && sel.def.act && !sel.g && sel.def.actReady(sel)) { ensureAudio(); sel.def.act(sel); refreshSel(); save(); } };
$('#bTurn').onclick = () => { if (!sel || sel.g) return; sel.rot = (sel.rot + 1) % 4; sel.squash = 0.4; place(sel); soft(); save(); };
function takeSelected() {    // lifts the selected thing off the island; returns its definition, or null if it cannot go
  if (!sel) return null;
  const d = sel.def;
  if (sel.g) {
    if (objGrid[ix(sel.x, sel.z)]) { toast('<em>Move what is standing on it first</em>', '', 2400); return null; }
    if (groundCount() <= 1) { toast('<em>Your island needs at least one tile</em>', '', 2400); return null; }
    const x = sel.x, z = sel.z; ground[ix(x, z)] = null; select(null); rebuildGround(); burst(cw(x), 0.1, cw(z), 6, C.cream, 0.8, 0.5);
  } else { const e = sel; burst(ecx(e), 0.3, ecz(e), 6, C.cream, 0.8, 0.5); removeEntity(e); }
  return d;
}
$('#bStore').onclick = () => {
  const d = takeSelected(); if (!d) return;
  S.stash[d.id] = (S.stash[d.id] || 0) + 1; soft(); refreshHUD(); save();
  toast(`<span class="label">Stored in your satchel</span><em>${d.name}</em>`);
};
$('#bSell').onclick = () => {
  const sp = sel && screenOf(sel.g ? tileGroups[ix(sel.x, sel.z)] : sel.root), d = takeSelected(); if (!d) return;
  S.dust += sellValue(d); flyStar(sp.x, sp.y); chime(); refreshHUD(); save();
};

/* ============ capsules ============ */
function rollItem(forceRar, aff) {
  let rar = forceRar;
  if (!rar) {
    S.pr++; S.pl++;
    const boost = has('koi') ? 1.5 : 1, w = [0, RAR[1].w, RAR[2].w, RAR[3].w * boost, RAR[4].w * boost];
    let roll = rand() * (w[1] + w[2] + w[3] + w[4]); rar = 1;
    for (const k of [1, 2, 3, 4]) { if (roll < w[k]) { rar = k; break; } roll -= w[k]; }
    if (S.pl >= 45) rar = 4; else if (S.pr >= 9 && rar < 3) rar = 3;
  }
  if (rar >= 3) S.pr = 0; if (rar === 4) S.pl = 0;
  const list = ITEMS.filter(d => d.rar === rar), ws = list.map(d => (d.ground ? 2 : 1) * (aff ? aff[d.set] : S.favor === d.set && has('wayfinder') ? 2 : 1) * (!S.found[d.id] && has('wishLantern') ? 2 : 1));
  let roll = rand() * ws.reduce((a, b) => a + b, 0);
  for (let i = 0; i < list.length; i++) { if (roll < ws[i]) return list[i]; roll -= ws[i]; }
  return list[0];
}
function launchCapsule(cell, forceRar) {
  if (!cell || !aimValid(cell.x, cell.z)) {
    const c0 = { x: cellAt(pan.x), z: cellAt(pan.z) }; let best = 1e9; cell = null;
    for (let x = 0; x < N; x++) for (let z = 0; z < N; z++) if (aimValid(x, z)) { const d = Math.hypot(x - c0.x, z - c0.z) + rand() * 2.5; if (d < best) { best = d; cell = { x, z }; } }
  }
  if (!cell) {
    const def = rollItem(forceRar), first = !S.found[def.id]; S.stash[def.id] = (S.stash[def.id] || 0) + 1; S.found[def.id] = (S.found[def.id] || 0) + 1;
    announce(def, first, 'There was no free tile, so it went straight to your satchel.'); checkSet(def, first); refreshHUD(); save(); return;
  }
  const def = rollItem(forceRar, affinity(cell.x, cell.z)), e = makeEntity({ k: 'capsule', id: def.id, x: cell.x, z: cell.z });
  e.fall = 0; e.fallH = 12; place(e); tone(880, 0.5, 0.05); tone(660, 0.6, 0.04, 0.12);
  if (def.rar >= 3) tone(def.rar === 4 ? 1568 : 1175, 1.2, 0.05, 0.25);
  refreshHUD(); save();
}
function announce(def, first, note) {
  if (def.rar >= 3) showReveal(def, first, note);
  else toast(`<span class="label">${first ? 'New find · ' : ''}${RAR[def.rar].name}</span><em>${def.name}</em>${note ? `<span class="label" style="margin:6px 0 0">${note}</span>` : ''}`, 'r' + def.rar, 3600);
  fanfare(def.rar);
}
function checkSet(def, first) {
  const set = SETS.find(s => s.id === def.set);
  if (first && !S.sets.includes(set.id) && ITEMS.filter(d => d.set === set.id).every(d => S.found[d.id])) {
    S.sets.push(set.id); S.dust += SET_REWARD;
    setTimeout(() => { toast(`<span class="label">Set complete · ${SET_REWARD} stardust</span><em>${set.name}</em>`, 'gold', 5200); fanfare(4); }, 1200);
  }
}
function reveal(def, x, z, bonus) {
  const first = !S.found[def.id]; S.found[def.id] = (S.found[def.id] || 0) + 1;
  let where = null, note = bonus ? 'Your lucky die found a second one in the capsule.' : '';
  if (def.ground) {
    where = nearestCell(x, z, (a, b) => isEdgeSpot(a, b));
    if (where) { ground[ix(where.x, where.z)] = def.id; rebuildGround(); tilePops.push({ x: where.x, z: where.z, k: 0 }); selectTile(where.x, where.z); }
  } else {
    where = nearestCell(x, z, (a, b) => canPlace('item', def, a, b));
    if (where) { const e = makeEntity({ k: 'item', id: def.id, x: where.x, z: where.z, r: (rand() * 4) | 0 }); e.pop = 0; select(e); }
  }
  if (!where) { S.stash[def.id] = (S.stash[def.id] || 0) + 1; note = (def.water ? 'It needs a free water tile' : 'There was no room for it') + ', so it is in your satchel.'; }
  const wx = cw(where ? where.x : x) + (where && def.size === 2 ? 0.5 : 0), wz = cw(where ? where.z : z) + (where && def.size === 2 ? 0.5 : 0);
  burst(wx, 0.3, wz, 12, C.gold, 1.5, 0.9); burst(wx, 0.3, wz, 6, C.cream, 1, 0.7);
  if (def.rar >= 3) { pillarFx(wx, wz, def.rar === 4 ? '#ffe08a' : '#ff9d8a', def.rar === 4); burst(wx, 0.4, wz, 18, def.rar === 4 ? '#fff3b0' : '#ffb0a0', 2.2, 1.1); }
  announce(def, first, note); checkSet(def, first);
  if (!bonus && has('luckyDie') && rand() < 1 / 6) { ents.forEach(e => { if (e.id === 'luckyDie') e.st.roll = 1.4; }); setTimeout(() => { if (S) reveal(rollItem(0, inB(x, z) ? affinity(x, z) : null), x, z, true); }, 1300); }
  refreshHUD(); save();
}
function openCapsule(c) { const def = c.def, x = c.x, z = c.z; removeEntity(c); reveal(def, x, z, false); }
function placeFromStash(id) {
  if (!S.stash[id]) return;
  const def = DEF[id], c0 = { x: cellAt(pan.x), z: cellAt(pan.z) };
  const where = def.ground ? nearestCell(c0.x, c0.z, (a, b) => isEdgeSpot(a, b)) : nearestCell(c0.x, c0.z, (a, b) => canPlace('item', def, a, b));
  if (!where) { toast(`<em>${def.water ? 'It needs a free water tile' : def.size === 2 ? 'It needs four free tiles in a square' : 'There is no free tile for it'}</em>`, '', 2800); return; }
  if (--S.stash[id] <= 0) delete S.stash[id];
  if (def.ground) { ground[ix(where.x, where.z)] = id; rebuildGround(); tilePops.push({ x: where.x, z: where.z, k: 0 }); selectTile(where.x, where.z); }
  else { const e = makeEntity({ k: 'item', id, x: where.x, z: where.z, r: 0 }); e.pop = 0; select(e); }
  closePanel(); soft(); refreshHUD(); save();
}

/* ============ panels ============ */
let panelKind = null, opener = null, almTab = 'finds';
function openPanel(kind, from) { panelKind = kind; opener = from || document.activeElement; renderPanel(); $('#panel').hidden = false; $('#bClose').focus(); }
function closePanel() { if (!panelKind) return; panelKind = null; $('#panel').hidden = true; if (opener && opener.focus) opener.focus(); }
function renderPanel() {
  const body = $('#pBody');
  const tabs = `<div class="tabs" role="tablist"><button class="btn small" role="tab" data-tab="finds" aria-selected="${almTab === 'finds'}">Finds <span class="n">${ITEMS.filter(d => S.found[d.id]).length}/${ITEMS.length}</span></button><button class="btn small" role="tab" data-tab="scenes" aria-selected="${almTab === 'scenes'}">Scenes <span class="n">${S.scenes.length}/${SCENES.length}</span></button></div>`;
  const wireTabs = () => body.querySelectorAll('[data-tab]').forEach(b => { b.onclick = () => { almTab = b.dataset.tab; renderPanel(); body.scrollTop = 0; body.querySelector(`[data-tab="${almTab}"]`).focus(); }; });
  if (panelKind === 'almanac' && almTab === 'scenes') {
    $('#pTitle').textContent = 'Almanac';
    $('#pNote').textContent = `Some things come alive when they touch, diagonals included. Each scene found earns ${SCENE_REWARD} stardust.`;
    body.innerHTML = tabs + '<section class="set">' + SCENES.map(sc => {
      const known = S.scenes.includes(sc.id), live = liveScenes.find(i => i.sc === sc), near = nearScenes.find(n => n.sc === sc);
      const status = live ? (live.awake ? 'Alive now' : 'Asleep until dark') : near ? 'One thing short' : 'Not on the island';
      return known
        ? `<div class="scene${live && live.awake ? ' alive' : ''}"><div class="scene-top"><em>${sc.name}</em><span class="label">${status}</span></div><p>${sc.hint}</p><div class="scene-has">${sc.has.map(id => `<img src="${DEF[id].img}" alt="${DEF[id].name}" title="${DEF[id].name}">`).join('')}</div></div>`
        : `<div class="scene unk"><div class="scene-top"><em>Undiscovered</em><span class="label">${sc.has.length} things${sc.night ? ' · after dark' : ''}</span></div><p>${sc.hint}</p><div class="scene-has">${sc.has.map(() => '<span class="q">?</span>').join('')}</div></div>`;
    }).join('') + '</section>';
    wireTabs();
  } else if (panelKind === 'almanac') {
    $('#pTitle').textContent = 'Almanac';
    $('#pNote').textContent = `Everything capsules can bring. Finish a set for ${SET_REWARD} stardust.`;
    body.innerHTML = tabs + SETS.map(set => {
      const list = ITEMS.filter(d => d.set === set.id), got = list.filter(d => S.found[d.id]).length, done = got === list.length;
      const powers = list.filter(d => d.power && S.found[d.id]);
      return `<section class="set${done ? ' done' : ''}"><div class="set-head"><div><h3>${set.name}</h3><small>${set.note}</small></div><span class="label">${done ? 'Complete' : got + ' of ' + list.length}</span></div><div class="grid">` +
        list.map(d => S.found[d.id]
          ? `<div class="card r${d.rar}"><img src="${d.img}" alt=""><span>${d.name}</span><i>${RAR[d.rar].name}${S.found[d.id] > 1 ? ' &times;' + S.found[d.id] : ''}</i></div>`
          : `<div class="card unk r${d.rar}" title="Not found yet"><div class="q">?</div><i>${RAR[d.rar].name}</i></div>`).join('') + '</div>' +
        (powers.length ? '<ul class="powers">' + powers.map(d => `<li class="r${d.rar}"><b>${d.name}</b>${d.power}</li>`).join('') + '</ul>' : '') + '</section>';
    }).join('') +
      `<p class="odds">Capsule odds: common 70%, uncommon 22%, rare 6.5%, legendary 1.5%. Every ninth capsule is at least rare. Which set it comes from depends on where it lands. A second copy of something with a power adds nothing, unless the power works on the tiles around it.</p>
       <div class="p-foot"><span class="label">Prototype tools</span><div class="row" id="tools">
         <button class="btn small" data-tool="dust">Add 200 stardust</button><button class="btn small" data-tool="rare">Drop a rare</button>
         <button class="btn small" data-tool="leg">Drop a legendary</button><button class="btn small" data-tool="day">Flip day and night</button>
         <button class="btn small" data-tool="new">Start a new island</button></div></div>`;
    body.querySelectorAll('[data-tool]').forEach(b => { b.onclick = () => tool(b.dataset.tool, b); }); wireTabs();
  } else {
    $('#pTitle').textContent = 'Satchel';
    $('#pNote').textContent = 'Things you have put away. Placing one sets it down near the middle of your view.';
    const ids = Object.keys(S.stash);
    body.innerHTML = ids.length ? '<section class="set">' + ids.map(id => { const d = DEF[id];
      return `<div class="entry"><img src="${d.img}" alt=""><div><em>${d.name}</em><span class="label">${RAR[d.rar].name} · &times;${S.stash[id]}</span></div><button class="btn small" data-place="${id}">Place</button></div>`; }).join('') + '</section>'
      : '<p class="empty">Nothing stored. Tap something on the island and choose Store to put it away for later.</p>';
    body.querySelectorAll('[data-place]').forEach(b => { b.onclick = () => placeFromStash(b.dataset.place); });
  }
}
function tool(kind, btn) {
  ensureAudio();
  if (kind === 'dust') { S.dust += 200; refreshHUD(); chime(); }
  else if (kind === 'rare' || kind === 'leg') { closePanel(); launchCapsule(null, kind === 'rare' ? 3 : 4); }
  else if (kind === 'day') { closePanel(); flipDay(); }
  else if (kind === 'new') {
    const row = $('#tools'); row.innerHTML = '<span>Erase this island and everything on it?</span><button class="btn small" id="bErase">Erase it</button><button class="btn small" id="bKeep">Keep it</button>';
    $('#bKeep').onclick = renderPanel;
    $('#bErase').onclick = () => { try { localStorage.removeItem(SAVE_KEY); } catch (e) {} closePanel(); startWorld(null); toast('<span class="label">A new island</span><em>Fresh ground, same sky</em>'); };
    $('#bErase').focus();
  }
  save();
}
$('#bAlmanac').onclick = e => (panelKind === 'almanac' ? closePanel() : openPanel('almanac', e.currentTarget));
$('#bSatchel').onclick = e => (panelKind === 'satchel' ? closePanel() : openPanel('satchel', e.currentTarget));
$('#bClose').onclick = closePanel;
$('#bSound').onclick = () => { muted = !muted; $('#bSound').setAttribute('aria-pressed', String(!muted)); if (!muted) { ensureAudio(); soft(); } save(); };

/* ============ camera and pointer ============ */
const PITCH = Math.atan(1 / Math.SQRT2), pan = new V3();
let zoom = 1, yaw = P / 4, yawTo = P / 4, viewH = 6.5;
function resize() {
  const w = canvas.clientWidth || innerWidth, h = canvas.clientHeight || innerHeight;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2)); renderer.setSize(w, h, false);
  const sc = $('#stars'); sc.width = w; sc.height = h; const g = sc.getContext('2d'), rnd = mulberry32(11);
  g.clearRect(0, 0, w, h);
  for (let i = 0; i < 230; i++) { const r = rnd() < 0.15 ? 1.5 : 0.8; g.fillStyle = `rgba(244,236,255,${0.35 + rnd() * 0.6})`; g.beginPath(); g.arc(rnd() * w, rnd() * h, r, 0, TAU); g.fill(); }
  updateCamera();
}
function updateCamera() {
  const w = canvas.clientWidth || innerWidth, h = canvas.clientHeight || innerHeight, asp = w / h;
  viewH = Math.max(4.9, 4.5 / asp) / zoom;
  camera.left = -viewH * asp; camera.right = viewH * asp; camera.top = viewH; camera.bottom = -viewH;
  const D = 60, ty = -0.9 / zoom;
  camera.position.set(pan.x + D * Math.cos(PITCH) * Math.sin(yaw), ty + D * Math.sin(PITCH), pan.z + D * Math.cos(PITCH) * Math.cos(yaw));
  camera.lookAt(pan.x, ty, pan.z); camera.updateProjectionMatrix(); camera.updateMatrixWorld();
}
addEventListener('resize', resize);
const ray = new T.Raycaster(), ndc = new T.Vector2();
function setRay(x, y) { const r = canvas.getBoundingClientRect(); ndc.set((x - r.left) / r.width * 2 - 1, -(y - r.top) / r.height * 2 + 1); ray.setFromCamera(ndc, camera); }
function groundPoint(x, y) { setRay(x, y); const o = ray.ray.origin, d = ray.ray.direction; if (Math.abs(d.y) < 1e-6) return null; const k = -o.y / d.y; return { x: o.x + d.x * k, z: o.z + d.z * k }; }
function pick(x, y) { setRay(x, y); const es = ray.intersectObjects(pickables, false).map(h => h.object.userData.e); return es.find(e => e.k === 'capsule') || es[0] || null; }
function panBy(dx, dy) {
  const u = 2 * viewH / (canvas.clientHeight || innerHeight), f = dy * u / Math.sin(PITCH);
  pan.x += -Math.cos(yaw) * dx * u - Math.sin(yaw) * f; pan.z += Math.sin(yaw) * dx * u - Math.cos(yaw) * f;
  pan.x = clamp(pan.x, -H, H); pan.z = clamp(pan.z, -H, H);
}
const ptrs = new Map();
let press = null, mode = null, drag = null, moved = 0, downAt = 0, px = 0, py = 0, pinch0 = 1, zoom0 = 1, pinchMid = null;
const ghost = new T.Group(); ghost.visible = false; world.add(ghost);
function beginMove(e) {
  select(e); setOcc(e, false); drag = { e, ox: e.x, oz: e.z, valid: true }; mode = 'move'; e.lift = 0.3; cursor.visible = true; soft(); updateDrag();
}
function beginTileMove() {
  if (objGrid[ix(sel.x, sel.z)]) { toast('<em>Move what is standing on it first</em>', '', 2400); mode = 'pan'; return; }
  drag = { tile: true, sx: sel.x, sz: sel.z, x: sel.x, z: sel.z, id: ground[ix(sel.x, sel.z)], valid: true }; mode = 'move';
  ghost.clear(); tileBody(ghost, sel.def, 0, mulberry32(3)); ghost.visible = true; cursor.visible = true; tileGroups[ix(sel.x, sel.z)].visible = false; selFrame.visible = false; soft(); updateDrag();
}
function updateDrag() {
  const gp = groundPoint(px, py); if (!gp || !drag) return;
  if (drag.tile) {
    const x = cellAt(gp.x), z = cellAt(gp.z); drag.x = x; drag.z = z;
    drag.valid = (x === drag.sx && z === drag.sz) || isEdgeSpot(x, z, { x: drag.sx, z: drag.sz });
    ghost.position.set(cw(x), 0.35, cw(z)); cursor.position.set(cw(x), 0.02, cw(z)); cursor.scale.set(0.96, 1, 0.96);
  } else {
    const e = drag.e, s = e.size; e.x = Math.floor(gp.x + H - (s - 1) / 2); e.z = Math.floor(gp.z + H - (s - 1) / 2);
    drag.valid = canPlace('item', e.def, e.x, e.z); place(e); frameAt(e.x, e.z, s);
    cursor.position.set(ecx(e), 0.02, ecz(e)); cursor.scale.set(s * 0.96, 1, s * 0.96);
  }
  cursor.material.color.copy(drag.valid ? OKC : BADC);
}
function endDrag() {
  if (!drag) return;
  if (drag.tile) {
    ghost.visible = false;
    if (drag.valid && (drag.x !== drag.sx || drag.z !== drag.sz)) { ground[ix(drag.sx, drag.sz)] = null; ground[ix(drag.x, drag.z)] = drag.id; rebuildGround(); tilePops.push({ x: drag.x, z: drag.z, k: 0.5 }); selectTile(drag.x, drag.z); thud(); }
    else { tileGroups[ix(drag.sx, drag.sz)].visible = true; selFrame.visible = true; }
  } else {
    const e = drag.e; if (!drag.valid) { e.x = drag.ox; e.z = drag.oz; } else thud();
    e.lift = 0; e.squash = 0.5; setOcc(e, true); place(e); frameAt(e.x, e.z, e.size);
  }
  cursor.visible = false; drag = null; save();
}
canvas.addEventListener('pointerdown', e => {
  try { canvas.setPointerCapture(e.pointerId); } catch (err) {}
  ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY }); ensureAudio();
  if (ptrs.size === 2) { const p = [...ptrs.values()]; pinch0 = Math.hypot(p[0].x - p[1].x, p[0].y - p[1].y) || 1; zoom0 = zoom; pinchMid = { x: (p[0].x + p[1].x) / 2, y: (p[0].y + p[1].y) / 2 }; if (mode === 'move') endDrag(); mode = 'pinch'; return; }
  if (ptrs.size > 2) return;
  downAt = performance.now(); moved = 0; px = e.clientX; py = e.clientY; mode = null;
  const hit = aimOn ? null : pick(px, py);      // while aiming, tall things must not block the tiles behind them
  if (hit) press = { t: 'ent', e: hit };
  else { const gp = groundPoint(px, py), c = gp && { x: cellAt(gp.x), z: cellAt(gp.z) }; press = sel && sel.g && c && c.x === sel.x && c.z === sel.z ? { t: 'tile', c } : { t: 'pan', c }; }
  canvas.classList.add('grabbing'); sweep(px, py, e.pointerType === 'touch' ? 46 : 32);
});
canvas.addEventListener('pointermove', e => {
  const p = ptrs.get(e.pointerId), touch = e.pointerType === 'touch';
  if (!p) {
    sweep(e.clientX, e.clientY, 30); canvas.classList.toggle('point', !!pick(e.clientX, e.clientY));
    if (aimOn && !aimAt && e.pointerType === 'mouse') { const gp = groundPoint(e.clientX, e.clientY), c = gp && { x: cellAt(gp.x), z: cellAt(gp.z) }, h = c && aimValid(c.x, c.z) ? c : null; if ((h && h.x) !== (aimHover && aimHover.x) || (h && h.z) !== (aimHover && aimHover.z)) { aimHover = h; refreshAim(); } }
    return;
  }
  const dx = e.clientX - p.x, dy = e.clientY - p.y; p.x = e.clientX; p.y = e.clientY;
  if (mode === 'pinch') {
    const a = [...ptrs.values()]; if (a.length > 1) { zoom = clamp(zoom0 * (Math.hypot(a[0].x - a[1].x, a[0].y - a[1].y) || 1) / pinch0, 0.5, 2.2); const mid = { x: (a[0].x + a[1].x) / 2, y: (a[0].y + a[1].y) / 2 }; panBy(mid.x - pinchMid.x, mid.y - pinchMid.y); pinchMid = mid; updateCamera(); }
    return;
  }
  moved += Math.abs(dx) + Math.abs(dy); px = e.clientX; py = e.clientY;
  if (!mode && moved > 8 && press) {
    if (aimOn) mode = 'pan';
    else if (press.t === 'ent' && press.e.k === 'item') beginMove(press.e);
    else if (press.t === 'tile') beginTileMove();
    else mode = 'pan';
  }
  if (mode === 'pan') { panBy(dx, dy); userMoved = true; updateCamera(); }
  else if (mode === 'move') updateDrag();
  sweep(px, py, touch ? 46 : 32);
});
function endPointer(e) {
  if (!ptrs.has(e.pointerId)) return;
  ptrs.delete(e.pointerId); canvas.classList.remove('grabbing'); ensureAudio();
  if (mode === 'pinch') { if (ptrs.size === 0) mode = null; return; }
  const tap = !mode && moved < 9 && performance.now() - downAt < 700 && e.type === 'pointerup';
  if (mode === 'move') endDrag();
  mode = null;
  if (tap && press) onTap();
  press = null;
}
canvas.addEventListener('pointerup', endPointer);
canvas.addEventListener('pointercancel', endPointer);
canvas.addEventListener('wheel', e => { e.preventDefault(); zoom = clamp(zoom * Math.exp(-e.deltaY * 0.0012), 0.5, 2.2); updateCamera(); }, { passive: false });
function turnView(dir) { yawTo += dir * P / 2; soft(); }
$('#bRotL').onclick = () => { ensureAudio(); turnView(-1); };
$('#bRotR').onclick = () => { ensureAudio(); turnView(1); };
addEventListener('keydown', e => {
  if (e.target && /INPUT|TEXTAREA/.test(e.target.tagName)) return;
  const k = e.key.toLowerCase();
  if (k === 'escape') { if (panelKind) closePanel(); else if (aimOn) stopAim(); else select(null); return; }
  if (panelKind) return;
  if (k === 'q') turnView(-1); else if (k === 'e') turnView(1);
  else if (k === 'r' && sel && !sel.g) $('#bTurn').click();
  else if (document.activeElement === canvas || document.activeElement === document.body) {
    if (k === 'arrowleft') panBy(60, 0); else if (k === 'arrowright') panBy(-60, 0); else if (k === 'arrowup') panBy(0, 60); else if (k === 'arrowdown') panBy(0, -60);
    else if (k === '+' || k === '=') zoom = clamp(zoom * 1.12, 0.5, 2.2); else if (k === '-') zoom = clamp(zoom / 1.12, 0.5, 2.2); else return;
    updateCamera(); e.preventDefault();
  }
});
function onTap() {
  if (aimOn) { aimTap(press.c); return; }
  if (press.t === 'ent') {
    const e = press.e;
    if (e.k === 'capsule') { if (e.fall == null) openCapsule(e); }
    else if (e !== sel) { select(e); e.squash = 0.35; soft(); }
    return;
  }
  const c = press.c;
  if (c && inB(c.x, c.z) && ground[ix(c.x, c.z)] && !objGrid[ix(c.x, c.z)] && !(sel && sel.g && sel.x === c.x && sel.z === c.z)) { selectTile(c.x, c.z); soft(); }
  else select(null);
}

/* ============ thumbnails for the almanac ============ */
function makeThumbs() {
  const ts = new T.Scene(); ts.add(new T.HemisphereLight(col('#ffffff'), col('#7a6fb8'), 0.8));
  const dl = new T.DirectionalLight(col('#fff0d6'), 0.9); dl.position.set(2, 4, 3); ts.add(dl);
  const cam = new T.OrthographicCamera(-1, 1, 1, -1, 0.1, 40);
  renderer.setPixelRatio(1); renderer.setSize(128, 128, false);
  for (const def of ITEMS) {
    const g = new T.Group(); let upd = null, hgt = 0.2;
    if (def.ground) { tileBody(g, def, 0, mulberry32(5)); g.position.y = 0.25; }
    else {
      const b = new T.Group(); b.scale.setScalar(def.scale || 1.12); g.add(b); upd = def.build(b); hgt = def.sz * 1.12;
      if (def.water) add(g, box(0.96, 0.05, 0.96), waterMat, [0, -0.03, 0]);
    }
    if (upd) upd(def.night ? 1 : 0, 1.3, 0.016, { ph: 0, st: {}, fallH: 0, thumb: true });
    ts.add(g);
    const s = def.ground ? 0.8 : Math.max(hgt * 0.56 + 0.14, (def.size || 1) * 0.72);
    cam.left = -s; cam.right = s; cam.top = s; cam.bottom = -s;
    const cy = def.ground ? 0.1 : hgt * 0.44; cam.position.set(6, cy + 5.2, 6); cam.lookAt(0, cy, 0); cam.updateProjectionMatrix();
    renderer.render(ts, cam);
    const c = document.createElement('canvas'); c.width = c.height = 128; c.getContext('2d').drawImage(renderer.domElement, 0, 0);
    def.img = c.toDataURL(); ts.remove(g);
  }
}

/* ============ the loop ============ */
let last = 0, cssNight = -1;
function frame(now) {
  requestAnimationFrame(frame);
  const dt = Math.min(0.05, (now - last) / 1000 || 0.016); last = now; t += dt;
  if (!S) return;

  // day and night
  if (todGlide) { todGlide.k = Math.min(1, todGlide.k + dt / 2.4); S.tod = lerp(todGlide.from, todGlide.to, eOutCubic(todGlide.k)) % 1; if (todGlide.k >= 1) todGlide = null; }
  else S.tod = (S.tod + dt / DAYLEN) % 1;
  nightG = nightOf(S.tod);
  const az = S.tod * TAU + 0.5, dusk = 4 * nightG * (1 - nightG);
  sun.position.set(Math.cos(az) * 15, 17 - nightG * 4, Math.sin(az) * 15);
  sun.color.copy(DAYCOL).lerp(NIGHTCOL, nightG).lerp(DUSKCOL, dusk * 0.55); sun.intensity = lerp(1.0, 0.36, nightG); hemi.intensity = lerp(0.55, 0.3, nightG);
  if (Math.abs(nightG - cssNight) > 0.01) { cssNight = nightG; $('#night').style.opacity = nightG.toFixed(2); $('#stars').style.opacity = (0.3 + nightG * 0.7).toFixed(2); }

  if (Math.abs(yawTo - yaw) > 0.0005) { yaw += (yawTo - yaw) * Math.min(1, dt * 8); updateCamera(); if (mode === 'move') updateDrag(); }

  const zones = ents.filter(e => e.id === 'eclipseParasol');
  for (let i = ents.length - 1; i >= 0; i--) {
    const e = ents[i];
    const shaded = zones.some(p => p !== e && Math.abs(p.x - e.x) <= 1 && Math.abs(p.z - e.z) <= 1);
    e.night += ((shaded ? 1 : nightG) - e.night) * Math.min(1, dt * 4);
    if (e.fall != null) {
      e.fall += dt / 1.5; const k = Math.min(1, e.fall); e.fallH = (1 - k * k) * 12;
      if (k >= 1) { e.fall = null; e.fallH = 0; e.squash = 1; burst(ecx(e), 0.15, ecz(e), 8, C.cream, 1.1, 0.4); thud(); }
      place(e);
    }
    if (e.pop < 1) e.pop = Math.min(1, e.pop + dt / 0.5);
    if (e.squash > 0) e.squash = Math.max(0, e.squash - dt * 3);
    const p = e.pop < 1 ? Math.max(0.001, eOutBack(e.pop)) : 1, q = Math.sin(e.squash * TAU) * e.squash * 0.22;
    if (e.pulse > 0) e.pulse = Math.max(0, e.pulse - dt * 4);
    const pu = 1 + (e.pulse || 0) * 0.07;
    e.root.scale.set(p * (1 + q * 0.6), p * (1 - q) * pu, p * (1 + q * 0.6));
    if (e.k === 'item' && e.def.tick && !(drag && drag.e === e)) e.def.tick(e, dt);
    if (e.upd) e.upd(e.night, t, dt, e);
  }
  if (sel) selFrame.children[0].material.opacity = 0.6 + 0.3 * Math.sin(t * 3.5);
  for (let i = tilePops.length - 1; i >= 0; i--) {
    const tp = tilePops[i], g = tileGroups[ix(tp.x, tp.z)]; tp.k += dt / 0.5;
    if (!g || tp.k >= 1) { if (g) { g.scale.setScalar(1); g.position.y = 0; } tilePops.splice(i, 1); continue; }
    g.scale.setScalar(Math.max(0.01, eOutBack(tp.k))); g.position.y = (1 - tp.k) * 0.6;
  }

  spawnTimer -= dt;
  if (spawnTimer <= 0) { spawnTimer = rr(6, 13) * (has('lighthouse') ? 0.5 : 1); if (visitors.filter(v => !v.sp.rabbit).length < visitorCap()) spawnVisitor(false); }
  for (let i = visitors.length - 1; i >= 0; i--) updateVisitor(visitors[i], dt);
  updateScenes(dt); musicTick();

  for (let i = motes.length - 1; i >= 0; i--) {
    const m = motes[i], age = t - m.born;
    if (age > 75) { collectMote(m, false); continue; }
    if (m.drop > 0) m.drop = Math.max(0, m.drop - dt * 3.5);
    m.g.position.set(m.x, 0.26 + m.drop + Math.sin(t * 2 + m.born) * 0.04, m.z); m.g.rotation.y = t * 1.6 + m.born;
    m.g.scale.setScalar(m.size * (age < 0.4 ? eOutBack(age / 0.4) : 1));
  }
  for (let i = parts.length - 1; i >= 0; i--) {
    const p = parts[i]; p.life += dt;
    if (p.life >= p.max) { world.remove(p.m); parts.splice(i, 1); continue; }
    p.vel.y -= dt * 2.2; p.m.position.addScaledVector(p.vel, dt); p.vel.multiplyScalar(Math.pow(0.92, dt * 60)); p.m.scale.setScalar(1 - p.life / p.max);
  }
  for (let i = fx.length - 1; i >= 0; i--) {
    const f = fx[i]; f.life += dt; const k = f.life / f.max;
    if (k >= 1) { world.remove(f.m); fx.splice(i, 1); continue; }
    if (f.kind === 'pillar') { f.m.material.opacity = 0.4 * (1 - k) * (1 - k); f.m.scale.set(1 + k * 0.6, 1, 1 + k * 0.6); }
    else { f.m.scale.setScalar(1 + eOutCubic(k) * (f.big ? 7 : 4)); f.m.material.opacity = 0.7 * (1 - k); }
  }

  if (shownDust !== S.dust) { const d = S.dust - shownDust; shownDust += Math.abs(d) < 1 ? d : Math.sign(d) * Math.max(1, Math.round(Math.abs(d) * 0.18)); $('#dustN').textContent = shownDust; }
  hintTimer -= dt; tipClock += dt; if (tipClock > 9) { tipClock = 0; tipIx++; }
  if (hintTimer <= 0) { hintTimer = 0.4; refreshHint(); refreshHUD(); refreshSel(); refreshAim(); }
  saveTimer -= dt; if (saveTimer <= 0) { saveTimer = 6; save(); }
  renderer.render(scene, camera);
}

let hiddenAt = 0;
document.addEventListener('visibilitychange', () => {
  if (!S) return;
  if (document.hidden) { hiddenAt = Date.now(); save(); if (drone && droneOn) { droneOn = false; drone.g.gain.setTargetAtTime(0, ac.currentTime, 0.2); } }
  else if (hiddenAt) { grantAway((Date.now() - hiddenAt) / 1000, 0); hiddenAt = 0; refreshHUD(); }
});
addEventListener('pagehide', () => { if (S) save(); });

/* ============ boot ============ */
function start(data) {
  makeThumbs(); resize();
  const d = data && data.v === 2 ? data : loadSaved();
  if (d && d.muted) { muted = true; $('#bSound').setAttribute('aria-pressed', 'false'); }
  if (d && d.music === false) { musicOn = false; $('#bMusic').setAttribute('aria-pressed', 'false'); }
  startWorld(d);
  $('#dustN').textContent = S.dust;
  requestAnimationFrame(frame);
}
const hot = window.claude && window.claude.hot;
if (hot && hot.snapshot) hot.snapshot(() => serialize());
if (hot && hot.ready) hot.ready(start); else start((hot && hot.data) || {});
window.__pp = { get S() { return S; }, SCENES, live: () => liveScenes, nearS: () => nearScenes, affinity, startAim, aimTap, landCapsule, audio: () => ({ ac, master, mBus, mStep, mLoop }), rebuildGround, objGrid, removeEntity, reveal, openCapsule, placed, ents, visitors, motes, ground, ITEMS, DEF, screenOf, makeEntity, canPlace, launchCapsule, rollItem, spawnMote, select, selectTile, flipDay, cw, ix, tileGroups: () => tileGroups, get night() { return nightG; } };
})();
