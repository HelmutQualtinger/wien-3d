/* ---------------- Stadtbahn station Pilgramgasse (Otto Wagner, 1899; now U4) with the cutting and the Wien river ----------------
 * Plan (platforms, tracks, station building, river, houses, streets) from OpenStreetMap; the houses, streets and trains around it are in wienzeile.js.
 * Metres; z to the north along the tracks, x to the west (towards the river). The ground is left open over the cutting (PILGRAM in ground.js). */
BUILD.pilgram = (G, S, L) => {
  const K = KIT, white = K.stone(0xece8dc), stone = K.stone(0xcfc8b6), dark = K.stone(0x16181a, 0.05), green = K.stone(0x2f6b55, 0.28), dgreen = K.stone(0x23493c, 0.2), gold = K.M.gold(), rail = mat(0x8d9093, { rough: 0.35, metal: 0.8, night: 0.15 }), ballast = K.stone(0x55514a, 0.12), paving = K.stone(0xb8b2a4, 0.2), lamp = mat(0xfff1cc, { night: 1, glow: 0xffc860 });
  const water = K.basinWater(), /* the surface as drawn out here: triangles on the 10 m lattice of ground.js */
    g = (x, z) => { const [X, U] = SITE_AT(L.key, x, z), i = Math.floor(X * 10), j = Math.floor(U * 10), a = X * 10 - i, b = U * 10 - j, t = (di, dj) => terrainY((i + di) / 10, (j + dj) / 10);
      const h = a + b <= 1 ? t(0, 0) + a * (t(1, 0) - t(0, 0)) + b * (t(0, 1) - t(0, 0)) : t(1, 1) + (1 - a) * (t(0, 1) - t(1, 1)) + (1 - b) * (t(1, 0) - t(1, 1));
      return (h - GROUND_Y) / VE * 100 - S.y; }, YP = -4.6, YT = -5.6, YR = -7.4;
  const quad = (m, A, B, C, D, u = 1, v = 1) => { m.side = THREE.DoubleSide; K.mesh(G, [...A, ...B, ...C, ...A, ...C, ...D], [0, 0, u, 0, u, v, 0, 0, u, v, 0, v], m).castShadow = false; };
  /* a retaining wall from yb up to the ground, rendered in white with pilasters, its coping and Wagner's green railing */
  const lining = K.facade({ B: 4, H: 8, base: 0xe4ded0, night: 0.3 }, p => { p.rustic(0, 2.4, 0.5, 0.86); p.pil(0, 2.4, 7.6, 0.55, 1.1); p.pil(4, 2.4, 7.6, 0.55, 1.1); p.R(0.8, 3.2, 2.4, 3, 0.95); p.R(0.8, 6.2, 2.4, 0.08, 0.7); p.band(7.5, 0.5, 1.12); });
  const railing = (x0, z0, x1, z1, y0, y1) => { const l = Math.hypot(x1 - x0, z1 - z0), n = Math.max(1, Math.round(l / 2)); for (const h of [0.18, 1.05]) beam(G, [x0, y0 + h, z0], [x1, y1 + h, z1], 0.05, green, 5);
    for (let i = 0; i <= n; i++) { const t = i / n, x = x0 + (x1 - x0) * t, z = z0 + (z1 - z0) * t, y = y0 + (y1 - y0) * t; box(G, 0.14, 1.2, 0.14, green, x, y, z); K.ball(G, x, y + 1.27, z, 0.1, gold, 1, 6);
      if (i < n) for (let j = 1; j < 7; j++) { const s = (i + j / 7) / n; beam(G, [x0 + (x1 - x0) * s, y0 + (y1 - y0) * s + 0.18, z0 + (z1 - z0) * s], [x0 + (x1 - x0) * s, y0 + (y1 - y0) * s + 1.05, z0 + (z1 - z0) * s], 0.022, green, 4); }
      if (i < n && i % 2 === 0) { const s = (i + 0.5) / n, r = put(G, new THREE.TorusGeometry(0.22, 0.03, 4, 12), gold, x0 + (x1 - x0) * s, y0 + (y1 - y0) * s + 0.62, z0 + (z1 - z0) * s); r.rotation.y = Math.atan2(-(z1 - z0), x1 - x0); } } };
  const wall = (x0, z0, x1, z1, yb, rails = true) => { const l = Math.hypot(x1 - x0, z1 - z0), n = Math.max(1, Math.round(l / 4)); for (let i = 0; i < n; i++) { const a = i / n, b = (i + 1) / n, ax = x0 + (x1 - x0) * a, az = z0 + (z1 - z0) * a, bx = x0 + (x1 - x0) * b, bz = z0 + (z1 - z0) * b, ya = g(ax, az) + 0.15, yc = g(bx, bz) + 0.15;
      quad(lining, [ax, yb, az], [bx, yb, bz], [bx, yc, bz], [ax, ya, az], 1, 1); beam(G, [ax, ya, az], [bx, yc, bz], 0.16, stone, 4); if (rails) railing(ax, az, bx, bz, ya, yc); } };
  const flat = (m, x0, x1, z0, z1, yf, step = 8) => { const n = Math.max(1, Math.round((z1 - z0) / step)); for (let i = 0; i < n; i++) { const a = z0 + (z1 - z0) * i / n, b = z0 + (z1 - z0) * (i + 1) / n, f = typeof yf === 'number' ? () => yf : yf; quad(m, [x0, f(x0, a), a], [x1, f(x1, a), a], [x1, f(x1, b), b], [x0, f(x0, b), b]); } };
  /* the cutting: track bed, sleepers, rails with the third rail */
  flat(ballast, -6, 7, -62, 35, YT);
  for (let z = -61.6; z < 35; z += 0.7) for (const x of [-1.25, 1.9]) box(G, 2.5, 0.14, 0.28, dark, x, YT, z);
  for (const x of [-1.25, 1.9]) { for (const d of [-0.72, 0.72]) box(G, 0.08, 0.16, 97, rail, x + d, YT + 0.14, -13.5); box(G, 0.1, 0.1, 97, dgreen, x + (x < 0 ? -1.15 : 1.15), YT + 0.2, -13.5); }
  wall(-6, -62, -6, 35, YT); wall(7, 35, 7, -62, YT);
  /* the two side platforms with yellow line, roofs on iron columns, lamps, signs, benches */
  for (const [x0, x1, edge, back] of [[-6, -2.85, -2.95, -5.7], [3.55, 7, 3.65, 6.7]]) { box(G, x1 - x0, YP - YT, 83, paving, (x0 + x1) / 2, YT, -6.5); box(G, 0.16, 0.02, 83, K.stone(0xe8c020, 0.3), edge, YP, -6.5); box(G, 0.14, 0.04, 83, white, edge + (edge < 0 ? 0.14 : -0.14), YP, -6.5);
    const k = edge < 0 ? -1 : 1, xc = (x0 + x1) / 2;
    for (let z = -30; z <= 24; z += 6) { cyl(G, 0.11, 0.13, 3.3, green, back - k * 0.7, YP, z, 10); box(G, 0.34, 0.3, 0.34, gold, back - k * 0.7, YP + 3.1, z); for (const s of [-1, 1]) beam(G, [back - k * 0.7, YP + 2.6, z], [back - k * 0.7 + s * 1.1, YP + 3.38, z], 0.045, green, 5); K.ball(G, back - k * 1.6, YP + 2.85, z + 3, 0.2, lamp, 1.1, 8); beam(G, [back - k * 1.6, YP + 3.05, z + 3], [back - k * 1.6, YP + 3.4, z + 3], 0.02, green, 4); }
    box(G, 3.1, 0.16, 58, white, xc, YP + 3.4, -3); box(G, 3.2, 0.12, 58, dgreen, xc, YP + 3.56, -3); for (let z = -31.6; z < 26; z += 0.6) box(G, 0.04, 0.26, 0.42, green, xc - k * 1.56, YP + 3.16, z);
    for (const z of [-24, -6, 12]) { box(G, 0.08, 0.62, 3.6, white, back - k * 0.02, YP + 1.9, z); K.text(G, 'Pilgramgasse', 3.3, 0.48, back - k * 0.08, YP + 2.21, z, '#14241d', -k * Math.PI / 2); }
    for (const z of [-15, 3, 18]) { box(G, 0.5, 0.1, 2.2, K.stone(0x8a5a32), back - k * 0.45, YP + 0.45, z); box(G, 0.1, 0.55, 2.2, K.stone(0x8a5a32), back - k * 0.18, YP + 0.6, z); for (const s of [-0.9, 0.9]) box(G, 0.45, 0.45, 0.1, dgreen, back - k * 0.45, YP, z + s); }
    for (let i = 0; i < 7; i++) FIG.person(G, xc + k * (i % 3 - 1) * 0.5, YP, -28 + i * 8.3 + (k > 0 ? 3 : 0), 0.95, K.stone([0x2b3550, 0x7a2f28, 0x3c3c3c, 0x6b5a3a][i % 4], 0.3), {});
    /* stairs up into the station house */
    for (let i = 0; i < 16; i++) box(G, 2.2, 0.29 * (i + 1), 0.45, stone, xc, YP, 28 + i * 0.45); for (const s of [-1.15, 1.15]) beam(G, [xc + s, YP + 1.1, 28], [xc + s, YP + 5.6, 35], 0.06, green, 6); }
  /* end walls with the tunnel mouths */
  for (const [z, ry, top] of [[35, Math.PI, g(0, 35)], [-62, 0, g(0, -62)]]) { const h = top - YT + 0.3, s = ry ? -1 : 1; const o = K.openWall(G, 0.5, YT, z + (ry ? 0 : 0), 13, h, 0.7, [{ x: s * (-1.25 - 0.5), y: 0.01, w: 3.1, h: 4.3, a: 0.35 }, { x: s * (1.9 - 0.5), y: 0.01, w: 3.1, h: 4.3, a: 0.35 }], white, ry); for (const x of [-1.25, 1.9]) { box(G, 3.1, 4.3, 0.1, dark, x, YT, z + (ry ? 1.6 : -1.6)); put(G, new THREE.TorusGeometry(1.62, 0.16, 5, 20, Math.PI), stone, x, YT + 3.2, z + (ry ? -0.05 : 0.05)).scale.y = 0.72; } railing(-6, z, 7, z, top + 0.15, top + 0.15); }
  /* embankment between the station and the river */
  flat(paving, 7, 13, -62, 35, (x, z) => g(x, z) + 0.06); for (let z = -55; z < 32; z += 9) { const y = g(10, z); cyl(G, 0.16, 0.2, 2.6, K.stone(0x5a432e, 0.1), 10, y, z, 7); K.ball(G, 10, y + 4, z, 1.8, K.stone(0x4d7a34, 0.12), 1.1, 9); }
  wall(13, -62, 13, 35, YR); wall(13, 35, 13, 64, YR); wall(31, 64, 31, -62, YR);
  flat(paving, 13, 31, -62, 64, YR); flat(water, 19, 25, -62, 64, YR + 0.12); for (const x of [18.8, 25.2]) box(G, 0.4, 0.35, 126, stone, x, YR, 1); for (const x of [13.4, 28.4]) { box(G, 2.4, 1, 126, stone, x + 1.1, YR, 1); }
  for (const z of [64, -62]) { const top = g(22, z), h = top - YR + 0.3, ry = z > 0 ? Math.PI : 0; K.openWall(G, 22, YR, z, 18, h, 0.8, [{ x: 0, y: 0.01, w: 13, h: Math.min(h - 1, 6), a: 0.36 }], stone, ry); box(G, 13, 5.6, 0.1, dark, 22, YR, z + (z > 0 ? 1.8 : -1.8)); railing(13, z, 31, z, top + 0.15, top + 0.15); }
  /* Pilgrambruecke: parapet pylons with lamps */
  for (const x of [13, 31]) for (const z of [65, 82]) { const y = g(x, z); box(G, 1.2, 2.2, 1.2, stone, x, y, z); box(G, 1.5, 0.3, 1.5, white, x, y + 2.2, z); cyl(G, 0.07, 0.09, 2.4, dgreen, x, y + 2.5, z, 8); K.ball(G, x, y + 5.1, z, 0.34, lamp, 1.1, 10); }
  for (const z of [65, 82]) railing(13.8, z, 30.2, z, g(13, z), g(31, z));
  /* Wagner's station house: white pavilion, green iron, gilded ornament */
  const y0 = Math.min(g(-5.8, 37), g(11, 46), g(12.9, 60.6), g(-2.9, 62.4));
  const face = K.facade({ B: 4.2, H: 6.4, base: 0xeeeade, night: 0.34, px: 70 }, p => { p.R(0, 0, 4.2, 0.8, '#b9b2a0'); p.pil(0, 0.8, 5.2, 0.55, 1.08); p.pil(4.2, 0.8, 5.2, 0.55, 1.08); p.win(2.1, 1.1, 2.4, 3.6, { arch: 0.3, plain: 1, wood: '#2f6b55', glass: '#27333a', frame: 0.25 }); const q = p.g; q.fillStyle = '#2f6b55'; for (let x = 0.95; x < 3.3; x += 0.55) q.fillRect(x, 1.1, 0.07, 3.3); for (const y of [2.3, 3.4]) q.fillRect(0.9, y, 2.4, 0.08); p.R(0, 5.3, 4.2, 0.65, '#2f6b55'); q.strokeStyle = '#d9a93a'; q.lineWidth = 0.07; for (const x of [0.02, 2.1, 4.18]) { q.beginPath(); q.arc(x, 5.62, 0.24, 0, 7); q.stroke(); q.beginPath(); q.moveTo(x - 0.1, 5.3); q.lineTo(x - 0.1, 4.5); q.moveTo(x + 0.1, 5.3); q.lineTo(x + 0.1, 4.7); q.stroke(); } p.band(6.15, 0.45, 1.12); });
  const O = [-5.8, 37, -1.2, 36.7, -1.2, 47.1, 6.5, 46.2, 6.5, 35.6, 10, 35.3, 12.9, 60.6, -2.9, 62.4];
  const cw = r => { let a = 0; const n = r.length / 2; for (let i = 0; i < n; i++) { const e = (i + 1) % n; a += r[i * 2] * r[e * 2 + 1] - r[e * 2] * r[i * 2 + 1]; } if (a < 0) return r; const o = []; for (let i = n - 1; i >= 0; i--) o.push(r[i * 2], r[i * 2 + 1]); return o; };
  const house = cw(O); K.walls(G, house, y0, y0 + 6.4, face); K.cap(G, [house], y0 + 6.4, K.stone(0x6f7a74)); K.cornice(G, house, y0 + 6.5, white, 0.55, 0.45);
  const hall = cw(K.rect(-2, 10, 47.5, 59.5)); K.walls(G, hall, y0 + 6.4, y0 + 9, K.facade({ B: 3, H: 2.6, base: 0xeeeade, night: 0.5 }, p => { p.win(1.5, 0.4, 2, 1.7, { arch: 0.45, plain: 1, wood: '#2f6b55', frame: 0.2 }); p.band(2.4, 0.4, 1.12); })); K.cornice(G, hall, y0 + 9.1, white, 0.6, 0.45); K.hip(G, hall, y0 + 9.1, 4.2, 1.5, K.seam(0x5f8d7b));
  for (const [x, z] of [[-2.6, 62], [12.4, 60.3], [-5.5, 37.4], [9.6, 35.7]]) { box(G, 1.3, 7.8, 1.3, white, x, y0, z); box(G, 1.6, 0.3, 1.6, green, x, y0 + 7.8, z); K.ball(G, x, y0 + 8.45, z, 0.42, gold, 1, 12); put(G, new THREE.TorusGeometry(0.62, 0.07, 6, 18), gold, x, y0 + 8.45, z).rotation.x = Math.PI / 2; }
  { const ry = Math.atan2(1.8, 15.8), c = new THREE.Group(); c.position.set(5, y0, 61.5); c.rotation.y = ry; G.add(c);                        // the entrance on the bridge side
    box(c, 9.4, 0.14, 3.2, K.stone(0x3f6e60, 0.3), 0, 4.1, 1.6); box(c, 9.6, 0.24, 0.12, green, 0, 3.98, 3.2); for (let x = -4.5; x <= 4.5; x += 0.5) box(c, 0.08, 0.2, 0.08, gold, x, 3.78, 3.22); for (const x of [-4.4, 4.4]) { beam(c, [x, 4.2, 3.1], [x, 6, 0.1], 0.05, green, 6); cyl(c, 0.09, 0.11, 4.1, green, x, 0, 3, 10); }
    box(c, 6.4, 0.75, 0.16, dgreen, 0, 4.75, 0.12); K.text(c, 'PILGRAMGASSE', 6, 0.62, 0, 5.12, 0.22, '#e8c56a'); box(c, 3, 3.4, 0.12, dark, 0, 0, 0.1); for (const x of [-1.5, -0.5, 0.5, 1.5]) box(c, 0.09, 3.4, 0.1, green, x, 0, 0.18);
    box(c, 0.95, 0.95, 0.14, K.stone(0x6a1b7a, 0.6), -5.3, 3, 0.2); K.text(c, 'U4', 0.8, 0.55, -5.3, 3.47, 0.3, '#ffffff'); }
};
