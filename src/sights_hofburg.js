/* ---------------- Hofburg, Heldenplatz ---------------- */
BUILD.mich = (G, S) => {
  const K = KIT, c = 0xe4ddcd, st = K.stone(c), bal = K.balM(c), cu = K.seam(0x78b39b), slate = K.seam(0x59656a), gold = K.M.gold(), P2 = id => K.partOf(S, id).p[0], GX = -32, W0 = -36.9, W1 = -27.2;
  /* street front: banded ground floors, half columns above; plain wings behind */
  const wall = K.facade({ B: 5, H: 25, base: c }, p => { p.rustic(0, 11, 0.7); p.win(2.5, 1.4, 1.8, 3.6, { arch: 0.4, key: 1 }); p.win(2.5, 6.8, 1.7, 2.6, { lintel: 1 }); p.band(11, 0.7, 1.1); p.pil(0, 12, 22, 0.8); p.pil(5, 12, 22, 0.8); p.win(2.5, 12.8, 1.9, 4.6, { arch: 0.4, ped: 'seg' }); p.win(2.5, 19, 1.5, 2.2, { frame: 0.2 }); p.band(22, 0.6, 1.1); p.dentil(23.2, 0.5); p.band(23.8, 1.2, 1.13); });
  const cross = (a, b) => (a - GX) * (b - GX) < 0, front = (i, r) => { const n = r.length / 2, e = (i + 1) % n; return cross(r[i * 2], r[e * 2]) || (r[i * 2] > W0 - 0.4 && r[i * 2] < W1 + 0.4 && r[e * 2] > W0 - 0.4 && r[e * 2] < W1 + 0.4); };
  for (const id of [1108356917, 1108356918, 1108356919]) { const r = P2(id), p = K.partOf(S, id); K.walls(G, r, 0, 25, wall, { skip: front }); K.cap(G, [r], 25, st); (p.rf || [[r]]).forEach(q => K.hip(G, q.map(v => K.offset(v, -1.2)), 25, 4.6, 5.4, slate)); K.cornice(G, r, 25.2, st, 1, 1.1, front); K.balustrade(G, r, 25.2, bal, -0.3, front); }
  /* the passage: arches at both ends, side walls, coffered ceiling, wrought iron gates folded back */
  const pas = K.facade({ B: 5, H: 11, base: 0xd6cdb9 }, p => { p.pil(0, 0, 8.6, 0.8); p.pil(5, 0, 8.6, 0.8); p.win(2.5, 0.6, 1.8, 4.6, { arch: 0.5, wood: '#5b4230', glass: '#3a2c22' }); p.band(8.7, 0.7, 1.1); });
  { const pos = [], uv = [], z0 = 15.2, z1 = -29.6, q = (x, a, b) => { pos.push(x, 0, a, x, 0, b, x, 11, b, x, 0, a, x, 11, b, x, 11, a); const n = Math.round(Math.abs(a - b) / 5); uv.push(0, 0, n, 0, n, 1, 0, 0, n, 1, 0, 1); }; q(W0, z0, z1); q(W1, z1, z0); K.mesh(G, pos, uv, pas); const ce = K.surface(5, 0xd9d0bd, (g, v) => { g.strokeStyle = v(0.7); g.lineWidth = 14; g.strokeRect(20, 20, 216, 216); g.strokeStyle = v(1.15); g.lineWidth = 6; g.strokeRect(60, 60, 136, 136); }); box(G, W1 - W0, 0.6, z0 - z1, ce, (W0 + W1) / 2, 11, (z0 + z1) / 2); }
  const gate = { x: 0, y: 0.02, w: 7, h: 10.4, a: 0.5 }; /* the wall coordinates of an opened wall run from its middle, so the middle bay is painted at both edges of the texture */
  const mid = (w, top) => K.facade({ B: w, H: 25, base: c, px: 56 }, p => { p.band(11, 0.7, 1.1); for (const x of [0, w]) { p.win(x, 12.3, 2.3, 5.4, { arch: 0.4, ped: 'seg' }); if (top) p.win(x, 19, 1.7, 2.2, { frame: 0.2 }); } for (const x of [3.5, w - 3.5]) { p.win(x, 12.8, 1.8, 4.6, { arch: 0.4, ped: 'tri' }); if (top) p.win(x, 19, 1.5, 2.2, { frame: 0.2 }); } for (const x of [1.75, w - 1.75]) p.pil(x, 11.6, 22, 0.6); p.band(22, 0.6, 1.1); p.dentil(23.2, 0.5); p.band(23.8, 1.2, 1.13); });
  K.openWall(G, GX, 0, 16.9, 11.4, 25, 1.4, [gate], mid(11.4, false)); K.openWall(G, GX, 0, -30.6, 10.4, 25, 1, [gate], mid(10.4, true), Math.PI); K.balustrade(G, K.rect(GX - 5.2, GX + 5.2, -30.6, -29.4), 25.2, bal, 0);
  const iron = K.stone(0x26251f, 0.2); for (const k of [-1, 1]) { const x = GX + k * 3.7; for (let i = 0; i < 7; i++) box(G, 0.08, 6.4 + Math.sin(i / 6 * Math.PI), 0.08, iron, x, 0.1, 15 - i * 0.55); for (const y of [0.4, 3, 6.2]) box(G, 0.08, 0.12, 3.5, i2(y), x, y, 13.4); } function i2(y) { return y > 3 ? gold : iron; }
  /* middle bay: giant columns, attic, coat of arms, dome */
  const zf = 18.2; for (const k of [-1, 1]) { box(G, 7.8, 10.6, 3.4, K.facade({ B: 7.8, H: 10.6, base: c }, p => p.rustic(0, 10.6, 0.7)), GX + k * 9.4, 0, 16.9); box(G, 2.6, 4.6, 0.2, K.stone(0x2a2622), GX + k * 9.2, 0.2, zf + 0.4); for (const d of [6.4, 8.4, 11, 13]) K.col(G, GX + k * d, 10.8, zf - 0.35, 11, 0.62, st, 14); K.statue(G, GX + k * 6.6, 0, zf + 1.7, 4.6, st, { arm: 0.6, ry: -k * 0.4 }); K.statue(G, GX + k * 12.2, 0, zf + 1.7, 4.6, st, { arm: 0.4, ry: k * 0.4 }); for (const [a, b] of [[6.2, 1.6], [12.6, 1.6]]) box(G, 2.6, 1.2, 2.2, st, GX + k * a, -0.1, zf + 1.5); K.statue(G, GX + k * 12, 26.6, zf - 1.4, 4, st, { arm: 0.6, wings: true }); K.statue(G, GX + k * 9.4, 26.6, zf - 1.4, 3, st, { lo: true }); }
  for (const k of [-1, 1]) box(G, 10, 1.2, 4, st, GX + k * 9.6, 10, 16.7); box(G, 29, 3.2, 4.2, st, GX, 21.8, 16.5); K.cornice(G, K.rect(GX - 14.5, GX + 14.5, 13, 18.6), 25, st, 1, 1); K.balustrade(G, K.rect(GX - 14.5, GX + 14.5, 13, 18.6), 25.2, bal); K.gable(G, GX - 5, GX + 5, 14, 17.8, 26, 4, st, st); K.statue(G, GX, 29.6, 16, 3.4, st, { staff: true }); K.ball(G, GX, 20.8, zf - 1, 0.75, gold, 1.2); K.ball(G, GX, 22, zf - 1, 0.35, gold, 0.8); K.text(G, 'FRANCISCUS IOSEPHUS I', 6.6, 0.8, GX, 19.2, 17.0, '#a07c26');
  const dx = -32, dz = -5, R = 12.6, o8 = r => K.reg(32, r, dx, dz), dr = K.facade({ B: 6, H: 8, base: c }, p => { p.band(0, 0.6); p.pil(0, 0.6, 6.8, 0.8); p.pil(6, 0.6, 6.8, 0.8); g2(p); p.band(6.9, 1, 1.13); }); function g2(p) { p.g.beginPath(); p.g.arc(3, 3.7, 1.5, 0, 7); p.g.fillStyle = p.c(1.1); p.g.fill(); p.g.beginPath(); p.g.arc(3, 3.7, 1.1, 0, 7); p.g.fillStyle = '#2b343c'; p.g.fill(); }
  K.prism(G, o8(R + 0.6), 25, 34, dr, st); K.cornice(G, o8(R + 0.6), 34.1, st, 0.9, 1); K.sweep(G, o8(R), [[0.2, 0], [0.2, 1.6], [-0.4, 1.8]], 34.1, gold); K.dome(G, dx, 34.6, dz, R - 0.2, 14.4, cu, { seg: 48, ribs: 16, rw: 0.28, ribM: gold, top: 1.9, e: 0.92 }); for (let i = 0; i < 8; i++) { const a = (i + 0.5) / 8 * K.TAU; K.ball(G, dx + Math.cos(a) * 11.6, 38.8, dz + Math.sin(a) * 11.6, 1, gold, 1.3, 8); } cyl(G, 2.2, 1.8, 1.4, gold, dx, 48.6, dz, 16); K.lathe(G, [[1.5, 0], [1.8, 1.2], [1, 2.2], [0.3, 3.4]], gold, dx, 50, dz, 12);
  /* corner pavilions with domes and the wall fountains */
  for (const [x, z, d, b] of [[14.2, 22.8, cu, 1], [-75, 28.6, slate, -1]]) { K.prism(G, K.reg(28, 8.6, x, z), 0, 25, wall, st, { v: 0 }); K.cornice(G, K.reg(28, 8.6, x, z), 25.2, st, 1, 1.1); K.balustrade(G, K.reg(28, 8.6, x, z), 25.2, bal, 0); for (let i = 0; i < 28; i++) { const a = i / 28 * K.TAU, X = x + Math.cos(a) * 9, Z = z + Math.sin(a) * 9; if (Math.sin(a) > -0.1 && i % 3 !== 2) K.col(G, X, 11.2, Z, 11, 0.55, st, 12); if (i % 3 === 0) K.statue(G, X, 26.2, Z, 2.8, st, { arm: i % 2 ? 0.4 : 0, ry: Math.PI / 2 - a }); }
    K.sweep(G, K.reg(28, 9.2, x, z), [[-0.6, 0], [0.5, 0.2], [0.5, 1.2], [-0.6, 1.3]], 21.9, st); K.prism(G, K.reg(24, 6.6, x, z), 25, 30.6, dr, st); K.sweep(G, K.reg(24, 6.6, x, z), [[0.3, 0], [0.3, 1.1], [-0.4, 1.2]], 30.4, gold); K.dome(G, x, 31, z, 6.4, 6.8, d, { seg: 32, ribs: 12, rw: 0.18, ribM: gold, top: 0.8 }); K.lathe(G, [[0.9, 0], [1.1, 0.8], [0.5, 1.6], [0.1, 2.6]], gold, x, 37.6, z, 10);
    const a = b > 0 ? 1.1 : 2.0, X = x + Math.cos(a) * 9.4, Z = z + Math.sin(a) * 9.4, g = new THREE.Group(); g.position.set(X, 0, Z); g.rotation.y = Math.PI / 2 - a; G.add(g); cyl(g, 2.6, 2.8, 1.2, K.stone(0xb08a7a), 0, 0, 0.6, 16); for (let i = 0; i < 6; i++) K.ball(g, Math.cos(i * 2.1) * 1.2, 1.3 + i * 0.4, 0.4, 0.9, st, 0.7, 7); K.statue(g, 0, 3.4, 0.4, 4, st, { arm: 0.7 }); K.statue(g, 1.4, 1.4, 1, 2.4, st, { lo: true }); K.statue(g, -1.4, 1.2, 1, 2.4, st, { lo: true }); }
  /* statues and vases along the roof edge */
  K.along(P2(1108356917), 7, (x, z, ry) => K.lathe(G, [[0.5, 0], [0.25, 0.4], [0.7, 1.4], [0.35, 1.9], [0.1, 2.4]], st, x, 26.4, z, 8), { skip: (x, z) => z < 10 || Math.abs(x - GX) < 15 || x < -84 });
};
const hofWing = (G, S, o) => { const K = KIT, st = K.stone(o.c), roof = K.seam(o.roof ?? 0x74837f), O = S.out[0];
  const wall = K.facade({ B: 4, H: o.h, base: o.c }, p => { p.rustic(0, 5.4, 0.7); p.win(2, 1.2, 1.4, 2.6, { arch: 0.4 }); p.band(5.6, 0.5); const n = Math.round((o.h - 7) / 5), f = (o.h - 7.4) / n; for (let i = 0; i < n; i++) { p.win(2, 6.8 + i * f, 1.4, Math.min(2.9, f - 1.7), { ped: i === 0 ? 'tri' : 0, lintel: i > 0 }); if (i) p.band(6 + i * f, 0.22, 1.06); } p.dentil(o.h - 1.7); p.band(o.h - 1.2, 1.1, 1.12); });
  S.out.forEach(q => { K.prism(G, q, 0, o.h, wall, st); K.cornice(G, q, o.h + 0.2, st, 0.8, 0.9); }); (S.roof || []).forEach(q => K.hip(G, q.map(r => K.offset(r, 0.3)), o.h + 0.2, 5, o.rh || 4.6, roof)); return { K, st, wall, roof }; };
/* Schweizertrakt around the Schweizerhof (plan of the courtyard and of the two passages as mapped in OpenStreetMap) */
BUILD.schweiz = (G, S) => {
  const K = KIT, c = 0xd8cdb4, st = K.stone(c), roofM = K.seam(0x8b5a48), red = K.stone(0x8e2f26, 0.35), dk = K.stone(0x3a3a3c, 0.3), gold = K.M.gold(), iron = K.stone(0x26251f, 0.2), wood = K.stone(0x4a3424), pave = K.surface(4, 0x9a938a, (g, v) => { for (let y = 0; y < 20; y++) for (let x = 0; x < 16; x++) { g.fillStyle = v(0.8 + ((x * 7 + y * 11) % 9) / 24); g.fillRect(x * 16 + (y % 2) * 8, y * 13, 14, 11); } });
  const H = 25, X0 = -12.9, X1 = 21.2, Z0 = -26.5, Z1 = -2.5, ZG = -18.9, ZW = -4.3, O = S.out[0][0], court = [X0, Z0, X1, Z0, X1, Z1, X0, Z1];
  const wall = K.facade({ B: 4, H, base: c }, p => { p.rustic(0, 5.4, 0.7); p.win(2, 1.2, 1.4, 2.6, { arch: 0.4 }); p.band(5.6, 0.5); for (let i = 0; i < 3; i++) { p.win(2, 6.8 + i * 5.87, 1.4, 2.9, { ped: i === 0 ? 'tri' : 0, lintel: i > 0 }); if (i) p.band(6 + i * 5.87, 0.22, 1.06); } p.dentil(H - 1.7); p.band(H - 1.2, 1.1, 1.12); });
  const inner = K.facade({ B: 3.8, H, base: 0xe2d9c4 }, p => { p.R(0, 0, 3.8, 0.9, 0.82); p.win(1.9, 1.4, 1.3, 2.3, { lintel: 1 }); p.band(5.8, 0.35); for (let i = 0; i < 3; i++) p.win(1.9, 7.2 + i * 5.5, 1.4, 2.8, { frame: 0.2, lintel: 1 }); p.band(23.8, 1, 1.1); });
  /* a wall with an archway: its texture runs from the middle, so the bay is painted at both edges */
  const bay = (w, fn) => K.facade({ B: w, H, base: c }, p => { p.band(8.8, 0.5); for (const x of [0, w]) for (let i = 0; i < 3; i++) p.win(x, 10.4 + i * 4.6, 1.5, 2.8, { lintel: 1 }); if (fn) fn(p); p.dentil(H - 1.7); p.band(H - 1.2, 1.1, 1.12); });
  const inGate = (i, r) => { const e = (i + 1) % (r.length / 2), x = (r[i * 2] + r[e * 2]) / 2, z = (r[i * 2 + 1] + r[e * 2 + 1]) / 2; return x > 34 && z > -22.9 && z < -14.9; };
  const inWest = (i, r) => { const e = (i + 1) % (r.length / 2), x = (r[i * 2] + r[e * 2]) / 2, z = (r[i * 2 + 1] + r[e * 2 + 1]) / 2; return x < -33 && z > -24.9 && z < -0.2; };
  K.walls(G, O, 0, H, wall, { skip: (i, r) => inGate(i, r) || inWest(i, r) });
  const hole = []; for (let i = court.length - 2; i >= 0; i -= 2) hole.push(court[i], court[i + 1]);
  K.cap(G, [O, hole], H, st); K.cornice(G, O, H + 0.2, st, 0.8, 0.9); K.cornice(G, hole, H + 0.2, st, 0.6, 0.8);
  if (S.roof && S.roof[0]) K.hip(G, [K.offset(S.roof[0][0], 0.3), hole], H + 0.2, 5, 5, roofM);
  /* the two archways through the outer walls */
  K.openWall(G, 35.1, 0, -18.9, 7.9, H, 0.8, [{ x: 0, y: 0.02, w: 4, h: 5.8, a: 0.5 }], bay(7.9), Math.PI / 2);
  { const zc = -12.55, w = 24.7; K.openWall(G, -34.6, 0, zc, w, H, 0.8, [{ x: ZW - zc, y: 0.02, w: 3, h: 5, a: 0.5 }], K.facade({ B: 4, H, base: c }, p => { p.rustic(0, 5.4, 0.7); p.band(5.6, 0.5); for (let i = 0; i < 3; i++) p.win(2, 6.8 + i * 5.87, 1.4, 2.9, { lintel: 1 }); p.band(H - 1.2, 1.1, 1.12); }), -Math.PI / 2); }
  /* the passages: side walls, barrel vault; under the Swiss Gate painted with coats of arms */
  const arms = K.surface(4, 0xd9cda8, (g, v) => { g.strokeStyle = '#7a2d22'; g.lineWidth = 8; g.strokeRect(4, 4, 248, 248); for (let y = 0; y < 2; y++) for (let x = 0; x < 2; x++) { const X = 64 + x * 128, Y = 64 + y * 128; g.fillStyle = '#b8912f'; g.beginPath(); g.arc(X, Y, 44, 0, 7); g.fill(); g.fillStyle = (x + y) % 2 ? '#8e2f26' : '#24456e'; g.beginPath(); g.moveTo(X - 26, Y - 28); g.lineTo(X + 26, Y - 28); g.lineTo(X + 26, Y + 6); g.quadraticCurveTo(X + 22, Y + 30, X, Y + 38); g.quadraticCurveTo(X - 22, Y + 30, X - 26, Y + 6); g.fill(); g.fillStyle = '#e8ddb8'; g.fillRect(X - 26, Y - 6, 52, 9); } }, { night: 0.55 });
  const pwall = K.surface(3, 0xd3c9b2, (g, v) => { g.fillStyle = v(0.75); g.fillRect(0, 0, 256, 5); g.fillRect(0, 0, 5, 256); }, { night: 0.45 });
  const passage = (xa, xb, z, w, h, vm) => { const r = w / 2, sp = h - r, L = xb - xa, quad = (A, B, C, D, m) => K.mesh(G, [...A, ...B, ...C, ...A, ...C, ...D], [0, 0, 1, 0, 1, 1, 0, 0, 1, 1, 0, 1].map((v, i) => v * (i % 2 ? 1 : L / 4)), m);
    quad([xa, 0, z - r], [xb, 0, z - r], [xb, sp, z - r], [xa, sp, z - r], pwall); quad([xb, 0, z + r], [xa, 0, z + r], [xa, sp, z + r], [xb, sp, z + r], pwall);
    const P = (x, i) => { const a = i / 12 * Math.PI; return [x, sp + Math.sin(a) * r, z - Math.cos(a) * r]; }; for (let i = 0; i < 12; i++) quad(P(xa, i), P(xb, i), P(xb, i + 1), P(xa, i + 1), vm);
    box(G, L, 0.12, w, pave, (xa + xb) / 2, -0.04, z); };
  passage(X1, 35.1, ZG, 4, 5.8, arms); passage(-34.6, X0, ZW, 3, 5, pwall);
  for (const x of [23, 33.5]) { box(G, 0.5, 0.6, 0.5, mat(0xfff0c8, { night: 1, glow: 0xffb040 }), x, 4.9, ZG); beam(G, [x, 5.5, ZG], [x, 5.8, ZG], 0.05, iron); }
  /* courtyard: paving, walls, the archways seen from inside */
  box(G, X1 - X0, 0.1, Z1 - Z0, pave, (X0 + X1) / 2, -0.03, (Z0 + Z1) / 2);
  K.walls(G, [X0, Z0, X1, Z0], 0, H, inner, { skip: i => i !== 0 }); K.walls(G, [X1, Z1, X0, Z1], 0, H, inner, { skip: i => i !== 0 });
  { const w = Z1 - Z0, zc = (Z0 + Z1) / 2; K.openWall(G, X1, 0, zc, w, H, 0.5, [{ x: ZG - zc, y: 0.02, w: 4, h: 5.8, a: 0.5 }], inner, -Math.PI / 2); K.openWall(G, X0, 0, zc, w, H, 0.5, [{ x: zc - ZW, y: 0.02, w: 3, h: 5, a: 0.5 }], inner, Math.PI / 2); }
  /* the flight of stairs in the corner with its arcade, and the entrance of the Treasury */
  for (let i = 0; i < 14; i++) box(G, 0.55, 0.3 * (i + 1), 3.6, st, X0 + 0.8 + i * 0.55, 0, Z0 + 1.9);
  for (let i = 0; i <= 14; i += 2) box(G, 0.14, 1.1, 0.14, st, X0 + 0.8 + i * 0.55, 0.3 * (i + 1), Z0 + 3.65); beam(G, [X0 + 0.8, 1.4, Z0 + 3.65], [X0 + 8.5, 5.6, Z0 + 3.65], 0.12, st, 6);
  const portal = (x, z, ry, w, h, label) => { const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; G.add(g); K.openWall(g, 0, 0, 0.5, w + 1.6, h + 0.9, 0.5, [{ x: 0, y: 0.02, w, h, a: 0.5 }], st); box(g, w, h - w * 0.25, 0.1, wood, 0, 0, 0.08); box(g, 0.07, h - w * 0.25, 0.06, gold, 0, 0, 0.16); K.cornice(g, K.rect(-w / 2 - 1, w / 2 + 1, 0, 0.6), h + 1.2, st, 0.25, 0.3); if (label) K.text(g, label, w + 1.4, 0.55, 0, h + 1.75, 0.62, '#e8c56a', 0, 'Georgia, serif', '#3a2a22'); };
  portal(8, Z0 + 0.05, 0, 2.6, 3.8, 'SCHATZKAMMER'); portal(2, Z1 - 0.05, Math.PI, 2.2, 3.6, 'HOFBURGKAPELLE');
  for (const x of [5.6, 10.4]) { beam(G, [x, 3.2, Z0 + 0.1], [x, 3.2, Z0 + 0.8], 0.05, iron); box(G, 0.35, 0.5, 0.35, mat(0xfff0c8, { night: 1, glow: 0xffb040 }), x, 2.7, Z0 + 0.8); }
  /* wall fountain with eagle and arms */
  { const x = 14, z = Z1 - 0.1; box(G, 3.4, 4.4, 0.4, st, x, 0, z - 0.1); K.cornice(G, K.rect(x - 1.8, x + 1.8, z - 0.5, z), 4.7, st, 0.3, 0.35); cyl(G, 1.5, 1.3, 0.8, K.stone(0xb08a70), x, 0, z - 1.1, 16); cyl(G, 1.35, 1.35, 0.06, K.basinWater(), x, 0.76, z - 1.1, 16); K.ball(G, x, 3.3, z - 0.4, 0.55, gold, 1.2); for (const k of [-1, 1]) { beam(G, [x + k * 0.3, 3.5, z - 0.4], [x + k * 1.2, 4, z - 0.4], 0.1, gold, 5); K.statue(G, x + k * 1.2, 0.9, z - 0.45, 1.5, st, { lo: true }); } beam(G, [x, 2, z - 0.3], [x, 1.7, z - 0.9], 0.07, iron); }
  /* Swiss Gate (1552): red portal with dark bands, coat of arms and gilded inscription; the iron-bound doors stand open */
  const g = new THREE.Group(); g.position.set(35.1, 0, ZG); g.rotation.y = Math.PI / 2; G.add(g);
  K.openWall(g, 0, 0, 1.1, 9.4, 8.6, 1, [{ x: 0, y: 0.02, w: 4, h: 5.8, a: 0.5 }], red); for (const k of [-1, 1]) { for (const x of [2.7, 4.2]) { box(g, 0.9, 7.6, 0.4, red, k * x, 0, 1.2); for (let i = 0; i < 5; i++) box(g, 1.05, 0.55, 0.5, dk, k * x, 0.6 + i * 1.4, 1.2); } box(g, 0.14, 3.8, 1.9, dk, k * 1.9, 0, -1); for (let i = 0; i < 3; i++) box(g, 0.18, 0.16, 1.9, red, k * 1.9, 0.5 + i * 1.5, -1); }
  box(g, 10, 1.5, 1.4, dk, 0, 7.6, 0.8); K.text(g, 'FERDINANDVS ROM · GERMAN · HVNGAR · BOEM · REX · MDLII', 9, 0.8, 0, 8.4, 1.55, '#e0b544'); box(g, 5, 3, 0.9, red, 0, 9.1, 0.6); K.cornice(g, K.rect(-2.6, 2.6, 0, 1.2), 12.5, dk, 0.4, 0.5); K.ball(g, 0, 10.6, 1.1, 0.95, gold, 1.2); for (const k of [-1, 1]) { K.lathe(g, [[0.5, 0], [0.7, 0.6], [0.1, 1.6]], st, k * 4.2, 9.1, 0.8, 8); K.ball(g, k * 1.9, 10.4, 1, 0.5, gold); }
  for (const [x, z] of [[-20, 0], [10, -32], [24, 30], [-24, -34]]) box(G, 1.6, 5, 1.1, K.stone(0xb08a70), x, 27, z);
};
BUILD.amal = (G, S, L) => {
  const { K, st, wall } = hofWing(G, S, { c: 0xe3d7ba, h: 25, roof: 0x76877f }), cu = K.M.copper(), gold = K.M.gold(), x = -8.4, z = 18.4; box(G, 7, 6, 7, st, x, 25, z); K.cornice(G, K.rect(x - 3.5, x + 3.5, z - 3.5, z + 3.5), 31, st, 0.5, 0.6); const q = put(G, new THREE.CylinderGeometry(1.7, 1.7, 0.2, 24), K.stone(0xf2ecd8, 0.8), x, 28, z + 3.6); q.rotation.x = Math.PI / 2; put(G, new THREE.TorusGeometry(1.75, 0.14, 6, 24), gold, x, 28, z + 3.7); beam(G, [x, 28, z + 3.8], [x, 29.3, z + 3.8], 0.08, gold); beam(G, [x, 28, z + 3.8], [x + 0.8, 27.6, z + 3.8], 0.08, gold);
  cyl(G, 2.8, 2.8, 3, st, x, 31, z, 16); K.lathe(G, [[3.3, 0], [3.2, 0.8], [2, 2], [1.2, 3], [1, 3.4]], cu, x, 34, z, 16); cyl(G, 0.9, 0.9, 1.6, st, x, 37.4, z, 10); K.lathe(G, [[1.2, 0], [1.2, 0.5], [0.5, 1.3], [0.1, 2.6]], cu, x, 39, z, 12); K.ball(G, x, 41.8, z, 0.3, gold);
  /* Emperor Francis memorial in the courtyard (Marchesi, 1846) */
  const X = -12, Z = 81, y = K.ground(L, S, X, Z), g = new THREE.Group(); g.position.set(X, y, Z); G.add(g); const gr = K.stone(0x9b8f86), bz = K.M.bronze(); for (let i = 0; i < 3; i++) K.prism(g, K.reg(8, 5.2 - i * 0.8, 0, 0, Math.PI / 8), i * 0.4, 0.4 + i * 0.4, gr, gr); for (const a of [-1, 1]) for (const b of [-1, 1]) { box(g, 1.5, 1.8, 1.5, gr, a * 2.9, 1, b * 2.9); K.statue(g, a * 2.9, 2.8, b * 2.9, 2.4, bz, { ry: Math.atan2(a, b) }); } K.prism(g, K.reg(8, 2, 0, 0, Math.PI / 8), 1.2, 6.4, gr, gr); K.cornice(g, K.reg(8, 2, 0, 0, Math.PI / 8), 6.5, gr, 0.4, 0.5); K.statue(g, 0, 6.5, 0, 5, bz, { arm: 0.2 });
};
BUILD.neueb = (G, S) => {
  const K = KIT, c = 0xe6dfcd, st = K.stone(c), bal = K.balM(c), cu = K.seam(0x86ab98), gold = K.M.gold(), bz = K.M.bronze(), P2 = id => K.partOf(S, id).p[0];
  /* the outline takes in the Altan before the main entrance: the house is set back there, so that above the porch (13 m) there is the open balcony and no further storeys */
  const setBack = r => r.map((v, i) => i % 2 && Math.abs(r[i - 1]) < 11 && v > 5 ? 5 : v), O = S.out[0].map(setBack);
  const wall = K.facade({ B: 5, H: 30, base: c }, p => { p.rustic(0, 12.4, 0.75); p.win(2.5, 1, 2.2, 4.8, { arch: 0.5, key: 1 }); p.band(7.2, 0.4); p.win(2.5, 8.2, 1.6, 2.6, { lintel: 1 }); p.band(12.4, 0.8, 1.12); p.half(0.4, 14, 25.4, 0.8); p.half(4.6, 14, 25.4, 0.8); p.win(2.5, 14.6, 2, 5.4, { ped: 'tri' }); p.win(2.5, 22, 1.4, 2.2, { frame: 0.2 }); p.band(25.4, 0.8, 1.1); p.frieze(26.6, 1.3, 1); p.dentil(28.2, 0.5); p.band(28.8, 1.2, 1.13); });
  K.prism(G, O, 0, 30, wall, st); K.cornice(G, [O[0]], 30.2, st, 1.2, 1.3); K.balustrade(G, [O[0]], 30.2, bal); S.roof.forEach(q => K.hip(G, q.map(r => K.offset(setBack(r), -1.6)), 30.2, 4, 3.2, cu)); K.along(O[0], 9, (x, z) => K.statue(G, x, 31.4, z, 2.6, st, { lo: true }), { skip: (x, z) => z < -8 });
  /* the curved front: arcaded ground floor pushed forward, twin columns in front of the gallery */
  const r = P2(1105055549), n = r.length / 2, curve = []; for (let i = 0; i < n; i++) if (Math.abs(r[i * 2]) < 57.5 && r[i * 2 + 1] > 6 && Math.abs(r[i * 2]) > 9.9) curve.push([r[i * 2], r[i * 2 + 1]]);
  const left = curve.filter(q => q[0] < 0).sort((a, b) => a[0] - b[0]), right = curve.filter(q => q[0] > 0).sort((a, b) => a[0] - b[0]), base = K.facade({ B: 5, H: 13, base: c }, p => { p.rustic(0, 12, 0.75); p.win(2.5, 0.8, 2.8, 6, { arch: 0.5, key: 1 }); g3(p); p.band(12, 1, 1.14); }); function g3(p) { p.raise(1.5, 8.4, 2, 2.6, 1.1); p.R(1.8, 8.7, 1.4, 2, 0.75); }
  for (const arc of [left, right]) { const out = 2.6, off = arc.map((q, i) => { const a = arc[Math.max(0, i - 1)], b = arc[Math.min(arc.length - 1, i + 1)], dx = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(dx, dz); return [q[0] - dz / l * out, q[1] + dx / l * out]; }); const ring = [...off.flat(), ...arc.slice().reverse().flat()]; K.prism(G, ring, 0, 13, base, st); K.balustrade(G, ring, 13, bal, 0); K.prism(G, ring, 25, 28, st, st); K.cap(G, [ring], 25, st); K.cornice(G, ring, 28.2, st, 0.9, 1); K.balustrade(G, ring, 28.2, bal, 0);
    for (let i = 0; i < off.length - 1; i++) { const [ax, az] = off[i], [bx, bz2] = off[i + 1], L = Math.hypot(bx - ax, bz2 - az), k = Math.max(1, Math.round(L / 4.8)), nx = -(bz2 - az) / L, nz = (bx - ax) / L, ux = (bx - ax) / L, uz = (bz2 - az) / L; for (let j = 0; j < k; j++) { const t = (j + 0.5) / k * L; for (const d of [-0.75, 0.75]) K.col(G, ax + ux * (t + d) - nx * 0.75, 13.2, az + uz * (t + d) - nz * 0.75, 11.9, 0.5, st, 10); K.statue(G, ax + ux * (t + 2.4) + nx * 0.1, 8, az + uz * (t + 2.4) + nz * 0.1, 2.6, st, { lo: true, ry: Math.atan2(nx, nz) }); } } }
  /* middle: the porch with the entrance of the Austrian National Library, the balcony, and above it the deep arch between paired columns, the attic with the inscription of 1908 and the double eagle (after a photograph) */
  const al = P2(682997388), pale = K.stone(0xeee8d8, 0.45), shade = K.stone(0xcfc6b0, 0.3), dark = K.stone(0x231e19, 0.15), iron = mat(0x2b2c2a, { rough: 0.4, metal: 0.7, night: 0.1 }), green = K.stone(0x4f8a78, 0.3, { rough: 0.6, metal: 0.3 }),
    lit = mat(0x2a2620, { rough: 0.2, metal: 0.3, night: 1.4, glow: 0xffc978 }), torus = (x, y, z, R, r, m, arc) => put(G, new THREE.TorusGeometry(R, r, 8, 28, arc), m, x, y, z);
  const rustic = K.facade({ B: 6.6, H: 13.4, base: c }, p => { p.rustic(0, 11.6, 0.75); p.band(11.6, 0.5, 1.1); p.frieze(12.3, 0.55, 0.45); p.band(13, 0.5, 1.13); });
  K.prism(G, al, 0, 13.4, rustic, st); slab(G, -10.3, 9.9, 4.9, 6.4, 0, 13.4, st); K.cornice(G, al, 13.6, st, 0.8, 0.9); K.balustrade(G, al, 13.6, bal, 0);
  for (const [x, z] of [[-10.2, 10], [-10.3, 15.3], [-10.4, 20], [-5.6, 22], [-0.3, 23.8], [4.9, 23.8], [9.8, 20], [9.8, 15.3], [9.8, 10.4]]) { box(G, 0.55, 1.35, 0.55, st, x, 13.6, z); K.ball(G, x, 15.25, z, 0.3, st, 1, 10); }
  /* an arched opening with its surround, on a wall facing +z (turn: ry) */
  const arch = (x, y, z, w, h, m, ry = 0) => { const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = ry; G.add(g); const r = w / 2, sh = new THREE.Shape(); sh.moveTo(-r, 0); sh.lineTo(r, 0); sh.lineTo(r, h - r); sh.absarc(0, h - r, r, 0, Math.PI, false); sh.lineTo(-r, 0);
    put(g, new THREE.ShapeGeometry(sh, 20), m, 0, 0, 0.04); put(g, new THREE.TorusGeometry(r + 0.22, 0.24, 8, 28, Math.PI), pale, 0, h - r, 0.08); for (const s of [-1, 1]) box(g, 0.44, h - r, 0.3, pale, s * (r + 0.22), 0, 0.08); box(g, 0.55, 0.9, 0.55, pale, 0, h - 0.1, 0.12); return g; };
  /* the portal with its wrought-iron gate */
  { const X = -0.3, Z = 23.82, g = arch(X, 0, Z, 4.6, 10.2, dark);
    for (let i = -7; i <= 7; i++) box(g, 0.07, 5.6, 0.07, iron, i * 0.3, 0, 0.16); for (const y of [0.2, 1.4, 4.2, 5.6]) box(g, 4.5, 0.14, 0.1, iron, 0, y, 0.18); box(g, 0.2, 5.6, 0.14, iron, 0, 0, 0.19);
    for (let i = -3; i <= 3; i++) for (const y of [4.9, 6.3]) put(g, new THREE.TorusGeometry(0.27, 0.035, 5, 14), iron, i * 0.62, y, 0.2);
    for (const s of [-1, 1]) { beam(g, [s * 2.2, 6.7, 0.2], [0, 7.9, 0.2], 0.09, iron, 5); put(g, new THREE.TorusGeometry(0.45, 0.05, 5, 16), iron, s * 1.1, 7.7, 0.18); }
    put(g, new THREE.TorusGeometry(1.5, 0.05, 5, 24, Math.PI), iron, 0, 7.9, 0.2); for (let i = 1; i < 8; i++) { const a = i / 8 * Math.PI; beam(g, [0, 7.9, 0.19], [Math.cos(a) * 2.2, 7.9 + Math.sin(a) * 2.2, 0.19], 0.035, iron, 4); } K.ball(g, 0, 7.4, 0.3, 0.35, iron, 1.2, 8);
    /* two banded columns */
    for (const s of [-1, 1]) { const x = X + s * 3.75; box(G, 1.9, 1.4, 1.7, st, x, 0, Z + 0.55); cyl(G, 0.66, 0.6, 9.8, st, x, 1.4, Z + 0.7, 20); for (let y = 2; y < 10.8; y += 1.25) cyl(G, 0.78, 0.78, 0.62, shade, x, y, Z + 0.7, 20); box(G, 1.7, 0.5, 1.7, pale, x, 11.2, Z + 0.7); box(G, 1.5, 1.7, 1.4, st, x, 11.7, Z + 0.6); }
    K.steps(G, X, Z + 0.1, 8.6, 4, 0.16, 0.42, st);
    K.text(G, ['Österreichische', 'Nationalbibliothek'], 6.4, 1.55, X, 12.45, Z + 1.55, '#ffffff', 0, 'Georgia, serif', '#b5342a'); }
  /* the side arches of the porch */
  for (const z of [10.6, 17.2]) { arch(-10.42, 0, z, 3.4, 9.2, dark, -Math.PI / 2); arch(9.93, 0, z, 3.4, 9.2, dark, Math.PI / 2); }
  /* the long banners beside the portal: Papyrus Museum and the collection of old musical instruments (with its lute) */
  const banner = (x, z, draw) => { const o = put(G, new THREE.PlaneGeometry(1.9, 8.4), mat(0xffffff, { map: labelTex(256, 1132, draw), night: 0.9 }), x, 6.6, z); box(G, 2.1, 0.12, 0.12, iron, x, 10.8, z); return o; };
  banner(-7.1, 22.3, (g, W, H) => { g.fillStyle = '#b5342a'; g.fillRect(0, 0, W, H); g.translate(W / 2, H / 2); g.rotate(-Math.PI / 2); g.fillStyle = '#fff'; g.font = '600 112px Georgia, serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('Papyrusmuseum', 0, 0); });
  banner(6.7, 22.4, (g, W, H) => { g.fillStyle = '#f2eee4'; g.fillRect(0, 0, W, H); g.fillStyle = '#7a1f18'; g.textAlign = 'center'; g.font = '600 30px Georgia, serif'; ['Sammlung alter', 'Musik-', 'instrumente'].forEach((t, i) => g.fillText(t, W / 2, 70 + i * 40));
    g.fillStyle = '#b5342a'; g.beginPath(); g.ellipse(W / 2, 820, 92, 170, 0, 0, 7); g.fill(); g.fillRect(W / 2 - 17, 300, 34, 380); g.save(); g.translate(W / 2, 300); g.rotate(0.5); g.fillRect(-15, -90, 30, 100); g.restore();
    g.strokeStyle = '#f2eee4'; g.lineWidth = 3; for (let i = -2; i <= 2; i++) { g.beginPath(); g.moveTo(W / 2 + i * 7, 310); g.lineTo(W / 2 + i * 7, 900); g.stroke(); } g.beginPath(); g.arc(W / 2, 770, 34, 0, 7); g.stroke(); });

  /* ---- the pavilion above the balcony ---- */
  const Z = 8.4, Y0 = 13.4, SP = 23.2, R = 3.7, plain = K.facade({ B: 4.2, H: 16.6, base: c }, p => { for (let y = 0.6; y < 16; y += 1.1) p.R(0, y, 4.2, 0.05, 0.86); });
  K.walls(G, K.rect(-10.4, 10.4, -8, 5.2), Y0, 30, plain); for (const s of [-1, 1]) K.walls(G, K.rect(s > 0 ? R : -10.4, s > 0 ? 10.4 : -R, 5.2, Z), Y0, 30, plain);
  { const sh = new THREE.Shape(); sh.moveTo(-R, SP); sh.absarc(0, SP, R, Math.PI, 0, true); sh.lineTo(R, 30); sh.lineTo(-R, 30); sh.lineTo(-R, SP); const e = new THREE.ExtrudeGeometry(sh, { depth: Z - 5.2, bevelEnabled: false, curveSegments: 24 }); put(G, e, st, 0, 0, 5.2); }
  /* coffers in the vault, archivolt, keystone, the two victories in the spandrels */
  for (let i = 1; i < 12; i++) { const a = i / 12 * Math.PI; for (const z of [5.9, 6.8, 7.7]) box(G, 0.55, 0.14, 0.55, shade, Math.cos(a) * (R - 0.08), SP + Math.sin(a) * (R - 0.08) - 0.07, z).rotation.z = a - Math.PI / 2; }
  torus(0, SP, Z + 0.1, R + 0.32, 0.34, pale, Math.PI); torus(0, SP, Z + 0.05, R + 0.85, 0.12, pale, Math.PI); box(G, 0.9, 1.5, 0.7, pale, 0, SP + R - 0.25, Z + 0.25);
  for (const s of [-1, 1]) { const v = FIG.person(G, s * 4.15, 24.6, Z + 0.3, 1.45, pale, { robe: 1, hat: 'hood', R: [[-0.4, 1.3, 0.1], [-0.6, 1.6, 0.15]] }); v.rotation.z = s * 0.95; v.scale.z *= 0.55;
    for (let i = 0; i < 4; i++) FIG.loft(G, [[s * 3.9, 26.2 - i * 0.15, Z + 0.25, 0.3, 0.08], [s * (3.0 - i * 0.25), 27.2 - i * 0.25, Z + 0.3, 0.26, 0.07], [s * (1.9 - i * 0.1), 27.35 - i * 0.45, Z + 0.3, 0.05, 0.03]], pale, { seg: 7, sub: 3 }); }
  /* inside the niche: small columns, the arms under their crown, the doorway and the oval window in the lunette */
  for (const s of [-1, 1]) { box(G, 0.9, 1.6, 0.9, st, s * 2.7, Y0, 5.8); K.col(G, s * 2.7, 15, 5.8, 6.6, 0.33, pale, 14); K.statue(G, s * 1.9, 22.3, 5.7, 2, pale, { lo: true }); }
  slab(G, -R, R, 5.2, 6.3, 21.6, 22.3, st); K.cornice(G, [K.rect(-R, R, 5.2, 6.2)], 22.5, pale, 0.3, 0.4);
  arch(0, Y0, 5.22, 2.6, 4.6, lit); FIG.shield(G, 1.9, 2.2, 0.3, pale, 0, 19.5, 5.45); K.lathe(G, [[0.55, 0], [0.62, 0.25], [0.4, 0.6], [0.1, 0.72], [0.14, 0.85], [0.01, 0.9]], pale, 0, 20.55, 5.5, 14);
  for (const s of [-1, 1]) { FIG.loft(G, [[s * 0.9, 20.4, 5.45, 0.2], [s * 1.7, 19.6, 5.45, 0.34], [s * 1.5, 18.6, 5.45, 0.2], [s * 0.7, 18.3, 5.45, 0.08]], pale, { seg: 9 }); K.ball(G, s * 1.75, 19.6, 5.55, 0.3, pale, 1, 9); }
  { const o = torus(0, 24.6, 5.35, 1, 0.22, pale); o.scale.set(1.25, 0.82, 1); put(G, new THREE.CircleGeometry(1, 28), lit, 0, 24.6, 5.26).scale.set(1.25, 0.82, 1); torus(0, SP, 5.3, 2.9, 0.14, pale, Math.PI); }
  /* the paired Corinthian columns with a statue between them */
  const capital = (x, y, z, r) => { cyl(G, r * 0.95, r * 1.5, r * 2, pale, x, y, z, 16); for (let i = 0; i < 10; i++) for (const [k, d] of [[0.3, 1.1], [1.1, 1.35]]) { const a = (i + k) / 10 * K.TAU; K.ball(G, x + Math.cos(a) * r * d, y + r * (0.45 + k), z + Math.sin(a) * r * d, r * 0.27, pale, 1.5, 6); } box(G, r * 3.3, r * 0.45, r * 3.3, pale, x, y + r * 2, z); };
  for (const s of [-1, 1]) { slab(G, s * 6 - 2.4, s * 6 + 2.4, Z, 10.6, Y0, 16.1, st); K.cornice(G, [K.rect(s * 6 - 2.4, s * 6 + 2.4, Z, 10.6)], 16.4, pale, 0.25, 0.4);
    for (const x of [s * 4.75, s * 7.25]) { box(G, 1.6, 0.35, 1.6, pale, x, 16.4, 9.6); cyl(G, 0.62, 0.53, 9.5, st, x, 16.75, 9.6, 20); capital(x, 26.2, 9.6, 0.53); }
    box(G, 1.1, 1.2, 1, st, s * 6, 16.4, 9.1); K.statue(G, s * 6, 17.6, 9.15, 3.5, pale, {}); }
  /* entablature with garlands and dentils, breaking forward over the columns */
  for (const [x0, x1, z] of [[-10.6, -8.1, 9], [-8.1, -3.9, 10.4], [-3.9, 3.9, 9.1], [3.9, 8.1, 10.4], [8.1, 10.6, 9]]) { slab(G, x0, x1, -8, z, 27.6, 29.6, st); slab(G, x0 - 0.2, x1 + 0.2, -8, z + 0.6, 29.6, 30.2, pale);
    for (let x = x0 + 0.25; x < x1; x += 0.5) box(G, 0.24, 0.3, 0.35, pale, x, 29.3, z + 0.1);
    const n = Math.max(1, Math.round((x1 - x0) / 1.8)), w = (x1 - x0) / n; for (let i = 0; i < n; i++) for (let k = 0; k <= 8; k++) { const t = k / 8; K.ball(G, x0 + (i + t) * w, 29 - Math.sin(t * Math.PI) * 0.6, z + 0.12, 0.13 + Math.sin(t * Math.PI) * 0.08, pale, 1, 6); } }
  /* attic with the inscription */
  slab(G, -8.6, 8.6, -3, 9.4, 30.2, 34, st); K.cornice(G, [K.rect(-8.6, 8.6, -3, 9.4)], 34.4, pale, 0.6, 0.7);
  K.text(G, ['FRANCISCVS · IOSEPHVS', 'NOVI · PALATII · ALAM', 'EXSTRVXIT · A · D · MCMVIII'], 8.4, 3, 0, 32.2, 9.45, '#c9a23a', 0, 'Georgia, serif', '#cfc7b3');
  for (const x of [-8.2, -4.7, 4.7, 8.2]) box(G, 0.7, 3.4, 0.4, pale, x, 30.3, 9.45);
  K.balustrade(G, [K.rect(-8.4, 8.4, -2.8, 9.2)], 34.4, bal);
  for (const x of [-8.3, -4.8, 4.8, 8.3]) { box(G, 0.8, 1.4, 0.8, pale, x, 34.4, 9.1); FIG.person(G, x, 35.8, 9.1, 1.05, green, { robe: 1, hat: 'crown', lo: 1 }); }
  /* the four great bronze figures before the attic, two and two, with wings */
  for (const s of [-1, 1]) for (const [x, k] of [[s * 7.3, 1], [s * 5.4, -1]]) { box(G, 1.5, 0.6, 1.3, pale, x, 30.2, 10.1); FIG.person(G, x, 30.8, 10.1, 2.15, green, { robe: 1, hat: 'hood', R: k > 0 ? [[-0.3, 1.5, 0.1], [-0.22, 1.95, 0.2]] : undefined, L: k < 0 ? [[0.3, 1.5, 0.1], [0.25, 1.95, 0.2]] : undefined });
    for (const w of [-1, 1]) FIG.loft(G, [[x + w * 0.25, 33.4, 9.8, 0.2, 0.07], [x + w * 0.95, 34.5, 9.7, 0.4, 0.07], [x + w * 1.05, 33.2, 9.7, 0.28, 0.06], [x + w * 0.7, 32, 9.7, 0.05, 0.03]], green, { seg: 8, sub: 3 }); }
  /* the golden double eagle under the imperial crown, between green garlands */
  { const y = 34.9, z = 9.3; box(G, 2.6, 1, 1.4, pale, 0, 34.4, z); FIG.loft(G, [[0, y + 0.4, z + 0.2, 0.2], [0, y + 1.1, z + 0.25, 0.62, 0.45], [0, y + 2, z + 0.2, 0.55, 0.4], [0, y + 2.5, z + 0.15, 0.25]], gold, { seg: 12 });
    for (const k of [-1, 1]) { FIG.loft(G, [[k * 0.15, y + 2.3, z + 0.15, 0.2], [k * 0.55, y + 2.95, z + 0.2, 0.16], [k * 0.75, y + 3.1, z + 0.2, 0.2]], gold, { seg: 9 }); beam(G, [k * 0.85, y + 3.1, z + 0.2], [k * 1.25, y + 2.95, z + 0.2], 0.07, gold, 5);
      for (let i = 0; i < 8; i++) FIG.loft(G, [[k * 0.45, y + 2.05 - i * 0.14, z + 0.1, 0.2, 0.07], [k * (2.1 + i * 0.05), y + 3.0 - i * 0.33, z + 0.1, 0.19, 0.05], [k * (3.6 - i * 0.22), y + 3.3 - i * 0.55, z + 0.1, 0.03, 0.02]], gold, { seg: 7, sub: 3 });
      for (let i = -2; i <= 2; i++) FIG.loft(G, [[0, y + 0.6, z, 0.1], [i * 0.3, y - 0.05, z + 0.3, 0.07, 0.04]], gold, { seg: 6, sub: 1 });
      for (let i = 0; i <= 16; i++) { const t = i / 16; torus(k * (1.2 + t * 4), 34.8 + Math.sin(t * Math.PI * 2) * 0.35, 9.3, 0.3, 0.16, green).rotation.y = i; } }
    K.lathe(G, [[0.42, 0], [0.55, 0.3], [0.45, 0.65], [0.12, 0.85]], gold, 0, y + 3.3, z + 0.2, 14); K.ball(G, 0, y + 4.3, z + 0.2, 0.14, gold, 1, 8); box(G, 0.07, 0.45, 0.07, gold, 0, y + 4.35, z + 0.2); box(G, 0.3, 0.07, 0.07, gold, 0, y + 4.6, z + 0.2);
    cyl(G, 0.08, 0.05, 8, iron, -1.6, 34.4, 7, 8); box(G, 1.9, 1.15, 0.05, mat(0xc8102e, { night: 0.4 }), -0.6, 41.1, 7); box(G, 1.9, 0.38, 0.07, mat(0xf4f4f4, { night: 0.4 }), -0.6, 41.48, 7); }
};
/* the two riders of Anton Dominik Fernkorn: terrace, marble pedestal, bronze plinth; proportions after photographs, outline of the pedestal from OpenStreetMap */
const riderBase = (G, bz) => { const K = KIT, w = K.stone(0xe3dccd), w2 = K.stone(0xd2c9b8), oct = (a, b, c = 1.5) => [a, b - c, a, -b + c, a - c, -b, -a + c, -b, -a, -b + c, -a, b - c, -a + c, b, a - c, b];
  K.prism(G, oct(6.2, 8.2, 3), -0.6, 0.62, w2, w2); K.sweep(G, oct(6.2, 8.2, 3), [[0, 0], [0.12, 0.03], [0.12, 0.2], [0, 0.22]], 0.45, w); K.cap(G, [oct(6.25, 8.25, 3)], 0.66, w); for (const [x, z] of [[4.9, 6.9], [-4.9, 6.9], [4.9, -6.9], [-4.9, -6.9]]) cyl(G, 0.5, 0.4, 1.1, w, x, 0, z, 14);
  K.prism(G, oct(3.85, 5.3), 0.6, 1.0, w, w); K.prism(G, oct(3.6, 5.05), 1.0, 1.75, w, w); K.sweep(G, oct(3.05, 4.4), [[0.5, 0], [0.5, 0.12], [0.36, 0.3], [0.3, 0.36], [0.12, 0.5], [0, 0.75]], 1.75, w); K.prism(G, oct(3.05, 4.4), 1.75, 5.8, w, w);
  K.sweep(G, oct(3.05, 4.4), [[0, -0.5], [0.08, -0.45], [0.1, -0.2], [0.34, -0.06], [0.42, 0.05], [0.42, 0.3], [0.5, 0.36], [0.5, 0.46], [0, 0.6]], 5.8, w); K.cap(G, [oct(3.1, 4.45)], 6.38, w);
  for (const [x, z, ry, W] of [[3.05, 0, Math.PI / 2, 5.8], [-3.05, 0, -Math.PI / 2, 5.8], [0, 4.4, 0, 3.1], [0, -4.4, Math.PI, 3.1]]) { const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; G.add(g); box(g, W * 0.62 + 0.5, 3.5, 0.2, w, 0, 2.05, 0); box(g, W * 0.62 + 0.7, 0.25, 0.3, w, 0, 5.4, 0.02); }
  const rr = (a, b, n = 40) => { const o = []; for (let i = 0; i < n; i++) { const t = -i / n * K.TAU, c = Math.cos(t), s = Math.sin(t), e = 0.42; o.push(a * Math.sign(c) * Math.abs(c) ** e, b * Math.sign(s) * Math.abs(s) ** e); } return o; };
  return { K, w, oct, rr, top: 6.38 }; };
const sidePlate = (G, K, bz, side, lines) => { const g = new THREE.Group(); g.position.set(side * 3.17, 0, 0); g.rotation.y = side * Math.PI / 2; G.add(g); box(g, 3.1, 2.5, 0.08, bz, 0, 2.55, 0.01); for (const [w, h, x, y] of [[3.3, 0.14, 0, 2.45], [3.3, 0.14, 0, 5.0], [0.14, 2.6, -1.6, 2.48], [0.14, 2.6, 1.6, 2.48]]) box(g, w, h, 0.16, bz, x, y, 0.02); K.text(g, lines, 2.7, 1.9, 0, 3.8, 0.075, '#c9b98a'); };
BUILD.karlr = G => { const bz = FIG.bronze(), { K, rr, top } = riderBase(G, bz), dk = K.stone(0x33463f, 0.16, { rough: 0.6, metal: 0.2 });
  // double eagles on the short sides, inscriptions on the long ones
  for (const s of [1, -1]) { const g = new THREE.Group(); g.position.set(0, 0, s * 4.52); g.rotation.y = s > 0 ? 0 : Math.PI; G.add(g); box(g, 1.7, 2.6, 0.07, dk, 0, 2.5, 0); FIG.shield(g, 0.62, 0.8, 0.12, bz, 0, 3.75, 0.1); FIG.loft(g, [[0, 2.75, 0.06, 0.12, 0.05], [0, 3.3, 0.1, 0.26, 0.1], [0, 4.1, 0.1, 0.3, 0.1], [0, 4.45, 0.08, 0.14, 0.06]], bz); K.ball(g, 0, 4.98, 0.1, 0.13, bz, 1.1, 8); for (const k of [-1, 1]) { FIG.loft(g, [[k * 0.1, 4.3, 0.1, 0.09], [k * 0.22, 4.6, 0.12, 0.07], [k * 0.36, 4.68, 0.12, 0.06], [k * 0.5, 4.6, 0.12, 0.02]], bz, { seg: 7 }); for (let i = 0; i < 6; i++) FIG.loft(g, [[k * 0.22, 4.1 - i * 0.08, 0.08, 0.07, 0.03], [k * (0.52 + i * 0.03), 4.25 - i * 0.2, 0.09, 0.07, 0.03], [k * (0.72 - i * 0.02), 3.95 - i * 0.24, 0.07, 0.035, 0.02]], bz, { seg: 6, sub: 2 }); for (let i = 0; i < 3; i++) FIG.loft(g, [[0, 2.95, 0.07, 0.07, 0.03], [k * i * 0.13, 2.62, 0.07, 0.07, 0.03]], bz, { seg: 6, sub: 1 }); } }
  sidePlate(G, K, dk, 1, ['DEM', 'HELDENMÜTHIGEN', 'FÜHRER DER HEERE', 'ÖSTERREICHS']); sidePlate(G, K, dk, -1, ['DEM', 'BEHARRLICHEN', 'KÄMPFER FÜR', 'DEUTSCHLANDS EHRE']);
  const ring = rr(2.35, 3.45), y = top; K.sweep(G, ring, [[0.42, 0], [0.5, 0.12], [0.5, 0.3], [0.38, 0.46], [0.24, 0.5], [0.12, 0.62], [0.04, 1.65], [0.1, 1.74], [0.22, 1.8], [0.27, 1.92], [0.22, 2.04], [0.02, 2.12]], y, bz); K.cap(G, [rr(2.4, 3.5)], y + 2.1, bz);
  for (const [out, yy, r, n] of [[0.44, 0.24, 0.13, 72], [0.22, 1.92, 0.085, 84]]) [...Array(n)].forEach((_, i) => { const t = i / n * K.TAU, c = Math.cos(t), s = Math.sin(t), a = 2.35 + out, b = 3.45 + out, e = 0.42; K.ball(G, a * Math.sign(c) * Math.abs(c) ** e, y + yy, b * Math.sign(s) * Math.abs(s) ** e, r, bz, 1, 6); });      // laurel and beads
  const emblem = (x, z, ry, k) => { const g = new THREE.Group(); g.position.set(x, y + 1.13, z); g.rotation.y = ry; G.add(g); if (k) { FIG.shield(g, 0.72, 0.84, 0.07, bz, 0, 0, 0.02); FIG.loft(g, [[-0.2, 0.2, 0.12, 0.03], [0.2, -0.2, 0.13, 0.03]], bz, { seg: 5, sub: 1 }); } else { FIG.loft(g, [[-0.42, 0.3, 0.05, 0.1, 0.03], [0, 0, 0.1, 0.1, 0.04], [0.42, -0.3, 0.05, 0.1, 0.03]], bz, { seg: 6 }); for (let i = 0; i < 9; i++) K.ball(g, Math.sin(i * 2.4) * 0.33, Math.cos(i * 1.7) * 0.32, 0.04, 0.1, bz, 0.8, 6); } };
  for (const s of [1, -1]) { for (let i = 0; i < 7; i++) emblem(s * 2.42, -2.55 + i * 0.85, s * Math.PI / 2, i % 2 === 0); for (let i = 0; i < 3; i++) emblem(-1.05 + i * 1.05, s * 3.52, s > 0 ? 0 : Math.PI, i % 2 === 0); }
  const S = new THREE.Group(); S.position.set(0, y + 2.08, -0.4); G.add(S); const D = FIG.charles(); FIG.mounted(S, D.P, D.H, bz); FIG.trophies(S, 0, 0, 2.5, 1.0, bz, 3);
  // the flag of the regiment Zach: staff across the raised hand, cloth blown back
  const hand = [-0.8, 5.77, 0.27], tip = [0.72, 7.25, 1.66], at = t => hand.map((v, i) => v + (tip[i] - v) * t), a = at(-1.15); beam(S, a, at(1), 0.045, bz, 7); const e = at(1), f = at(1.13); FIG.loft(S, [[...at(0.97), 0.05], [...e, 0.1, 0.04], [...f, 0.01]], bz, { seg: 6 });
  const pos = [], uv = [], n = 14, m = 7, P3 = (u, v) => { const q = at(0.93 - u * 1.12), w = v * (0.5 + 0.75 * Math.sin(Math.min(1, u * 1.15 + 0.12) * 2.4)), r = Math.sin(v * 7 + u * 5) * 0.11 * v + Math.sin(u * 9) * 0.05 * v; return [q[0] + 0.12 * w + r, q[1] + 0.3 * w - 0.18 * w * w + r * 0.4, q[2] - 1.0 * w + r * 0.5]; };
  for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const c = [[i, j], [i + 1, j], [i + 1, j + 1], [i, j + 1]].map(([k, l]) => [P3(k / n, l / m), k / n, l / m]); for (const k of [0, 1, 2, 0, 2, 3]) { pos.push(...c[k][0]); uv.push(c[k][1] * 2, c[k][2]); } } K.mesh(S, pos, uv, bz); };
BUILD.eugen = G => { const bz = FIG.bronze(0x5b8072), { K, w, rr, top } = riderBase(G, bz), dk = K.stone(0x33463f, 0.16, { rough: 0.6, metal: 0.2 });
  // oval medallions on the short sides, fluted consoles on the chamfered corners
  for (const s of [1, -1]) { const g = new THREE.Group(); g.position.set(0, 0, s * 4.5); g.rotation.y = s > 0 ? 0 : Math.PI; G.add(g); box(g, 2.1, 3.0, 0.08, dk, 0, 2.3, 0); const o = (r, t, z) => { const q = put(g, new THREE.TorusGeometry(r, t, 8, 32), bz, 0, 3.7, z); q.scale.y = 1.3; }; o(0.72, 0.09, 0.08); o(0.86, 0.05, 0.08); for (let i = 0; i < 20; i++) { const a = i / 20 * K.TAU; K.ball(g, Math.sin(a) * 0.99, 3.75 + Math.cos(a) * 1.36, 0.06, 0.12, bz, 1, 6); } K.ball(g, 0, 5.05, 0.1, 0.24, bz, 0.8, 10); K.text(g, s > 0 ? ['1865'] : ['1663', '1736'], 0.9, 0.7, 0, 3.7, 0.06, '#c9b98a'); }
  for (const a of [1, -1]) for (const b of [1, -1]) { const g = new THREE.Group(); g.position.set(a * 2.3, 0, b * 3.65); g.rotation.y = Math.atan2(a, b); G.add(g); for (let i = -2; i <= 2; i++) FIG.loft(g, [[i * 0.24, 2.3, 0.4, 0.1, 0.16], [i * 0.24, 2.7, 0.16, 0.1, 0.12], [i * 0.24, 4.0, 0.1, 0.1, 0.1], [i * 0.24, 4.9, 0.24, 0.1, 0.14], [i * 0.24, 5.2, 0.34, 0.1, 0.16]], w, { seg: 8, sub: 3 }); box(g, 1.4, 0.22, 0.75, w, 0, 5.2, 0.15); }
  sidePlate(G, K, dk, 1, ['DEM RUHMREICHEN', 'SIEGER ÜBER', 'ÖSTERREICHS', 'FEINDE']); sidePlate(G, K, dk, -1, ['DEM WEISEN', 'RATHGEBER', 'DREIER KAISER']);
  const ring = rr(2.2, 3.35), y = top; K.sweep(G, ring, [[0.62, 0], [0.7, 0.14], [0.66, 0.34], [0.5, 0.42], [0.36, 0.6], [0.14, 1.2], [0.06, 1.82], [0.16, 1.9], [0.34, 1.98], [0.38, 2.1], [0.3, 2.22], [0.02, 2.3]], y, bz); K.cap(G, [rr(2.25, 3.4)], y + 2.28, bz);
  [...Array(80)].forEach((_, i) => { const t = i / 80 * K.TAU, c = Math.cos(t), s = Math.sin(t), e = 0.42; K.ball(G, 2.56 * Math.sign(c) * Math.abs(c) ** e, y + 2.08, 3.71 * Math.sign(s) * Math.abs(s) ** e, 0.085, bz, 1.2, 6); if (i % 2) K.ball(G, 2.88 * Math.sign(c) * Math.abs(c) ** e, y + 0.24, 4.03 * Math.sign(s) * Math.abs(s) ** e, 0.17, bz, 0.9, 7); });
  // genii at the corners, scrolls, the cartouche with the name
  for (const a of [1, -1]) for (const b of [1, -1]) { FIG.person(G, a * 2.62, y + 0.42, b * 3.0, 0.86, bz, { lo: true, robe: true, hat: 'hood', ry: a * Math.PI / 2 }); FIG.person(G, a * 1.75, y + 0.42, b * 3.82, 0.86, bz, { lo: true, robe: true, hat: 'hood', ry: b > 0 ? 0 : Math.PI }); FIG.loft(G, [[a * 2.35, y + 0.5, b * 3.6, 0.16], [a * 2.6, y + 1.0, b * 3.85, 0.13], [a * 2.3, y + 1.4, b * 3.5, 0.12], [a * 2.45, y + 1.85, b * 3.65, 0.16]], bz); }
  for (const s of [1, -1]) { const g = new THREE.Group(); g.position.set(0, y + 1.2, s * 3.62); g.rotation.set(-0.12, 0, 0); if (s < 0) g.rotation.set(0.12, Math.PI, 0, 'XYZ'); G.add(g); const q = cyl(g, 0.72, 0.72, 0.08, dk, 0, 0, 0, 26); q.rotation.x = Math.PI / 2; q.scale.z = 0.72; q.position.set(0, 0, 0.02); const t = put(g, new THREE.TorusGeometry(0.76, 0.08, 7, 26), bz, 0, 0, 0.05); t.scale.y = 0.75; for (const k of [-1, 1]) FIG.loft(g, [[k * 0.5, 0.62, 0.05, 0.05], [k * 0.95, 0.35, 0.08, 0.09], [k * 0.9, -0.3, 0.08, 0.1], [k * 0.45, -0.68, 0.05, 0.06]], bz, { seg: 7 }); if (s > 0) K.text(g, ['Prinz Eugen', 'der edle Ritter'], 1.15, 0.55, 0, 0, 0.075, '#d9c58a', 0, '"UnifrakturCook", "Old English Text MT", Georgia, serif'); }
  for (const s of [1, -1]) { for (const k of [-1, 1]) FIG.seated(G, s * 2.55, y + 1.05, k * 0.5, 0.85, bz, { ry: s * Math.PI / 2 - k * 0.5 }); FIG.trophies(G, s * 2.6, y + 0.3, 0, 0.6, bz, s + 5); }
  const S = new THREE.Group(); S.position.set(0, y + 2.26, -0.15); G.add(S); const D = FIG.eugene(); FIG.mounted(S, D.P, D.H, bz); FIG.trophies(S, 0.1, 0, 1.35, 1.0, bz, 8); };
BUILD.tor = (G, S) => {
  const K = KIT, c = 0xe3bd92, st = K.stone(c), base = K.stone(0xcdb79a), gold = K.M.gold(), rus = K.facade({ B: 4.8, H: 14.5, base: c }, p => { p.rustic(0, 9.8, 0.75, 1); p.band(10, 0.5, 1.06); p.raise(0, 12.6, 4.8, 0.3, 1.1); }), side = K.facade({ B: 6, H: 11.5, base: c }, p => { p.R(0, 0, 6, 1.4, 0.86); for (let y = 1.4; y < 9; y += 0.35) p.R(0, y, 6, 0.03, 0.88); p.band(9, 0.5, 1.07); ro(p, 9.6, 1.2); p.band(11, 0.5, 1.12); });
  function ro(p, y, h) { p.R(0, y, p.B, h, 0.92); for (let x = 0.75; x < p.B; x += 1.5) { p.g.beginPath(); p.g.arc(x, y + h / 2, 0.42, 0, 7); p.g.fillStyle = p.c(0.6); p.g.fill(); p.g.beginPath(); p.g.arc(x, y + h / 2, 0.26, 0, 7); p.g.fillStyle = p.c(1.1); p.g.fill(); p.raise(x + 0.62, y, 0.26, h, 1.08, 0.05); } }
  /* side wings */
  for (const k of [-1, 1]) { const r = k < 0 ? K.rect(-36.9, -14.2, -9, 8.8) : K.rect(14.2, 36.9, -9, 8.8); K.prism(G, r, 0, 11.5, side, st); K.cornice(G, r, 11.6, st, 0.7, 0.7); for (const z of [8.86, -9.06]) { const g = new THREE.Group(); g.position.set(k * 26, 0, z); g.rotation.y = z > 0 ? 0 : Math.PI; G.add(g); K.lathe(g, [[2.6, 0], [2.6, 0.25]], base, 0, 1, 0.02, 24).rotation.x = 0; const q = put(g, new THREE.CylinderGeometry(2.5, 2.5, 0.2, 24, 1, false, -Math.PI / 2, Math.PI), base, 0, 0.6, 0.05); q.rotation.x = Math.PI / 2; const q2 = put(g, new THREE.CylinderGeometry(1.8, 1.8, 0.24, 24, 1, false, -Math.PI / 2, Math.PI), K.M.glass(), 0, 0.6, 0.08); q2.rotation.x = Math.PI / 2; } }
  /* middle: five passages on both fronts, two rows of Doric columns inside, solid attic above */
  const X = [-10.9, -5.45, 0, 5.45, 10.9], arch = X.map(x => ({ x, y: 0.02, w: 4.5, h: 8.2, a: 0.5 })); K.openWall(G, 0, 0, 9.1, 28.4, 14.5, 2.2, arch, rus);
  K.openWall(G, 0, 9.4, -7.2, 28.4, 5.1, 1.8, [], st); box(G, 28.4, 0.6, 16, K.stone(0xd9c6a8), 0, 9.4, 0); K.cap(G, [K.rect(-14.2, 14.2, -9, 9)], 14.5, st); for (const k of [-1, 1]) box(G, 0.6, 14.5, 18, st, k * 14, 0, 0);
  for (const z of [-8, -3, 3]) for (const x of [-13.4, -8.2, -2.75, 2.75, 8.2, 13.4]) dor(x, z); function dor(x, z) { K.lathe(G, [[0.92, 0], [0.9, 3], [0.74, 8.2], [1.02, 8.7], [1.02, 8.9]], st, x, 0, z, 18); box(G, 2.1, 0.5, 2.1, st, x, 8.9, z); }
  K.cornice(G, K.rect(-14.4, 14.4, -9.1, 9.1), 12.4, st, 0.9, 0.9); K.cornice(G, K.rect(-14.4, 14.4, -9.1, 9.1), 14.6, st, 0.6, 0.6); { const f = K.facade({ B: 28.4, H: 1.6, base: c, px: 40 }, p => ro(p, 0.1, 1.4)); for (const [z, ry] of [[9.14, 0], [-9.14, Math.PI]]) { const o = put(G, new THREE.PlaneGeometry(28.4, 1.5), f, 0, 10.7, z); o.rotation.y = ry; } }
  /* inscriptions: Ringstrasse side and Heldenplatz side */
  K.text(G, 'FRANCISCUS I. IMPERATOR AUSTRIAE MDCCCXXIV', 17, 0.85, 0, 13.35, 9.3, '#94701c'); K.text(G, 'LAURUM. MILITIBUS. LAURO. DIGNIS. MDCCCCXVI.', 19, 0.8, 0, 9.55, 9.3, '#94701c'); K.text(G, 'IUSTITIA REGNORUM FUNDAMENTUM', 17, 1, 0, 13.35, -9.3, '#94701c', Math.PI); K.flag(G, 0, 14.6, 0, 6);
};
BUILD.leop = (G, S) => {
  /* Leopoldinischer Trakt (1660, Filiberto Lucchese): long early-Baroque wing facing Heldenplatz (seat of the Federal President) */
  const K = KIT, c = 0xe3d7ba, st = K.stone(c), bal = K.balM(c), cu = K.seam(0x76877f), gold = K.M.gold(), O = S.out[0][0];
  const wall = K.facade({ B: 4.8, H: 25, base: c, night: 0.36 }, p => {
    p.rustic(0, 5.8, 0.72); p.win(2.4, 1.0, 1.6, 3.2, { arch: 0.4, key: 1 }); p.band(5.8, 0.65, 1.1);
    p.pil(0, 6.4, 22.8, 0.52, 1.06); p.pil(4.8, 6.4, 22.8, 0.52, 1.06);
    p.win(2.4, 7.2, 1.7, 4.0, { ped: 'tri', key: 1 }); p.band(12.6, 0.45, 1.09);
    p.win(2.4, 13.6, 1.6, 3.4, { ped: 'seg' }); p.band(18.2, 0.35, 1.08);
    p.win(2.4, 19.2, 1.4, 2.3, { frame: 0.22 }); p.band(22.6, 0.45, 1.1);
    p.dentil(23.4, 0.45); p.band(24.0, 1.0, 1.13);
  });
  K.prism(G, O, 0, 25, wall, st); K.cornice(G, O, 25.2, st, 1.0, 1.1); K.hip(G, K.offset(O, -0.8), 25.2, 7.6, 5.8, cu);
  /* central bay facing Heldenplatz: portal, balcony, pilasters, pediment and Austrian flags */
  const cx = 11.2, cz = 15.8;
  box(G, 18.0, 25.2, 2.2, K.facade({ B: 6, H: 25, base: c, night: 0.4 }, p => { p.rustic(0, 6, 0.72); p.pil(0.4, 6.5, 22.8, 0.85, 1.08); p.pil(5.6, 6.5, 22.8, 0.85, 1.08); p.win(3, 7.4, 2.0, 4.4, { arch: 0.45, key: 1 }); p.win(3, 13.8, 1.8, 3.6, { ped: 'tri' }); p.win(3, 19.2, 1.5, 2.3, { frame: 0.22 }); p.band(23.8, 1.2, 1.14); }), cx, 0, cz - 0.1);
  K.openWall(G, cx, 0, cz + 1.35, 7.2, 5.8, 1.1, [{ x: 0, y: 0.02, w: 4.0, h: 4.9, a: 0.45 }], K.stone(0xd8ccb0));
  box(G, 4.0, 4.9, 0.15, K.stone(0x3a2a1c), cx, 0.02, cz + 0.65);
  box(G, 9.6, 0.65, 2.4, st, cx, 5.8, cz + 1.55); K.balustrade(G, K.rect(cx - 4.8, cx + 4.8, cz + 0.4, cz + 2.7), 6.45, bal, 0);
  K.cornice(G, K.rect(cx - 9.0, cx + 9.0, cz - 1.2, cz + 1.2), 25.2, st, 1.0, 1.0); K.balustrade(G, K.rect(cx - 9.0, cx + 9.0, cz - 1.2, cz + 1.2), 25.2, bal, 0);
  K.gable(G, cx - 6.8, cx + 6.8, cz - 0.4, cz + 1.0, 26.2, 3.2, st, st); K.ball(G, cx, 27.6, cz + 0.9, 0.9, gold, 1.15).scale.z = 0.35;
  for (const k of [-1, 1]) K.flag(G, cx + k * 7.2, 25.3, cz + 0.2, 8.5, [0xc8102e, 0xffffff, 0xc8102e]);
  /* dormers along the Heldenplatz roof slope and chimneys along the ridge */
  for (let x = -38; x <= 62; x += 9.5) if (Math.abs(x - cx) > 10) { box(G, 1.8, 2.1, 2.2, st, x, 25.8, 12.6); K.gable(G, x - 1.0, x + 1.0, 11.4, 13.8, 27.9, 0.9, cu, st); box(G, 1.0, 1.2, 0.08, K.M.glass(), x, 26.2, 13.72); }
  for (let x = -32; x <= 56; x += 22) box(G, 1.4, 2.8, 1.0, K.stone(0xb8a898), x, 29.8, 5.4);
  /* connecting wing over the In der Burg -> Heldenplatz passage (open 0 .. 6.2 m for the race lane) */
  if (S.gate) { K.prism(G, S.gate, 6.2, 25, wall, st); K.cap(G, [S.gate], 6.2, K.stone(0xcfc4aa)); K.cornice(G, S.gate, 25.2, st, 0.9, 1.0); K.hip(G, K.offset(S.gate, -0.8), 25.2, 5.2, 5.4, cu); }
};
BUILD.fest = (G, S) => {
  /* Festsaaltrakt (1913): connects Neue Burg and the Innerer Burghof wing along Heldenplatz */
  const K = KIT, c = 0xe6dfcd, st = K.stone(c), bal = K.balM(c), cu = K.seam(0x86ab98), O = S.out[0][0];
  const wall = K.facade({ B: 5.2, H: 26.4, base: c, night: 0.36 }, p => {
    p.rustic(0, 11.2, 0.75); p.win(2.6, 1.0, 2.1, 4.6, { arch: 0.45, key: 1 }); p.band(6.6, 0.4); p.win(2.6, 7.6, 1.6, 2.6, { lintel: 1 }); p.band(11.2, 0.8, 1.12);
    p.half(0.4, 12.6, 23.0, 0.75); p.half(4.8, 12.6, 23.0, 0.75); p.win(2.6, 13.4, 2.1, 5.4, { arch: 0.45, ped: 'seg', key: 1 }); p.win(2.6, 20.2, 1.5, 1.9, { frame: 0.2 });
    p.band(23.0, 0.8, 1.1); p.frieze(24.0, 1.0, 0.9); p.dentil(25.1, 0.45); p.band(25.4, 1.0, 1.13);
  });
  K.prism(G, O, 0, 26.4, wall, st); K.cornice(G, O, 26.6, st, 1.1, 1.2); K.balustrade(G, O, 26.6, bal, -0.15);
  K.hip(G, K.offset(O, -1.0), 26.6, 7.2, 4.4, cu);
  K.along(O, 10, (x, z) => K.statue(G, x, 27.8, z, 2.4, st, { lo: true }), { skip: (x, z) => z < -4 });
};
/* Corps de Logis, the wing of the Neue Burg towards the Ring (today the Weltmuseum; the collections of the Neue Burg, with the old musical instruments, belong to the same house), in the order of the
 * Neue Burg: rusticated ground floor with arched windows, giant columns before the upper floors, attic balustrade with figures, copper roofs round the courtyards. Outline from OpenStreetMap. */
BUILD.corps = (G, S) => {
  const K = KIT, c = 0xe6dfcd, st = K.stone(c, 0.35), shade = K.stone(0xd3cab5, 0.25), bal = K.balM(c), cu = K.seam(0x86ab98), gold = K.M.gold(), rings = S.out[0], O = rings[0];
  const wall = K.facade({ B: 5, H: 30, base: c }, p => { p.rustic(0, 12.4, 0.75); p.win(2.5, 1, 2.2, 4.8, { arch: 0.5, key: 1 }); p.band(7.2, 0.4); p.win(2.5, 8.2, 1.6, 2.6, { lintel: 1 }); p.band(12.4, 0.8, 1.12); p.pil(0.15, 13.2, 25.4, 0.5); p.pil(4.85, 13.2, 25.4, 0.5); p.win(2.5, 14.6, 2.2, 5.6, { ped: 'tri' }); p.win(2.5, 22, 1.5, 2.3, { frame: 0.2 }); p.band(25.4, 0.8, 1.1); p.frieze(26.6, 1.3, 1); p.dentil(28.2, 0.5); p.band(28.8, 1.2, 1.13); });
  rings.forEach(r => K.walls(G, r, -5, 0, st)); rings.forEach(r => K.walls(G, r, 0, 30, wall));
  K.cornice(G, [O], 13, st, 0.7, 0.8); K.cornice(G, [O], 30.2, st, 1.3, 1.4); K.balustrade(G, [O], 30.2, bal);
  const inner = K.hip(G, rings.map(r => K.offset(r, -1.6)), 30.2, 4.2, 3.4, cu, null); K.cap(G, inner, 33.6, cu);
  /* every bay: a column on its bracket before the upper floors, a figure or a vase on the balustrade */
  let k = 0; K.along(O, 5, (x, z, ry) => { const nx = Math.sin(ry), nz = Math.cos(ry), g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; G.add(g);
    box(g, 1.5, 0.5, 1.0, st, 2.5, 13, 0.5); K.col(g, 2.5, 13.5, 0.62, 11.7, 0.46, st, 14); box(g, 1.3, 0.9, 1.0, st, 2.5, 25.2, 0.5);
    box(g, 3.2, 0.22, 0.5, st, 0, 20.9, 0.25); box(g, 0.45, 0.7, 0.4, shade, 0, 6, 0.2);
    if (k++ % 2) K.statue(g, 0, 31.4, -0.1, 2.7, st, { lo: true }); else K.lathe(g, [[0.25, 0], [0.15, 0.3], [0.55, 0.9], [0.6, 1.3], [0.3, 1.5], [0.45, 1.75], [0.05, 1.95]], st, 0, 31.4, -0.1, 12);
    return nx + nz; });
  /* the middle of a face: projecting pavilion with three portals, six columns, attic and pediment with figures */
  const risalit = (ax, az, bx, bz, w) => { const dx = bx - ax, dz = bz - az, len = Math.hypot(dx, dz); let ry = Math.atan2(-dz, dx); const g = new THREE.Group(); g.position.set((ax + bx) / 2, 0, (az + bz) / 2);
    if (Math.sin(ry) * (ax + bx) + Math.cos(ry) * (az + bz) < 0) ry += Math.PI;      // outward, away from the middle of the house
    g.rotation.y = ry; G.add(g); w = Math.min(w, len - 2);
    const base = K.facade({ B: w / 3, H: 13, base: c }, p => { p.rustic(0, 12, 0.75); p.win(w / 6, 0.1, 3.4, 8.6, { arch: 0.5, key: 1, frame: 0.5, glass: '#2a2622', wood: '#5d4630', sill: 0 }); p.band(12, 1, 1.14); });
    const front = K.facade({ B: w / 5, H: 17, base: c }, p => { p.win(w / 10, 1.4, 2.6, 7.2, { arch: 0.5, key: 1, frame: 0.35 }); p.win(w / 10, 10.2, 1.7, 2.4, { frame: 0.2 }); p.band(13.2, 0.8, 1.1); p.frieze(14.4, 1.2, 1); p.band(15.8, 1.2, 1.13); });
    K.walls(g, K.rect(-w / 2, w / 2, -0.5, 2), -5, 0, st); K.walls(g, K.rect(-w / 2, w / 2, -0.5, 2), 0, 13, base); K.walls(g, K.rect(-w / 2, w / 2, -0.5, 1), 13, 30, front);
    slab(g, -w / 2 - 0.4, w / 2 + 0.4, -0.5, 2.5, 12.8, 13.4, st); K.balustrade(g, [K.rect(-w / 2, w / 2, 0.8, 2.3)], 13.4, bal);
    for (const t of [-0.45, -0.3, -0.11, 0.11, 0.3, 0.45]) { box(g, 1.5, 1.3, 1.3, st, t * w, 13.4, 1.7); K.col(g, t * w, 14.7, 1.7, 12.2, 0.6, st, 16); }
    slab(g, -w / 2 - 0.5, w / 2 + 0.5, -0.5, 2.6, 26.9, 28.6, st); K.cornice(g, [K.rect(-w / 2 - 0.5, w / 2 + 0.5, -0.5, 2.6)], 29.2, st, 0.8, 0.9);
    slab(g, -w / 2, w / 2, -1.5, 1.6, 29.2, 33.4, st); K.cornice(g, [K.rect(-w / 2, w / 2, -1.5, 1.6)], 33.6, st, 0.6, 0.7);
    for (let i = -2; i <= 2; i++) box(g, w / 7, 2.2, 0.2, shade, i * w / 5.6, 30.2, 1.66);
    for (const t of [-0.45, -0.22, 0.22, 0.45]) FIG.person(g, t * w, 33.6, 1.0, 2.1, st, { robe: 1, hat: 'hood', lo: 1 });
    K.gable(g, -w * 0.2, w * 0.2, -2, 1.8, 33.6, 3.2, cu, st); FIG.person(g, 0, 36.8, 0.8, 1.9, gold, { robe: 1, hat: 'crown', R: [[-0.3, 1.45, 0.1], [-0.25, 1.85, 0.15]] });
    for (const s of [-1, 1]) { beam(g, [s * (w * 0.2 + 0.1), 33.7, 1.85], [0, 36.9, 1.85], 0.18, st, 6); K.ball(g, s * w * 0.48, 34.6, 1.0, 0.7, st, 1.3, 10); } };
  /* the two long outer faces carry one each: towards the Heldenplatz and towards the Ring */
  const n = O.length / 2, edges = []; for (let i = 0; i < n; i++) { const e = (i + 1) % n, ax = O[i * 2], az = O[i * 2 + 1], bx = O[e * 2], bz = O[e * 2 + 1]; edges.push({ ax, az, bx, bz, L: Math.hypot(bx - ax, bz - az), x: (ax + bx) / 2, z: (az + bz) / 2 }); }
  const pick = f => edges.filter(q => q.L > 14).sort((a, b) => f(b) - f(a))[0], faces = new Set([pick(q => q.z), pick(q => -q.z), pick(q => q.x), pick(q => -q.x)]);
  for (const q of faces) if (q) risalit(q.ax, q.az, q.bx, q.bz, 22);
};
