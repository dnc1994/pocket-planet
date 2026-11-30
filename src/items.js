/* ============ the catalogue: 8 sets of 13 ============ */
const RAR = { 1: { name: 'Common', w: 70, sell: 3, val: 1 }, 2: { name: 'Uncommon', w: 22, sell: 7, val: 2 }, 3: { name: 'Rare', w: 6.5, sell: 25, val: 4 }, 4: { name: 'Legendary', w: 1.5, sell: 80, val: 8 } };
const SETS = [
  { id: 'meadow', name: 'Meadow', note: 'Things that grow', c: '#8fd6a8' },
  { id: 'camp', name: 'Camp', note: 'Somewhere to sit a while', c: '#f4a97f' },
  { id: 'night', name: 'Night garden', note: 'Asleep by day, awake in the dark', c: '#b9a2f2' },
  { id: 'shore', name: 'Shore', note: 'Water and what floats on it', c: '#6cc4d6' },
  { id: 'wayfarer', name: 'Wayfarer', note: 'For finding the way', c: '#e9e1f7' },
  { id: 'stone', name: 'Stone garden', note: 'Raked, stacked and still', c: '#e6d2a4' },
  { id: 'stargazer', name: 'Stargazer', note: 'Fallen from the sky, or pointed at it', c: '#7f8ff0' },
  { id: 'fair', name: 'Fairground', note: 'Bright, loud and a little silly', c: '#f590a6' }
];
const SET_REWARD = 80;
let nightG = 0;   // how far into night the whole island is, 0 to 1

const ITEMS = [
/* ---------- Meadow ---------- */
{ id: 'grass', name: 'Grass tile', set: 'meadow', rar: 1, ground: 1, top: '#a9dfb6', top2: '#9fd8ad',
  deco(g, rnd) { for (let i = 0; i < 3; i++) if (rnd() < 0.7) add(g, cone(0.035, 0.1, 4), M('#86c79a'), [rnd() * 0.7 - 0.35, 0.05, rnd() * 0.7 - 0.35]).castShadow = false; } },
{ id: 'clover', name: 'Clover tile', set: 'meadow', rar: 1, ground: 1, top: '#8fd0a0', top2: '#87c998',
  deco(g, rnd) { for (let i = 0; i < 6; i++) add(g, ico(0.05), M(i % 2 ? '#ffffff' : '#74ba8a'), [rnd() * 0.76 - 0.38, 0.01, rnd() * 0.76 - 0.38], null, [1, 0.3, 1]).castShadow = false; } },
{ id: 'roundTree', name: 'Round tree', set: 'meadow', rar: 1, sz: 1.1, build(g) {
    add(g, cyl(0.07, 0.1, 0.5), M(C.trunk), [0, 0.25, 0]);
    add(g, ico(0.36, 1), M(C.leaf), [0, 0.74, 0]); add(g, ico(0.24, 1), M(C.leaf2), [0.22, 0.58, 0.1]); add(g, ico(0.22, 1), M(C.leaf2), [-0.2, 0.6, -0.08]);
} },
{ id: 'bush', name: 'Berry bush', set: 'meadow', rar: 1, sz: 0.5, build(g) {
    add(g, ico(0.26, 1), M(C.leaf2), [0, 0.18, 0], null, [1.2, 0.8, 1.1]); add(g, ico(0.17, 1), M(C.leaf), [0.22, 0.13, 0.1]);
    [[0.1, 0.36, 0.12], [-0.16, 0.3, 0.14], [0.02, 0.28, 0.27], [-0.05, 0.38, -0.08], [0.29, 0.24, 0.16], [0.2, 0.3, -0.12], [-0.25, 0.24, -0.06]].forEach(p => add(g, ico(0.04), M('#e8697c'), p));
} },
{ id: 'daisies', name: 'Daisy patch', set: 'meadow', rar: 1, sz: 0.35, build(g) { flowers(g, PATCH, ['#ffffff'], C.yellow); } },
{ id: 'tulips', name: 'Tulip patch', set: 'meadow', rar: 1, sz: 0.4, build(g) { flowers(g, PATCH.slice(0, 5), ['#ef6f7f', '#f7a1b0', '#ffd27a'], null, true); } },
{ id: 'hedge', name: 'Hedge', set: 'meadow', rar: 1, sz: 0.6, build(g) {
    add(g, box(0.92, 0.42, 0.4), M(C.leaf), [0, 0.21, 0]);
    [-0.33, -0.11, 0.11, 0.33].forEach((x, i) => add(g, ico(0.15, 1), M(i % 2 ? C.leaf2 : C.leaf), [x, 0.43, 0], null, [1, 0.7, 1.2]));
} },
{ id: 'birch', name: 'Birch', set: 'meadow', rar: 2, sz: 1.25, build(g) {
    add(g, cyl(0.05, 0.065, 0.78), M('#f3efe6'), [0, 0.39, 0]);
    [0.2, 0.42, 0.6].forEach(y => add(g, cyl(0.062, 0.064, 0.022), M(C.ink), [0, y, 0]));
    add(g, ico(0.27, 1), M('#d5e389'), [0, 0.98, 0], null, [1, 1.15, 1]); add(g, ico(0.2, 1), M('#c2da78'), [0.17, 0.8, 0.08]); add(g, ico(0.18, 1), M('#c2da78'), [-0.15, 0.84, -0.06]);
} },
{ id: 'sunflowers', name: 'Sunflower patch', set: 'meadow', rar: 2, sz: 0.85, build(g) {
    const heads = [];
    [[0, 0, 0.62], [0.2, 0.08, 0.48], [-0.17, -0.06, 0.52]].forEach(([x, z, h], i) => {
      add(g, cyl(0.016, 0.022, h, 5), M(C.green), [x, h / 2, z]);
      add(g, ico(0.05), M(C.green), [x + 0.05, h * 0.45, z], null, [1.4, 0.4, 0.8]);
      const hd = grp(g, x, h, z); hd.rotation.y = i * 0.5 - 0.5; const tilt = grp(hd); heads.push(tilt);
      add(tilt, cyl(0.11, 0.11, 0.025, 9), M(C.yellow), [0, 0, 0.02], [P / 2, 0, 0]);
      add(tilt, cyl(0.05, 0.05, 0.04, 7), M('#8a5a44'), [0, 0, 0.03], [P / 2, 0, 0]);
    });
    return night => heads.forEach(h => { h.rotation.x = -0.55 + night * 1.3; });
} },
{ id: 'beehive', name: 'Beehive', set: 'meadow', rar: 2, sz: 0.65, build(g) {
    add(g, cyl(0.17, 0.2, 0.22, 8), M(C.wood), [0, 0.11, 0]);
    add(g, cyl(0.15, 0.17, 0.1, 8), M('#f2c55c'), [0, 0.27, 0]); add(g, cyl(0.13, 0.15, 0.09, 8), M('#eab94a'), [0, 0.365, 0]); add(g, cyl(0.09, 0.13, 0.08, 8), M('#f2c55c'), [0, 0.45, 0]); add(g, ico(0.07), M('#eab94a'), [0, 0.5, 0]);
    add(g, ico(0.035), M(C.ink), [0, 0.3, 0.16]);
    const bees = []; for (let i = 0; i < 4; i++) bees.push(add(g, ico(0.022), M('#ffd84a'), [0, 0.4, 0]));
    return (night, t, dt, e) => bees.forEach((b, i) => { const a = t * (1.6 + i * 0.3) + i * 1.7 + e.ph, r = 0.22 + 0.08 * Math.sin(t * 0.9 + i); b.position.set(Math.cos(a) * r, 0.4 + 0.12 * Math.sin(t * 2.1 + i * 2), Math.sin(a) * r); b.scale.setScalar(1.001 - night); });
} },
{ id: 'blossom', name: 'Blossom tree', set: 'meadow', rar: 3, sz: 1.25,
  power: 'Travelers who stop here leave two stardust instead of one.', build(g) {
    add(g, cyl(0.07, 0.11, 0.46), M('#7d5c68'), [0, 0.23, 0]); add(g, cyl(0.04, 0.06, 0.36), M('#7d5c68'), [0.13, 0.55, 0], [0, 0, -0.6]);
    const can = grp(g);
    add(can, ico(0.38, 1), M(C.pink), [0, 0.82, 0]); add(can, ico(0.26, 1), M(C.pink2), [0.32, 0.72, 0.05]); add(can, ico(0.24, 1), M(C.pink2), [-0.24, 0.68, 0.1]); add(can, ico(0.2, 1), M(C.pink), [0.05, 1.0, -0.12]);
    [[0.36, 0.2], [-0.3, 0.3], [0.1, -0.4], [-0.42, -0.1], [0.44, -0.2], [0.02, 0.44]].forEach(([x, z]) => add(g, cyl(0.035, 0.035, 0.008, 5), M(C.pink2), [x, 0.01, z]));
    const petals = []; for (let i = 0; i < 10; i++) petals.push(add(g, cyl(0.03, 0.03, 0.006, 5), basicM('#ffd9e6'), [0, 0, 0]));
    const s = glow(g, '#ffc4dc', 2, 0, 0.8, 0);
    return (night, t, dt, e) => {
      can.rotation.z = Math.sin(t * 0.8 + e.ph) * 0.025;
      petals.forEach((p, i) => { const k = (t * 0.16 + i * 0.137) % 1, a = i * 2.4; p.position.set(Math.cos(a) * 0.32 + Math.sin(k * 7 + i) * 0.1, 0.95 - k * 0.93, Math.sin(a) * 0.32 + Math.cos(k * 5 + i) * 0.1); p.rotation.set(k * 9 + i, 0, k * 7); p.scale.setScalar(Math.min(1, (1 - k) * 6)); });
      s.material.opacity = 0.18 + 0.06 * Math.sin(t * 1.2);
    };
} },
{ id: 'greatOak', name: 'Great oak', set: 'meadow', rar: 3, sz: 1.55,
  power: 'Room for one more traveler at a time.', build(g) {
    add(g, cyl(0.12, 0.19, 0.64, 7), M(C.trunk), [0, 0.32, 0]);
    [0, 2.1, 4.2].forEach(a => add(g, cone(0.08, 0.3, 4), M(C.trunk), [Math.cos(a) * 0.19, 0.07, Math.sin(a) * 0.19], [Math.sin(a) * 1.1, 0, -Math.cos(a) * 1.1]));
    add(g, cyl(0.03, 0.045, 0.42, 5), M(C.trunk), [0.2, 0.7, 0.06], [0, 0, -1.2]);
    const can = grp(g);
    [[0, 1.1, 0, 0.44, '#4fa582'], [0.34, 0.92, 0.1, 0.3, '#62b690'], [-0.32, 0.94, -0.06, 0.3, '#62b690'], [0.05, 0.9, -0.32, 0.28, '#4fa582'], [-0.05, 0.88, 0.33, 0.27, '#73c39c']].forEach(([x, y, z, r, c]) => add(can, ico(r, 1), M(c), [x, y, z]));
    const sw = grp(g, 0.34, 0.74, 0.06);
    add(sw, cyl(0.006, 0.006, 0.42, 4), M(C.cream), [0, -0.21, 0.07]); add(sw, cyl(0.006, 0.006, 0.42, 4), M(C.cream), [0, -0.21, -0.07]); add(sw, box(0.08, 0.02, 0.2), M(C.coral), [0, -0.42, 0]);
    return (night, t, dt, e) => { sw.rotation.z = Math.sin(t * 1.6 + e.ph) * 0.3; can.rotation.z = Math.sin(t * 0.6 + e.ph) * 0.02; can.rotation.x = Math.cos(t * 0.5 + e.ph) * 0.015; };
} },
{ id: 'seedmother', name: 'Seedmother', set: 'meadow', rar: 4, sz: 1.6,
  power: 'Plants a free Meadow flower on a nearby tile every minute and a half.',
  actLabel: e => (e.st.act > 0 ? 'Resting' : 'Scatter seeds'), actReady: e => !(e.st.act > 0),
  act(e) { if (plantSeed(e, true)) e.st.act = 45; },
  tick(e, dt) { if (e.st.act > 0) e.st.act -= dt; e.st.cd = (e.st.cd == null ? 40 : e.st.cd) - dt; if (e.st.cd <= 0) { e.st.cd = 90; plantSeed(e, false); } },
  build(g) {
    const bark = M('#ece4f6');
    add(g, cyl(0.09, 0.16, 0.55, 7), bark, [0, 0.275, 0]);
    [0.4, 2.5, 4.6].forEach(a => add(g, cone(0.07, 0.3, 4), bark, [Math.cos(a) * 0.16, 0.06, Math.sin(a) * 0.16], [Math.sin(a) * 1.1, 0, -Math.cos(a) * 1.1]));
    add(g, cyl(0.05, 0.08, 0.36, 5), bark, [0.13, 0.63, 0], [0, 0, -0.55]); add(g, cyl(0.05, 0.08, 0.36, 5), bark, [-0.13, 0.63, 0.04], [0, 0, 0.6]);
    const lm = glowM('#bff0dc', '#74f0cf'), can = grp(g);
    [[0, 1.08, 0, 0.4], [0.33, 0.92, 0.08, 0.27], [-0.31, 0.94, -0.05, 0.27], [0.02, 0.9, 0.3, 0.24], [0, 0.92, -0.3, 0.24]].forEach(([x, y, z, r]) => add(can, ico(r, 1), lm, [x, y, z]));
    const seeds = []; for (let i = 0; i < 8; i++) { const m = add(g, ico(0.03), basicM('#fff3b0'), [0, 1, 0]); m.castShadow = false; seeds.push(m); }
    const s = glow(g, '#8ff5d6', 2.8, 0, 1, 0), p = pool(g, '#8ff5d6', 1.4);
    return (night, t, dt, e) => {
      lm.emissiveIntensity = 0.32 + night * 0.55 + 0.08 * Math.sin(t * 1.3); s.material.opacity = 0.28 + night * 0.4; p.material.opacity = 0.1 + night * 0.3; can.rotation.y = Math.sin(t * 0.4) * 0.06;
      seeds.forEach((m, i) => { const a = t * (0.25 + i * 0.04) + i * 0.9, r = 0.5 + 0.12 * Math.sin(t * 0.6 + i); m.position.set(Math.cos(a) * r, 0.7 + 0.3 * Math.sin(t * 0.5 + i * 1.7) + (i % 2) * 0.32, Math.sin(a) * r); });
    };
} },

/* ---------- Camp ---------- */
{ id: 'dirt', name: 'Dirt path tile', set: 'camp', rar: 1, ground: 1, top: '#e3c9a2', top2: '#dcc198',
  deco(g, rnd) { for (let i = 0; i < 2; i++) add(g, ico(0.04), M('#c9ad86'), [rnd() * 0.7 - 0.35, 0.008, rnd() * 0.7 - 0.35], null, [1, 0.4, 1]).castShadow = false; } },
{ id: 'logBench', name: 'Log bench', set: 'camp', rar: 1, sz: 0.5, build(g) {
    add(g, cyl(0.11, 0.11, 0.72, 7), M(C.wood), [0, 0.2, 0], [0, 0, P / 2]); add(g, cyl(0.075, 0.075, 0.725, 7), M(C.wood2), [0, 0.2, 0], [0, 0, P / 2]);
    add(g, box(0.08, 0.14, 0.22), M(C.trunk), [0.22, 0.07, 0]); add(g, box(0.08, 0.14, 0.22), M(C.trunk), [-0.22, 0.07, 0]);
} },
{ id: 'tent', name: 'Tent', set: 'camp', rar: 1, sz: 0.65, build(g) {
    add(g, cone(0.42, 0.5, 4), M(C.peach), [0, 0.25, 0], [0, P / 4, 0], [1, 1, 1.2]);
    add(g, cone(0.13, 0.3, 4), M(C.dark), [0, 0.15, 0.262], [-0.62, 0, 0], [1, 1, 0.1]); add(g, ico(0.03), M(C.cream), [0, 0.52, 0]);
} },
{ id: 'stump', name: 'Stump stool', set: 'camp', rar: 1, sz: 0.3, build(g) {
    add(g, cyl(0.17, 0.2, 0.22, 8), M(C.wood), [0, 0.11, 0]); add(g, cyl(0.15, 0.15, 0.02, 8), M(C.wood2), [0, 0.225, 0]);
    add(g, cyl(0.015, 0.02, 0.07, 5), M(C.cream), [0.25, 0.035, 0.14]); add(g, ico(0.04), M(C.coral), [0.25, 0.08, 0.14], null, [1, 0.6, 1]);
} },
{ id: 'firewood', name: 'Firewood', set: 'camp', rar: 1, sz: 0.4, build(g) {
    [[0.07, -0.15], [0.07, 0], [0.07, 0.15], [0.19, -0.075], [0.19, 0.075], [0.31, 0]].forEach(([y, z], i) => { add(g, cyl(0.07, 0.07, 0.5, 6), M(i % 2 ? C.wood : C.trunk), [0, y, z], [0, 0, P / 2]); add(g, cyl(0.045, 0.045, 0.505, 6), M(C.wood2), [0, y, z], [0, 0, P / 2]); });
} },
{ id: 'crate', name: 'Crate', set: 'camp', rar: 1, sz: 0.45, build(g) {
    add(g, box(0.44, 0.36, 0.44), M(C.wood), [0, 0.18, 0]); add(g, box(0.46, 0.05, 0.46), M(C.trunk), [0, 0.07, 0]); add(g, box(0.46, 0.05, 0.46), M(C.trunk), [0, 0.29, 0]);
    add(g, box(0.46, 0.04, 0.46), M(C.wood2), [0, 0.38, 0], [0, 0.14, 0]);
} },
{ id: 'signpost', name: 'Signpost', set: 'camp', rar: 1, sz: 0.8, build(g) {
    add(g, cyl(0.03, 0.035, 0.75), M(C.wood), [0, 0.375, 0]);
    add(g, box(0.34, 0.1, 0.03), M(C.coral), [0.1, 0.62, 0.02]); add(g, box(0.3, 0.09, 0.03), M(C.cream), [-0.08, 0.47, 0.02], [0, 0.4, 0]);
} },
{ id: 'campfire', name: 'Campfire', set: 'camp', rar: 2, night: 1, sz: 0.5, build(g) {
    for (let i = 0; i < 6; i++) { const a = i / 6 * TAU; add(g, ico(0.065), M(i % 2 ? C.stone : C.stone2), [Math.cos(a) * 0.2, 0.04, Math.sin(a) * 0.2], [a, a * 2, 0]); }
    add(g, cyl(0.035, 0.035, 0.3, 5), M(C.trunk), [0, 0.06, 0], [P / 2, 0, 0.5]); add(g, cyl(0.035, 0.035, 0.3, 5), M(C.trunk), [0, 0.08, 0], [P / 2, 0, -0.6]);
    const fm = glowM('#ff9d4d', '#ff8a2e'), fl = grp(g, 0, 0.08, 0);
    add(fl, cone(0.1, 0.28, 5), fm, [0, 0.14, 0]).castShadow = false; add(fl, cone(0.055, 0.17, 5), basicM('#ffe08a'), [0.01, 0.1, 0.02]).castShadow = false;
    const s = glow(g, '#ff9a3c', 1.5, 0, 0.25, 0), p = pool(g, '#ff9a3c', 1.1);
    return (night, t, dt, e) => {
      const f = 1 + 0.12 * Math.sin(t * 11 + e.ph) + 0.08 * Math.sin(t * 17.3 + e.ph);
      fl.scale.set(0.35 + 0.65 * night, (0.25 + 0.75 * night) * f, 0.35 + 0.65 * night);
      fm.emissiveIntensity = 0.25 + night; s.material.opacity = night * 0.7 * f; p.material.opacity = night * 0.45 * f;
    };
} },
{ id: 'lantern', name: 'Lantern post', set: 'camp', rar: 2, night: 1, sz: 0.85, build(g) {
    add(g, cyl(0.03, 0.045, 0.72, 6), M(C.dark), [0, 0.36, 0]); add(g, box(0.22, 0.03, 0.03), M(C.dark), [0.09, 0.72, 0]);
    const lm = glowM('#f8e7b0', '#ffcf70'); add(g, box(0.12, 0.15, 0.12), lm, [0.18, 0.59, 0]); add(g, cone(0.11, 0.07, 4), M(C.dark), [0.18, 0.7, 0], [0, P / 4, 0]);
    const s = glow(g, '#ffd27a', 1.6, 0.18, 0.59, 0), p = pool(g, '#ffd27a', 1.3);
    return night => { lm.emissiveIntensity = night * 1.2; s.material.opacity = night * 0.75; p.material.opacity = night * 0.4; };
} },
{ id: 'hammock', name: 'Hammock', set: 'camp', rar: 2, sz: 0.65, build(g) {
    add(g, cyl(0.03, 0.035, 0.6), M(C.wood), [0.4, 0.3, 0]); add(g, cyl(0.03, 0.035, 0.6), M(C.wood), [-0.4, 0.3, 0]);
    const sw = grp(g, 0, 0.52, 0); add(sw, torus(0.4, 0.04, 4, 10, P), M(C.coral), null, [0, 0, P], [1, 0.45, 4.5]); add(sw, ico(0.07), M(C.cream), [0.2, -0.13, 0], null, [1.3, 0.5, 1.2]);
    return (night, t, dt, e) => { sw.rotation.x = Math.sin(t * 1.1 + e.ph) * 0.14; };
} },
{ id: 'teaTable', name: 'Tea table', set: 'camp', rar: 3, sz: 0.6,
  power: 'A traveler who takes tea here turns golden and leaves triple stardust until they go.', build(g) {
    add(g, cyl(0.27, 0.27, 0.04, 9), M('#ead4b2'), [0, 0.22, 0]); add(g, cyl(0.04, 0.07, 0.2, 6), M(C.wood), [0, 0.1, 0]);
    add(g, ico(0.075, 1), M(C.coral), [0, 0.305, 0], null, [1, 0.85, 1]); add(g, cone(0.02, 0.09, 5), M(C.coral), [0.09, 0.31, 0], [0, 0, -1.1]); add(g, ico(0.02), M(C.gold), [0, 0.38, 0]);
    add(g, cyl(0.032, 0.025, 0.04, 6), M(C.cream), [0.15, 0.26, 0.09]); add(g, cyl(0.032, 0.025, 0.04, 6), M(C.cream), [-0.13, 0.26, -0.1]);
    add(g, cyl(0.085, 0.085, 0.13, 7), M(C.lilac), [0.4, 0.065, 0.05]); add(g, cyl(0.085, 0.085, 0.13, 7), M(C.lilac), [-0.4, 0.065, -0.08]);
    const st = puffs(g, 0.1, 0.36, 0, 4, '#ffffff', 0.45, 0.045), s = glow(g, '#ffd27a', 1.3, 0, 0.35, 0);
    return (night, t) => { st(t); s.material.opacity = 0.2 + 0.08 * Math.sin(t * 2); };
} },
{ id: 'cocoaCart', name: 'Cocoa cart', set: 'camp', rar: 3, sz: 0.95,
  power: 'Capsules cost a fifth less.', build(g) {
    add(g, box(0.56, 0.26, 0.34), M(C.coral), [0, 0.33, 0]); add(g, box(0.6, 0.03, 0.38), M(C.cream), [0, 0.475, 0]);
    [[0.18, 0.19], [-0.18, 0.19], [0.18, -0.19], [-0.18, -0.19]].forEach(([x, z]) => add(g, cyl(0.12, 0.12, 0.04, 10), M(C.dark), [x, 0.12, z], [P / 2, 0, 0]));
    [[0.27, 0.16], [-0.27, 0.16], [0.27, -0.16], [-0.27, -0.16]].forEach(([x, z]) => add(g, cyl(0.012, 0.012, 0.38, 4), M(C.wood), [x, 0.67, z]));
    add(g, box(0.68, 0.04, 0.46), M(C.cream), [0, 0.87, 0]); [-0.22, 0, 0.22].forEach(x => add(g, box(0.1, 0.045, 0.47), M(C.coral), [x, 0.87, 0]));
    add(g, cyl(0.08, 0.07, 0.1, 8), M(C.dark), [-0.12, 0.54, 0]); add(g, cyl(0.03, 0.025, 0.045, 6), M(C.cream), [0.12, 0.512, 0.06]); add(g, cyl(0.03, 0.025, 0.045, 6), M(C.cream), [0.2, 0.512, -0.07]);
    const st = puffs(g, -0.12, 0.6, 0, 4, '#ffffff', 0.3, 0.04), bulb = glowM('#fff3c4', '#ffcf70'); add(g, ico(0.035), bulb, [0, 0.82, 0.2]);
    const s = glow(g, '#ffcf70', 1.2, 0, 0.8, 0.2);
    return (night, t) => { st(t); bulb.emissiveIntensity = 0.4 + night * 0.9; s.material.opacity = 0.15 + night * 0.5; };
} },
{ id: 'balloon', name: 'Hot-air balloon', set: 'camp', rar: 4, sz: 1.7,
  power: 'Every two minutes it flies off and returns with three extra travelers.',
  tick(e, dt) {
    const s = e.st; s.cd = (s.cd == null ? 50 : s.cd) - dt;
    if (!s.ph && s.cd <= 0) { s.ph = 1; s.k = 0; }
    if (s.ph === 1) { s.k += dt / 4.5; s.lift = Math.min(1, s.k * s.k); if (s.k >= 1) { s.ph = 2; s.k = 0; } }
    else if (s.ph === 2) { s.k += dt / 4; if (s.k >= 1) { s.ph = 3; s.k = 0; } }
    else if (s.ph === 3) { s.k += dt / 4.5; s.lift = Math.max(0, 1 - eOutCubic(s.k)); if (s.k >= 1) { s.ph = 0; s.lift = 0; s.cd = 120; tourGroup(e); } }
  },
  build(g) {
    const fly = grp(g);
    add(fly, box(0.3, 0.2, 0.3), M(C.wood), [0, 0.12, 0]); add(fly, box(0.33, 0.035, 0.33), M(C.trunk), [0, 0.225, 0]);
    [[0.13, 0.13], [-0.13, 0.13], [0.13, -0.13], [-0.13, -0.13]].forEach(([x, z]) => add(fly, cyl(0.006, 0.006, 0.52, 4), M(C.cream), [x * 1.25, 0.49, z * 1.25], [z * 0.5, 0, -x * 0.5]));
    add(fly, ico(0.46, 2), M(C.coral), [0, 1.2, 0], null, [1, 1.12, 1]);
    add(fly, torus(0.455, 0.035, 5, 18), M(C.cream), [0, 1.2, 0], [P / 2, 0, 0]); add(fly, torus(0.38, 0.035, 5, 18), M(C.gold), [0, 1.48, 0], [P / 2, 0, 0]); add(fly, torus(0.36, 0.03, 5, 18), M(C.gold), [0, 0.9, 0], [P / 2, 0, 0]);
    add(fly, cyl(0.2, 0.14, 0.12, 10), M(C.cream), [0, 0.74, 0]);
    const fm = glowM('#ffb45a', '#ff9a3c'); add(fly, cone(0.05, 0.14, 5), fm, [0, 0.42, 0]).castShadow = false;
    const s = glow(fly, '#ffb45a', 1.6, 0, 0.6, 0);
    return (night, t, dt, e) => {
      const lift = e.st.lift || 0;
      fly.position.set(lift * 3, lift * 10 + Math.sin(t * 1.1 + e.ph) * 0.03, lift * -2); fly.rotation.z = Math.sin(t * 0.7 + e.ph) * 0.03; fly.scale.setScalar(1 - lift * 0.55);
      const f = 0.6 + 0.4 * Math.sin(t * 9); fm.emissiveIntensity = 0.5 + (lift > 0 ? 1.2 : night * 0.8) * f; s.material.opacity = (lift > 0 ? 0.6 : 0.15 + night * 0.4) * f;
    };
} },

/* ---------- Night garden ---------- */
{ id: 'moss', name: 'Moss tile', set: 'night', rar: 1, ground: 1, top: '#7fb89a', top2: '#77b092',
  deco(g, rnd) { for (let i = 0; i < 3; i++) add(g, ico(0.09, 1), M('#69a888'), [rnd() * 0.6 - 0.3, 0.005, rnd() * 0.6 - 0.3], null, [1, 0.22, 1]).castShadow = false; } },
{ id: 'mushrooms', name: 'Glowcaps', set: 'night', rar: 1, night: 1, sz: 0.45, build(g) {
    const cm = glowM('#b79ae6', '#6ff0d2');
    [[0, 0, 0.22, 0.12], [0.16, 0.08, 0.13, 0.085], [-0.13, 0.1, 0.1, 0.07]].forEach(([x, z, h, r]) => { add(g, cyl(0.025, 0.035, h, 5), M(C.cream), [x, h / 2, z]); add(g, ico(r, 1), cm, [x, h + r * 0.15, z], null, [1, 0.62, 1]); });
    const s = glow(g, '#6ff0d2', 1.1, 0, 0.22, 0), p = pool(g, '#6ff0d2', 0.8);
    return (night, t, dt, e) => { const b = 0.85 + 0.15 * Math.sin(t * 1.6 + e.ph); cm.emissiveIntensity = night * 0.9 * b; s.material.opacity = night * 0.55 * b; p.material.opacity = night * 0.32 * b; };
} },
{ id: 'nightFern', name: 'Night fern', set: 'night', rar: 1, night: 1, sz: 0.4, build(g) {
    const fm = glowM('#3f9a8a', '#5df0d0');
    for (let i = 0; i < 7; i++) { const p = grp(g, 0, 0.02, 0); p.rotation.order = 'YXZ'; p.rotation.y = i / 7 * TAU; p.rotation.x = 0.85; add(p, cone(0.07, 0.42, 4), fm, [0, 0.21, 0], null, [1, 1, 0.25]); }
    for (let i = 0; i < 3; i++) { const p = grp(g, 0, 0.02, 0); p.rotation.order = 'YXZ'; p.rotation.y = i / 3 * TAU + 0.5; p.rotation.x = 0.3; add(p, cone(0.06, 0.34, 4), fm, [0, 0.17, 0], null, [1, 1, 0.25]); }
    return night => { fm.emissiveIntensity = night * 0.5; };
} },
{ id: 'candleStone', name: 'Candle stone', set: 'night', rar: 1, night: 1, sz: 0.45, build(g) {
    add(g, ico(0.27), M(C.stone2), [0, 0.07, 0], [0.3, 0.5, 0], [1.1, 0.35, 1]);
    const fl = [];
    [[0, 0, 0.2], [0.13, 0.06, 0.12], [-0.11, -0.07, 0.15]].forEach(([x, z, h]) => { add(g, cyl(0.03, 0.03, h, 6), M(C.cream), [x, 0.13 + h / 2, z]); const f = add(g, cone(0.022, 0.07, 5), basicM('#ffe08a'), [x, 0.17 + h, z]); f.castShadow = false; fl.push(f); });
    const s = glow(g, '#ffcf70', 1.2, 0, 0.36, 0), p = pool(g, '#ffcf70', 0.8);
    return (night, t, dt, e) => { fl.forEach((f, i) => f.scale.setScalar(0.001 + night * (0.9 + 0.2 * Math.sin(t * 9 + i * 2 + e.ph)))); s.material.opacity = night * 0.6; p.material.opacity = night * 0.3; };
} },
{ id: 'duskLily', name: 'Dusk lily', set: 'night', rar: 1, night: 1, sz: 0.55, build(g) {
    const bm = glowM('#ffd0e6', '#ff9fd0');
    [[0, 0, 0.42, 0], [0.14, 0.08, 0.3, 2], [-0.12, 0.1, 0.34, 4]].forEach(([x, z, h, a]) => {
      add(g, cyl(0.012, 0.016, h, 4), M(C.green), [x, h / 2, z]); add(g, cyl(0.01, 0.01, 0.1, 4), M(C.green), [x + Math.cos(a) * 0.04, h, z + Math.sin(a) * 0.04], [0, -a, -P / 2]);
      add(g, cone(0.06, 0.1, 6), bm, [x + Math.cos(a) * 0.09, h - 0.05, z + Math.sin(a) * 0.09]);
    });
    add(g, ico(0.08), M(C.green), [0.02, 0.03, -0.08], null, [1.6, 0.25, 0.9]);
    const s = glow(g, '#ff9fd0', 1.0, 0, 0.32, 0);
    return night => { bm.emissiveIntensity = night * 0.9; s.material.opacity = night * 0.5; };
} },
{ id: 'owlPerch', name: 'Owl perch', set: 'night', rar: 1, night: 1, sz: 0.95, build(g) {
    add(g, cyl(0.03, 0.035, 0.6), M(C.wood), [0, 0.3, 0]); add(g, box(0.4, 0.03, 0.03), M(C.wood), [0, 0.6, 0]);
    const owl = grp(g, 0, 0.62, 0);
    add(owl, ico(0.11, 1), M('#b79a86'), [0, 0.12, 0], null, [1, 1.2, 0.9]); add(owl, ico(0.07, 1), M(C.cream), [0, 0.1, 0.06], null, [1, 1.1, 0.5]);
    add(owl, cone(0.03, 0.06, 4), M('#b79a86'), [0.06, 0.26, 0]); add(owl, cone(0.03, 0.06, 4), M('#b79a86'), [-0.06, 0.26, 0]); add(owl, cone(0.015, 0.03, 4), M(C.peach), [0, 0.15, 0.1], [P / 2, 0, 0]);
    const eyes = [add(owl, ico(0.028), basicM('#ffd84a'), [0.045, 0.18, 0.085]), add(owl, ico(0.028), basicM('#ffd84a'), [-0.045, 0.18, 0.085])];
    return (night, t, dt, e) => { eyes.forEach(m => m.scale.set(1, 0.12 + night * 0.88, 1)); owl.rotation.y = night * Math.sin(t * 0.5 + e.ph) * 0.7; };
} },
{ id: 'paperLantern', name: 'Paper lanterns', set: 'night', rar: 1, night: 1, sz: 0.85, build(g) {
    add(g, cyl(0.02, 0.025, 0.8), M(C.dark), [0.42, 0.4, 0]); add(g, cyl(0.02, 0.025, 0.8), M(C.dark), [-0.42, 0.4, 0]); add(g, box(0.84, 0.008, 0.008), M(C.ink), [0, 0.78, 0]);
    const ms = [['#f08f80', '#ff7a5c'], ['#ffd27a', '#ffc04a'], ['#a9e6cf', '#6ff0c0']].map(([b, em], i) => { const m = glowM(b, em); add(g, ico(0.075, 1), m, [-0.22 + i * 0.22, 0.68, 0], null, [0.85, 1, 0.85]); return m; });
    const s = glow(g, '#ffd27a', 1.5, 0, 0.68, 0), p = pool(g, '#ffd27a', 1.0);
    return night => { ms.forEach(m => { m.emissiveIntensity = night * 1.1; }); s.material.opacity = night * 0.55; p.material.opacity = night * 0.3; };
} },
{ id: 'moonflower', name: 'Moonflower', set: 'night', rar: 2, night: 1, sz: 0.6, build(g) {
    add(g, cyl(0.018, 0.028, 0.32, 5), M(C.green), [0, 0.16, 0]);
    add(g, ico(0.07), M(C.green), [0.08, 0.06, 0.02], null, [1.5, 0.3, 0.8]); add(g, ico(0.07), M(C.green), [-0.07, 0.08, -0.04], null, [1.4, 0.3, 0.8]);
    const pm = glowM('#ebe5ff', '#c9b6ff'), piv = [];
    for (let i = 0; i < 6; i++) { const p = grp(g, 0, 0.32, 0); p.rotation.order = 'YXZ'; p.rotation.y = i / 6 * TAU; piv.push(p); add(p, cone(0.05, 0.2, 4), pm, [0, 0.1, 0], null, [1, 1, 0.35]); }
    add(g, ico(0.035), basicM('#fff0a8'), [0, 0.34, 0]);
    const s = glow(g, '#c9b6ff', 1.2, 0, 0.36, 0);
    return night => { piv.forEach(p => { p.rotation.x = 0.12 + night * 1.05; }); pm.emissiveIntensity = night * 0.8; s.material.opacity = night * 0.6; };
} },
{ id: 'fireflyJar', name: 'Firefly jar', set: 'night', rar: 2, night: 1, sz: 0.5, build(g) {
    add(g, cyl(0.1, 0.1, 0.2, 8), tM('#d5ecff', 0.38), [0, 0.1, 0]); add(g, cyl(0.075, 0.075, 0.035, 8), M(C.wood), [0, 0.215, 0]);
    const flies = []; for (let i = 0; i < 6; i++) { const m = add(g, ico(0.02), basicM('#fff3a0'), [0, 0.2, 0]); m.castShadow = false; flies.push(m); }
    const s = glow(g, '#fff0a0', 1.3, 0, 0.3, 0);
    return (night, t, dt, e) => {
      flies.forEach((m, i) => { const a = t * (0.5 + i * 0.13) + i * 1.9 + e.ph, r = night * (0.2 + 0.14 * Math.sin(t * 0.7 + i)); m.position.set(Math.cos(a) * r, 0.14 + night * (0.25 + 0.16 * Math.sin(t * 0.9 + i * 2.3)), Math.sin(a) * r); m.scale.setScalar(0.5 + night * 0.9); });
      s.material.opacity = night * 0.5;
    };
} },
{ id: 'starLamp', name: 'Star lamp', set: 'night', rar: 2, night: 1, sz: 0.95, build(g) {
    add(g, cyl(0.025, 0.035, 0.72), M(C.dark), [0, 0.36, 0]); add(g, torus(0.14, 0.02, 4, 8, P), M(C.dark), [0.14, 0.72, 0]); add(g, cyl(0.005, 0.005, 0.14, 4), M(C.cream), [0.28, 0.65, 0]);
    const sm = glowM('#ffe08a', '#ffd04a'), st = grp(g, 0.28, 0.5, 0); star5(st, sm, 0.05);
    const s = glow(g, '#ffd86a', 1.6, 0.28, 0.5, 0), p = pool(g, '#ffd86a', 1.2);
    return (night, t, dt, e) => { st.rotation.y = t * 0.8 + e.ph; sm.emissiveIntensity = 0.15 + night; s.material.opacity = night * 0.7; p.material.opacity = night * 0.35; };
} },
{ id: 'sleepingStar', name: 'Sleeping star', set: 'night', rar: 3, night: 1, sz: 0.8,
  power: 'Travelers pay triple, not double, to see night things awake.', build(g) {
    const sm = glowM('#ffe08a', '#ffd04a'), st = grp(g); star5(st, sm, 0.1);
    add(st, ico(0.014), M(C.ink), [-0.035, 0.01, 0.095]); add(st, ico(0.014), M(C.ink), [0.035, 0.01, 0.095]);
    const sp = []; for (let i = 0; i < 5; i++) { const m = add(g, ico(0.022), basicM('#fff3b0'), [0, 0.5, 0]); m.castShadow = false; sp.push(m); }
    const s = glow(g, '#ffd86a', 2.0, 0, 0.5, 0), p = pool(g, '#ffd86a', 1.3);
    return (night, t, dt, e) => {
      st.position.y = 0.1 + night * (0.5 + 0.06 * Math.sin(t * 1.4 + e.ph));
      st.rotation.set(-1.25 * (1 - night), night * t * 0.6, 0.25 * (1 - night));
      sm.emissiveIntensity = 0.12 + night * 0.95; s.position.y = st.position.y; s.material.opacity = 0.08 + night * 0.7; p.material.opacity = night * 0.4;
      sp.forEach((m, i) => { const a = t * 1.2 + i / 5 * TAU; m.position.set(Math.cos(a) * 0.3, st.position.y + Math.sin(t * 2 + i) * 0.12, Math.sin(a) * 0.3); m.scale.setScalar(0.001 + night * (0.6 + 0.4 * Math.sin(t * 5 + i * 2))); });
    };
} },
{ id: 'eclipseParasol', name: 'Eclipse parasol', set: 'night', rar: 3, sz: 1.4,
  power: 'Keeps the eight tiles around it in permanent night, so night things there never sleep.', build(g) {
    add(g, cyl(0.14, 0.17, 0.06, 8), M(C.stone2), [0, 0.03, 0]); add(g, cyl(0.025, 0.03, 1.15, 6), M(C.brass), [0, 0.6, 0]);
    add(g, cone(0.6, 0.28, 10), M('#3d3184'), [0, 1.2, 0]); add(g, torus(0.6, 0.02, 4, 20), M(C.gold), [0, 1.065, 0], [P / 2, 0, 0]); add(g, ico(0.04), M(C.gold), [0, 1.37, 0]);
    const stars = []; for (let i = 0; i < 9; i++) { const a = i / 9 * TAU, m = add(g, ico(0.022), basicM('#ffe9a8'), [Math.cos(a) * 0.42, 0.96 - (i % 3) * 0.1, Math.sin(a) * 0.42]); m.castShadow = false; stars.push(m); }
    const zone = new T.Mesh(box(1, 1, 1), new T.MeshBasicMaterial({ color: col('#140d3a'), transparent: true, opacity: 0.34, depthWrite: false }));
    zone.scale.set(2.62, 0.012, 2.62); zone.position.y = 0.02; g.add(zone);
    const drift = []; for (let i = 0; i < 8; i++) { const m = add(g, ico(0.018), basicM('#cdbbff'), [0, 0.2, 0]); m.castShadow = false; drift.push(m); }
    return (night, t, dt, e) => {
      zone.visible = !e.thumb;
      stars.forEach((m, i) => m.scale.setScalar(0.6 + 0.5 * Math.sin(t * 2.3 + i * 1.7)));
      drift.forEach((m, i) => { const k = (t * 0.12 + i / 8) % 1, a = i * 2.4; m.visible = !e.thumb; m.position.set(Math.cos(a) * 1.05, 0.08 + k * 0.6, Math.sin(a * 1.3) * 1.05); m.scale.setScalar(Math.sin(k * P)); });
    };
} },
{ id: 'moonGate', name: 'Moon gate', set: 'night', rar: 4, night: 1, sz: 1.2,
  power: 'Opens at night. Moon rabbits hop through and leave five times the stardust.',
  tick(e, dt) { if (e.night > 0.6) { e.st.cd = (e.st.cd == null ? 4 : e.st.cd) - dt; if (e.st.cd <= 0) { e.st.cd = 20; spawnRabbit(e); } } },
  build(g) {
    add(g, box(0.72, 0.1, 0.28), M(C.stone2), [0, 0.05, 0]); add(g, torus(0.44, 0.085, 6, 18), M(C.stone), [0, 0.62, 0]);
    const gm = glowM('#ffe9a8', '#ffd86a'); for (let i = 0; i < 7; i++) { const a = i / 7 * TAU + 0.3; add(g, ico(0.028), gm, [Math.cos(a) * 0.44, 0.62 + Math.sin(a) * 0.44, 0.085]); }
    const dm = addM('#bcd3ff', 0), d = add(g, cyl(0.38, 0.38, 0.004, 20), dm, [0, 0.62, 0], [P / 2, 0, 0]);
    const rm = addM('#ffffff', 0), r1 = add(g, torus(0.2, 0.012, 4, 16, 4.5), rm, [0, 0.62, 0.01]), r2 = add(g, torus(0.3, 0.01, 4, 20, 3.5), rm, [0, 0.62, -0.01]);
    const s = glow(g, '#bcd3ff', 2.4, 0, 0.62, 0), p = pool(g, '#bcd3ff', 1.4);
    return (night, t, dt, e) => {
      const b = 0.8 + 0.2 * Math.sin(t * 1.1 + e.ph); dm.opacity = night * 0.5 * b; rm.opacity = night * 0.7; r1.rotation.z = t * 1.3; r2.rotation.z = -t * 0.8;
      gm.emissiveIntensity = 0.1 + night * 1.1; s.material.opacity = night * 0.65 * b; p.material.opacity = night * 0.35;
    };
} },

/* ---------- Shore ---------- */
{ id: 'water', name: 'Water tile', set: 'shore', rar: 1, ground: 1, water: 1, top: '#62bccb', top2: '#62bccb' },
{ id: 'sand', name: 'Sand tile', set: 'shore', rar: 1, ground: 1, top: '#f6dcbc', top2: '#f1d5b2',
  deco(g, rnd) { if (rnd() < 0.45) add(g, ico(0.04), M(rnd() < 0.5 ? C.coral : C.stone3), [rnd() * 0.6 - 0.3, 0.008, rnd() * 0.6 - 0.3], null, [1, 0.4, 1]).castShadow = false; } },
{ id: 'lilyPads', name: 'Lily pads', set: 'shore', rar: 1, water: 1, sz: 0.3, build(g) {
    [[0, 0, 0.16], [0.24, 0.1, 0.11], [-0.14, 0.22, 0.09]].forEach(([x, z, r]) => add(g, cyl(r, r, 0.016, 7), M(C.green), [x, 0.01, z]));
    add(g, ico(0.05), M(C.pink), [0.02, 0.05, 0.03], null, [1, 0.7, 1]); add(g, ico(0.022), M(C.yellow), [0.02, 0.085, 0.03]);
    return (night, t, dt, e) => { g.position.y = Math.sin(t * 1.2 + e.ph) * 0.006; };
} },
{ id: 'reeds', name: 'Reeds', set: 'shore', rar: 1, water: 1, sz: 0.75, build(g) {
    const ps = [];
    [[0, 0, 0.7], [0.12, 0.1, 0.55], [-0.13, 0.06, 0.62], [0.05, -0.14, 0.48], [-0.08, -0.1, 0.74], [0.2, -0.05, 0.42]].forEach(([x, z, h], i) => {
      const p = grp(g, x, 0, z); ps.push(p); add(p, cyl(0.012, 0.014, h, 4), M(C.green), [0, h / 2, 0]); if (i % 3 !== 2) add(p, cyl(0.028, 0.028, 0.12, 5), M('#8a5a44'), [0, h - 0.02, 0]);
    });
    return (night, t, dt, e) => ps.forEach((p, i) => { p.rotation.z = Math.sin(t * 1.3 + i + e.ph) * 0.06; });
} },
{ id: 'shells', name: 'Shells', set: 'shore', rar: 1, sz: 0.25, build(g) {
    add(g, cone(0.09, 0.18, 6), M('#ffe3d6'), [0.12, 0.07, 0.06], [0.3, 0.4, 1.25]);
    for (let i = 0; i < 5; i++) { const a = i / 5 * TAU; add(g, cone(0.035, 0.14, 4), M(C.coral), [-0.16 + Math.cos(a) * 0.07, 0.02, 0.1 - Math.sin(a) * 0.07], [0, a, -P / 2], [0.4, 1, 1]); }
    add(g, ico(0.07), M(C.lilac), [0.03, 0.035, -0.22], null, [1, 0.45, 0.8]);
} },
{ id: 'driftwood', name: 'Driftwood', set: 'shore', rar: 1, sz: 0.3, build(g) {
    add(g, cyl(0.06, 0.08, 0.6, 6), M('#b9a999'), [0, 0.07, 0], [0, 0.3, P / 2]); add(g, cyl(0.03, 0.04, 0.26, 5), M('#b9a999'), [0.12, 0.15, 0.05], [0, 0, -0.8]); add(g, cyl(0.025, 0.035, 0.2, 5), M('#a89888'), [-0.16, 0.13, -0.08], [0.5, 0, 0.7]);
} },
{ id: 'beachUmbrella', name: 'Beach umbrella', set: 'shore', rar: 1, sz: 1.0, build(g) {
    add(g, cyl(0.018, 0.018, 0.9, 5), M(C.cream), [-0.05, 0.45, 0], [0, 0, 0.12]);
    add(g, cone(0.48, 0.2, 8), M(C.coral), [-0.11, 0.93, 0], [0, 0, 0.12]); add(g, torus(0.47, 0.018, 4, 16), M(C.cream), [-0.1, 0.835, 0], [P / 2, 0.12, 0]); add(g, ico(0.03), M(C.cream), [-0.12, 1.04, 0]);
    add(g, box(0.28, 0.015, 0.5), M(C.mint), [0.24, 0.008, 0.02]); add(g, box(0.28, 0.017, 0.08), M(C.cream), [0.24, 0.008, 0.02]);
} },
{ id: 'paperBoat', name: 'Paper boat', set: 'shore', rar: 2, water: 1, sz: 0.45, build(g) {
    const b = grp(g);
    add(b, box(0.3, 0.09, 0.15), M(C.cream), [0, 0.04, 0]);
    add(b, cone(0.075, 0.16, 4), M(C.cream), [0.22, 0.04, 0], [0, 0, -P / 2], [1, 1, 0.75]); add(b, cone(0.075, 0.16, 4), M(C.cream), [-0.22, 0.04, 0], [0, 0, P / 2], [1, 1, 0.75]);
    add(b, box(0.31, 0.025, 0.155), M(C.coral), [0, 0.085, 0]); add(b, cone(0.12, 0.26, 4), M(C.white), [0, 0.23, 0], null, [1, 1, 0.12]);
    return (night, t, dt, e) => { b.rotation.z = Math.sin(t * 1.3 + e.ph) * 0.09; b.rotation.x = Math.sin(t * 0.9 + e.ph) * 0.05; b.position.y = Math.sin(t * 1.3 + e.ph + 1) * 0.012; };
} },
{ id: 'duck', name: 'Duck', set: 'shore', rar: 2, water: 1, sz: 0.35, build(g) {
    const d = grp(g);
    add(d, ico(0.11, 1), M(C.white), [0, 0.07, 0], null, [1.25, 0.8, 0.95]); add(d, ico(0.07, 1), M(C.white), [0.1, 0.19, 0]);
    add(d, cone(0.025, 0.07, 4), M('#f5a04a'), [0.19, 0.18, 0], [0, 0, -P / 2]); add(d, cone(0.04, 0.09, 4), M(C.white), [-0.15, 0.12, 0], [0, 0, 0.9]);
    add(d, ico(0.012), M(C.ink), [0.14, 0.21, 0.045]); add(d, ico(0.012), M(C.ink), [0.14, 0.21, -0.045]);
    const rm = addM('#ffffff', 0.3), ring = add(g, torus(0.16, 0.008, 4, 18), rm, [0, 0.012, 0], [P / 2, 0, 0]);
    return (night, t, dt, e) => { const a = t * 0.5 + e.ph; d.position.set(Math.cos(a) * 0.17, Math.sin(t * 2.2) * 0.01, Math.sin(a) * 0.17); d.rotation.y = -(a + P / 2); const k = (t * 0.5) % 1; ring.position.x = d.position.x; ring.position.z = d.position.z; ring.scale.setScalar(0.5 + k); rm.opacity = (1 - k) * 0.3; };
} },
{ id: 'sandcastle', name: 'Sandcastle', set: 'shore', rar: 2, sz: 0.65, build(g) {
    add(g, box(0.62, 0.12, 0.62), M(C.sand), [0, 0.06, 0]); add(g, box(0.32, 0.26, 0.32), M(C.sand), [0, 0.25, 0]);
    [[0.24, 0.24], [-0.24, 0.24], [0.24, -0.24], [-0.24, -0.24]].forEach(([x, z]) => { add(g, cyl(0.08, 0.09, 0.32, 7), M('#f1d2ad'), [x, 0.16, z]); add(g, cone(0.1, 0.12, 7), M('#e9c49b'), [x, 0.38, z]); });
    add(g, cyl(0.008, 0.008, 0.2, 4), M(C.wood), [0, 0.48, 0]); add(g, cone(0.05, 0.11, 3), M(C.coral), [0.055, 0.54, 0], [0, 0, -P / 2], [1, 1, 0.15]);
    add(g, box(0.1, 0.14, 0.02), M('#d9b488'), [0, 0.19, 0.165]);
} },
{ id: 'koi', name: 'Lucky koi', set: 'shore', rar: 3, water: 1, sz: 0.3,
  power: 'Rare and legendary finds are half again as likely.', build(g) {
    add(g, cyl(0.12, 0.12, 0.012, 7), M(C.green), [-0.26, 0.012, -0.24]); add(g, ico(0.045), M(C.pink), [-0.26, 0.045, -0.24], null, [1, 0.7, 1]);
    const fish = [['#f58b54', '#fff3e6'], ['#fff3e6', '#f58b54'], ['#ffd27a', '#f58b54']].map(([a, b]) => {
      const f = grp(g); add(f, ico(0.075, 1), M(a), null, null, [1.7, 0.35, 0.75]); add(f, ico(0.04), M(b), [0.03, 0.014, 0], null, [1.2, 0.35, 0.8]);
      const tl = grp(f, -0.11, 0, 0); add(tl, cone(0.05, 0.11, 4), M(a), [-0.045, 0, 0], [0, 0, -P / 2], [0.35, 1, 1]); return { f, tl };
    });
    const rm = [addM('#ffffff', 0), addM('#ffffff', 0)], rings = rm.map(m => add(g, torus(0.2, 0.008, 4, 22), m, [0, 0.012, 0], [P / 2, 0, 0]));
    const s = glow(g, '#ffd27a', 1.4, 0, 0.1, 0);
    return (night, t, dt, e) => {
      fish.forEach(({ f, tl }, i) => { const dir = i % 2 ? -1 : 1, a = dir * t * (0.55 + i * 0.1) + i * 2.1 + e.ph, r = 0.2 + 0.07 * i; f.position.set(Math.cos(a) * r, 0.014, Math.sin(a) * r); f.rotation.y = -(a + dir * P / 2); tl.rotation.y = Math.sin(t * 7 + i) * 0.5; });
      rings.forEach((r, j) => { const k = (t * 0.3 + j * 0.5) % 1; r.scale.setScalar(0.3 + k * 1.7); rm[j].opacity = (1 - k) * 0.35; });
      s.material.opacity = 0.14 + night * 0.25 + 0.05 * Math.sin(t * 1.5);
    };
} },
{ id: 'fountain', name: 'Fountain', set: 'shore', rar: 3, sz: 0.8,
  power: 'Each thing on the eight tiles around it is worth one more stardust.', build(g) {
    add(g, cyl(0.42, 0.45, 0.14, 10), M(C.stone), [0, 0.07, 0]); add(g, cyl(0.37, 0.37, 0.02, 10), M('#7fd0e0'), [0, 0.135, 0]);
    add(g, cyl(0.06, 0.09, 0.4, 7), M(C.stone2), [0, 0.33, 0]); add(g, cyl(0.2, 0.1, 0.07, 9), M(C.stone), [0, 0.55, 0]); add(g, cyl(0.17, 0.17, 0.015, 9), M('#7fd0e0'), [0, 0.585, 0]); add(g, ico(0.045), M(C.gold), [0, 0.64, 0]);
    const drops = []; for (let i = 0; i < 14; i++) drops.push(add(g, ico(0.03), tM('#c9f1ff', 0.85), [0, 0.6, 0]));
    const s = glow(g, '#9fe6ff', 1.6, 0, 0.5, 0);
    return (night, t) => {
      drops.forEach((m, i) => { const k = (t * 0.9 + i / 14) % 1, a = i * 2.399, r = k * 0.31; m.position.set(Math.cos(a) * r, 0.64 + 0.3 * 4 * k * (1 - k) - k * 0.48, Math.sin(a) * r); m.scale.setScalar(0.5 + Math.sin(k * P) * 0.7); });
      s.material.opacity = 0.14 + night * 0.2;
    };
} },
{ id: 'skyWhale', name: 'Sky whale', set: 'shore', rar: 4, sz: 1.0,
  power: 'A whale swims the sky around your island and showers stardust once a lap.',
  tick(e, dt) { whaleTick(e, dt); }, dispose(e) { if (e.st.w) { scene.remove(e.st.w.root); e.st.w = null; } },
  build(g) {
    add(g, cyl(0.42, 0.46, 0.16, 10), M(C.stone3), [0, 0.08, 0]); const wm = glowM('#8fd8ff', '#6fc8ff'); add(g, cyl(0.36, 0.36, 0.02, 10), wm, [0, 0.155, 0]);
    add(g, cone(0.09, 0.2, 6), M(C.pink), [0.22, 0.24, 0.14], [0.3, 0.4, 1.1]);
    const mini = grp(g, 0, 0.78, 0); mini.scale.setScalar(0.2); const tail = buildWhale(mini);
    const bub = puffs(g, 0, 0.2, 0, 4, '#dff6ff', 0.5, 0.035), s = glow(g, '#8fd8ff', 1.8, 0, 0.3, 0);
    return (night, t, dt, e) => { mini.position.y = 0.78 + Math.sin(t * 1.2 + e.ph) * 0.05; mini.rotation.y = t * 0.4; tail.rotation.z = Math.sin(t * 3) * 0.3; wm.emissiveIntensity = 0.4 + night * 0.6; bub(t); s.material.opacity = 0.25 + night * 0.35; };
} },

/* ---------- Wayfarer ---------- */
{ id: 'stonePath', name: 'Stone path tile', set: 'wayfarer', rar: 1, ground: 1, top: '#cfc6e0', top2: '#c7bdd9',
  deco(g) { [[0.24, 0.24], [-0.24, 0.24], [0.24, -0.24], [-0.24, -0.24]].forEach(([x, z]) => add(g, box(0.42, 0.016, 0.42), M('#dcd4ea'), [x, 0.006, z]).castShadow = false); } },
{ id: 'cairn', name: 'Cairn', set: 'wayfarer', rar: 1, sz: 0.6, build(g) {
    [[0.2, 0.1, C.stone2], [0.15, 0.27, C.stone], [0.11, 0.4, C.stone2], [0.07, 0.5, C.stone3]].forEach(([r, y, c], i) => add(g, ico(r), M(c), [i % 2 ? 0.015 : -0.01, y, 0], [i, i * 2.1, 0], [1, 0.62, 1]));
} },
{ id: 'milestone', name: 'Milestone', set: 'wayfarer', rar: 1, sz: 0.55, build(g) {
    add(g, box(0.26, 0.4, 0.14), M(C.stone), [0, 0.2, 0]); add(g, cyl(0.13, 0.13, 0.14, 10), M(C.stone), [0, 0.4, 0], [P / 2, 0, 0]);
    add(g, ico(0.04), basicM('#ffd86a'), [0, 0.32, 0.072], null, [1, 1, 0.3]); add(g, box(0.34, 0.05, 0.2), M(C.stone2), [0, 0.025, 0]);
} },
{ id: 'fence', name: 'Fence', set: 'wayfarer', rar: 1, sz: 0.45, build(g) {
    [-0.38, 0, 0.38].forEach(x => { add(g, box(0.07, 0.42, 0.07), M(C.cream), [x, 0.21, 0]); add(g, cone(0.055, 0.06, 4), M(C.cream), [x, 0.45, 0], [0, P / 4, 0]); });
    add(g, box(0.86, 0.05, 0.03), M('#f1e3c8'), [0, 0.3, 0]); add(g, box(0.86, 0.05, 0.03), M('#f1e3c8'), [0, 0.15, 0]);
} },
{ id: 'mailbox', name: 'Mailbox', set: 'wayfarer', rar: 1, sz: 0.8, build(g) {
    add(g, cyl(0.03, 0.035, 0.5), M(C.wood), [0, 0.25, 0]); add(g, box(0.2, 0.13, 0.3), M(C.coral), [0, 0.565, 0]); add(g, cyl(0.1, 0.1, 0.3, 10), M(C.coral), [0, 0.63, 0], [P / 2, 0, 0]);
    add(g, box(0.02, 0.14, 0.02), M(C.gold), [0.11, 0.68, 0.08]); add(g, box(0.02, 0.05, 0.07), M(C.gold), [0.11, 0.73, 0.05]); add(g, box(0.12, 0.02, 0.01), M(C.ink), [0, 0.62, 0.152]);
} },
{ id: 'pennant', name: 'Pennant', set: 'wayfarer', rar: 1, sz: 1.15, build(g) {
    add(g, cyl(0.018, 0.022, 1.1), M(C.cream), [0, 0.55, 0]); add(g, ico(0.03), M(C.gold), [0, 1.12, 0]);
    const f = grp(g, 0, 1.0, 0); add(f, cone(0.1, 0.34, 3), M(C.coral), [0.17, 0, 0], [0, 0, -P / 2], [1, 1, 0.12]);
    return (night, t, dt, e) => { f.rotation.y = Math.sin(t * 2.2 + e.ph) * 0.4; };
} },
{ id: 'luggage', name: 'Luggage', set: 'wayfarer', rar: 1, sz: 0.5, build(g) {
    add(g, box(0.42, 0.26, 0.22), M(C.coral), [0, 0.13, 0]); [-0.1, 0.1].forEach(x => add(g, box(0.04, 0.27, 0.23), M(C.cream), [x, 0.13, 0]));
    add(g, box(0.3, 0.18, 0.2), M(C.mint), [0.02, 0.35, 0], [0, 0.2, 0]); add(g, cyl(0.11, 0.11, 0.012, 9), M('#e9d3a0'), [0.02, 0.447, 0]); add(g, cyl(0.06, 0.065, 0.06, 9), M('#e9d3a0'), [0.02, 0.48, 0]);
} },
{ id: 'telescope', name: 'Telescope', set: 'wayfarer', rar: 2, sz: 0.75, build(g) {
    for (let i = 0; i < 3; i++) { const a = i / 3 * TAU; add(g, cyl(0.016, 0.016, 0.5, 4), M(C.dark), [Math.cos(a) * 0.1, 0.23, Math.sin(a) * 0.1], [Math.sin(a) * 0.42, 0, -Math.cos(a) * 0.42]); }
    const tube = grp(g, 0, 0.5, 0); tube.rotation.z = 0.7;
    add(tube, cyl(0.07, 0.05, 0.46, 8), M(C.brass), [0, 0.06, 0]); add(tube, cyl(0.075, 0.075, 0.05, 8), M(C.dark), [0, 0.29, 0]); add(tube, cyl(0.03, 0.03, 0.08, 6), M(C.dark), [0, -0.2, 0]);
    return (night, t, dt, e) => { tube.rotation.z = 0.7 + Math.sin(t * 0.3 + e.ph) * 0.12; };
} },
{ id: 'weatherVane', name: 'Weather vane', set: 'wayfarer', rar: 2, sz: 0.9, build(g) {
    add(g, cyl(0.02, 0.03, 0.75), M(C.dark), [0, 0.375, 0]); add(g, box(0.34, 0.015, 0.015), M(C.dark), [0, 0.7, 0]); add(g, box(0.015, 0.015, 0.34), M(C.dark), [0, 0.7, 0]);
    [[0.17, 0], [-0.17, 0], [0, 0.17], [0, -0.17]].forEach(([x, z]) => add(g, ico(0.02), M(C.gold), [x, 0.7, z]));
    const a = grp(g, 0, 0.82, 0); add(a, box(0.4, 0.02, 0.02), M(C.brass)); add(a, cone(0.045, 0.11, 4), M(C.brass), [0.24, 0, 0], [0, 0, -P / 2]); add(a, box(0.02, 0.12, 0.02), M(C.brass), [-0.19, 0, 0]); add(a, ico(0.025), M(C.gold), [0, 0.03, 0]);
    return (night, t, dt, e) => { a.rotation.y = t * 0.5 + Math.sin(t * 1.7 + e.ph) * 0.9; };
} },
{ id: 'windsock', name: 'Windsock', set: 'wayfarer', rar: 2, sz: 1.0, build(g) {
    add(g, cyl(0.018, 0.022, 0.95), M(C.cream), [0, 0.475, 0]);
    const s = grp(g, 0, 0.9, 0); add(s, cone(0.09, 0.44, 8), M(C.coral), [0.23, 0, 0], [0, 0, -P / 2]); add(s, cyl(0.075, 0.09, 0.07, 8), M(C.cream), [0.04, 0, 0], [0, 0, -P / 2]); add(s, cyl(0.045, 0.058, 0.07, 8), M(C.cream), [0.22, 0, 0], [0, 0, -P / 2]);
    return (night, t, dt, e) => { s.rotation.y = Math.sin(t * 1.5 + e.ph) * 0.5; s.rotation.z = -0.22 + Math.sin(t * 3.1 + e.ph) * 0.08; };
} },
{ id: 'wayfinder', name: 'Wayfinder', set: 'wayfarer', rar: 3, sz: 0.6,
  power: 'Pick a set, and capsules bring it twice as often.',
  actLabel: () => 'Favour: ' + (S.favor ? SETS.find(s => s.id === S.favor).name : 'none'), actReady: () => true,
  act() { const i = SETS.findIndex(s => s.id === S.favor); S.favor = i + 1 < SETS.length ? SETS[i + 1].id : null; soft(); },
  build(g) {
    add(g, cyl(0.2, 0.26, 0.3, 8), M(C.stone), [0, 0.15, 0]);
    const dial = grp(g, 0, 0.38, 0); dial.rotation.x = 0.38;
    add(dial, cyl(0.37, 0.37, 0.04, 16), M(C.brass)); add(dial, cyl(0.3, 0.3, 0.045, 16), M(C.cream));
    const gems = SETS.map((s, i) => { const a = i / 8 * TAU, m = glowM(s.c, s.c); add(dial, ico(0.032), m, [Math.cos(a) * 0.335, 0.03, Math.sin(a) * 0.335]); return m; });
    const n = grp(dial, 0, 0.04, 0); add(n, cone(0.04, 0.25, 4), M(C.coral), [0.125, 0, 0], [0, 0, -P / 2], [0.3, 1, 1]); add(n, cone(0.04, 0.2, 4), M(C.dark), [-0.1, 0, 0], [0, 0, P / 2], [0.3, 1, 1]); add(n, ico(0.03), M(C.gold));
    const s = glow(g, '#ffd27a', 1.3, 0, 0.45, 0); let cur = 0;
    return (night, t, dt) => {
      const i = S ? SETS.findIndex(x => x.id === S.favor) : 2;
      if (i < 0) cur += dt * 0.6; else { let d = -(i / 8 * TAU) - cur; d = Math.atan2(Math.sin(d), Math.cos(d)); cur += d * Math.min(1, dt * 5 + 0.02) + Math.sin(t * 9) * 0.004; }
      n.rotation.y = cur; gems.forEach((m, j) => { m.emissiveIntensity = j === i ? 1.3 : 0.08; }); s.material.opacity = i < 0 ? 0.1 : 0.3;
    };
} },
{ id: 'starPostbox', name: 'Star postbox', set: 'wayfarer', rar: 3, sz: 0.8,
  power: 'Stardust arrives twice as fast while you are away.', build(g) {
    add(g, cyl(0.19, 0.2, 0.06, 10), M(C.dark), [0, 0.03, 0]); add(g, cyl(0.16, 0.18, 0.6, 10), M(C.coral), [0, 0.33, 0]); add(g, dome(0.16, 10), M(C.coral), [0, 0.63, 0]); add(g, cyl(0.165, 0.165, 0.03, 10), M(C.cream), [0, 0.62, 0]);
    add(g, box(0.16, 0.025, 0.02), M(C.ink), [0, 0.52, 0.16]);
    const em = grp(g, 0, 0.32, 0.178); em.scale.set(0.55, 0.55, 0.2); star5(em, basicM('#ffd86a'), 0.07);
    const fl = grp(g, 0.17, 0.42, 0); add(fl, box(0.02, 0.2, 0.02), M(C.gold), [0, 0.1, 0]); add(fl, box(0.02, 0.07, 0.1), M(C.gold), [0, 0.19, 0.04]);
    const letters = []; for (let i = 0; i < 3; i++) letters.push(add(g, box(0.1, 0.065, 0.008), M(C.cream), [0, 1, 0]));
    const s = glow(g, '#ffd27a', 1.3, 0, 0.55, 0.1);
    return (night, t, dt, e) => {
      fl.rotation.x = -0.5 + Math.sin(t * 2 + e.ph) * 0.25;
      letters.forEach((m, i) => { const k = (t * 0.22 + i / 3) % 1, a = i * 2.2 + 0.8, u = eOutCubic(k); m.position.set(lerp(Math.cos(a) * 0.7, 0, u), lerp(1.35, 0.52, u) + Math.sin(k * P) * 0.15, lerp(Math.sin(a) * 0.5 + 0.3, 0.17, u)); m.rotation.set(k * 5, k * 7 + i, 0); m.scale.setScalar(k > 0.9 ? (1 - k) * 10 : Math.min(1, k * 8)); });
      s.material.opacity = 0.16 + 0.08 * Math.sin(t * 2);
    };
} },
{ id: 'lighthouse', name: 'Little lighthouse', set: 'wayfarer', rar: 4, night: 1, sz: 1.75,
  power: 'Travelers arrive twice as often, and two more can visit at once.', build(g0) {
    const g = grp(g0); g.scale.setScalar(1.3);
    add(g, cyl(0.21, 0.25, 0.12, 8), M(C.stone2), [0, 0.06, 0]); add(g, cyl(0.13, 0.185, 0.7, 8), M(C.cream), [0, 0.47, 0]);
    add(g, cyl(0.168, 0.176, 0.1, 8), M(C.coral), [0, 0.3, 0]); add(g, cyl(0.148, 0.156, 0.1, 8), M(C.coral), [0, 0.58, 0]); add(g, cyl(0.18, 0.18, 0.03, 8), M(C.dark), [0, 0.835, 0]);
    add(g, box(0.07, 0.12, 0.02), M(C.dark), [0, 0.18, 0.19]);
    const lm = glowM('#fff3c4', '#ffe08a'); add(g, cyl(0.09, 0.09, 0.14, 8), lm, [0, 0.92, 0]); add(g, cone(0.14, 0.15, 8), M(C.coral), [0, 1.065, 0]); add(g, ico(0.025), M(C.gold), [0, 1.15, 0]);
    const beams = grp(g, 0, 0.92, 0);
    const bg = G('beam', () => { const c = new T.ConeGeometry(0.5, 3.6, 14, 1, true); c.translate(0, -1.8, 0); c.rotateZ(P / 2); return c; });
    const bm = addM('#ffe9a8', 0), b1 = new T.Mesh(bg, bm), b2 = new T.Mesh(bg, bm); b2.rotation.y = P; beams.add(b1, b2);
    const s = glow(g, '#ffe08a', 2, 0, 0.92, 0);
    return (night, t, dt, e) => { beams.rotation.y = t * 0.7 + e.ph; bm.opacity = 0.03 + night * 0.15; lm.emissiveIntensity = 0.3 + night * 1.2; s.material.opacity = 0.15 + night * 0.65; };
} },

/* ---------- Stone garden ---------- */
{ id: 'gravel', name: 'Raked gravel tile', set: 'stone', rar: 1, ground: 1, top: '#ebe5d8', top2: '#e4ddcd',
  deco(g) { [-0.3, -0.1, 0.1, 0.3].forEach(z => add(g, box(0.9, 0.012, 0.035), M('#d3cab7'), [0, 0.004, z]).castShadow = false); } },
{ id: 'boulder', name: 'Boulder', set: 'stone', rar: 1, sz: 0.45, build(g) {
    add(g, ico(0.29), M(C.stone2), [-0.04, 0.17, 0], [0.4, 0.7, 0.2], [1, 0.72, 0.9]); add(g, ico(0.15), M(C.stone), [0.27, 0.09, 0.14], [1, 0.3, 0], [1, 0.7, 1]);
} },
{ id: 'steppingStones', name: 'Stepping stones', set: 'stone', rar: 1, sz: 0.22, build(g) {
    [[-0.22, -0.18, 0.3], [0.05, 0.05, 1.2], [0.26, 0.27, 2.2]].forEach(([x, z, r], i) => add(g, cyl(0.17, 0.19, 0.05, 7), M(i % 2 ? C.stone : C.stone2), [x, 0.025, z], [0, r, 0], [1, 1, 0.85]));
} },
{ id: 'bamboo', name: 'Bamboo', set: 'stone', rar: 1, sz: 1.15, build(g) {
    [[0, 0, 1.05], [0.15, 0.1, 0.85], [-0.14, 0.08, 0.95], [0.06, -0.16, 0.7], [-0.1, -0.12, 0.8]].forEach(([x, z, h], i) => {
      add(g, cyl(0.03, 0.035, h, 6), M('#9ad48f'), [x, h / 2, z]); [0.33, 0.66].forEach(k => add(g, cyl(0.037, 0.037, 0.016, 6), M('#7fbd78'), [x, h * k, z]));
      const p = grp(g, x, h, z); p.rotation.order = 'YXZ'; p.rotation.y = i * 1.9; p.rotation.x = 1.0; add(p, cone(0.035, 0.22, 4), M('#7fbd78'), [0, 0.11, 0], null, [1, 1, 0.3]);
      const q = grp(g, x, h - 0.04, z); q.rotation.order = 'YXZ'; q.rotation.y = i * 1.9 + 2.6; q.rotation.x = 1.2; add(q, cone(0.03, 0.18, 4), M('#9ad48f'), [0, 0.09, 0], null, [1, 1, 0.3]);
    });
} },
{ id: 'stoneLantern', name: 'Stone lantern', set: 'stone', rar: 1, night: 1, sz: 0.8, build(g) {
    add(g, cyl(0.2, 0.22, 0.06, 6), M(C.stone2), [0, 0.03, 0]); add(g, cyl(0.07, 0.09, 0.3, 6), M(C.stone), [0, 0.21, 0]); add(g, cyl(0.17, 0.12, 0.05, 6), M(C.stone2), [0, 0.385, 0]);
    const lm = glowM('#f2ead8', '#ffcf70'); add(g, box(0.2, 0.16, 0.2), lm, [0, 0.49, 0]); add(g, cone(0.27, 0.16, 6), M(C.stone2), [0, 0.65, 0]); add(g, ico(0.04), M(C.stone), [0, 0.75, 0]);
    const s = glow(g, '#ffcf70', 1.4, 0, 0.49, 0), p = pool(g, '#ffcf70', 1.1);
    return night => { lm.emissiveIntensity = night * 0.95; s.material.opacity = night * 0.6; p.material.opacity = night * 0.35; };
} },
{ id: 'bonsai', name: 'Bonsai', set: 'stone', rar: 1, sz: 0.6, build(g) {
    add(g, box(0.3, 0.12, 0.22), M('#b9705e'), [0, 0.06, 0]); add(g, box(0.33, 0.03, 0.25), M('#a56150'), [0, 0.125, 0]);
    add(g, cyl(0.03, 0.045, 0.22, 5), M(C.trunk), [0.03, 0.23, 0], [0, 0, 0.45]); add(g, cyl(0.022, 0.03, 0.2, 5), M(C.trunk), [-0.08, 0.38, 0], [0, 0, -0.75]);
    add(g, ico(0.13, 1), M(C.pine), [0.1, 0.33, 0.02], null, [1.2, 0.45, 1]); add(g, ico(0.12, 1), M('#5cab97'), [-0.17, 0.44, 0.02], null, [1.2, 0.45, 1]); add(g, ico(0.1, 1), M(C.pine), [-0.02, 0.52, -0.03], null, [1.2, 0.45, 1]);
} },
{ id: 'mossRock', name: 'Moss rock', set: 'stone', rar: 1, sz: 0.45, build(g) {
    add(g, ico(0.27), M(C.stone), [0, 0.16, 0], [0.2, 1.1, 0], [1.1, 0.7, 1]); add(g, ico(0.2, 1), M(C.leaf), [0.01, 0.28, 0], null, [1.1, 0.35, 1]); add(g, ico(0.03), M(C.white), [0.08, 0.36, 0.06], null, [1, 0.5, 1]);
} },
{ id: 'maple', name: 'Maple', set: 'stone', rar: 2, sz: 1.2, build(g) {
    add(g, cyl(0.06, 0.09, 0.5), M('#6b4d57'), [0, 0.25, 0]);
    [[0, 0.84, 0, 0.36, '#f08a5d'], [0.24, 0.68, 0.1, 0.24, '#f4a66b'], [-0.22, 0.7, -0.06, 0.23, '#e86f5a'], [0.02, 1.05, -0.06, 0.18, '#f4a66b']].forEach(([x, y, z, r, c]) => add(g, ico(r, 1), M(c), [x, y, z]));
    [[0.34, 0.18], [-0.3, 0.28], [0.12, -0.38], [-0.38, -0.12], [0.4, -0.22]].forEach(([x, z], i) => add(g, box(0.07, 0.006, 0.05), M(i % 2 ? '#f08a5d' : '#f4a66b'), [x, 0.006, z], [0, i, 0]));
} },
{ id: 'shishi', name: 'Deer scarer', set: 'stone', rar: 2, sz: 0.7, build(g) {
    add(g, cyl(0.19, 0.14, 0.12, 8), M(C.stone), [0.2, 0.06, 0]); add(g, cyl(0.15, 0.15, 0.01, 8), M('#7fd0e0'), [0.2, 0.115, 0]);
    add(g, cyl(0.02, 0.02, 0.4, 5), M('#7fbd78'), [-0.1, 0.2, 0.08]); add(g, cyl(0.02, 0.02, 0.4, 5), M('#7fbd78'), [-0.1, 0.2, -0.08]); add(g, box(0.02, 0.02, 0.2), M(C.wood), [-0.1, 0.36, 0]);
    add(g, cyl(0.025, 0.025, 0.62, 5), M('#7fbd78'), [-0.36, 0.31, 0]); add(g, cyl(0.018, 0.018, 0.26, 5), M('#9ad48f'), [-0.26, 0.58, 0], [0, 0, -1.1]);
    const tube = grp(g, -0.1, 0.36, 0); add(tube, cyl(0.036, 0.036, 0.5, 6), M('#9ad48f'), [0.08, 0, 0], [0, 0, P / 2]);
    return (night, t, dt, e) => { const k = (t * 0.2 + e.ph) % 1; tube.rotation.z = k < 0.85 ? lerp(0.32, -0.3, k / 0.85) : lerp(-0.3, 0.32, eOutCubic((k - 0.85) / 0.15)); };
} },
{ id: 'zenBridge', name: 'Arched bridge', set: 'stone', rar: 2, sz: 0.4, build(g) {
    add(g, torus(0.42, 0.05, 4, 12, P), M('#e9705f'), [0, 0.01, 0], null, [1, 0.45, 5]);
    [0.25, -0.25].forEach(z => { add(g, torus(0.42, 0.018, 4, 12, P), M('#b94c44'), [0, 0.1, z], null, [1, 0.5, 1]); [0.42, -0.42].forEach(x => { add(g, cyl(0.025, 0.025, 0.22, 5), M('#b94c44'), [x, 0.11, z]); add(g, ico(0.03), M(C.gold), [x, 0.23, z]); }); });
} },
{ id: 'singingBowl', name: 'Singing bowl', set: 'stone', rar: 3, sz: 0.5,
  power: 'Ring it to gather every bit of stardust on the island at once.',
  actLabel: e => (e.st.cd > 0 ? 'Still ringing' : 'Ring'), actReady: e => !(e.st.cd > 0),
  act(e) { e.st.cd = 5; e.st.ring = 1; ringBowl(e); },
  tick(e, dt) { if (e.st.cd > 0) e.st.cd -= dt; if (e.st.ring > 0) e.st.ring = Math.max(0, e.st.ring - dt * 0.4); },
  build(g) {
    add(g, ico(0.24, 1), M(C.coral), [0, 0.06, 0], null, [1.2, 0.3, 1.2]);
    const bm = matCache.bowl || (matCache.bowl = new T.MeshStandardMaterial({ color: col(C.brass), side: T.DoubleSide, flatShading: true, metalness: 0.35, roughness: 0.45 }));
    const bowl = grp(g, 0, 0.22, 0); add(bowl, G('bowl', () => new T.CylinderGeometry(0.27, 0.17, 0.2, 14, 1, true)), bm); add(bowl, cyl(0.17, 0.17, 0.02, 14), bm, [0, -0.095, 0]);
    add(g, cyl(0.02, 0.02, 0.4, 6), M(C.wood), [0.22, 0.36, 0.1], [0, 0, 1.1]); add(g, ico(0.04), M(C.cream), [0.04, 0.45, 0.1]);
    const rm = [0, 1, 2].map(() => addM('#ffd98a', 0)), rings = rm.map(m => add(g, torus(0.3, 0.012, 4, 26), m, [0, 0.34, 0], [P / 2, 0, 0]));
    const s = glow(g, '#ffd98a', 1.6, 0, 0.3, 0);
    return (night, t, dt, e) => {
      const r = e.st.ring || 0;
      rings.forEach((m, j) => { const k = (t * (0.22 + r * 0.9) + j / 3) % 1; m.scale.setScalar(1 + k * (1.6 + r * 9)); rm[j].opacity = (1 - k) * (0.22 + r * 0.6); });
      bowl.scale.setScalar(1 + Math.sin(t * 40) * 0.012 * r); s.material.opacity = 0.14 + r * 0.6;
    };
} },
{ id: 'torii', name: 'Vermilion gate', set: 'stone', rar: 3, sz: 1.15,
  power: 'Golden travelers come three times as often.', build(g) {
    [0.3, -0.3].forEach(x => { add(g, cyl(0.045, 0.055, 0.95, 8), M('#e4604f'), [x, 0.475, 0]); add(g, cyl(0.07, 0.075, 0.08, 8), M(C.ink), [x, 0.04, 0]); });
    add(g, box(0.95, 0.07, 0.11), M('#e4604f'), [0, 0.97, 0]); add(g, box(1.04, 0.04, 0.15), M(C.ink), [0, 1.025, 0]); add(g, box(0.72, 0.05, 0.07), M('#e4604f'), [0, 0.78, 0]); add(g, box(0.08, 0.14, 0.03), M(C.gold), [0, 0.875, 0.03]);
    const lm = glowM('#ffd27a', '#ffb44a'); add(g, cyl(0.004, 0.004, 0.1, 4), M(C.ink), [0, 0.71, 0]); add(g, ico(0.06, 1), lm, [0, 0.62, 0], null, [0.85, 1, 0.85]);
    const sp = []; for (let i = 0; i < 5; i++) { const m = add(g, ico(0.022), basicM('#ffe08a'), [0, 0.4, 0]); m.castShadow = false; sp.push(m); }
    const s = glow(g, '#ffcf70', 1.5, 0, 0.6, 0);
    return (night, t, dt, e) => {
      lm.emissiveIntensity = 0.3 + night; s.material.opacity = 0.15 + night * 0.5;
      sp.forEach((m, i) => { const k = (t * 0.28 + i / 5) % 1; m.position.set(Math.sin(i * 2.3) * 0.16, 0.25 + 0.3 * Math.sin(k * P) + (i % 2) * 0.15, lerp(-0.55, 0.55, k)); m.scale.setScalar(Math.sin(k * P)); });
    };
} },
{ id: 'sunMoonDial', name: 'Sun-and-moon dial', set: 'stone', rar: 4, sz: 1.45,
  power: 'Turn it to bring night or day whenever you like.',
  actLabel: () => (nightG > 0.5 ? 'Bring day' : 'Bring night'), actReady: () => !todGlide, act(e) { flipDay(); e.squash = 0.6; },
  build(g) {
    add(g, cyl(0.3, 0.36, 0.14, 10), M(C.stone2), [0, 0.07, 0]); add(g, cyl(0.22, 0.26, 0.1, 10), M(C.stone), [0, 0.19, 0]); add(g, cyl(0.03, 0.045, 0.3, 6), M(C.brass), [0, 0.39, 0]);
    const w = grp(g, 0, 0.95, 0);
    add(w, torus(0.44, 0.032, 5, 26), M(C.brass)); add(w, cyl(0.42, 0.42, 0.02, 26), tM('#2d245f', 0.6), null, [P / 2, 0, 0]);
    for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; add(w, box(0.02, 0.06, 0.05), M(C.gold), [Math.cos(a) * 0.44, Math.sin(a) * 0.44, 0], [0, 0, a - P / 2]); }
    const sm = glowM('#ffd27a', '#ffc04a'), mm = glowM('#eee9ff', '#bcd3ff');
    const sg = grp(w, 0, 0.25, 0); add(sg, ico(0.09, 1), sm); for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; add(sg, cone(0.025, 0.07, 4), sm, [Math.cos(a) * 0.14, Math.sin(a) * 0.14, 0], [0, 0, a - P / 2]); }
    const mg = grp(w, 0, -0.25, 0); add(mg, ico(0.1, 1), mm); add(mg, ico(0.085, 1), M('#2d245f'), [0.05, 0.03, 0.03]);
    const s1 = glow(w, '#ffc04a', 1.4, 0, 0.25, 0), s2 = glow(w, '#bcd3ff', 1.4, 0, -0.25, 0);
    let ang = 0;
    return (night, t, dt, e) => {
      const n = e.thumb ? 0 : nightG; ang += (n * P - ang) * Math.min(1, dt * 4 + 0.02); w.rotation.z = ang; sg.rotation.z = t * 0.5; mg.rotation.z = -ang; w.rotation.y = Math.sin(t * 0.4) * 0.15;
      sm.emissiveIntensity = 0.35 + (1 - n) * 0.9; mm.emissiveIntensity = 0.15 + n * 1.1; s1.material.opacity = 0.1 + (1 - n) * 0.5; s2.material.opacity = 0.05 + n * 0.6;
    };
} },

/* ---------- Stargazer ---------- */
{ id: 'slate', name: 'Starry slate tile', set: 'stargazer', rar: 1, ground: 1, top: '#5e5596', top2: '#57508e',
  deco(g, rnd) { for (let i = 0; i < 5; i++) add(g, ico(0.02), basicM('#ffe9a8'), [rnd() * 0.8 - 0.4, 0.004, rnd() * 0.8 - 0.4], null, [1, 0.3, 1]).castShadow = false; } },
{ id: 'craterRock', name: 'Crater rock', set: 'stargazer', rar: 1, sz: 0.4, build(g) {
    add(g, ico(0.3, 1), M(C.stone2), [0, 0.15, 0], null, [1.1, 0.6, 1]);
    [[0.05, 0.31, 0.05, 0.09], [-0.14, 0.27, -0.06, 0.06], [0.16, 0.25, -0.12, 0.05]].forEach(([x, y, z, r]) => add(g, ico(r), M('#847aa8'), [x, y, z], null, [1, 0.3, 1]));
} },
{ id: 'antenna', name: 'Antenna', set: 'stargazer', rar: 1, sz: 1.0, build(g) {
    for (let i = 0; i < 3; i++) { const a = i / 3 * TAU; add(g, cyl(0.012, 0.012, 0.32, 4), M(C.dark), [Math.cos(a) * 0.09, 0.14, Math.sin(a) * 0.09], [Math.sin(a) * 0.6, 0, -Math.cos(a) * 0.6]); }
    add(g, cyl(0.015, 0.02, 0.8), M(C.dark), [0, 0.5, 0]); add(g, box(0.26, 0.012, 0.012), M(C.dark), [0, 0.86, 0]); add(g, box(0.18, 0.012, 0.012), M(C.dark), [0, 0.78, 0]);
    add(g, cone(0.11, 0.06, 10), M(C.cream), [0, 0.62, 0.05], [-2.0, 0, 0]);
    const tip = add(g, ico(0.028), basicM('#ff7a6b'), [0, 0.92, 0]);
    return (night, t, dt, e) => { tip.scale.setScalar(Math.sin(t * 3 + e.ph) > 0.3 ? 1 : 0.35); };
} },
{ id: 'starJar', name: 'Star in a jar', set: 'stargazer', rar: 1, night: 1, sz: 0.35, build(g) {
    add(g, cyl(0.11, 0.11, 0.22, 8), tM('#d5ecff', 0.38), [0, 0.11, 0]); add(g, cyl(0.08, 0.08, 0.035, 8), M(C.wood), [0, 0.235, 0]);
    const sm = glowM('#ffe08a', '#ffd04a'), st = grp(g, 0, 0.11, 0); star5(st, sm, 0.033);
    const s = glow(g, '#ffd86a', 1.0, 0, 0.11, 0);
    return (night, t, dt, e) => { st.rotation.y = t * 1.1 + e.ph; st.position.y = 0.11 + Math.sin(t * 1.7 + e.ph) * 0.02; sm.emissiveIntensity = 0.3 + night; s.material.opacity = 0.1 + night * 0.55; };
} },
{ id: 'toyRocket', name: 'Toy rocket', set: 'stargazer', rar: 1, sz: 0.85, build(g) {
    add(g, cyl(0.1, 0.12, 0.42, 8), M(C.cream), [0, 0.36, 0]); add(g, cone(0.1, 0.2, 8), M(C.coral), [0, 0.67, 0]); add(g, cyl(0.06, 0.08, 0.06, 8), M(C.dark), [0, 0.12, 0]);
    for (let i = 0; i < 3; i++) { const a = i / 3 * TAU; add(g, box(0.16, 0.2, 0.03), M(C.coral), [Math.cos(a) * 0.14, 0.14, Math.sin(a) * 0.14], [0, -a, 0]); }
    add(g, ico(0.045), M(C.mint), [0, 0.43, 0.095], null, [1, 1, 0.4]); add(g, cyl(0.103, 0.113, 0.03, 8), M(C.coral), [0, 0.25, 0]);
} },
{ id: 'globe', name: 'Planet globe', set: 'stargazer', rar: 1, sz: 0.7, build(g) {
    add(g, cyl(0.14, 0.16, 0.05, 8), M(C.dark), [0, 0.025, 0]); add(g, cyl(0.02, 0.02, 0.2), M(C.brass), [0, 0.15, 0]);
    const tilt = grp(g, 0, 0.44, 0); tilt.rotation.z = 0.4; const pl = grp(tilt);
    add(pl, ico(0.17, 1), M(C.blue)); [[0.1, 0.09, 0.08], [-0.12, -0.02, 0.1], [0.02, -0.1, -0.13], [-0.05, 0.13, -0.08]].forEach(p => add(pl, ico(0.07), M(C.mint), p, null, [1, 1, 1]));
    add(tilt, torus(0.26, 0.016, 4, 22), M(C.gold), null, [P / 2, 0, 0]);
    return (night, t, dt, e) => { pl.rotation.y = t * 0.5 + e.ph; };
} },
{ id: 'moonRock', name: 'Moon rock', set: 'stargazer', rar: 1, night: 1, sz: 0.4, build(g) {
    const mm = glowM('#d6cff0', '#bcd3ff'); add(g, ico(0.24, 1), mm, [0, 0.14, 0], [0.3, 0.2, 0], [1, 0.8, 1]);
    [[0.08, 0.31, 0.04, 0.06], [-0.1, 0.27, 0.08, 0.045], [0.02, 0.26, -0.14, 0.05]].forEach(([x, y, z, r]) => add(g, ico(r), M('#a79dd0'), [x, y, z], null, [1, 0.3, 1]));
    const s = glow(g, '#bcd3ff', 1.2, 0, 0.18, 0), p = pool(g, '#bcd3ff', 0.9);
    return night => { mm.emissiveIntensity = night * 0.32; s.material.opacity = night * 0.45; p.material.opacity = night * 0.3; };
} },
{ id: 'orrery', name: 'Orrery', set: 'stargazer', rar: 2, sz: 0.7, build(g) {
    add(g, cyl(0.18, 0.2, 0.06, 8), M(C.dark), [0, 0.03, 0]); add(g, cyl(0.02, 0.025, 0.46), M(C.brass), [0, 0.28, 0]); add(g, ico(0.075, 1), basicM('#ffd86a'), [0, 0.56, 0]);
    const arms = [[0.2, 0.5, C.coral, 0.036, 1.4], [0.31, 0.46, C.blue, 0.048, 0.8], [0.41, 0.54, C.mint, 0.03, 0.5]].map(([L, y, c, r, sp]) => { const a = grp(g, 0, y, 0); add(a, box(L, 0.01, 0.01), M(C.brass), [L / 2, 0, 0]); add(a, ico(r, 1), M(c), [L, 0, 0]); return { a, sp }; });
    const s = glow(g, '#ffd86a', 0.9, 0, 0.56, 0); s.material.opacity = 0.45;
    return (night, t, dt, e) => arms.forEach(({ a, sp }, i) => { a.rotation.y = t * sp + i * 2 + e.ph; });
} },
{ id: 'satDish', name: 'Listening dish', set: 'stargazer', rar: 2, sz: 0.8, build(g) {
    add(g, box(0.3, 0.1, 0.3), M(C.stone2), [0, 0.05, 0]); add(g, cyl(0.04, 0.05, 0.26), M(C.dark), [0, 0.23, 0]);
    const h = grp(g, 0, 0.42, 0), d = grp(h); d.rotation.x = -0.75;
    const dm = matCache.dish || (matCache.dish = new T.MeshStandardMaterial({ color: col(C.cream), side: T.DoubleSide, flatShading: true, roughness: 0.8 }));
    add(d, G('dish', () => new T.ConeGeometry(0.3, 0.14, 12, 1, true)), dm, [0, 0.07, 0], [P, 0, 0]); add(d, cyl(0.008, 0.008, 0.24, 4), M(C.dark), [0, 0.12, 0]); add(d, ico(0.03), M(C.coral), [0, 0.25, 0]);
    return (night, t, dt, e) => { h.rotation.y = Math.sin(t * 0.4 + e.ph) * 1.3; };
} },
{ id: 'meteor', name: 'Meteor', set: 'stargazer', rar: 2, night: 1, sz: 0.45, build(g) {
    add(g, cyl(0.42, 0.42, 0.008, 10), tM('#4a3d6b', 0.4), [0, 0.008, 0]); add(g, ico(0.27), M('#4a4266'), [0, 0.16, 0], [0.5, 0.3, 0.2], [1.1, 0.8, 1]);
    const em = glowM('#ff9d6b', '#ff7a3c'); [[0.14, 0.3, 0.08], [-0.16, 0.22, 0.12], [0.02, 0.2, -0.24], [0.22, 0.14, -0.1], [-0.05, 0.36, -0.02], [-0.2, 0.12, -0.14]].forEach((p, i) => add(g, ico(0.055), em, p, [i, i * 2, 0]));
    const s = glow(g, '#ff8a4c', 1.3, 0, 0.2, 0), p = pool(g, '#ff8a4c', 0.9);
    return (night, t, dt, e) => { const b = 0.8 + 0.2 * Math.sin(t * 2.3 + e.ph); em.emissiveIntensity = (0.3 + night * 0.9) * b; s.material.opacity = (0.08 + night * 0.5) * b; p.material.opacity = night * 0.3; };
} },
{ id: 'starWell', name: 'Star well', set: 'stargazer', rar: 3, sz: 1.0,
  power: 'Fills with stardust on its own. Scoop it out whenever you like.',
  actLabel: e => 'Scoop ' + Math.floor(e.st.fill || 0), actReady: e => (e.st.fill || 0) >= 1,
  act(e) { scoopWell(e); }, tick(e, dt) { e.st.fill = Math.min(40, (e.st.fill || 0) + dt / 8); },
  build(g) {
    add(g, cyl(0.3, 0.33, 0.26, 10), M(C.stone), [0, 0.13, 0]); add(g, torus(0.29, 0.045, 5, 12), M(C.stone2), [0, 0.26, 0], [P / 2, 0, 0]);
    const lm = glowM('#ffe9a8', '#ffd04a'), liq = add(g, cyl(0.25, 0.25, 0.02, 10), lm, [0, 0.12, 0]);
    add(g, cyl(0.02, 0.02, 0.52, 5), M(C.wood), [0.27, 0.5, 0]); add(g, cyl(0.02, 0.02, 0.52, 5), M(C.wood), [-0.27, 0.5, 0]); add(g, box(0.6, 0.03, 0.03), M(C.wood), [0, 0.74, 0]);
    add(g, cone(0.42, 0.2, 4), M(C.coral), [0, 0.87, 0], [0, P / 4, 0], [1, 1, 0.7]); add(g, cyl(0.004, 0.004, 0.2, 4), M(C.cream), [0, 0.64, 0]); add(g, cyl(0.05, 0.04, 0.07, 6), M(C.wood2), [0, 0.52, 0]);
    const sp = []; for (let i = 0; i < 6; i++) { const m = add(g, ico(0.022), basicM('#fff3b0'), [0, 0.3, 0]); m.castShadow = false; sp.push(m); }
    const s = glow(g, '#ffd86a', 1.8, 0, 0.3, 0), p = pool(g, '#ffd86a', 1.2);
    return (night, t, dt, e) => {
      const f = (e.thumb ? 30 : e.st.fill || 0) / 40; liq.position.y = 0.08 + f * 0.17; lm.emissiveIntensity = 0.25 + f * 1.3;
      sp.forEach((m, i) => { const k = (t * 0.4 + i / 6) % 1, a = i * 2.4; m.position.set(Math.cos(a) * 0.14, liq.position.y + k * 0.5, Math.sin(a) * 0.14); m.scale.setScalar(0.001 + Math.sin(k * P) * (0.25 + f)); });
      s.material.opacity = 0.12 + f * 0.55; p.material.opacity = f * (0.12 + night * 0.25);
    };
} },
{ id: 'wishLantern', name: 'Wish lantern', set: 'stargazer', rar: 3, sz: 1.25,
  power: 'Capsules are twice as likely to hold something you have not found.', build(g) {
    add(g, ico(0.1), M(C.stone2), [0, 0.04, 0], null, [1.2, 0.5, 1]);
    const sway = grp(g, 0, 0.06, 0); add(sway, cyl(0.004, 0.004, 0.74, 4), M(C.cream), [0, 0.37, 0]);
    const L = grp(sway, 0, 0.92, 0), lm = glowM('#fff0d0', '#ffb45a');
    add(L, cyl(0.16, 0.11, 0.3, 8), lm); add(L, cyl(0.11, 0.16, 0.03, 8), M(C.coral), [0, 0.165, 0]); add(L, torus(0.11, 0.012, 4, 12), M(C.coral), [0, -0.15, 0], [P / 2, 0, 0]); add(L, ico(0.03), basicM('#ffe08a'), [0, -0.1, 0]);
    add(L, box(0.05, 0.09, 0.006), M(C.coral), [0.07, -0.24, 0]); add(L, box(0.05, 0.09, 0.006), M(C.mint), [-0.06, -0.26, 0.02]);
    const s = glow(sway, '#ffb45a', 2.0, 0, 0.92, 0), p = pool(g, '#ffb45a', 1.3);
    return (night, t, dt, e) => {
      sway.rotation.z = Math.sin(t * 0.6 + e.ph) * 0.07; sway.rotation.x = Math.cos(t * 0.45 + e.ph) * 0.05; L.position.y = 0.92 + Math.sin(t * 0.9 + e.ph) * 0.04;
      const f = 0.9 + 0.1 * Math.sin(t * 8); lm.emissiveIntensity = (0.75 + night * 0.6) * f; s.material.opacity = (0.3 + night * 0.45) * f; p.material.opacity = night * 0.35;
    };
} },
{ id: 'cometCatcher', name: 'Comet catcher', set: 'stargazer', rar: 4, sz: 1.5,
  power: 'Every two and a half minutes it pulls down a comet, and a free capsule with it.',
  tick(e, dt) { e.st.charge = (e.st.charge == null ? 0.7 : e.st.charge) + dt / 150; if (e.st.charge >= 1) { e.st.charge = 0; cometEvent(e); } },
  build(g) {
    add(g, cyl(0.36, 0.4, 0.42, 10), M(C.cream), [0, 0.21, 0]); add(g, cyl(0.385, 0.385, 0.04, 10), M(C.dark), [0, 0.43, 0]); add(g, dome(0.36, 10), M('#b9a2f2'), [0, 0.45, 0]);
    add(g, box(0.1, 0.34, 0.3), M(C.ink), [0, 0.62, 0.2], [-0.75, 0, 0]); add(g, box(0.12, 0.2, 0.02), M(C.dark), [0, 0.1, 0.39]);
    const lights = []; for (let i = 0; i < 8; i++) { const a = i / 8 * TAU + 0.4, m = glowM('#fff3c4', '#ffd04a'); add(g, ico(0.03), m, [Math.cos(a) * 0.395, 0.43, Math.sin(a) * 0.395]); lights.push(m); }
    const arm = grp(g, 0, 0.72, 0), tilt = grp(arm); tilt.rotation.z = -0.55;
    add(tilt, cyl(0.016, 0.022, 0.6, 5), M(C.brass), [0, 0.3, 0]); add(tilt, torus(0.26, 0.022, 5, 22), M(C.gold), [0, 0.62, 0], [P / 2, 0, 0]);
    const nm = addM('#bcd3ff', 0.2); add(tilt, cyl(0.25, 0.25, 0.004, 22), nm, [0, 0.62, 0]);
    const sp = []; for (let i = 0; i < 4; i++) { const m = add(tilt, ico(0.022), basicM('#ffffff'), [0, 0.62, 0]); m.castShadow = false; sp.push(m); }
    const s = glow(tilt, '#bcd3ff', 1.6, 0, 0.62, 0);
    return (night, t, dt, e) => {
      const c = e.thumb ? 0.75 : e.st.charge || 0;
      lights.forEach((m, i) => { m.emissiveIntensity = i / 8 < c ? 1.3 : 0.04; }); arm.rotation.y = t * 0.3 + e.ph; nm.opacity = 0.1 + c * 0.4; s.material.opacity = 0.1 + c * 0.55;
      sp.forEach((m, i) => { const a = t * 2 + i / 4 * TAU; m.position.set(Math.cos(a) * 0.26, 0.62 + Math.sin(t * 3 + i) * 0.04, Math.sin(a) * 0.26); m.scale.setScalar(c * (0.6 + 0.4 * Math.sin(t * 6 + i))); });
    };
} },

/* ---------- Fairground ---------- */
{ id: 'checker', name: 'Checker tile', set: 'fair', rar: 1, ground: 1, top: '#f6c9d8', top2: '#fdf0e2' },
{ id: 'balloons', name: 'Balloon bunch', set: 'fair', rar: 1, sz: 1.15, build(g) {
    add(g, box(0.12, 0.08, 0.12), M(C.dark), [0, 0.04, 0]);
    const ps = [[-0.28, 0.8, C.coral], [0, 0.95, C.gold], [0.26, 0.72, C.mint]].map(([rz, L, c]) => { const p = grp(g, 0, 0.08, 0); p.rotation.z = rz; add(p, cyl(0.004, 0.004, L, 4), M(C.cream), [0, L / 2, 0]); add(p, ico(0.14, 1), M(c), [0, L + 0.12, 0], null, [1, 1.2, 1]); return { p, rz }; });
    return (night, t, dt, e) => ps.forEach(({ p, rz }, i) => { p.rotation.z = rz + Math.sin(t * 1.1 + i * 1.7 + e.ph) * 0.07; p.rotation.x = Math.cos(t * 0.9 + i + e.ph) * 0.06; });
} },
{ id: 'bunting', name: 'Bunting', set: 'fair', rar: 1, sz: 0.9, build(g) {
    [0.42, -0.42].forEach(x => { add(g, cyl(0.02, 0.025, 0.85), M(C.cream), [x, 0.425, 0]); add(g, ico(0.03), M(C.gold), [x, 0.87, 0]); });
    add(g, box(0.84, 0.008, 0.008), M(C.ink), [0, 0.8, 0]);
    const fl = [C.coral, C.gold, C.mint, C.lilac, C.coral].map((c, i) => { const p = grp(g, -0.3 + i * 0.15, 0.8, 0); add(p, cone(0.06, 0.14, 3), M(c), [0, -0.07, 0], [P, 0, 0], [1, 1, 0.1]); return p; });
    return (night, t, dt, e) => fl.forEach((p, i) => { p.rotation.x = Math.sin(t * 2.4 + i * 0.9 + e.ph) * 0.3; });
} },
{ id: 'blocks', name: 'Toy blocks', set: 'fair', rar: 1, sz: 0.65, build(g) {
    add(g, box(0.26, 0.26, 0.26), M(C.coral), [-0.1, 0.13, 0.02], [0, 0.2, 0]); add(g, box(0.24, 0.24, 0.24), M(C.mint), [0.19, 0.12, -0.05], [0, -0.3, 0]);
    add(g, box(0.22, 0.22, 0.22), M(C.gold), [0.03, 0.37, 0], [0, 0.5, 0]); add(g, cone(0.15, 0.16, 4), M(C.lilac), [0.03, 0.56, 0], [0, 0.5 + P / 4, 0]);
} },
{ id: 'rockingHorse', name: 'Rocking horse', set: 'fair', rar: 1, sz: 0.65, build(g) {
    const r = grp(g, 0, 0.3, 0);
    [0.1, -0.1].forEach(z => add(r, torus(0.3, 0.02, 4, 10, 1.9), M(C.coral), [0, 0, z], [0, 0, -P / 2 - 0.95]));
    add(r, box(0.34, 0.14, 0.14), M(C.cream), [0, 0.04, 0]); [[0.12, 0.05], [-0.12, 0.05], [0.12, -0.05], [-0.12, -0.05]].forEach(([x, z]) => add(r, box(0.035, 0.22, 0.035), M(C.cream), [x, -0.12, z]));
    add(r, box(0.1, 0.2, 0.1), M(C.cream), [0.19, 0.17, 0], [0, 0, -0.4]); add(r, box(0.13, 0.08, 0.09), M(C.cream), [0.27, 0.22, 0]); add(r, box(0.03, 0.18, 0.04), M(C.coral), [0.13, 0.2, 0], [0, 0, -0.4]);
    add(r, cone(0.03, 0.14, 4), M(C.coral), [-0.2, 0.06, 0], [0, 0, 2]); add(r, box(0.12, 0.03, 0.15), M(C.coral), [-0.02, 0.12, 0]);
    return (night, t, dt, e) => { r.rotation.z = Math.sin(t * 2 + e.ph) * 0.16; };
} },
{ id: 'pinwheel', name: 'Pinwheel', set: 'fair', rar: 1, sz: 0.8, build(g) {
    add(g, cyl(0.012, 0.015, 0.7), M(C.cream), [0, 0.35, 0]);
    const h = grp(g, 0, 0.68, 0.03);
    [C.coral, C.gold, C.mint, C.lilac].forEach((c, i) => { const a = i * P / 2; add(h, cone(0.075, 0.2, 3), M(c), [Math.cos(a) * 0.09, Math.sin(a) * 0.09, 0], [0, 0, a - P / 2 + 0.5], [1, 1, 0.15]); });
    add(h, ico(0.022), M(C.gold), [0, 0, 0.02]);
    return (night, t, dt, e) => { h.rotation.z = t * 4 + e.ph; };
} },
{ id: 'gumball', name: 'Gumball machine', set: 'fair', rar: 1, sz: 0.7, build(g) {
    add(g, cyl(0.14, 0.17, 0.2, 8), M(C.coral), [0, 0.1, 0]); add(g, box(0.06, 0.05, 0.02), M(C.ink), [0, 0.09, 0.16]); add(g, cyl(0.11, 0.14, 0.04, 8), M(C.cream), [0, 0.22, 0]);
    [[0, 0.33, 0, C.gold], [0.07, 0.36, 0.05, C.mint], [-0.07, 0.35, 0.03, C.lilac], [0.02, 0.4, -0.07, C.coral], [-0.03, 0.43, 0.06, C.blue], [0.06, 0.45, -0.02, C.gold], [-0.06, 0.47, -0.05, C.mint]].forEach(([x, y, z, c]) => add(g, ico(0.04), M(c), [x, y, z]));
    add(g, ico(0.19, 1), tM('#e8f6ff', 0.3), [0, 0.42, 0]); add(g, cyl(0.07, 0.1, 0.04, 8), M(C.coral), [0, 0.62, 0]); add(g, ico(0.03), M(C.gold), [0, 0.66, 0]);
} },
{ id: 'kite', name: 'Kite', set: 'fair', rar: 2, sz: 1.4, build(g) {
    add(g, cone(0.025, 0.07, 4), M(C.wood), [-0.2, 0.035, 0]); add(g, cyl(0.004, 0.004, 1.2, 4), M(C.cream), [0.02, 0.6, 0], [0, 0, -0.38]);
    const k = grp(g, 0.24, 1.16, 0);
    add(k, G('kite', () => new T.OctahedronGeometry(0.2)), M(C.coral), null, [0, 0, -0.3], [0.8, 1.15, 0.06]); add(k, box(0.012, 0.44, 0.02), M(C.cream), null, [0, 0, -0.3]);
    const tl = [C.mint, C.gold, C.mint].map((c, i) => add(k, ico(0.03), M(c), [-0.1 - i * 0.05, -0.28 - i * 0.1, 0], null, [1.4, 0.7, 0.5]));
    return (night, t, dt, e) => { k.position.set(0.24 + Math.sin(t * 0.8 + e.ph) * 0.05, 1.16 + Math.sin(t * 1.3 + e.ph) * 0.04, 0); k.rotation.z = Math.sin(t * 1.1 + e.ph) * 0.14; tl.forEach((m, i) => { m.position.x = -0.1 - i * 0.05 + Math.sin(t * 3 + i) * 0.03; }); };
} },
{ id: 'jackBox', name: 'Jack-in-the-box', set: 'fair', rar: 2, sz: 0.75, build(g) {
    add(g, box(0.3, 0.26, 0.3), M(C.coral), [0, 0.13, 0]); add(g, box(0.31, 0.04, 0.31), M(C.gold), [0, 0.03, 0]); add(g, box(0.31, 0.03, 0.31), M(C.gold), [0, 0.25, 0]);
    add(g, cyl(0.012, 0.012, 0.1, 4), M(C.dark), [0.19, 0.14, 0], [0, 0, P / 2]); add(g, ico(0.025), M(C.gold), [0.24, 0.17, 0]);
    const lid = grp(g, 0, 0.27, -0.15); add(lid, box(0.3, 0.03, 0.3), M(C.coral), [0, 0, 0.15]);
    const j = grp(g, 0, 0.2, 0); [0, 1, 2, 3].forEach(i => add(j, torus(0.06, 0.012, 4, 10), M(C.cream), [0, 0.03 + i * 0.045, 0], [P / 2, 0, 0]));
    add(j, ico(0.09, 1), M(C.cream), [0, 0.27, 0]); add(j, cone(0.07, 0.15, 6), M(C.mint), [0, 0.4, 0]); add(j, ico(0.025), M(C.coral), [0, 0.27, 0.09]); add(j, ico(0.025), M(C.gold), [0, 0.48, 0]);
    return (night, t, dt, e) => { const k = (t * 0.2 + e.ph * 0.1) % 1, up = k < 0.55 ? 0 : Math.sqrt(Math.sin((k - 0.55) / 0.45 * P)); j.position.y = 0.02 + up * 0.26; j.scale.set(1, 0.25 + up * 0.75, 1); j.rotation.z = Math.sin(t * 9) * 0.1 * up; lid.rotation.x = -up * 1.9; };
} },
{ id: 'bubbleMachine', name: 'Bubble machine', set: 'fair', rar: 2, sz: 0.9, build(g) {
    add(g, box(0.3, 0.04, 0.24), M(C.dark), [0, 0.02, 0]); add(g, cyl(0.03, 0.03, 0.16), M(C.dark), [0, 0.11, 0]); add(g, box(0.26, 0.2, 0.2), M(C.mint), [0, 0.28, 0]);
    add(g, torus(0.06, 0.012, 4, 10), M(C.gold), [0.15, 0.3, 0], [0, P / 2, 0]); add(g, ico(0.03), M(C.coral), [-0.05, 0.4, 0.05]);
    const bs = []; for (let i = 0; i < 8; i++) bs.push(add(g, ico(0.05, 1), tM('#e3f6ff', 0.4), [0.2, 0.3, 0]));
    return (night, t, dt, e) => bs.forEach((m, i) => { const k = (t * 0.2 + i / 8) % 1; m.position.set(0.2 + k * 0.22 + Math.sin(i * 1.3) * 0.06, 0.3 + k * 0.95, Math.sin(k * 4 + i) * 0.14 + (i % 3 - 1) * 0.07); m.scale.setScalar((0.35 + k * 1.2) * (k > 0.93 ? (1 - k) / 0.07 : 1) + 0.001); });
} },
{ id: 'luckyDie', name: 'Lucky die', set: 'fair', rar: 3, sz: 1.0,
  power: 'One capsule in six holds a second find.', build(g) {
    add(g, cyl(0.16, 0.2, 0.1, 8), M(C.dark), [0, 0.05, 0]); add(g, ico(0.16, 1), M(C.coral), [0, 0.12, 0], null, [1.1, 0.3, 1.1]);
    const d = grp(g, 0, 0.62, 0); add(d, box(0.34, 0.34, 0.34), M(C.cream));
    const Lp = { 1: [[0, 0]], 2: [[-1, -1], [1, 1]], 3: [[-1, -1], [0, 0], [1, 1]], 4: [[-1, -1], [1, 1], [-1, 1], [1, -1]], 5: [[-1, -1], [1, 1], [-1, 1], [1, -1], [0, 0]], 6: [[-1, -1], [1, 1], [-1, 1], [1, -1], [-1, 0], [1, 0]] };
    [[[1, 0, 0], [0, 1, 0], [0, 0, 1], 1], [[-1, 0, 0], [0, 1, 0], [0, 0, 1], 6], [[0, 1, 0], [1, 0, 0], [0, 0, 1], 2], [[0, -1, 0], [1, 0, 0], [0, 0, 1], 5], [[0, 0, 1], [1, 0, 0], [0, 1, 0], 3], [[0, 0, -1], [1, 0, 0], [0, 1, 0], 4]].forEach(([n, u, v, c]) => Lp[c].forEach(([a, b]) => {
      add(d, ico(0.034), basicM('#ec7f72'), [0, 1, 2].map(k => n[k] * 0.172 + u[k] * a * 0.09 + v[k] * b * 0.09), null, [n[0] ? 0.3 : 1, n[1] ? 0.3 : 1, n[2] ? 0.3 : 1]).castShadow = false; }));
    const sp = []; for (let i = 0; i < 4; i++) { const m = add(g, ico(0.022), basicM('#fff3b0'), [0, 0.6, 0]); m.castShadow = false; sp.push(m); }
    const s = glow(g, '#ffd86a', 1.8, 0, 0.62, 0);
    return (night, t, dt, e) => {
      const fast = e.st && e.st.roll > 0 ? 9 : 1; if (fast > 1) e.st.roll -= dt;
      d.rotation.x += dt * 0.5 * fast; d.rotation.y += dt * 0.7 * fast; if (e.thumb) d.rotation.set(0.5, 0.7, 0); d.position.y = 0.62 + Math.sin(t * 1.3 + e.ph) * 0.05;
      sp.forEach((m, i) => { const a = -t * 1.5 + i / 4 * TAU; m.position.set(Math.cos(a) * 0.36, 0.62 + Math.sin(t * 2 + i * 2) * 0.16, Math.sin(a) * 0.36); m.scale.setScalar(0.6 + 0.4 * Math.sin(t * 5 + i)); });
      s.material.opacity = 0.22 + 0.08 * Math.sin(t * 2) + (fast > 1 ? 0.4 : 0);
    };
} },
{ id: 'prizeBooth', name: 'Prize booth', set: 'fair', rar: 3, sz: 1.3,
  power: 'Everything you sell is worth twice as much.', build(g) {
    add(g, box(0.72, 0.36, 0.3), M(C.coral), [0, 0.18, 0.12]); [-0.2, 0, 0.2].forEach(x => add(g, box(0.1, 0.365, 0.305), M(C.cream), [x, 0.18, 0.12]));
    add(g, box(0.78, 0.03, 0.36), M(C.cream), [0, 0.375, 0.12]); add(g, box(0.72, 0.92, 0.04), M(C.cream), [0, 0.46, -0.2]);
    [0.35, -0.35].forEach(x => add(g, cyl(0.02, 0.02, 0.95, 5), M(C.wood), [x, 0.475, 0.27]));
    add(g, box(0.82, 0.04, 0.58), M(C.coral), [0, 0.98, 0.04], [0.18, 0, 0]); [-0.3, -0.1, 0.1, 0.3].forEach(x => add(g, box(0.09, 0.045, 0.585), M(C.cream), [x, 0.98, 0.04], [0.18, 0, 0]));
    add(g, box(0.6, 0.02, 0.1), M(C.wood), [0, 0.62, -0.14]); add(g, ico(0.06, 1), M(C.mint), [-0.18, 0.69, -0.14]); add(g, ico(0.06, 1), M(C.lilac), [0.18, 0.69, -0.14]);
    const pz = grp(g, 0, 0.71, -0.14); pz.scale.setScalar(0.6); star5(pz, M(C.gold), 0.07);
    const bulbs = []; for (let i = 0; i < 7; i++) { const m = glowM('#fff3c4', '#ffc04a'); add(g, ico(0.03), m, [-0.36 + i * 0.12, 0.9, 0.32]); bulbs.push(m); }
    const top = grp(g, 0, 1.2, -0.05), tm = glowM('#ffd27a', '#ffc04a'); star5(top, tm, 0.08);
    const s = glow(g, '#ffc04a', 1.6, 0, 1.0, 0.2);
    return (night, t, dt, e) => { bulbs.forEach((m, i) => { m.emissiveIntensity = (Math.floor(t * 4) + i) % 3 === 0 ? 1.4 : 0.15; }); top.rotation.y = t * 1.2 + e.ph; tm.emissiveIntensity = 0.4 + night * 0.6; s.material.opacity = 0.18 + night * 0.4; };
} },
{ id: 'carousel', name: 'Carousel', set: 'fair', rar: 4, size: 2, scale: 1, sz: 2.0,
  power: 'Play it, and every traveler dances and drops stardust on the beat.',
  actLabel: e => (e.st.play > 0 ? 'Playing' : e.st.cd > 0 ? 'Winding up' : 'Play'), actReady: e => !(e.st.play > 0) && !(e.st.cd > 0),
  act(e) { e.st.play = 7; e.st.cd = 40; playCarousel(e); },
  tick(e, dt) { if (e.st.play > 0) e.st.play -= dt; else if (e.st.cd > 0) e.st.cd -= dt; },
  build(g) {
    add(g, cyl(0.93, 0.95, 0.05, 14), M(C.coral), [0, 0.025, 0]); add(g, cyl(0.88, 0.9, 0.1, 14), M(C.cream), [0, 0.09, 0]);
    add(g, cyl(0.08, 0.1, 1.3, 8), M(C.cream), [0, 0.78, 0]); add(g, cyl(0.19, 0.19, 0.5, 8), M(C.gold), [0, 0.62, 0]);
    add(g, cyl(1.0, 1.0, 0.09, 14), M(C.cream), [0, 1.36, 0]); add(g, cyl(0.5, 1.0, 0.26, 14), M(C.coral), [0, 1.53, 0]); add(g, cone(0.5, 0.28, 14), M(C.cream), [0, 1.8, 0]); add(g, ico(0.08, 1), M(C.gold), [0, 1.97, 0]);
    const bulbs = []; for (let i = 0; i < 14; i++) { const a = i / 14 * TAU, m = glowM('#fff3c4', '#ffc04a'); add(g, ico(0.04), m, [Math.cos(a) * 1.0, 1.29, Math.sin(a) * 1.0]); bulbs.push(m); }
    const spin = grp(g), horses = [C.cream, C.pink, C.mint, C.lilac].map((c, i) => {
      const a = i * P / 2; add(spin, cyl(0.015, 0.015, 1.2, 5), M(C.gold), [Math.cos(a) * 0.6, 0.74, Math.sin(a) * 0.6]);
      const h = grp(spin, Math.cos(a) * 0.6, 0.5, Math.sin(a) * 0.6); h.rotation.y = P / 2 - a;
      add(h, box(0.28, 0.13, 0.11), M(c)); add(h, box(0.09, 0.17, 0.09), M(c), [0.16, 0.11, 0], [0, 0, -0.4]); add(h, box(0.11, 0.07, 0.08), M(c), [0.23, 0.16, 0]);
      [[0.1, 0.04], [-0.1, 0.04], [0.1, -0.04], [-0.1, -0.04]].forEach(([x, z], j) => add(h, box(0.03, 0.16, 0.03), M(c), [x, -0.13, z], [0, 0, j < 2 ? 0.3 : -0.3]));
      add(h, box(0.03, 0.15, 0.04), M(C.coral), [0.1, 0.14, 0], [0, 0, -0.4]); add(h, box(0.1, 0.03, 0.12), M(C.gold), [-0.02, 0.08, 0]); add(h, cone(0.025, 0.12, 4), M(C.coral), [-0.17, 0.02, 0], [0, 0, 2]);
      return h;
    });
    const s = glow(g, '#ffc04a', 3.4, 0, 1.2, 0), p = pool(g, '#ffc04a', 2.2); let ang = 0;
    return (night, t, dt, e) => {
      const play = e.st && e.st.play > 0; ang += dt * (play ? 2.6 : 0.3); spin.rotation.y = ang;
      horses.forEach((h, i) => { h.position.y = 0.5 + Math.sin(ang * 3 + i * P / 2) * 0.1; });
      bulbs.forEach((m, i) => { m.emissiveIntensity = play ? ((Math.floor(t * 8) + i) % 2 ? 1.5 : 0.3) : 0.12 + night * 0.9; });
      s.material.opacity = play ? 0.55 : 0.08 + night * 0.4; p.material.opacity = play ? 0.4 : night * 0.25;
    };
} }
];
const DEF = {}; ITEMS.forEach(d => { DEF[d.id] = d; });
const SPECIAL_COUNT = ITEMS.filter(d => d.rar >= 3).length;

function buildCapsule(g, rar) {
  const body = rar === 4 ? C.gold : C.cream, band = [0, C.gold, '#7fdcbc', C.coral, C.white][rar], gl = [0, '#ffd98a', '#8ff0d0', '#ff9d8a', '#ffe9a8'][rar];
  add(g, ico(0.2, 1), M(body), [0, 0.2, 0], null, [1, 1.08, 1]);
  add(g, torus(0.2, 0.032, 5, 14), M(band), [0, 0.2, 0], [P / 2, 0, 0]);
  add(g, cyl(0.012, 0.012, 0.1, 4), M(C.dark), [0, 0.44, 0]); add(g, ico(0.045), basicM(gl), [0, 0.5, 0]);
  const s = glow(g, gl, rar >= 3 ? 2.2 : 1.5, 0, 0.3, 0);
  const tg = G('trail', () => { const c = new T.ConeGeometry(0.16, 2.6, 8, 1, true); c.translate(0, 1.3, 0); return c; });
  const trail = new T.Mesh(tg, addM(gl, 0.4)); trail.position.y = 0.3; g.add(trail);
  let pillar = null, sp = [];
  if (rar >= 3) { for (let i = 0; i < 4; i++) { const m = add(g, ico(0.022), basicM(gl), [0, 0.3, 0]); m.castShadow = false; sp.push(m); } }
  if (rar === 4) { pillar = new T.Mesh(G('pillar', () => new T.CylinderGeometry(0.1, 0.16, 7, 10, 1, true)), addM('#ffe9a8', 0.22)); pillar.position.y = 3.7; g.add(pillar); }
  return (night, t, dt, e) => {
    s.material.opacity = (rar >= 3 ? 0.6 : 0.4) + 0.2 * Math.sin(t * 3 + e.ph);
    trail.visible = e.fallH > 0.05; g.rotation.z = e.fallH > 0 ? 0 : Math.sin(t * 2.2 + e.ph) * 0.07;
    sp.forEach((m, i) => { const a = t * 2.4 + i / 4 * TAU; m.position.set(Math.cos(a) * 0.32, 0.25 + Math.sin(t * 3 + i * 2) * 0.12, Math.sin(a) * 0.32); });
    if (pillar) pillar.material.opacity = 0.16 + 0.08 * Math.sin(t * 4);
  };
}
