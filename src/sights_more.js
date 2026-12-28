/* ---------------- Theseustempel, Volkstheater, Rossauer Kaserne (metres; x right, y up, z towards the front) ---------------- */
/* a rectangle of wall with its top face */
const slab = (G, x0, x1, z0, z1, y0, y1, m, top) => KIT.prism(G, KIT.rect(x0, x1, z0, z1), y0, y1, m, top || m);

/* Theseustempel (Peter Nobile, 1819-1823), after the Hephaisteion: three steps, a ring of Doric columns (6 x 10 on this outline), triglyph frieze, two pediments */
BUILD.theseus = G => {
  const K = KIT, c = 0xede9df, st = K.stone(c, 0.3), dk = K.stone(0x5a4a34, 0.2, { rough: 0.6, metal: 0.3 }), roof = K.seam(0xd2cfc6);
  for (let i = 0; i < 3; i++) { const d = i * 0.36; slab(G, -7.45 + d, 7.45 - d, -12.75 + d, 12.75 - d, i ? i * 0.38 : -1, (i + 1) * 0.38, st); }
  const y0 = 1.14, H = 5.6, X = 5.9, Z = 11.2, shaft = H - 0.55;
  /* one fluted shaft without a base, echinus and square abacus */
  const flute = (r, h) => { let g = new THREE.CylinderGeometry(r * 0.78, r, h, 40, 4, true); const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) { const k = i % 41, f = k % 2 ? 0.93 : 1, bulge = 1 + 0.035 * Math.sin((p.getY(i) / h + 0.5) * Math.PI); p.setXYZ(i, p.getX(i) * f * bulge, p.getY(i), p.getZ(i) * f * bulge); }
    g = g.toNonIndexed(); g.computeVertexNormals(); return g; };
  const big = flute(0.55, shaft), column = (x, z, s = 1) => { put(G, s === 1 ? big : flute(0.55 * s, shaft), st, x, y0 + shaft / 2, z); cyl(G, 0.44 * s, 0.68 * s, 0.28, st, x, y0 + shaft, z, 20); box(G, 1.4 * s, 0.27, 1.4 * s, st, x, y0 + shaft + 0.28, z); };
  for (let i = 0; i < 6; i++) for (const z of [-Z, Z]) column(-X + i * 2 * X / 5, z);
  for (let j = 1; j < 9; j++) for (const x of [-X, X]) column(x, -Z + j * 2 * Z / 9);
  /* cella with its door, two columns in the porch */
  const ashlar = K.facade({ B: 2.4, H: H, base: c, px: 60 }, p => { for (let y = 0, k = 0; y < H; y += 0.55, k++) { p.R(0, y, 2.4, 0.035, 0.8); p.R((k % 2) * 1.2 + 0.3, y, 0.035, 0.55, 0.82); } });
  K.walls(G, K.rect(-3.5, 3.5, -8.2, 6.6), y0, y0 + H, ashlar);
  box(G, 2.6, 4.3, 0.16, st, 0, y0, 6.62); box(G, 2, 3.9, 0.16, dk, 0, y0, 6.7); box(G, 0.06, 3.9, 0.04, K.M.gold(), 0, y0, 6.8); box(G, 3, 0.3, 0.45, st, 0, y0 + 4.3, 6.75);
  for (const x of [-1.3, 1.3]) column(x, 8.6, 0.9);
  for (const x of [-3.2, 3.2]) box(G, 0.6, H, 2.4, st, x, y0, 7.6);
  /* architrave, frieze with triglyphs and metopes, cornice */
  const y1 = y0 + H, W = X + 0.6, D = Z + 0.6;
  slab(G, -W, W, -D, D, y1, y1 + 0.62, st);
  const frieze = K.facade({ B: 1.2, H: 0.75, base: c, px: 100, noise: 0.3 }, p => { p.R(0, 0, 1.2, 0.75, 0.9); for (const x of [0, 0.96]) { p.R(x, 0, 0.24, 0.75, 1.05); p.R(x + 0.07, 0.04, 0.035, 0.62, 0.55); p.R(x + 0.16, 0.04, 0.035, 0.62, 0.55); }
    p.R(0.34, 0.12, 0.52, 0.48, 0.8); p.R(0.48, 0.16, 0.16, 0.36, 1.04); p.R(0.56, 0.3, 0.2, 0.14, 1.0); p.R(0, 0.66, 1.2, 0.09, 1.08); p.R(0, 0, 1.2, 0.045, 0.7); });
  K.walls(G, K.rect(-W, W, -D, D), y1 + 0.62, y1 + 1.37, frieze);
  const y2 = y1 + 1.37;
  slab(G, -W - 0.45, W + 0.45, -D - 0.45, D + 0.45, y2, y2 + 0.3, st);
  const y3 = y2 + 0.3, h = 1.75, e = W + 0.45, f = D + 0.3;
  K.gable(G, -e, e, -f, f, y3, h, roof, st);
  for (const z of [-f - 0.05, f + 0.05]) { for (const s of [-1, 1]) beam(G, [s * (e + 0.05), y3 + 0.1, z], [0, y3 + h + 0.12, z], 0.17, st, 6); box(G, 0.45, 0.6, 0.35, st, 0, y3 + h + 0.15, z); for (const s of [-1, 1]) box(G, 0.4, 0.45, 0.35, st, s * e, y3 + 0.1, z); }
};

/* Volkstheater (Fellner & Helmer, 1889): cream historicist front with a columned pavilion and pediment, octagonal dome over the house, stage tower behind */
BUILD.volkst = (G, S) => {
  const K = KIT, c = 0xeee6d2, st = K.stone(c, 0.35), bal = K.balM(c), cu = K.M.copper(0x6f9487), slate = K.seam(0x6a7376), gold = K.M.gold(), O = S.out[0][0].map((v, i) => i % 2 ? Math.min(v, 33.2) : v);      // the low porch in front is built separately
  const part = id => K.partOf(S, id).p[0];
  const wall = K.facade({ B: 4.2, H: 15, base: c }, p => { p.rustic(0, 5.4, 0.6); p.win(2.1, 0.6, 2, 3.8, { arch: 0.5, key: 1, wood: '#4c3829' }); p.band(5.6, 0.7, 1.1); p.win(2.1, 6.8, 1.9, 4.4, { arch: 0.5, key: 1 }); p.pil(0.2, 6, 12.6, 0.42); p.pil(4.0, 6, 12.6, 0.42);
    p.band(12.6, 0.6, 1.1); p.dentil(12.95); p.win(2.1, 13.3, 1.1, 1.1, { frame: 0.14 }); });
  K.prism(G, O, 0, 15, wall, slate); K.cornice(G, [O], 15.2, st, 0.9, 1); K.balustrade(G, [O], 15.2, bal);
  const upper = K.facade({ B: 3, H: 7, base: c }, p => { p.pil(0.15, 0, 6, 0.4); p.win(1.5, 1.4, 1.3, 2.6, { arch: 0.5, key: 1 }); p.band(5.8, 0.6, 1.1); });
  const block = (id, y1, roof, d, h) => { const r = part(id); K.walls(G, r, 15, y1, upper, { v: 0 }); K.cornice(G, [r], y1 + 0.2, st, 0.6, 0.7); K.hip(G, [r], y1 + 0.2, d, h, roof, slate); };
  block(1065369801, 21, slate, 4, 6); block(1065369802, 16.5, cu, 2.5, 2); block(1065369806, 18, slate, 2, 2);
  /* the auditorium: drum, tall octagonal dome, lantern */
  const house = part(1065369804); K.walls(G, house, 15, 18, upper, { v: 2.8 }); K.cornice(G, [house], 18.2, st, 0.8, 0.9);
  /* the outline drawn in towards the middle step by step (an inward offset would cross itself at the short sides) */
  const cx = 4.3, cz = 9.3, at = (i, k, y) => [cx + (house[i] - cx) * k, y, cz + (house[i + 1] - cz) * k]; let y = 18.2;
  for (const [k0, k1, h] of [[1, 0.82, 3], [0.82, 0.55, 2.6], [0.55, 0.19, 1.8]]) { const pos = [], uv = [];
    for (let i = 0; i < house.length; i += 2) { const j = (i + 2) % house.length, q = [at(i, k0, y), at(j, k0, y), at(j, k1, y + h), at(i, k1, y + h)], w = Math.hypot(house[j] - house[i], house[j + 1] - house[i + 1]) / 3;
      for (const [n, a, b] of [[0, 0, 0], [1, w, 0], [2, w, 1], [0, 0, 0], [2, w, 1], [3, 0, 1]]) { pos.push(...q[n]); uv.push(a, b); } }
    K.mesh(G, pos, uv, cu); y += h; }
  cyl(G, 2.5, 2.5, 1.6, st, 4.3, y - 0.3, 9.3, 8); for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; K.col(G, 4.3 + Math.cos(a) * 2, y + 1.3, 9.3 + Math.sin(a) * 2, 2.4, 0.18, st, 8); }
  cyl(G, 2.4, 2.4, 0.35, st, 4.3, y + 3.7, 9.3, 8); K.dome(G, 4.3, y + 4, 9.3, 2.2, 1.9, cu, { seg: 8 }); cyl(G, 0.18, 0.06, 2.2, gold, 4.3, y + 5.8, 9.3, 8); K.ball(G, 4.3, y + 8.2, 9.3, 0.4, gold);
  /* front pavilion: loggia of columns, attic with the name, pediment, figures */
  const X = 3.9, Z = 33.3, front = K.facade({ B: 4.4, H: 6, base: c }, p => p.win(2.2, 0.4, 2.6, 5, { arch: 0.5, key: 1, frame: 0.3 }));
  slab(G, X - 7.4, X + 7.4, 25, Z, 15, 20.4, st, slate);
  K.walls(G, K.rect(X - 6.6, X + 6.6, Z - 0.5, Z + 0.12), 6, 12, front);
  slab(G, X - 7.6, X + 7.6, Z - 0.2, Z + 1.9, 5.4, 6, st);
  for (const k of [-6.9, -6, -2.3, -1.5, 1.5, 2.3, 6, 6.9]) K.col(G, X + k, 6, Z + 1.2, 8, 0.36, st, 12);
  slab(G, X - 7.8, X + 7.8, Z - 0.3, Z + 1.9, 14, 15.6, st);
  K.cornice(G, [K.rect(X - 7.6, X + 7.6, 25, Z + 1.4)], 20.6, st, 0.7, 0.9);
  K.text(G, 'VOLKSTHEATER', 11.5, 1.5, X, 16.3, Z + 0.2, '#5d5340'); for (const k of [-4.6, -1.55, 1.55, 4.6]) { box(G, 0.8, 0.9, 0.5, st, X + k, 18.1, Z + 0.1); K.ball(G, X + k, 19.3, Z + 0.1, 0.34, K.stone(0xcfc4a8), 1.25); }
  K.gable(G, X - 8, X + 8, 26, Z + 1.5, 20.6, 3.6, cu, st);
  for (const s of [-1, 1]) { beam(G, [X + s * 8.1, 20.75, Z + 1.55], [X, 24.4, Z + 1.55], 0.22, st, 6); K.statue(G, X + s * 7.2, 20.8, Z + 0.9, 2.6, gold, { arms: 1 }); }
  K.statue(G, X, 24.3, Z + 1, 3.4, gold, { wings: 1, arms: 1 });
  /* porch over the entrance */
  const doors = K.facade({ B: 2.9, H: 5.4, base: c }, p => { p.rustic(0, 5.4, 0.55); p.win(1.45, 0, 1.9, 4.3, { arch: 0.5, key: 1, frame: 0.2, wood: '#4c3829', sill: 0 }); });
  K.walls(G, K.rect(-0.5, 8.3, 33, 38.9), 0, 5.4, doors); slab(G, -0.9, 8.7, 33, 39.3, 5.4, 5.8, st); K.balustrade(G, [K.rect(-0.7, 8.5, 33.2, 39.1)], 5.8, bal);
  K.steps(G, X, 39, 11, 3, 0.18, 0.4, st);
};

/* Rossauer Kaserne (1865-1869): brick fortress round three courtyards, battlements, corner pavilions, gate towers */
BUILD.rossau = (G, S) => {
  const K = KIT, br = 0xb0563a, c = 0xd9ccb0, st = K.stone(c, 0.25), brick = K.stone(br, 0.2), roof = K.seam(0x8d938f), dark = K.stone(0x2b231c, 0.15), rings = S.out[0], H = 18;
  const courses = (p, B, h) => { for (let y = 0; y < h; y += 0.3) p.R(0, y, B, 0.04, 0.82); };
  const wall = K.facade({ B: 3.6, H, base: br, px: 36 }, p => { courses(p, 3.6, H); const s = v => K.css(c, v); p.R(0, 0, 3.6, 2, s(0.82)); p.R(0, 2, 3.6, 0.3, s(1));
    for (const [y, h] of [[2.8, 2.6], [6.6, 2.8], [10.5, 2.8], [14.4, 2]]) { p.R(0.95, y - 0.25, 1.7, 0.25, s(1.05)); p.win(1.8, y, 1.3, h, { arch: 0.5, frame: 0.2, sill: 0 }); }
    p.R(0, 6, 3.6, 0.25, s(1)); p.R(0, 13.8, 3.6, 0.25, s(1)); p.R(0, 17.1, 3.6, 0.9, s(0.95)); for (let x = 0.1; x < 3.6; x += 0.6) p.R(x, 16.7, 0.3, 0.45, s(0.9)); });
  /* battlements along a ring of wall */
  const merlons = (r, y, m = brick) => { const n = r.length / 2; for (let i = 0; i < n; i++) { const e = (i + 1) % n, ax = r[i * 2], az = r[i * 2 + 1], dx = r[e * 2] - ax, dz = r[e * 2 + 1] - az, L = Math.hypot(dx, dz), k = Math.floor((L + 0.9) / 2.2);
    for (let j = 0; j < k; j++) { const t = (j + 0.5) / k, o = box(G, 1.2, 1.3, 0.55, m, ax + dx * t, y, az + dz * t); o.rotation.y = -Math.atan2(dz, dx); box(G, 1.34, 0.2, 0.68, st, ax + dx * t, y + 1.3, az + dz * t).rotation.y = o.rotation.y; } } };
  rings.forEach(r => K.walls(G, r, -3, H, wall, { v: -3 })); K.cap(G, rings, H, roof);
  rings.forEach((r, i) => { K.sweep(G, r, [[0, -0.5], [0.35, -0.2], [0.35, 0.15], [0, 0.25]], H, st); merlons(r, H); });
  /* roof ridges behind the battlements */
  for (const z of [-60.5, 60.5]) for (const [x0, x1] of [[-108, -46], [-30, 30], [46, 108]]) K.gable(G, x0, x1, z - 5, z + 5, H, 3.6, roof, brick, { hip: 4 });
  for (const x of [-43, 43]) K.gable(G, x - 6, x + 6, -44, 44, H, 3.6, roof, brick, { hip: 4 });
  for (const x of [-124, 124]) K.gable(G, x - 5.5, x + 5.5, -40, 40, H, 3.4, roof, brick, { hip: 4 });
  /* the four corner pavilions and the eight towers, from their outlines */
  const tower = K.facade({ B: 2.6, H: 34, base: br, px: 36 }, p => { courses(p, 2.6, 34); const s = v => K.css(c, v); p.R(0, 0, 2.6, 2, s(0.82)); for (const y of [6, 13.8, 23, 28.6]) p.R(0, y, 2.6, 0.3, s(1));
    for (const y of [8.5, 16.5, 20]) p.win(1.3, y, 0.45, 2, { arch: 0.5, frame: 0.18, sill: 0, plain: 1 }); p.win(1.3, 24.6, 0.9, 2.8, { arch: 0.5, frame: 0.2, sill: 0, plain: 1 }); for (let x = 0.1; x < 2.6; x += 0.65) p.R(x, 29.6, 0.33, 0.9, s(0.95)); p.R(0, 30.5, 2.6, 0.4, s(1.05)); });
  for (const P of S.parts) { const r = P.p[0];
    if (P.h > 30) { K.walls(G, r, -3, 30, tower, { v: -3 }); const out = K.offset(r, 0.6); K.sweep(G, r, [[0, -1.2], [0.6, 0], [0.6, 0.2]], 30, st); K.walls(G, out, 30.2, 32, brick); K.cap(G, [out], 30.6, roof); merlons(out, 32); }
    else if (P.h > 20) { K.walls(G, r, -3, 22.5, wall, { v: -3 }); K.cap(G, [r], 22.5, roof); K.sweep(G, r, [[0, -0.6], [0.45, -0.2], [0.45, 0.2], [0, 0.3]], 22.5, st); merlons(r, 22.5); } }
  /* gateways between the towers, each with its balcony */
  const reach = (axis, sign) => { const r = rings[0], n = r.length / 2; let best = 0; for (let i = 0; i < n; i++) { const e = (i + 1) % n, a = r[i * 2 + 1 - axis], b = r[e * 2 + 1 - axis]; if ((a < 0) === (b < 0)) continue; const t = a / (a - b), v = r[i * 2 + axis] + (r[e * 2 + axis] - r[i * 2 + axis]) * t; if (v * sign > best) best = v * sign; } return best; };
  for (const [axis, sign] of [[1, 1], [1, -1], [0, 1], [0, -1]]) { const d = reach(axis, sign), g = new THREE.Group(); g.position.set(axis ? 0 : sign * d, 0, axis ? sign * d : 0); g.rotation.y = axis ? (sign > 0 ? 0 : Math.PI) : sign * Math.PI / 2; G.add(g);
    const w = axis ? 14 : 12; box(g, w, 22, 1.2, brick, 0, -1, 0.2); box(g, w + 0.6, 0.4, 1.8, st, 0, 21, 0.2); for (let x = -w / 2 + 0.8; x < w / 2; x += 2.2) box(g, 1.2, 1.3, 0.55, brick, x, 21.4, 0.8);
    box(g, 5.6, 4.6, 0.3, st, 0, 0, 0.82); box(g, 4.6, 4.2, 0.3, dark, 0, 0, 0.9); put(g, new THREE.CylinderGeometry(2.3, 2.3, 0.3, 24).rotateX(Math.PI / 2), dark, 0, 4.2, 0.9);
    box(g, 9, 0.45, 2, st, 0, 8.2, 1.6); for (const x of [-3.6, -1.2, 1.2, 3.6]) box(g, 0.5, 1.1, 1.4, st, x, 7.1, 1.4); box(g, 9, 1.1, 0.25, st, 0, 8.65, 2.5); for (const x of [-4.4, 4.4]) box(g, 0.25, 1.1, 1.8, st, x, 8.65, 1.7);
    for (const x of [-3, 0, 3]) { box(g, 1.9, 3.6, 0.2, st, x, 9, 0.82); box(g, 1.4, 3.2, 0.2, dark, x, 9, 0.9); box(g, 1.9, 3.6, 0.2, st, x, 14.4, 0.82); box(g, 1.4, 3.2, 0.2, dark, x, 14.6, 0.9); } }
};
