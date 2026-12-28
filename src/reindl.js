/* ---------------- Jonas-Reindl, the two-storey tram loop at Schottentor (1961). Metres; x along the long axis of the oval, z to the south-east, y up from the lower level.
 * The oval and the two loops follow the mapped tracks (REINDL in ground.js): lines 37-42 turn below, 43 and 44 on the ring deck above, which leaves the middle open to the sky. ---------------- */
BUILD.reindl = (G, S, L) => {
  const K = KIT, TAU = Math.PI * 2, H = REINDL.h, R = REINDL.r, TR = 22.2, DT = 5.05, DB = 4.45, IN = 18.8, OUT = 26.6;
  const white = K.stone(0xe8e6df, 0.3), concrete = K.stone(0xb4b0a6, 0.2), asphalt = K.stone(0x55565a, 0.15), paving = K.stone(0x9d988d, 0.45), plat = K.stone(0xc6c1b4, 0.45), dark = K.stone(0x1c1d20, 0.05),
    steel = mat(0x8b9094, { rough: 0.35, metal: 0.7, night: 0.1 }), rail = mat(0x9ea4a8, { rough: 0.3, metal: 0.8 }), green = K.stone(0x5f8a45, 0.25), lamp = mat(0xfff4d6, { night: 2.2 }), strip = mat(0xbfe9ff, { night: 1.8 }),
    red = mat(0xc8102e, { rough: 0.4, night: 0.25 }), glass = mat(0x27343d, { rough: 0.15, metal: 0.3, night: 1.3, glow: 0xffd9a0 });
  /* point at distance d from the middle line of the oval, s metres along it (counter-clockwise seen from above) with the direction of travel */
  const len = d => 4 * H + TAU * d, path = (d, s) => { const n = len(d); s = ((s % n) + n) % n; const arc = Math.PI * d;
    if (s < 2 * H) return [-H + s, d, 1, 0]; s -= 2 * H;
    if (s < arc) { const a = s / d; return [H + Math.sin(a) * d, Math.cos(a) * d, Math.cos(a), -Math.sin(a)]; } s -= arc;
    if (s < 2 * H) return [H - s, -d, -1, 0]; s -= 2 * H; const a = s / d; return [-H - Math.sin(a) * d, -Math.cos(a) * d, -Math.cos(a), Math.sin(a)]; };
  /* a flat ring or a wall along the oval, from s0 to s1 (fractions of the way round) */
  const strip3 = (m, d0, y0, d1, y1, s0 = 0, s1 = 1, k = 1) => { const pos = [], uv = [], N = Math.max(2, Math.round(160 * (s1 - s0)));
    for (let i = 0; i < N; i++) { const q = [i, i + 1].map(j => { const f = s0 + (s1 - s0) * j / N, a = path(d0, f * len(d0)), b = path(d1, f * len(d1)); return [[a[0], y0, a[1]], [b[0], y1, b[1]], f * len(d0) / k]; });
      const v1 = (Math.hypot(d1 - d0, y1 - y0)) / k, P = [q[0][0], q[1][0], q[1][1], q[0][0], q[1][1], q[0][1]], U = [[q[0][2], 0], [q[1][2], 0], [q[1][2], v1], [q[0][2], 0], [q[1][2], v1], [q[0][2], v1]];
      P.forEach(p => pos.push(...p)); U.forEach(t => uv.push(...t)); }
    const o = K.mesh(G, pos, uv, m); m.side = THREE.DoubleSide; return o; };
  const floor = (m, y) => { const s = new THREE.Shape(); for (let i = 0; i <= 120; i++) { const p = path(R, i / 120 * len(R)); s[i ? 'lineTo' : 'moveTo'](p[0], -p[1]); } const o = put(G, new THREE.ShapeGeometry(s), m, 0, y, 0); o.rotation.x = -Math.PI / 2; };

  /* ---- lower level: floor, tracks, platform, outer wall with shops in the passage ---- */
  floor(paving, 0);
  strip3(asphalt, TR - 1.6, 0.02, TR + 1.6, 0.02);
  for (const [y] of [[0.09], [DT + 0.04]]) for (const e of [-0.72, 0.72]) strip3(rail, TR + e - 0.06, y, TR + e + 0.06, y);
  strip3(plat, 17.4, 0.3, TR - 1.7, 0.3); strip3(white, 17.4, 0, 17.4, 0.3);
  const shops = K.facade({ B: 4.8, H: 4.45, base: 0x7fa9a4, px: 56, night: 0.85 }, p => { for (let y = 0.25; y < 4.4; y += 0.3) p.R(0, y, 4.8, 0.025, 0.8); for (let x = 0; x < 4.8; x += 0.3) p.R(x, 0, 0.025, 4.45, 0.84);
    p.R(0.45, 0.1, 3.9, 2.9, '#e9e4d6'); p.R(0.6, 0.25, 3.6, 2.6, '#f4d99a'); for (const x of [1.5, 2.4, 3.3]) p.R(x, 0.25, 0.08, 2.6, '#6b6257'); p.R(0.45, 3.0, 3.9, 0.55, '#b3202e'); p.R(0, 3.9, 4.8, 0.12, '#f7f4ea'); });
  shops.side = THREE.DoubleSide; strip3(shops, R, 0, R, DB, 0, 1, 4.8);
  strip3(concrete, R + 0.15, -0.3, R + 0.15, DT - 0.1);
  for (let s = 0; s < len(19.5) - 2; s += 5.6) { const p = path(19.5, s); cyl(G, 0.24, 0.24, DB - 0.3, steel, p[0], 0.3, p[1], 10); const l = path(20.3, s + 2.8); box(G, 1.6, 0.07, 0.22, lamp, l[0], DB - 0.09, l[1]).rotation.y = -Math.atan2(l[3], l[2]); }

  /* ---- the ring deck with its white edges, rail at the open middle, lights ---- */
  strip3(concrete, IN, DB, OUT, DB); strip3(asphalt, IN, DT, OUT, DT); strip3(white, IN, DB - 0.15, IN, DT + 0.12); strip3(white, OUT, DB - 0.15, OUT, DT + 0.06); strip3(strip, IN - 0.03, DB - 0.02, IN - 0.03, DB + 0.12);
  strip3(plat, TR + 1.7, DT + 0.18, OUT - 0.1, DT + 0.18);
  for (const y of [DT + 0.62, DT + 1.12]) strip3(steel, IN + 0.12, y, IN + 0.12, y + 0.06);
  for (let s = 0; s < len(IN + 0.12) - 1; s += 1.6) { const p = path(IN + 0.12, s); box(G, 0.07, 1.1, 0.07, steel, p[0], DT + 0.05, p[1]); }

  /* ---- flying roof over the platform on the Ring side: a thin white slab on slender posts, lit from below ---- */
  const A = 0.02, B = 0.46, y = DT + 3.5;
  strip3(white, TR + 1.5, y, OUT + 1.2, y + 0.35, A, B); strip3(white, TR + 1.5, y + 0.2, OUT + 1.2, y + 0.55, A, B); strip3(white, TR + 1.5, y, TR + 1.5, y + 0.2, A, B); strip3(white, OUT + 1.2, y + 0.35, OUT + 1.2, y + 0.55, A, B); strip3(strip, OUT - 0.9, y + 0.17, OUT - 0.4, y + 0.22, A, B);
  for (let s = A * len(25) + 1.5; s < B * len(25); s += 6.5) { const p = path(25.3, s); cyl(G, 0.11, 0.11, 3.75, steel, p[0], DT, p[1], 8); }
  for (const f of [0.1, 0.27, 0.38]) { const p = path(24.6, f * len(24.6)); box(G, 2.6, 0.5, 0.12, mat(0xc8102e, { night: 1.2 }), p[0], y - 0.75, p[1]).rotation.y = -Math.atan2(p[3], p[2]); }

  /* ---- the open middle: planted beds, stairs down to the Schottenpassage, round kiosk, clock ---- */
  for (const [x, z, r] of [[-12, 3, 5], [9, -6, 4.2]]) { cyl(G, r, r, 0.45, white, x, 0, z, 32); cyl(G, r - 0.35, r - 0.35, 0.3, green, x, 0.3, z, 32); for (let i = 0; i < 5; i++) K.ball(G, x + Math.cos(i * 2.4) * r * 0.5, 1.0, z + Math.sin(i * 2.4) * r * 0.5, 0.9 + (i % 3) * 0.2, green, 0.85, 9); }
  for (const z of [-6.5, 7]) { box(G, 9, 0.05, 3.2, dark, z < 0 ? -6 : 5, 0.04, z); const x = z < 0 ? -6 : 5; for (let i = 0; i < 8; i++) box(G, 0.45, 0.06, 3, concrete, x - 3.8 + i * 0.75, 0.1, z); for (const e of [-1.75, 1.75]) { box(G, 9.2, 0.08, 0.08, steel, x, 1.05, z + e); for (let i = -3; i <= 3; i++) box(G, 0.07, 1.05, 0.07, steel, x + i * 1.5, 0, z + e); } }
  cyl(G, 2.7, 2.7, 0.95, red, 0.5, 0, 0.5, 24); for (let i = 0; i < 12; i++) box(G, 0.14, 1.9, 0.14, white, 0.5 + Math.cos(i / 12 * TAU) * 2.62, 0.95, 0.5 + Math.sin(i / 12 * TAU) * 2.62); cyl(G, 2.72, 2.72, 0.1, white, 0.5, 0.95, 0.5, 24);
  cyl(G, 2.6, 2.6, 2.8, glass, 0.5, 0, 0.5, 24); cyl(G, 3.5, 3.5, 0.25, white, 0.5, 2.8, 0.5, 32); cyl(G, 3.55, 3.55, 0.08, strip, 0.5, 2.82, 0.5, 32);
  cyl(G, 0.14, 0.14, 8.2, steel, -1, 0, -10, 10); for (const s of [-1, 1]) { const o = put(G, new THREE.CircleGeometry(0.85, 24), mat(0xffffff, { night: 1.4, map: labelTex(256, 256, g => { g.fillStyle = '#fbfaf4'; g.fillRect(0, 0, 256, 256); g.strokeStyle = '#1b1b1b'; g.lineWidth = 9; for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; g.beginPath(); g.moveTo(128 + Math.cos(a) * 100, 128 + Math.sin(a) * 100); g.lineTo(128 + Math.cos(a) * 118, 128 + Math.sin(a) * 118); g.stroke(); } g.lineWidth = 12; g.beginPath(); g.moveTo(128, 128); g.lineTo(128, 52); g.moveTo(128, 128); g.lineTo(186, 150); g.stroke(); }) }), -1, 9, -10 + s * 0.12); o.rotation.y = s > 0 ? 0 : Math.PI; }
  cyl(G, 0.95, 0.95, 0.2, steel, -1, 8.1, -10, 6).visible = false;
  for (const [x, z] of [[-18, -7], [17, 6], [2, 12], [-4, -13]]) { cyl(G, 0.09, 0.07, 3.6, steel, x, 0, z, 8); K.ball(G, x, 3.75, z, 0.28, lamp, 1, 9); }
  for (const x of [-7, 0, 7]) box(G, 2.2, 0.45, 0.55, K.stone(0x8a5a34, 0.2), x, 0.05, 13.4);

  /* ---- the ramp to Währinger Strasse: open cutting with retaining walls, both tracks, portal at its foot ---- */
  const loc = (x, u) => { const dx = x - REINDL.x, du = u - REINDL.u; return [dx * REINDL.a[0] + du * REINDL.a[1], dx * REINDL.a[1] - du * REINDL.a[0]]; };
  const [rx0, ru0, rx1, ru1, W] = REINDL.ramp, a = loc(rx0, ru0), b = loc(rx1, ru1), dx = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(dx, dz), nx = -dz / l, nz = dx / l;
  const top = t => K.ground(L, S, a[0] + dx * t, a[1] + dz * t), bed = t => 0.6 + (top(1) - 0.6) * t, pt = (t, e, y) => [a[0] + dx * t + nx * e, y, a[1] + dz * t + nz * e];
  const quad = (m, A, B, C, D) => { m.side = THREE.DoubleSide; K.mesh(G, [...A, ...B, ...C, ...A, ...C, ...D], [0, 0, 1, 0, 1, 1, 0, 0, 1, 1, 0, 1], m); };
  for (let i = 0; i < 20; i++) { const t = i / 20, s = (i + 1) / 20;
    quad(asphalt, pt(t, -W, bed(t)), pt(s, -W, bed(s)), pt(s, W, bed(s)), pt(t, W, bed(t)));
    for (const e of [-W, W]) { quad(concrete, pt(t, e, bed(t) - 0.3), pt(s, e, bed(s) - 0.3), pt(s, e, top(s) + 0.25), pt(t, e, top(t) + 0.25));
      quad(white, pt(t, e, top(t) + 0.25), pt(s, e, top(s) + 0.25), pt(s, e * 1.1, top(s) + 0.25), pt(t, e * 1.1, top(t) + 0.25));
      beam(G, pt(t, e * 1.05, top(t) + 1.15), pt(s, e * 1.05, top(s) + 1.15), 0.05, steel, 5); beam(G, pt(t, e * 1.05, top(t) + 0.2), pt(t, e * 1.05, top(t) + 1.15), 0.05, steel, 5); }
    for (const e of [-2.5, -1.06, 1.06, 2.5]) beam(G, pt(t, e, bed(t) + 0.07), pt(s, e, bed(s) + 0.07), 0.06, rail, 4); }
  quad(dark, pt(0, -W, bed(0)), pt(0, W, bed(0)), pt(0, W, top(0) - 0.8), pt(0, -W, top(0) - 0.8));
  quad(concrete, pt(0, -W * 1.1, top(0) - 0.8), pt(0, W * 1.1, top(0) - 0.8), pt(0, W * 1.1, top(0) + 0.3), pt(0, -W * 1.1, top(0) + 0.3));
  /* where the lower loop leaves the oval towards the ramp */
  const gate = loc(-396.7, 2203); box(G, 9, 3.7, 0.3, dark, gate[0], 0.02, -R + 0.25);

  /* ---- the trams going round both loops: motor car and two trailers of the 1940s (trams.js) ---- */
  const motorG = oldTramGeo(true), trailG = oldTramGeo(false), tramM = oldTramMat();
  const tram = (yr, offset, speed) => { const cars = [0, 1, 2].map(k => put(G, k ? trailG : motorG, tramM));
    const move = t => cars.forEach((g, k) => { const s = offset + t * speed - k * 11, a = path(TR, s + 1.8), b = path(TR, s - 1.8); g.position.set((a[0] + b[0]) / 2, yr, (a[1] + b[1]) / 2); g.rotation.y = Math.atan2(b[1] - a[1], a[0] - b[0]); });
    move(0); SITE_ANIM.push(move); };
  const n = len(TR); for (let i = 0; i < 3; i++) tram(0.1, i * n / 3, 3.2); for (let i = 0; i < 2; i++) tram(DT + 0.05, i * n / 2 + 20, 2.6);
};
