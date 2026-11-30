/* ============ scenes: finds that come alive when they touch ============ */
const SCENE_REWARD = 30;
const SCENES = [
  { id: 'honeyRun', name: 'Honey run', hint: 'Bees want flowers on either side.', has: ['beehive', 'daisies', 'tulips'], amb: 'flutter', c: ['#ffd84a', '#fff3b0'] },
  { id: 'shadyNap', name: 'Shady nap', hint: 'A hammock wants a tree overhead and berries within reach.', has: ['hammock', 'roundTree', 'bush'], amb: 'fall', c: ['#7ac8a2', '#a9e6cf'] },
  { id: 'campfireStories', name: 'Campfire stories', hint: 'A fire, a seat, and somewhere to sleep afterwards.', has: ['campfire', 'logBench', 'tent'], night: 1, amb: 'rise', c: ['#ff9a3c', '#ffd27a'] },
  { id: 'trailhead', name: 'Trailhead', hint: 'Where a journey starts: a sign, a marker, and bags already packed.', has: ['signpost', 'cairn', 'luggage'], amb: 'breeze', c: ['#ffffff'] },
  { id: 'nightMarket', name: 'Night market', hint: 'Lanterns strung over a stall, and something sweet to sell.', has: ['paperLantern', 'crate', 'gumball'], night: 1, amb: 'rise', c: ['#f08f80', '#ffd27a', '#a9e6cf'] },
  { id: 'fairyRing', name: 'Fairy ring', hint: 'Three small things that glow, growing close together.', has: ['mushrooms', 'nightFern', 'duskLily'], night: 1, amb: 'orbit', c: ['#6ff0d2', '#ff9fd0'] },
  { id: 'owlsWatch', name: 'Owl’s watch', hint: 'An owl wants a pale tree to guard and a moon to watch.', has: ['owlPerch', 'birch', 'moonRock'], night: 1, amb: 'orbit', c: ['#bcd3ff', '#ffffff'] },
  { id: 'vigil', name: 'Vigil', hint: 'Candle, lantern and cairn, kept lit for someone far away.', has: ['candleStone', 'stoneLantern', 'cairn'], night: 1, amb: 'rise', c: ['#ffcf70'] },
  { id: 'duckPond', name: 'Duck pond', hint: 'A duck wants reeds for cover and pads to rest on.', has: ['duck', 'reeds', 'lilyPads'], amb: 'flutter', c: ['#7fb6ee', '#c9f1ff'] },
  { id: 'beachDay', name: 'Beach day', hint: 'Shade, a castle, and treasure left by the tide.', has: ['beachUmbrella', 'sandcastle', 'shells'], amb: 'bubbles', c: ['#c9f1ff'] },
  { id: 'messageBySea', name: 'Message by sea', hint: 'A boat to carry it, a box to post it, and driftwood to show where it washed up.', has: ['paperBoat', 'mailbox', 'driftwood'], amb: 'breeze', c: ['#ffffff'] },
  { id: 'stargazersHill', name: 'Stargazers’ hill', hint: 'Someone looking up, with a globe to check against and a rock that came down.', has: ['telescope', 'globe', 'craterRock'], night: 1, amb: 'orbit', c: ['#ffffff', '#ffe9a8'] },
  { id: 'launchPad', name: 'Launch pad', hint: 'A rocket needs two things listening for it.', has: ['toyRocket', 'antenna', 'satDish'], amb: 'rise', c: ['#ffffff', '#ff9d6b'] },
  { id: 'weatherStation', name: 'Weather station', hint: 'Three things that know which way the wind blows.', has: ['weatherVane', 'windsock', 'pennant'], amb: 'breeze', c: ['#ffffff'] },
  { id: 'bambooCourt', name: 'Bamboo court', hint: 'Bamboo, water that knocks, and a lamp of stone.', has: ['bamboo', 'shishi', 'stoneLantern'], amb: 'fall', c: ['#9ad48f', '#7fbd78'] },
  { id: 'autumnPath', name: 'Autumn path', hint: 'Red leaves over stepping stones and a bridge.', has: ['maple', 'steppingStones', 'zenBridge'], amb: 'fall', c: ['#f08a5d', '#f4a66b'] },
  { id: 'stillCorner', name: 'Still corner', hint: 'A small tree between a soft rock and a hard one.', has: ['bonsai', 'mossRock', 'boulder'], amb: 'rise', c: ['#a9e6cf'] },
  { id: 'birthday', name: 'Birthday', hint: 'Balloons, flags, and a present to stack.', has: ['balloons', 'bunting', 'blocks'], amb: 'fall', c: ['#f08f80', '#ffd27a', '#a9e6cf', '#c4b2ee'] },
  { id: 'windyDay', name: 'Windy day', hint: 'A kite, a pinwheel, and bubbles to chase.', has: ['kite', 'pinwheel', 'bubbleMachine'], amb: 'bubbles', c: ['#e3f6ff'] },
  { id: 'playroom', name: 'Playroom', hint: 'A horse that rocks, a box that pops, and blocks to knock over.', has: ['rockingHorse', 'jackBox', 'blocks'], amb: 'rise', c: ['#f590a6', '#ffd27a'] },
  { id: 'blossomViewing', name: 'Blossom viewing', hint: 'Sit under the blossom with paper lanterns lit.', has: ['blossom', 'logBench', 'paperLantern'], amb: 'fall', c: ['#ffd9e6', '#f5b3c8'] },
  { id: 'moonViewing', name: 'Moon viewing', hint: 'Tea, taken where the night flowers open under a star lamp.', has: ['teaTable', 'moonflower', 'starLamp'], night: 1, amb: 'orbit', c: ['#c9b6ff', '#ffe9a8'] },
  { id: 'wishingPlace', name: 'Wishing place', hint: 'A well of stars wants smaller lights around it.', has: ['starWell', 'starJar', 'candleStone'], night: 1, amb: 'rise', c: ['#ffd86a'] },
  { id: 'koiGarden', name: 'Koi garden', hint: 'Fish beside a bridge, and a stone lamp to see them by.', has: ['koi', 'zenBridge', 'stoneLantern'], amb: 'bubbles', c: ['#c9f1ff'] },
  { id: 'hillShrine', name: 'Hill shrine', hint: 'Through the red gate: stepping stones, then a candle.', has: ['torii', 'steppingStones', 'candleStone'], amb: 'rise', c: ['#ffcf70', '#f08f80'] },
  { id: 'midway', name: 'Midway', hint: 'A booth of prizes, with sweets on one side and bubbles on the other.', has: ['prizeBooth', 'gumball', 'bubbleMachine'], amb: 'fall', c: ['#f08f80', '#ffd27a', '#a9e6cf'] },
  { id: 'explorersCamp', name: 'Explorer’s camp', hint: 'Far from home: shelter, fire, bags, and a glass to see ahead.', has: ['tent', 'campfire', 'luggage', 'telescope'], night: 1, amb: 'orbit', c: ['#ffd27a', '#ffffff'] }
];
let liveScenes = [], nearScenes = [], sceneClock = 0, lastNearHint = -99;
const nearTold = {};

// small creatures and weather that gather over a living scene; returns its per-frame function
function makeAmbient(g, type, cols, rad) {
  const n = type === 'breeze' || type === 'flutter' ? 5 : 9, ms = [];
  for (let i = 0; i < n; i++) {
    const c = cols[i % cols.length]; let m;
    if (type === 'flutter') {
      m = new T.Group(); m.wings = [0, P].map(ry => { const hinge = grp(m); hinge.rotation.y = ry; const w = grp(hinge); add(w, cone(0.06, 0.11, 3), basicM(c), [0.055, 0, 0], [0, 0, -P / 2], [0.12, 1, 1]).castShadow = false; return w; });
      g.add(m);
    } else if (type === 'fall') m = add(g, cyl(0.035, 0.035, 0.006, 5), basicM(c));
    else if (type === 'bubbles') m = add(g, ico(0.05, 1), tM(c, 0.4));
    else if (type === 'breeze') m = add(g, box(0.34, 0.012, 0.012), basicM(c));
    else m = add(g, ico(type === 'orbit' ? 0.025 : 0.03), basicM(c));
    if (m.isMesh) m.castShadow = false;
    ms.push(m);
  }
  return (t, k) => ms.forEach((m, i) => {
    const a = i * 2.4; let s = k;
    if (type === 'flutter') {
      m.position.set(Math.sin(t * 0.7 * (1 + i * 0.13) + i * 2) * rad, 0.5 + Math.sin(t * 1.1 + i) * 0.2, Math.cos(t * 0.6 * (1 + i * 0.1) + i * 1.3) * rad);
      m.rotation.y = t * 0.6 + i; m.wings[0].rotation.z = Math.sin(t * 15 + i) * 0.9; m.wings[1].rotation.z = Math.sin(t * 15 + i) * 0.9;
    } else if (type === 'rise') {
      const q = (t * 0.28 + i / n) % 1, r = rad * 0.8 * (0.35 + (i % 3) / 3);
      m.position.set(Math.cos(a) * r + Math.sin(q * 5 + i) * 0.06, 0.15 + q * 1.3, Math.sin(a) * r); s = k * Math.sin(q * P);
    } else if (type === 'fall') {
      const q = (t * 0.22 + i / n) % 1;
      m.position.set(Math.cos(a) * rad * 0.9 + Math.sin(q * 6 + i) * 0.12, 1.5 - q * 1.45, Math.sin(a * 1.7) * rad * 0.9 + Math.cos(q * 5 + i) * 0.12); m.rotation.set(q * 9 + i, 0, q * 7); s = k * Math.min(1, (1 - q) * 5) * Math.min(1, q * 8);
    } else if (type === 'orbit') {
      const b = t * 0.5 * (i % 2 ? 1 : -1) + i / n * TAU, r = rad * (0.6 + 0.4 * Math.sin(t * 0.3 + i));
      m.position.set(Math.cos(b) * r, 0.35 + 0.3 * Math.sin(t * 0.8 + i * 1.7) + (i % 3) * 0.15, Math.sin(b) * r); s = k * (0.6 + 0.4 * Math.sin(t * 4 + i * 2));
    } else if (type === 'bubbles') {
      const q = (t * 0.2 + i / n) % 1;
      m.position.set(Math.cos(a) * rad * 0.6 + Math.sin(q * 4 + i) * 0.1, 0.2 + q * 1.3, Math.sin(a) * rad * 0.6); s = k * (0.4 + q) * (q > 0.9 ? (1 - q) * 10 : 1);
    } else {
      const q = (t * 0.35 + i / n) % 1;
      m.position.set(lerp(-rad - 0.6, rad + 0.6, q), 0.3 + i * 0.14, (i % 3 - 1) * 0.35); s = k * Math.sin(q * P);
    }
    m.scale.setScalar(Math.max(0.001, s));
  });
}
function buildSceneFx(inst) {
  const g = new T.Group(), n = inst.ents.length; let sx = 0, sz = 0;
  inst.ents.forEach(e => { sx += ecx(e); sz += ecz(e); }); sx /= n; sz /= n; g.position.set(sx, 0, sz);
  inst.padMat = new T.MeshBasicMaterial({ map: glowTex, color: col(inst.sc.c[0]), blending: T.AdditiveBlending, transparent: true, depthWrite: false, opacity: 0 });
  let rad = 0.5;
  inst.ents.forEach(e => { const m = new T.Mesh(poolGeo, inst.padMat); m.rotation.x = -P / 2; m.position.set(ecx(e) - sx, 0.035, ecz(e) - sz); m.scale.setScalar(0.9 * e.size); g.add(m); rad = Math.max(rad, Math.hypot(ecx(e) - sx, ecz(e) - sz) + 0.35); });
  inst.amb = makeAmbient(g, inst.sc.amb, inst.sc.c, rad); inst.g = g; inst.k = 0; inst.x = sx; inst.z = sz; world.add(g);
}
const touching = (a, b) => a.x <= b.x + b.size && b.x <= a.x + a.size && a.z <= b.z + b.size && b.z <= a.z + a.size;
function growScene(start, need, byId) {
  const set = [start]; need = need.slice(); let moved = true;
  while (need.length && moved) {
    moved = false;
    for (let i = 0; i < need.length; i++) { const c = (byId[need[i]] || []).find(e => !set.includes(e) && set.some(s => touching(s, e))); if (c) { set.push(c); need.splice(i, 1); moved = true; break; } }
  }
  return { set, missing: need };
}
const listNames = es => { const n = es.map(e => 'the ' + e.def.name.toLowerCase()); return n.length > 1 ? n.slice(0, -1).join(', ') + ' and ' + n[n.length - 1] : n[0]; };
function detectScenes() {
  const byId = {};
  ents.forEach(e => { e.scene = null; e.near = null; if (e.k === 'item' && !(drag && drag.e === e) && e.pop >= 1) (byId[e.id] || (byId[e.id] = [])).push(e); });
  const next = [], near = [];
  for (const sc of SCENES) {
    let found = null, almost = null;
    for (const a of byId[sc.has[0]] || []) { const r = growScene(a, sc.has.slice(1), byId); if (!r.missing.length) { found = r.set; break; } }
    if (!found) for (let k = 0; k < sc.has.length && !almost; k++) for (const a of byId[sc.has[k]] || []) { const r = growScene(a, sc.has.filter((_, j) => j !== k), byId); if (r.missing.length === 1) { almost = r; break; } }
    if (found) {
      const key = found.map(e => e.x + ',' + e.z).sort().join('|');
      let inst = liveScenes.find(i => i.sc === sc && i.key === key);
      if (!inst) { inst = { sc, key, ents: found }; buildSceneFx(inst); }
      inst.ents = found; inst.awake = !sc.night || found.every(e => e.night > 0.5);
      found.forEach(e => { if (!e.scene || (inst.awake && !e.scene.awake)) e.scene = inst; }); next.push(inst);
      if (!S.scenes.includes(sc.id)) discoverScene(inst);
    } else if (almost) { const n = { sc, ents: almost.set, missing: almost.missing[0] }; near.push(n); almost.set.forEach(e => { if (!e.near) e.near = n; }); }
  }
  liveScenes.forEach(i => { if (!next.includes(i)) world.remove(i.g); });
  liveScenes = next; nearScenes = near;
  if (!drag && t - lastNearHint > 25) {
    const n = near.find(x => !nearTold[x.sc.id]);
    if (n) { nearTold[n.sc.id] = 1; lastNearHint = t; const known = S.scenes.includes(n.sc.id);
      toast(`<span class="label">${known ? n.sc.name : 'Nearly a scene'}</span><em>${known ? 'Missing only the ' + DEF[n.missing].name.toLowerCase() : listNames(n.ents).replace(/^t/, 'T') + ' are waiting for one more thing'}</em>`, '', 4600); }
  }
}
function discoverScene(inst) {
  const sc = inst.sc; S.scenes.push(sc.id); S.dust += SCENE_REWARD;
  showCard('scene', `Scene discovered · ${SCENE_REWARD} stardust`, sc.name, sc.hint, sc.night ? 'It comes alive after dark. Travelers pay double for everything in a living scene.' : 'Travelers pay double for everything in a living scene.');
  fanfare(3); burst(inst.x, 0.4, inst.z, 16, inst.sc.c[0], 1.8, 1); pillarFx(inst.x, inst.z, inst.sc.c[0]); refreshHUD(); save();
}
function updateScenes(dt) {
  sceneClock -= dt; if (sceneClock <= 0) { sceneClock = 0.4; detectScenes(); }
  for (const i of liveScenes) { i.k += ((i.awake ? 1 : 0) - i.k) * Math.min(1, dt * 3); i.padMat.opacity = 0.1 + i.k * (0.3 + 0.08 * Math.sin(t * 2)); i.amb(t, i.k); }
}
function sceneLine(e) {
  if (e.scene) return e.scene.awake ? `Part of the scene ${e.scene.sc.name}. Travelers pay double here.` : `Part of the scene ${e.scene.sc.name}, which wakes after dark.`;
  if (e.near) return S.scenes.includes(e.near.sc.id) ? `${e.near.sc.name} is missing only the ${DEF[e.near.missing].name.toLowerCase()}.` : 'This is one thing short of a scene.';
  return '';
}

/* ============ aimed capsules: the ground shapes the drop ============ */
let aimOn = false, aimAt = null, aimHover = null, aimNoteUntil = 0;
const reticle = new T.Group(); reticle.visible = false; world.add(reticle);
const reticleMat = new T.MeshBasicMaterial({ color: col('#ffd98a'), transparent: true, opacity: 0.95, depthWrite: false });
[[0, 0.5, 1, 0.06], [0, -0.5, 1, 0.06], [0.5, 0, 0.06, 1], [-0.5, 0, 0.06, 1]].forEach(([x, z, w, d]) => { const b = new T.Mesh(box(1, 1, 1), reticleMat); b.position.set(x * 0.94, 0, z * 0.94); b.scale.set(w, 0.03, d); reticle.add(b); });
const reticleBeam = new T.Mesh(G('rbeam', () => new T.CylinderGeometry(0.05, 0.3, 7, 10, 1, true)), addM('#ffd98a', 0.16)); reticleBeam.position.y = 3.5; reticle.add(reticleBeam);
const aimValid = (x, z) => inB(x, z) && !!ground[ix(x, z)] && !objGrid[ix(x, z)];
function affinity(x, z) {
  const w = {}; SETS.forEach(s => { w[s.id] = 1; });
  const g = ground[ix(x, z)]; if (g) w[DEF[g].set] += 6;
  for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) {
    if ((!a && !b) || !inB(x + a, z + b)) continue;
    const tl = ground[ix(x + a, z + b)], o = objGrid[ix(x + a, z + b)];
    if (tl) w[DEF[tl].set] += 0.5; if (o && o.k === 'item') w[o.def.set] += 1.5;
  }
  if (nightG > 0.5) w.night += 2.5;
  if (S.favor && has('wayfinder')) w[S.favor] *= 2;
  return w;
}
function refreshAim() {
  if (!aimOn) return;
  const c = aimAt || aimHover; reticle.visible = !!c; $('#bLand').disabled = !aimAt; $('#landN').textContent = capsuleCost();
  if (!c) { $('#aimLabel').textContent = t < aimNoteUntil ? 'That spot is taken. Pick a free tile.' : 'Pick a free tile for it to land on'; $('#aimOdds').innerHTML = '<span class="aim-note">The tile, its neighbours and the hour all shape what is inside.</span>'; return; }
  const w = affinity(c.x, c.z), tot = SETS.reduce((a, s) => a + w[s.id], 0), top = SETS.map(s => ({ s, p: w[s.id] / tot })).sort((a, b) => b.p - a.p);
  reticle.position.set(cw(c.x), 0.035, cw(c.z)); reticleMat.color.copy(col(top[0].s.c)); reticleBeam.material.color.copy(col(top[0].s.c));
  $('#aimLabel').textContent = aimAt ? 'Most likely here' : 'Most likely on this tile';
  $('#aimOdds').innerHTML = top.slice(0, 3).map(o => `<span class="chip"><i style="background:${o.s.c}"></i>${o.s.name} ${Math.round(o.p * 100)}%</span>`).join('') + `<span class="chip dim">others ${Math.round(top.slice(3).reduce((a, o) => a + o.p, 0) * 100)}%</span>`;
}
function startAim() {
  ensureAudio();
  const cost = capsuleCost(), btn = $('#bCall');
  const nudge = msg => { btn.classList.remove('nudge'); void btn.offsetWidth; btn.classList.add('nudge'); toast(`<em>${msg}</em>`, '', 2600); };
  if (S.dust < cost) return nudge(`${cost - S.dust} more stardust to go`);
  if (ents.filter(e => e.k === 'capsule').length >= 8) return nudge('Open the capsules you have first');
  if (!ground.some((g, i) => g && !objGrid[i])) return nudge('There is no free tile for it to land on');
  aimOn = true; aimAt = aimHover = null; select(null); closePanel(); $('#aimbar').hidden = false; $('#bCall').classList.add('aiming'); refreshAim(); soft();
}
function stopAim() { aimOn = false; aimAt = aimHover = null; reticle.visible = false; $('#aimbar').hidden = true; $('#bCall').classList.remove('aiming'); }
function landCapsule() {
  if (!aimAt) return; const cost = capsuleCost(), c = aimAt;
  if (S.dust < cost || !aimValid(c.x, c.z)) { stopAim(); return; }
  S.dust -= cost; S.drops++; stopAim(); launchCapsule(c);
}
function aimTap(c) {
  if (!c || !aimValid(c.x, c.z)) { if (!aimAt) { aimNoteUntil = t + 2.5; refreshAim(); } return; }
  if (aimAt && aimAt.x === c.x && aimAt.z === c.z) return landCapsule();
  aimAt = c; soft(); refreshAim();
}
$('#bCall').onclick = () => (aimOn ? stopAim() : startAim());
$('#bLand').onclick = landCapsule;
$('#bAimCancel').onclick = stopAim;

/* ============ the island plays itself ============ */
const DAY_SCALE = [261.63, 293.66, 329.63, 392, 440, 523.25, 587.33, 659.25, 783.99, 880];
const NIGHT_SCALE = [220, 261.63, 293.66, 329.63, 392, 440, 523.25, 587.33, 659.25, 783.99];
let musicOn = true, mBus = null, mFair = null, drone = null, droneOn = false, mNext = 0, mStep = 0, mLoop = 0, mSpan = null;
const mVis = [], pulses = [];
const playhead = new T.Mesh(box(1, 1, 1), addM('#ffe9a8', 0.13)); playhead.visible = false; world.add(playhead);
function osc(type, f, when, dur, vol, dest, from) {
  const o = ac.createOscillator(), g = ac.createGain(); o.type = type;
  if (from) { o.frequency.setValueAtTime(from, when); o.frequency.exponentialRampToValueAtTime(f, when + 0.07); } else o.frequency.setValueAtTime(f, when);
  g.gain.setValueAtTime(0.0001, when); g.gain.exponentialRampToValueAtTime(vol, when + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, when + dur);
  o.connect(g); g.connect(dest); o.start(when); o.stop(when + dur + 0.05);
}
const VOICE = {
  meadow: (f, w, v) => { osc('sine', f, w, 0.55, v, mBus); osc('sine', f * 4, w, 0.12, v * 0.22, mBus); },
  camp: (f, w, v) => osc('triangle', f / 2, w, 0.7, v * 0.9, mBus),
  night: (f, w, v) => { osc('sine', f, w, 1.7, v * 0.7, mBus); osc('sine', f * 2.76, w, 0.9, v * 0.16, mBus); },
  shore: (f, w, v) => osc('sine', f, w, 0.45, v, mBus, f * 1.5),
  wayfarer: (f, w, v) => osc('triangle', f, w, 0.2, v, mBus),
  stone: (f, w, v) => { osc('sine', f / 2, w, 2.0, v * 0.8, mBus); osc('sine', f / 2 + 1.5, w, 2.0, v * 0.45, mBus); },
  stargazer: (f, w, v) => osc('sine', f * 2, w, 1.3, v * 0.42, mBus),
  fair: (f, w, v) => osc('square', f * 2, w, 0.22, v * 0.2, mFair)
};
function ensureMusic() {
  if (mBus || !ac) return;
  const out = ac.createGain(); out.gain.value = 1.25; out.connect(master);
  mBus = ac.createGain(); mBus.gain.value = 0.9; mBus.connect(out);
  const dl = ac.createDelay(1), fb = ac.createGain(), wet = ac.createGain(); dl.delayTime.value = 0.54; fb.gain.value = 0.3; wet.gain.value = 0.22;
  mBus.connect(dl); dl.connect(fb); fb.connect(dl); dl.connect(wet); wet.connect(out);
  const len = Math.floor(ac.sampleRate * 2.6), buf = ac.createBuffer(2, len, ac.sampleRate);
  for (let c = 0; c < 2; c++) { const d = buf.getChannelData(c); for (let i = 0; i < len; i++) d[i] = (rand() * 2 - 1) * Math.pow(1 - i / len, 2.6); }
  const cv = ac.createConvolver(), rv = ac.createGain(); cv.buffer = buf; rv.gain.value = 0.45; mBus.connect(cv); cv.connect(rv); rv.connect(out);
  mFair = ac.createBiquadFilter(); mFair.type = 'lowpass'; mFair.frequency.value = 1900; mFair.connect(mBus);
  const dg = ac.createGain(), lp = ac.createBiquadFilter(), o1 = ac.createOscillator(), o2 = ac.createOscillator();
  dg.gain.value = 0; lp.type = 'lowpass'; lp.frequency.value = 500; o1.frequency.value = 130.81; o2.frequency.value = 196;
  o1.connect(dg); o2.connect(dg); dg.connect(lp); lp.connect(mBus); o1.start(); o2.start(); drone = { g: dg, o1, o2 };
}
function musicStep(w) {
  if (!mSpan || mStep >= mSpan.len) {
    let x0 = N, x1 = -1, z0 = N, z1 = -1;
    for (let x = 0; x < N; x++) for (let z = 0; z < N; z++) if (ground[ix(x, z)]) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); z0 = Math.min(z0, z); z1 = Math.max(z1, z); }
    mSpan = { x0, z0, z1, len: Math.max(8, x1 - x0 + 1) }; mStep = 0; mLoop++;
    const nt = nightG > 0.5; drone.o1.frequency.setTargetAtTime(nt ? 110 : 130.81, w, 0.8); drone.o2.frequency.setTargetAtTime(nt ? 164.81 : 196, w, 0.8);
  }
  const x = mSpan.x0 + mStep, d = lerp(0.36, 0.46, nightG), scale = nightG > 0.5 ? NIGHT_SCALE : DAY_SCALE;
  mVis.push({ x, w, d, z0: mSpan.z0, z1: mSpan.z1 });
  let colm = ents.filter(e => e.k === 'item' && e.x === x && e.pop >= 1 && !(drag && drag.e === e)).sort((a, b) => a.z - b.z);
  if (colm.length > 4) { const off = mLoop % colm.length, stride = Math.ceil(colm.length / 4), pickd = []; for (let i = 0; i < 4; i++) { const e = colm[(off + i * stride) % colm.length]; if (!pickd.includes(e)) pickd.push(e); } colm = pickd; }
  colm.forEach((e, i) => {
    if (e.def.rar === 1 && (e.x * 7 + e.z * 13 + mLoop) % 4 === 0) return;      // commons rest one pass in four
    const L = scale.length, ni = (((e.z - mSpan.z0) % L) + L) % L, f = scale[ni], v = [0, 0.05, 0.06, 0.075, 0.09][e.def.rar], ww = w + i * 0.03;
    VOICE[e.def.set](f, ww, v); if (e.def.rar === 4) VOICE[e.def.set](scale[(ni + 2) % scale.length], ww + d / 2, v * 0.7);
    if (e.scene && e.scene.awake && e.scene.ents[0] === e) [0, 2, 4, 5].forEach((k, j) => osc('sine', scale[(ni + k) % scale.length] * (ni + k >= scale.length ? 2 : 1), ww + j * d / 4, 1.6, 0.03, mBus));
    pulses.push({ e, w: ww });
  });
  mStep++;
}
function musicTick() {
  const on = !!ac && !muted && musicOn && ac.state === 'running' && !document.hidden;
  if (!on) { playhead.visible = false; if (drone && droneOn) { droneOn = false; drone.g.gain.setTargetAtTime(0, ac.currentTime, 0.25); } mNext = 0; mVis.length = 0; pulses.length = 0; return; }
  ensureMusic(); const now = ac.currentTime;
  if (!droneOn) { droneOn = true; drone.g.gain.setTargetAtTime(0.045, now, 1.5); }
  if (mNext < now - 0.3) mNext = now + 0.08;
  while (mNext < now + 0.18) { musicStep(mNext); mNext += lerp(0.36, 0.46, nightG); }
  while (pulses.length && pulses[0].w <= now) pulses.shift().e.pulse = 1;
  while (mVis.length > 1 && mVis[1].w <= now) mVis.shift();
  const v = mVis[0];
  if (v && v.w <= now) { playhead.visible = true; playhead.position.set(cw(v.x) - 0.5 + clamp((now - v.w) / v.d, 0, 1), 0.04, (cw(v.z0) + cw(v.z1)) / 2); playhead.scale.set(0.045, 0.02, v.z1 - v.z0 + 1); }
}
$('#bMusic').onclick = () => { musicOn = !musicOn; $('#bMusic').setAttribute('aria-pressed', String(musicOn)); if (musicOn) { ensureAudio(); soft(); } save(); };
