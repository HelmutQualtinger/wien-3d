/* ---------------- The Prater: the Riesenrad (1897; wheel 61 m, 64.8 m high, 15 wagons), the Praterturm (117 m, chain swings), the Tegetthoff column on the Praterstern and a few rides of the Wurstelprater ---------------- */
BUILD.riesen = (G, S, L) => {
  const R = 30.48, H = 34.3, D = 2.6, steel = mat(0x8a3326, { rough: 0.6, metal: 0.4, night: 0.25 }), cable = mat(0x6d6f74, { rough: 0.5, metal: 0.6, night: 0.1 }), stone = mat(0xbdb4a2, { rough: 0.95, night: 0.15 }),
    red = mat(0xa81820, { rough: 0.55, night: 0.35 }), roof = mat(0xd9d2bf, { rough: 0.7, night: 0.2 }), pane = mat(0x2b3440, { rough: 0.2, metal: 0.3, night: 1.1, glow: 0xffc878 }),
    lamps = [0xffe9b0, 0xff4a3c, 0x50b4ff].map(c => mat(c, { night: 2.2, glow: c }));
  const V = (a, r, z) => [r * Math.cos(a), H + r * Math.sin(a), z];
  /* the two pylons: an A frame on either side of the wheel, on stone footings, and the axle between them */
  for (const s of [-1, 1]) { for (const x of [-13, 13]) { beam(G, [x, 0, s * 9], [0, H, s * 4.2], 0.55, steel, 8); box(G, 4, 2.2, 4, stone, x, 0, s * 9); }
    for (const k of [0.3, 0.55, 0.78]) { const x = 13 * (1 - k), z = s * (9 - 4.8 * k); beam(G, [-x, H * k, z], [x, H * k, z], 0.2, steel); beam(G, [-x, H * k, z], [13 * (0.75 - k), H * (k + 0.22), s * (9 - 4.8 * (k + 0.22))], 0.13, steel); } }
  beam(G, [0, H, -4.8], [0, H, 4.8], 0.9, cable, 12);
  box(G, 22, 4.2, 9, stone, 0, 0, 0); box(G, 23, 0.5, 10, roof, 0, 4.2, 0);      // the boarding station under the wheel
  KIT.text(G, 'WIENER RIESENRAD', 17, 1.8, 0, 2.6, 4.56, '#8a1018');
  const wheel = new THREE.Group(); wheel.position.y = H; G.add(wheel);
  const W = (a, r, z) => [r * Math.cos(a), r * Math.sin(a), z], N = 60, wagons = [];
  for (const z of [-D, D]) for (let i = 0; i < N; i++) { const a = i / N * Math.PI * 2, b = (i + 1) / N * Math.PI * 2; beam(wheel, W(a, R, z), W(b, R, z), 0.22, steel, 5); beam(wheel, W(a, R - 2.2, z), W(b, R - 2.2, z), 0.14, steel, 4);
    beam(wheel, W(a, R - 2.2, z), W(b, R, z), 0.08, steel, 4); }
  for (let i = 0; i < 30; i++) { const a = i / 30 * Math.PI * 2; for (const z of [-D, D]) { beam(wheel, W(a, 1, z * 1.4), W(a, R - 2.2, z), 0.07, cable, 4); beam(wheel, W(a + 0.21, 1.6, z * 1.4), W(a, R - 2.2, z), 0.04, cable, 3); }
    beam(wheel, W(a, R, -D), W(a, R, D), 0.12, steel, 4); }
  for (const z of [-D - 0.3, D + 0.3]) for (let i = 0; i < 150; i++) { const a = i / 150 * Math.PI * 2; box(wheel, 0.35, 0.35, 0.2, lamps[i % 10 < 8 ? 0 : 1], R * Math.cos(a), R * Math.sin(a) - 0.17, z); }
  for (let i = 0; i < 30; i++) { const a = i / 30 * Math.PI * 2; for (let k = 4; k < R - 3; k += 3.2) box(wheel, 0.22, 0.22, 2 * D + 0.1, lamps[2], k * Math.cos(a), k * Math.sin(a) - 0.11, 0); }
  { const hub = cyl(wheel, 1.8, 1.8, 2 * D + 1.4, steel, 0, 0, 0, 16); hub.position.set(0, 0, 0); hub.rotation.x = Math.PI / 2; }
  for (let i = 0; i < 15; i++) {                      // the wooden wagons hang outside the rim and stay upright
    const w = new THREE.Group(); wheel.add(w); wagons.push([w, i / 15 * Math.PI * 2]);
    beam(w, [0, 0, -D], [0, 0, D], 0.15, cable); box(w, 5.4, 2.5, 2.6, red, 0, -3.1, 0); box(w, 5.9, 0.3, 3, roof, 0, -0.6, 0); box(w, 4.6, 0.3, 2.2, roof, 0, -0.3, 0); box(w, 5.6, 0.2, 2.8, roof, 0, -3.2, 0);
    for (let k = 0; k < 6; k++) for (const s of [-1, 1]) box(w, 0.7, 1.05, 0.05, pane, -2.15 + k * 0.86, -2.0, s * 1.32);
    for (const x of [-2.72, 2.72]) box(w, 0.05, 1.05, 1.8, pane, x, -2.0, 0);
  }
  const turn = t => { wheel.rotation.z = t * 0.045; for (const [w, a] of wagons) { w.position.set(R * Math.cos(a), R * Math.sin(a), 0); w.rotation.z = -wheel.rotation.z; } };
  turn(0); SITE_ANIM.push(turn);
};
BUILD.pturm = (G, S, L) => {
  const steel = mat(0xc9ccd2, { rough: 0.4, metal: 0.6, night: 0.2 }), gold = KIT.M.gold(), dark = mat(0x30343c, { rough: 0.6, metal: 0.4 }), blue = mat(0x4aa8ff, { night: 2.0, glow: 0x4aa8ff }), seat = mat(0xd0242c, { rough: 0.6, night: 0.5 });
  cyl(G, 7, 6, 2.5, dark, 0, 0, 0, 16);
  for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + 0.785; beam(G, [3.4 * Math.cos(a), 0, 3.4 * Math.sin(a)], [1.5 * Math.cos(a), 104, 1.5 * Math.sin(a)], 0.35, steel, 6); }
  for (let y = 4; y < 102; y += 5) for (let i = 0; i < 4; i++) { const r = h => 3.4 - 1.9 * h / 104, a = i * Math.PI / 2 + 0.785, b = a + Math.PI / 2; beam(G, [r(y) * Math.cos(a), y, r(y) * Math.sin(a)], [r(y + 5) * Math.cos(b), y + 5, r(y + 5) * Math.sin(b)], 0.12, steel, 4);
    beam(G, [r(y) * Math.cos(a), y, r(y) * Math.sin(a)], [r(y) * Math.cos(b), y, r(y) * Math.sin(b)], 0.1, steel, 4); if (y % 15 === 4) box(G, 0.5, 0.5, 0.5, blue, r(y) * Math.cos(a), y, r(y) * Math.sin(a)); }
  cyl(G, 2.4, 2.4, 1.4, dark, 0, 104, 0, 16); KIT.lathe(G, [[1.7, 0], [3.1, 1.8], [2.8, 3.6], [1.0, 5.6], [0.3, 7.4], [0.05, 8]], gold, 0, 105.4, 0, 20); beam(G, [0, 113, 0], [0, 117, 0], 0.18, gold);
  const ride = new THREE.Group(), spin = new THREE.Group(); ride.add(spin); G.add(ride);
  cyl(spin, 4.4, 4.4, 1.6, seat, 0, 0, 0, 20); cyl(spin, 4.6, 4.6, 0.3, blue, 0, 1.6, 0, 20);
  for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2, c = Math.cos(a), s = Math.sin(a); beam(spin, [4 * c, 0.8, 4 * s], [9 * c, 0.8, 9 * s], 0.14, steel);
    for (const k of [-0.45, 0.45]) beam(spin, [9 * c - k * s, 0.8, 9 * s + k * c], [12 * c - k * s, -5.5, 12 * s + k * c], 0.04, dark, 3); const q = box(spin, 0.8, 0.35, 1.3, seat, 12 * c, -5.9, 12 * s); q.rotation.y = -a; box(spin, 0.3, 1.2, 0.3, dark, 12 * c, -5.6, 12 * s); }
  const move = t => { ride.position.y = 22 + 74 * (0.5 - 0.5 * Math.cos(t * 0.11)); spin.rotation.y = t * 0.7; }; move(0); SITE_ANIM.push(move);
};
BUILD.tegett = (G, S, L) => {          // the rostral column of 1886: three pairs of ship's bows and the admiral on top
  const stone = mat(0xb9ab94, { rough: 0.95, night: 0.3 }), bronze = mat(0x4f6b5a, { rough: 0.6, metal: 0.3, night: 0.3 });
  cyl(G, 6.2, 5.8, 0.7, stone, 0, 0, 0, 24); cyl(G, 5, 4.8, 0.7, stone, 0, 0.7, 0, 24); box(G, 4.2, 3.4, 4.2, stone, 0, 1.4, 0); box(G, 4.8, 0.5, 4.8, stone, 0, 4.8, 0);
  cyl(G, 1.15, 0.9, 9.6, stone, 0, 5.3, 0, 20);
  for (const [y, a] of [[6.6, 0], [9.2, Math.PI / 2], [11.8, 0]]) for (const s of [0, Math.PI]) { const g = new THREE.Group(); g.rotation.y = a + s; g.position.y = y; G.add(g);
    box(g, 0.55, 0.6, 1.9, bronze, 0, 0, 1.7); beam(g, [0, 0.1, 2.5], [0, 0.75, 3.4], 0.17, bronze); KIT.ball(g, 0, 0.9, 3.45, 0.22, bronze); }
  box(G, 2.6, 0.6, 2.6, stone, 0, 14.9, 0); KIT.statue(G, 0, 15.5, 0, 3.6, bronze);
  for (const x of [-3.4, 3.4]) { KIT.ball(G, x, 2.2, 0, 0.7, bronze, 1.3); KIT.statue(G, x, 1.4, 1.2, 2.4, bronze); }
};
BUILD.wurstel = (G, S, L) => {          // the fair: every ride of DATA.prater ([kind, x, u, radius, direction]), the mapped ones at their places, more of them in the gaps
  const white = mat(0xeee8da, { rough: 0.7, night: 0.35 }), gold = KIT.M.gold(), wood = mat(0xb58a55, { rough: 0.85, night: 0.2 }), steel = mat(0xc4c9d0, { rough: 0.4, metal: 0.6, night: 0.15 }), dark = mat(0x2c2a33, { rough: 0.7, night: 0.1 }),
    bulbs = mat(0xffd880, { night: 2.0, glow: 0xffd880 }), pane = mat(0x26303a, { rough: 0.2, metal: 0.3, night: 1.3, glow: 0xffc070 }),
    cols = [0xd0242c, 0x1f6fd0, 0xf0b020, 0x2f9a58, 0x9a3fb0, 0xe8601c, 0x18a8b0, 0xe04890].map(c => mat(c, { rough: 0.55, night: 0.6 }));
  const C = k => cols[((k % cols.length) + cols.length) % cols.length], TAU = Math.PI * 2;
  const lights = (g, r, y, n) => { for (let i = 0; i < n; i++) box(g, 0.3, 0.3, 0.3, bulbs, r * Math.cos(i / n * TAU), y, r * Math.sin(i / n * TAU)); };
  const cone = (g, r, y, h, k, seg = 16) => { for (let i = 0; i < seg; i++) { const m = i % 2 ? white : C(k), q = new THREE.ConeGeometry(r, h, 2, 1, true, i / seg * TAU, TAU / seg); m.side = THREE.DoubleSide; put(g, q, m, 0, y + h / 2, 0); } };
  const anim = f => { f(0); SITE_ANIM.push(f); };
  const carousel = (g, r, k, swing) => {
    const spin = new THREE.Group(); g.add(spin); cyl(g, r, r, 0.6, wood, 0, 0, 0, 24);
    const top = swing ? r * 1.4 : 5.4, R = swing ? r * 0.55 : r * 1.05; cyl(g, 0.6, 0.6, top, gold, 0, 0.6, 0, 10); cone(spin, R, top, 2.6, k); KIT.ball(spin, 0, top + 2.9, 0, 0.5, gold); lights(spin, R, top - 0.25, 20);
    for (let i = 0; i < 12; i++) { const a = i / 12 * TAU, c = Math.cos(a), s = Math.sin(a);
      if (swing) { beam(spin, [R * 0.8 * c, top, R * 0.8 * s], [r * 0.95 * c, 3.4, r * 0.95 * s], 0.05, gold, 3); box(spin, 0.7, 0.3, 0.7, C(k + i), r * 0.95 * c, 3.2, r * 0.95 * s); }
      else { beam(spin, [r * 0.8 * c, 0.6, r * 0.8 * s], [r * 0.8 * c, top, r * 0.8 * s], 0.07, gold, 4); const h = box(spin, 0.6, 0.8, 1.5, i % 3 ? white : C(k + i), r * 0.8 * c, 1.3 + 0.4 * (i % 2), r * 0.8 * s); h.rotation.y = -a; } }
    anim(t => { spin.rotation.y = t * (k % 2 ? -0.5 : 0.4); });
  };
  const coaster = (g, r, k) => {
    const h = Math.min(6 + r * 0.5, 16), N = 56, P = a => [r * Math.cos(a), 2 + h * (0.55 + 0.3 * Math.sin(a * 2 + k) + 0.15 * Math.sin(a * 5)), r * 0.75 * Math.sin(a) + r * 0.18 * Math.sin(a * 3)];
    for (let i = 0; i < N; i++) { const a = i / N * TAU, p = P(a), q = P((i + 1) / N * TAU); beam(g, p, q, 0.28, C(k), 4); beam(g, [p[0] * 0.93, p[1], p[2] * 0.93], [q[0] * 0.93, q[1], q[2] * 0.93], 0.18, C(k), 3);
      if (i % 3 === 0) { beam(g, [p[0], 0, p[2]], p, 0.2, steel, 4); beam(g, [p[0] * 0.9, 0, p[2] * 0.9], p, 0.1, steel, 3); } }
    if (r > 9) for (let i = 0; i < 24; i++) { const a = i / 24 * TAU, b = (i + 1) / 24 * TAU, rr = r * 0.36, Q = w => [rr * Math.sin(w), 2 + rr * (1 - Math.cos(w)), -r * 0.1 + (w / TAU - 0.5) * 3]; beam(g, Q(a), Q(b), 0.26, C(k + 3), 4); }      // the loop
    const cars = Array.from({ length: 4 }, (_, i) => { const c = new THREE.Group(); g.add(c); box(c, 1.3, 0.9, 1.9, C(k + 2), 0, 0.2, 0); return c; });
    anim(t => cars.forEach((c, i) => { const a = t * 9 / r - i * 2.2 / r, p = P(a), q = P(a + 0.03); c.position.set(...p); c.rotation.set(0, Math.atan2(q[0] - p[0], q[2] - p[2]), 0); }));
  };
  const drop = (g, r, k, H) => {
    cyl(g, 1.1, 0.9, H, white, 0, 0, 0, 12); for (let y = 6; y < H - 2; y += 6) cyl(g, 1.15, 1.15, 1.2, C(k), 0, y, 0, 12);      // a solid shaft: the struts alone vanish from afar and the top seems to float
    for (const [x, z] of [[-1.4, -1.4], [1.4, -1.4], [1.4, 1.4], [-1.4, 1.4]]) beam(g, [x, 0, z], [x * 0.7, H, z * 0.7], 0.25, steel, 5);
    for (let y = 4; y < H; y += 4) { box(g, 2.6, 0.15, 0.15, C(k), 0, y, -1.2); box(g, 2.6, 0.15, 0.15, C(k), 0, y, 1.2); box(g, 0.15, 0.15, 2.6, C(k), -1.2, y, 0); box(g, 0.15, 0.15, 2.6, C(k), 1.2, y, 0); }
    cyl(g, 2.2, 0.3, 4, C(k + 1), 0, H, 0, 12); cyl(g, 3.6, 3.6, 1, dark, 0, 0, 0, 12);
    const ring = new THREE.Group(); g.add(ring); cyl(ring, 3, 3, 1, C(k + 2), 0, 0, 0, 16); lights(ring, 3.15, 0.5, 16); for (let i = 0; i < 12; i++) box(ring, 0.6, 1, 0.6, dark, 2.9 * Math.cos(i / 12 * TAU), -0.8, 2.9 * Math.sin(i / 12 * TAU));
    anim(t => { const q = (t / 14 + k * 0.17) % 1; ring.position.y = 2.5 + (H - 6) * (q < 0.6 ? q / 0.6 : q < 0.75 ? 1 : (1 - (q - 0.75) / 0.25) ** 2); });
  };
  const ferris = (g, r, k) => {
    const R = Math.min(r * 1.1, 14), H = R + 2.5, wheel = new THREE.Group(); wheel.position.y = H; g.add(wheel); const W = (a, rr, z) => [rr * Math.cos(a), rr * Math.sin(a), z], cabs = [];
    for (const z of [-1.4, 1.4]) { beam(g, [-R * 0.55, 0, z * 2], [0, H, z], 0.3, white, 5); beam(g, [R * 0.55, 0, z * 2], [0, H, z], 0.3, white, 5);
      for (let i = 0; i < 24; i++) { const a = i / 24 * TAU; beam(wheel, W(a, R, z), W(a + TAU / 24, R, z), 0.18, C(k), 4); if (i % 2 === 0) beam(wheel, W(0, 0, z), W(a, R, z), 0.08, white, 3); box(wheel, 0.3, 0.3, 0.2, bulbs, R * Math.cos(a + 0.13), R * Math.sin(a + 0.13) - 0.15, z * 1.12); } }
    for (let i = 0; i < 10; i++) { const a = i / 10 * TAU, c = new THREE.Group(); c.position.set(...W(a, R, 0)); wheel.add(c); cabs.push(c); box(c, 1.8, 1.4, 1.8, C(k + i), 0, -1.9, 0); box(c, 2.1, 0.25, 2.1, white, 0, -0.5, 0); }
    anim(t => { wheel.rotation.z = t * 0.22; for (const c of cabs) c.rotation.z = -wheel.rotation.z; });
  };
  const ship = (g, r, k) => {
    const H = Math.min(r * 1.2, 13), arm = new THREE.Group(); arm.position.y = H; g.add(arm);
    for (const z of [-3, 3]) { beam(g, [-H * 0.5, 0, z], [0, H, z], 0.35, C(k + 1), 5); beam(g, [H * 0.5, 0, z], [0, H, z], 0.35, C(k + 1), 5); } beam(g, [0, H, -3.4], [0, H, 3.4], 0.4, steel, 6);
    for (const z of [-1.8, 1.8]) for (const x of [-3.5, 3.5]) beam(arm, [0, 0, z], [x, -H + 3.4, z], 0.16, steel, 4);
    box(arm, 8.5, 1.6, 4, wood, 0, -H + 1.6, 0); for (const s of [-1, 1]) { const e = box(arm, 3, 1.4, 3.8, C(k), s * 5.1, -H + 2.3, 0); e.rotation.z = s * 0.45; for (let i = 0; i < 4; i++) box(arm, 0.8, 0.8, 3.4, C(k + i + 2), s * (1 + i * 1.0), -H + 3.2, 0); }
    anim(t => { arm.rotation.z = 0.95 * Math.sin(t * 1.3 + k); });
  };
  const octopus = (g, r, k) => {
    cyl(g, r * 0.95, r * 0.95, 0.5, dark, 0, 0, 0, 24); const spin = new THREE.Group(); g.add(spin); cyl(spin, 1.3, 0.7, 4.5, C(k), 0, 0.5, 0, 12); KIT.ball(spin, 0, 5.6, 0, 1.2, C(k + 2)); const pods = [];
    for (let i = 0; i < 6; i++) { const a = i / 6 * TAU, p = new THREE.Group(); spin.add(p); p.position.set(r * 0.72 * Math.cos(a), 2.4, r * 0.72 * Math.sin(a)); pods.push(p);
      beam(spin, [0, 4.6, 0], [r * 0.72 * Math.cos(a), 2.4, r * 0.72 * Math.sin(a)], 0.25, C(k + 1), 5); cyl(p, 1.4, 1.7, 0.7, C(k + i), 0, -0.9, 0, 12); for (let j = 0; j < 4; j++) box(p, 0.6, 0.8, 0.6, white, Math.cos(j * 1.57), -0.3, Math.sin(j * 1.57)); lights(p, 1.75, -0.45, 8); }
    anim(t => { spin.rotation.y = t * 0.6; pods.forEach((p, i) => { p.rotation.y = -t * 1.7; p.position.y = 2.4 + 0.9 * Math.sin(t * 1.4 + i * 1.05); }); });
  };
  const tent = (g, r, k) => { cyl(g, r * 0.9, r * 0.9, 3.6, white, 0, 0, 0, 16); for (let i = 0; i < 16; i += 2) box(g, 0.5, 3.6, 0.5, C(k), r * 0.9 * Math.cos(i / 16 * TAU), 0, r * 0.9 * Math.sin(i / 16 * TAU));
    cone(g, r, 3.6, r * 0.6, k); beam(g, [0, 3.6 + r * 0.6, 0], [0, 5.8 + r * 0.6, 0], 0.12, steel, 4); box(g, 1.6, 0.8, 0.08, C(k + 2), 0.85, 4.9 + r * 0.6, 0); lights(g, r, 3.45, 28); };
  const autodrom = (g, r, k) => {
    const a = r * 1.3, b = r * 0.95; box(g, a, 0.4, b, dark, 0, 0, 0); for (const x of [-a / 2, -a / 6, a / 6, a / 2]) for (const z of [-b / 2, b / 2]) cyl(g, 0.2, 0.2, 4.4, steel, x, 0.4, z, 6);
    box(g, a + 1, 0.5, b + 1, C(k), 0, 4.8, 0); box(g, a * 0.7, 0.8, b * 0.7, C(k + 2), 0, 5.3, 0); for (let x = -a / 2; x <= a / 2; x += 1.6) for (const z of [-b / 2 - 0.55, b / 2 + 0.55]) box(g, 0.3, 0.3, 0.3, bulbs, x, 4.7, z);
    const cars = Array.from({ length: 7 }, (_, i) => { const c = new THREE.Group(); g.add(c); box(c, 1.1, 0.6, 1.7, C(k + i + 1), 0, 0.4, 0); beam(c, [0, 1, -0.6], [0, 4.4, -0.6], 0.04, steel, 3); return c; });
    anim(t => cars.forEach((c, i) => { const w = t * (0.5 + 0.11 * i) + i * 2.1, x = a * 0.4 * Math.sin(w), z = b * 0.36 * Math.sin(w * 1.7 + i); c.position.set(x, 0, z); c.rotation.y = Math.atan2(a * 0.4 * Math.cos(w), b * 0.61 * Math.cos(w * 1.7 + i)); }));
  };
  const haunted = (g, r, k, name) => {
    const w = r * 1.5, d = r * 0.9, h = 6 + (k % 3); box(g, w, h, d, k % 2 ? dark : C(k + 4), 0, 0, 0); box(g, w + 0.8, 0.5, d + 0.8, C(k), 0, h, 0);
    for (const s of [-1, 1]) { cyl(g, 1.4, 1.4, h + 3, C(k + 1), s * w * 0.48, 0, d / 2, 10); cyl(g, 1.9, 0.1, 3.2, dark, s * w * 0.48, h + 3, d / 2, 10); }
    for (let x = -w / 2 + 2; x < w / 2 - 1; x += 2.6) { box(g, 1.4, 1.8, 0.15, pane, x, 3.4, d / 2 + 0.05); box(g, 1.9, 2.6, 0.15, dark, x, 0, d / 2 + 0.05); }
    KIT.ball(g, 0, h + 2, d / 2, 1.5, white, 1.1); for (const x of [-0.5, 0.5]) KIT.ball(g, x, h + 2.2, d / 2 + 1.35, 0.32, C(0)); for (let x = -w / 2; x <= w / 2; x += 1.2) box(g, 0.3, 0.3, 0.3, bulbs, x, h + 0.5, d / 2 + 0.45);
    KIT.text(g, name, w * 0.8, 1.3, 0, h - 0.9, d / 2 + 0.12, '#ffe36a', 0, 'Georgia, serif', '#7a1020');
  };
  const toboggan = (g, r, k) => {          // the wooden tower with the slide winding round it
    cyl(g, 4, 2.6, 22, wood, 0, 0, 0, 12); cyl(g, 3.6, 0.2, 5, C(k), 0, 22, 0, 12); const R = a => 5.6 - 1.4 * a / 18;
    for (let a = 0; a < 18; a += 0.3) { const P = q => [R(q) * Math.cos(q), 21 - q * 1.13, R(q) * Math.sin(q)]; beam(g, P(a), P(a + 0.3), 0.55, C(0), 5); if (Math.round(a / 0.3) % 4 === 0) box(g, 0.3, 0.3, 0.3, bulbs, P(a)[0] * 1.12, P(a)[1] + 0.5, P(a)[2] * 1.12); }
  };
  const slide = (g, r, k) => { box(g, 3, 10, 3, steel, -r * 0.6, 0, 0); box(g, 3.6, 0.4, 3.6, C(k), -r * 0.6, 10, 0); cyl(g, r * 0.6, r * 0.6, 0.6, C(1), r * 0.25, 0, 0, 20);
    for (const [s, m] of [[-1.2, 2], [0, 5], [1.2, 7]]) { const P = q => [-r * 0.6 + q * r * 0.95, 10 - 9 * q, s * 1.6 + Math.sin(q * 6 + m) * 2.2 * q]; for (let q = 0; q < 1; q += 0.08) beam(g, P(q), P(q + 0.08), 0.6, C(m), 5); } };
  const booths = (g, r, k) => { const n = Math.max(2, Math.floor(r * 2 / 4.6)); for (const [z, turn] of [[-r * 0.35, 1], [r * 0.4, -1]]) for (let i = 0; i < n; i++) { const x = (i - (n - 1) / 2) * 4.4;
      box(g, 3.8, 2.7, 3, (i + k) % 2 ? white : wood, x, 0, z); box(g, 4.3, 0.3, 4, C(i + k), x, 2.7, z); box(g, 3.6, 0.55, 0.1, C(i + k + 2), x, 2.05, z + turn * 1.55); for (let j = 0; j < 6; j++) box(g, 0.18, 0.18, 0.18, bulbs, x - 1.8 + j * 0.72, 2.6, z + turn * 2); } };
  const skydive = (g, r, k) => { cyl(g, r * 0.55, r * 0.55, 4, dark, 0, 0, 0, 20); cyl(g, r * 0.42, r * 0.42, 14, pane, 0, 4, 0, 20); cyl(g, r * 0.6, r * 0.5, 3, C(k), 0, 18, 0, 20); lights(g, r * 0.57, 4, 24); };
  const NAMES = ['GEISTERBAHN', 'HOTEL PSYCHO', 'GROTTENBAHN', 'SPIEGELKABINETT', 'LACHHAUS', 'ZAUBERSCHLOSS'];
  (DATA.prater || []).forEach(([kind, X, U, r, ang], i) => {
    const g = new THREE.Group(), x = S.x - X, z = U - S.u; g.position.set(x, KIT.ground(L, S, x, z), z); G.add(g);
    // long sides along the mapped ones (frame x points west, z north); houses turn their front to the south west
    if (['bumper_car', 'dark_ride', 'maze', 'booths'].includes(kind)) { g.rotation.y = Math.PI + ang; if (Math.cos(g.rotation.y) > 0) g.rotation.y += Math.PI; } else g.rotation.y = ang;
    switch (kind) {
      case 'roller_coaster': case 'coaster': coaster(g, r, i); break;
      case 'drop_tower': drop(g, r, i, 80); break;
      case 'drop': drop(g, r, i, 30 + (i % 3) * 7); break;
      case 'bumper_car': autodrom(g, r, i); break;
      case 'dark_ride': case 'maze': haunted(g, r, i, NAMES[i % NAMES.length]); break;
      case 'ferris': ferris(g, r, i); break;
      case 'ship': ship(g, r, i); break;
      case 'octopus': case 'playset': case 'amusement_ride': if (r > 7 && i % 5 === 2 && kind === 'amusement_ride') toboggan(g, r, i); else if (kind === 'amusement_ride' && i % 2) skydive(g, r, i); else octopus(g, Math.min(r, 10), i); break;
      case 'tent': tent(g, r, i); break;
      case 'slide': slide(g, r, i); break;
      case 'booths': booths(g, r, i); break;
      case 'swings': carousel(g, r, i, true); break;
      default: carousel(g, Math.min(r, 9), i, false);
    }
  });
};
BUILD.bahnhof = (G, S, L) => {          // Bahnhof Wien Praterstern (rebuilt 2008): glass hall under the tracks, the wide flat roof on slender steel columns, S-Bahn trains; the road passes under the bridge to the north (-x)
  const steel = mat(0xc4c9d0, { rough: 0.4, metal: 0.6, night: 0.15 }), dark = mat(0x3a3f47, { rough: 0.55, metal: 0.45 }), conc = mat(0xb6b3ab, { rough: 0.95, night: 0.15 }), white = mat(0xeef0f2, { rough: 0.6, night: 0.3 }),
    glass = mat(0x6e93a8, { rough: 0.12, metal: 0.35, night: 0.8, glow: 0xffd9a0, side: THREE.DoubleSide }), sky = mat(0x9fc6da, { rough: 0.15, metal: 0.2, night: 1.2, glow: 0xfff0cc }), red = mat(0xd4101c, { rough: 0.45, night: 0.45 }),
    pane = mat(0x26303a, { rough: 0.2, metal: 0.3, night: 1.3, glow: 0xffe0a8 }), lamp = mat(0xfff2d0, { night: 2.2, glow: 0xfff2d0 });
  /* the hall: glass walls between steel mullions, open entrances in the middle of both long sides */
  for (const z of [28, -29]) for (let x = -68; x <= 68; x += 4) { if (Math.abs(x) < 9) continue; box(G, 3.8, 5.6, 0.2, glass, x, 0.4, z); box(G, 0.2, 6.5, 0.5, steel, x - 2, 0, z); }
  for (const x of [-70.2, 70.2]) for (let z = -27; z <= 26; z += 4) { box(G, 0.2, 5.6, 3.8, glass, x, 0.4, z); box(G, 0.5, 6.5, 0.2, steel, x, 0, z - 2); }
  for (let x = -60; x <= 60; x += 15) for (const z of [-15, 0, 15]) { cyl(G, 0.45, 0.45, 6.5, white, x, 0, z, 10); box(G, 2.4, 0.15, 0.5, lamp, x + 7, 6.3, z); }
  box(G, 144, 1.1, 59, conc, 0, 6.5, -0.5); box(G, 144.4, 0.35, 59.4, white, 0, 7.25, -0.5);
  /* the tracks on the deck, two platforms, the roof */
  for (const z of [-22, -8, 8, 22]) for (const d of [-0.75, 0.75]) box(G, 226, 0.14, 0.12, dark, -21, 7.66, z + d);
  for (const z of [-15, 15]) { box(G, 142, 0.9, 8, conc, 0, 7.6, z); box(G, 142, 0.05, 0.5, white, 0, 8.5, z - 3.6); box(G, 142, 0.05, 0.5, white, 0, 8.5, z + 3.6);
    for (let x = -66; x <= 66; x += 12) { cyl(G, 0.22, 0.22, 8.1, steel, x, 8.4, z, 8); beam(G, [x, 14, z], [x - 3, 16.4, z - 5], 0.12, steel, 5); beam(G, [x, 14, z], [x + 3, 16.4, z + 5], 0.12, steel, 5); box(G, 0.2, 0.2, 2.6, lamp, x + 6, 11.8, z); } }
  box(G, 140, 0.7, 70, white, 0, 16.4, 4); box(G, 141, 0.25, 71, dark, 0, 17.1, 4);
  for (let x = -60; x <= 60; x += 12) box(G, 5, 0.3, 52, sky, x, 17.2, 2);
  for (let x = -66; x <= 66; x += 22) { cyl(G, 0.3, 0.3, 16.4, steel, x, 0, 37, 10); beam(G, [x, 12, 37], [x + 4, 16.4, 34], 0.14, steel, 5); }
  for (let x = -68; x <= 68; x += 6) { box(G, 5.8, 7.6, 0.2, glass, x, 8.2, -30.4); box(G, 0.2, 8.8, 0.3, steel, x - 3, 7.6, -30.4); }
  KIT.text(G, 'Wien Praterstern', 40, 4, 0, 16.8, 39.6, '#ffffff', 0, 'Helvetica, Arial, sans-serif', '#1c2733');
  for (const x of [-25, 25]) KIT.text(G, 'ÖBB', 7, 2.8, x, 16.8, 39.62, '#ffffff', 0, 'Helvetica, Arial, sans-serif', '#d4101c');
  KIT.text(G, ['S  U1  U2', 'BAHNHOF'], 14, 3.6, 0, 4.6, 28.4, '#ffffff', 0, 'Helvetica, Arial, sans-serif', '#0a3f86');
  /* north: the rail bridge over the road (6.5 m clear) on two pairs of piers; south: the embankment */
  box(G, 61, 1.1, 58, conc, -102.5, 6.5, -0.5); for (const z of [-30, 29]) box(G, 61, 0.9, 0.3, dark, -102.5, 7.6, z);
  for (const x of [-73, -119, -131]) for (const z of [-24, 0, 24]) box(G, 1.8, 6.5, 3, conc, x, 0, z);
  box(G, 20, 7.6, 58, conc, 82, 0, -0.5);
  for (const z of [-15, 15]) for (const [x0, x1] of [[-128, -74], [73, 92]]) { box(G, x1 - x0, 0.9, 6, conc, (x0 + x1) / 2, 7.6, z); box(G, x1 - x0, 0.3, 7, white, (x0 + x1) / 2, 12.2, z); for (let x = x0 + 4; x < x1; x += 9) cyl(G, 0.18, 0.18, 3.7, steel, x, 8.5, z, 6); }
  /* the line on to the north, to the edge of the model: an embankment with the tracks and the masts of the wire; bridges where a street passes */
  { const ballast = mat(0x6f665c, { rough: 1, metal: 0 }), P = DATA.rail.map(([x, u, w]) => [x, u, w]);
    const near = (x, u, r) => DATA.streets.some(s => { for (let i = 2; i < s.length; i += 2) { const ax = s[i - 2] / 10, au = s[i - 1] / 10, dx = s[i] / 10 - ax, du = s[i + 1] / 10 - au, k = Math.max(0, Math.min(1, ((x - ax) * dx + (u - au) * du) / (dx * dx + du * du || 1))); if (Math.hypot(x - ax - dx * k, u - au - du * k) < r) return true; } return false; });
    let run = 0;
    for (let i = 1; i < P.length; i++) { const [ax, au, aw] = P[i - 1], [bx, bu, bw] = P[i], a = SITE_LOC('bahnhof', ax / 100, au / 100), b = SITE_LOC('bahnhof', bx / 100, bu / 100), len = Math.hypot(b[0] - a[0], b[1] - a[1]), ry = -Math.atan2(b[1] - a[1], b[0] - a[0]), n = Math.ceil(len / 8), l = len / n;
      for (let j = 0; j < n; j++, run += l) { const q = (j + 0.5) / n, w = aw + (bw - aw) * q, open = near(ax + (bx - ax) * q, au + (bu - au) * q, l / 2 + 4), g = new THREE.Group(); g.position.set(a[0] + (b[0] - a[0]) * q, 0, a[1] + (b[1] - a[1]) * q); g.rotation.y = ry; G.add(g);
        box(g, l + 0.3, open ? 1.1 : 7.6, w, conc, 0, open ? 6.5 : 0, 0);
        for (const z of [-w / 2, w / 2]) box(g, l + 0.3, 0.9, 0.3, dark, 0, 7.6, z);
        const tracks = w > 45 ? [-22, -8, 8, 22] : w > 32 ? [-13, -4.5, 4.5, 13] : [-7, 7];
        for (const z of tracks) { box(g, l + 0.3, 0.06, 3, ballast, 0, 7.6, z); for (const d of [-0.75, 0.75]) box(g, l + 0.3, 0.14, 0.12, dark, 0, 7.66, z + d); }
        if (Math.floor(run / 40) !== Math.floor((run + l) / 40)) { for (const z of [-w / 2 + 0.8, w / 2 - 0.8]) cyl(g, 0.16, 0.12, 6.5, steel, 0, 7.6, z, 6); box(g, 0.15, 0.15, w - 1.6, steel, 0, 13.6, 0); }
      }
    }
  }
  /* and on to the south: the brick viaduct with its arches and the bridge over the Donaukanal; the four tracks of the station run together into two */
  { const brick = mat(0x9a5b45, { rough: 0.95, night: 0.2 }), ballast = mat(0x6f665c, { rough: 1, metal: 0 }), wet = DATA.water.filter(w => w.r === 1);
    const inWater = (x, u) => wet.some(w => { let c = false; const o = w.o; for (let i = 0, j = o.length - 2; i < o.length; j = i, i += 2) if ((o[i + 1] / 10 > u) !== (o[j + 1] / 10 > u) && x < (o[j] - o[i]) / 10 * (u - o[i + 1] / 10) / ((o[j + 1] - o[i + 1]) / 10) + o[i] / 10) c = !c; return c; });
    const near = (x, u, r) => [...DATA.streets, DATA.route.flat()].some(s => { for (let i = 2; i < s.length; i += 2) { const ax = s[i - 2] / 10, au = s[i - 1] / 10, dx = s[i] / 10 - ax, du = s[i + 1] / 10 - au, k = Math.max(0, Math.min(1, ((x - ax) * dx + (u - au) * du) / (dx * dx + du * du || 1))); if (Math.hypot(x - ax - dx * k, u - au - du * k) < r) return true; } return false; });
    const P = [];                                                            // every 12 m: town x, u, width, metres from the station
    for (let i = 1, s0 = 0; i < DATA.railS.length; i++) { const [ax, au, aw] = DATA.railS[i - 1], [bx, bu, bw] = DATA.railS[i], len = Math.hypot(bx - ax, bu - au), n = Math.ceil(len / 12);
      for (let j = i === 1 ? 0 : 1; j <= n; j++) P.push([ax + (bx - ax) * j / n, au + (bu - au) * j / n, aw + (bw - aw) * j / n, s0 + len * j / n]); s0 += len; }
    const loc = P.map(([x, u]) => SITE_LOC('bahnhof', x / 100, u / 100)), low = P.map(([x, u], i) => inWater(x, u) ? -99 : KIT.ground(L, S, loc[i][0], loc[i][1]));
    const [s0, sT, sL, yEnd] = DATA.ramp;                                    // towards Wien Mitte the line goes down into a cutting
    const top = P.map((p, i) => p[3] > s0 ? 7.6 - (7.6 - yEnd) * (p[3] - s0) / (sL - s0) : Math.max(7.6, ...low.slice(Math.max(0, i - 8), i + 9).map((g, k) => g + 7.4 - 0.15 * Math.max(0, Math.abs(k - Math.min(i, 8)) - 3))));
    const side = (i, z) => { const a = loc[Math.max(0, i - 1)], b = loc[Math.min(loc.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [loc[i][0] + (b[1] - a[1]) / l * z, top[i], loc[i][1] - (b[0] - a[0]) / l * z]; };
    const offs = i => { const k = Math.min(1, P[i][3] / 120); return [-22, -8, 8, 22].map((z, j) => z + ((j < 2 ? -2.5 : 2.5) - z) * k); };
    for (let i = 1; i < P.length; i++) { const [ax, au, aw] = P[i - 1], [bx, bu, bw] = P[i], a = loc[i - 1], b = loc[i], l = Math.hypot(b[0] - a[0], b[1] - a[1]), w = (aw + bw) / 2, y = (top[i - 1] + top[i]) / 2,
        x = (ax + bx) / 2, u = (au + bu) / 2, water = inWater(x, u), street = water || near(x, u, l / 2 + 4), g = new THREE.Group();
      g.position.set((a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2); g.rotation.y = -Math.atan2(b[1] - a[1], b[0] - a[0]); G.add(g);
      const gy = water ? -6 : KIT.ground(L, S, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2), cutting = P[i][3] > sT, open = !cutting && street && y - gy > 5.5;
      const A = offs(i - 1), B = offs(i);
      A.forEach((z, j) => { const p = side(i - 1, z), q = side(i, B[j]); for (const d of [-0.75, 0.75]) beam(G, side(i - 1, z + d).map((v, k) => k === 1 ? v + 0.14 : v), side(i, B[j] + d).map((v, k) => k === 1 ? v + 0.14 : v), 0.09, dark, 4); beam(G, [p[0], p[1] - 0.15, p[2]], [q[0], q[1] - 0.15, q[2]], 0.2, ballast, 4); });
      if (cutting) {                                                           // floor, retaining walls with a railing, and the roads across
        box(g, l + 0.6, 0.6, 14.4, ballast, 0, y - 0.75, 0);
        for (const z of [-7, 7]) { box(g, l + 0.6, Math.max(0.3, gy - y + 1), 0.6, conc, 0, y - 0.4, z); box(g, l + 0.6, 0.12, 0.12, steel, 0, gy + 1.5, z); }
        if (street) box(g, l + 0.6, 0.7, 14.4, dark, 0, gy - 0.72, 0);
        if (P[i][3] > sL - 1) { box(g, 1.2, gy - y + 2.2, 15, conc, l / 2 + 0.4, y - 0.6, 0); box(g, 0.2, Math.min(4.4, gy - y + 0.4), 10, mat(0x050505, { rough: 1, metal: 0 }), l / 2 - 0.3, y - 0.3, 0); }
        continue;
      }
      box(g, l + 0.3, 1.1, w, open ? dark : conc, 0, y - 1.1, 0);
      for (const z of [-w / 2, w / 2]) box(g, l + 0.3, open ? 1.6 : 0.8, 0.3, open ? dark : brick, 0, y - (open ? 0.6 : 0), z);
      const h = y - 1.1 - gy;
      if (!open && h < 4) { if (h > 0.1) box(g, l + 0.3, h, w, brick, 0, gy, 0); continue; }
      if (!open && w <= 16) for (const z of [-w / 2 + 0.6, w / 2]) KIT.openWall(g, 0, gy - 0.3, z, l + 0.2, h + 0.3, 0.6, [{ x: 0, y: 0.3, w: l - 3, h: Math.max(2, h - 1), a: 0.5 }], brick);
      if (!open) for (const z of w > 16 ? [-w / 2 + 1.5, 0, w / 2 - 1.5] : [0]) box(g, 1.6, h, w > 16 ? 1.6 : w - 1.2, brick, -l / 2, gy, z);
      else if (water && i % 3 === 0 && inWater(ax, au)) box(g, 2.2, h, w * 0.8, conc, 0, gy, 0);
      if (i % 4 === 0) { for (const z of [-w / 2 + 0.6, w / 2 - 0.6]) cyl(g, 0.15, 0.11, 6, steel, 0, y, z, 6); box(g, 0.14, 0.14, w - 1.2, steel, 0, y + 5.6, 0); }
    }
  }
  /* two S-Bahn trains: in, a halt, out again */
  const train = (z, phase) => { const g = new THREE.Group(); g.position.set(0, 7.7, z); G.add(g);
    for (let i = -1.5; i <= 1.5; i++) { const x = i * 17; box(g, 16.4, 2.9, 3, red, x, 0.7, 0); box(g, 16, 0.35, 2.7, white, x, 3.6, 0); box(g, 15, 1.1, 3.06, pane, x, 2.0, 0); box(g, 1.3, 2.4, 3.1, white, x - 4, 0.9, 0); box(g, 1.3, 2.4, 3.1, white, x + 4, 0.9, 0);
      for (const d of [-5.5, 5.5]) box(g, 3, 0.7, 2.4, dark, x + d, 0, 0); }
    const move = t => { const q = ((t / 46 + phase) % 1 + 1) % 1, e = q < 0.3 ? 1 - q / 0.3 : q < 0.7 ? 0 : (q - 0.7) / 0.3, x = (q < 0.5 ? -1 : 1) * 62 * e * e; g.position.x = x - 27; g.visible = q > 0.02 && q < 0.98; }; move(0); SITE_ANIM.push(move); };
  train(-8, 0.15); train(8, 0.65);
};
