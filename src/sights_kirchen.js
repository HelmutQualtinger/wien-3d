/* ---------------- Michaelerkirche and Minoritenkirche ----------------
 * Plan and heights of nave, transept, chapels and towers after the building parts in OpenStreetMap, the elevations modelled after the buildings. */
BUILD.michk = (G, S) => {
  const K = KIT, c = 0xe9e0c9, st = K.stone(c), dk = K.stone(0xbdb29a), roof = K.tiled(0x6c4a3e), green = K.seam(0x5e8c7c), gold = K.M.gold(), wood = K.stone(0x4a3424);
  /* the outline includes the porch, which is open: no walls of the low body there */
  const O = S.out[0][0].map((v, i, r) => i % 2 && r[i - 1] > -11.4 && r[i - 1] < 1.6 ? Math.min(v, 1.4) : v);
  const side = K.facade({ B: 5, H: 11, base: c }, p => { p.R(0, 0, 5, 1, 0.86); p.pil(0, 1, 10.2, 0.6); p.pil(5, 1, 10.2, 0.6); p.win(2.5, 3, 1.5, 5, { arch: 0.5 }); p.band(10.3, 0.6, 1.1); }),
    clere = K.facade({ B: 6, H: 20, base: c }, p => { p.band(11.2, 0.4); p.win(3, 13, 1.7, 4.8, { arch: 0.5 }); p.pil(0, 11.2, 19, 0.5); p.pil(6, 11.2, 19, 0.5); p.band(19.3, 0.6, 1.1); });
  /* aisles and chapels, nave with its polygonal choir, transept */
  K.prism(G, O, 0, 11, side, dk, { v: 0 }); K.cornice(G, O, 11.1, st, 0.4, 0.5); K.hip(G, K.offset(O, -0.4), 11.1, 2.4, 2, roof);
  const nave = [-11, -61.2, -7.3, -64.3, -1.8, -64.4, 1.5, -61.2, 1.5, 1.4, -11, 1.4]; K.walls(G, nave, 0, 20, clere); K.cornice(G, nave, 20.1, st, 0.5, 0.6); K.gable(G, -11.3, 1.8, -64.4, 1.4, 20.1, 10.2, roof, st, { hip: 6 });
  const tr = K.rect(-21.4, 12.8, -39, -28); K.walls(G, tr, 0, 20, clere); K.cornice(G, tr, 20.1, st, 0.5, 0.6); K.gable(G, -21.5, 12.9, -39.2, -27.9, 20.1, 9, roof, st, { x: true }); K.cross(G, -4.75, 30.3, -58.4, 2, gold);
  /* west front of 1792: two storeys with pilasters, a narrower attic with its gable */
  const xm = -4.9, lo = K.facade({ B: 12.6, H: 22.5, base: c, px: 60 }, p => { p.rustic(0, 1.4, 0.7, 0.9); for (const x of [0.45, 3.2, 9.4, 12.15]) { p.pil(x, 1.4, 10.2, 0.7); p.pil(x, 12, 20.6, 0.7); } p.band(10.7, 1, 1.1); p.dentil(10, 0.4); p.band(21.4, 1.2, 1.12); p.dentil(20.6, 0.45); for (const x of [1.82, 10.78]) { p.win(x, 0.3, 1.5, 3.8, { wood: '#4a3424', glass: '#2c201a', ped: 'tri' }); p.win(x, 6.2, 1.3, 2.4, { lintel: 1 }); p.win(x, 13.4, 1.4, 4.4, { arch: 0.5, ped: 'seg' }); } p.win(6.3, 11.6, 3.6, 7.2, { arch: 0.5, ped: 'tri', frame: 0.35 }); });
  box(G, 12.6, 22.5, 1.5, lo, xm, 0, 2.15); K.cornice(G, K.rect(-11.2, 1.4, 1.4, 2.9), 22.6, st, 0.6, 0.7);
  box(G, 8, 6, 1.4, K.facade({ B: 8, H: 6, base: c }, p => { p.pil(0.45, 0, 5.2, 0.6); p.pil(7.55, 0, 5.2, 0.6); const g = p.g; g.beginPath(); g.arc(4, 3, 1.35, 0, 7); g.fillStyle = p.c(1.12); g.fill(); g.beginPath(); g.arc(4, 3, 1, 0, 7); g.fillStyle = '#2c353e'; g.fill(); p.band(5.5, 0.7, 1.12); }), -4.7, 22.5, 2.15);
  K.gable(G, -9, -0.4, 1.3, 3, 28.5, 2.3, st, K.stone(0xded4bc)); K.cross(G, -4.7, 30.8, 2.6, 2, gold);
  for (const [x, k] of [[-10, -1], [0.2, 1]]) { const v = put(G, new THREE.TorusGeometry(1.15, 0.28, 6, 14, Math.PI * 1.5), st, x, 24.1, 2.3); v.rotation.z = k > 0 ? -Math.PI / 2 : 0; K.lathe(G, [[0.4, 0], [0.2, 0.3], [0.55, 1], [0.25, 1.4], [0.05, 1.8]], st, x + k * 0.9, 22.6, 2.4, 8); }
  /* Doric porch with the Fall of the Angels */
  for (const x of [-8.5, -6.3, -3.5, -1.3]) K.col(G, x, 0.3, 5.8, 4.7, 0.42, st, 14); for (const x of [-8.5, -1.3]) K.col(G, x, 0.3, 3.4, 4.7, 0.42, st, 14);
  box(G, 8.4, 0.3, 4, dk, -4.9, 0, 4.6); box(G, 8.2, 0.9, 3.6, st, -4.9, 5, 4.4); K.cornice(G, K.rect(-9, -0.8, 2.6, 6.2), 6.3, st, 0.45, 0.45); for (let x = -8.7; x < -1; x += 0.72) box(G, 0.28, 0.55, 0.1, dk, x, 5.1, 6.24);
  box(G, 2.6, 4.2, 0.15, wood, -4.9, 0.3, 2.98); box(G, 0.08, 4.2, 0.1, gold, -4.9, 0.3, 3.08);
  for (const [x, z] of [[-4.9, 4.9], [-5.8, 4.6], [-4.1, 4.7], [-4.9, 4.2]]) K.ball(G, x, 6.6, z, 0.75, dk, 0.7, 7);
  FIG.person(G, -4.9, 7.0, 4.9, 1.55, st, { R: [[-0.5, 1.55, 0.1], [-0.55, 1.95, 0.2]], L: [[0.45, 1.15, 0.2], [0.35, 1.0, 0.45]], robe: true });
  beam(G, [-5.75, 9.7, 5.2], [-4.6, 10.8, 5.2], 0.07, gold); K.ball(G, -4.55, 10.85, 5.2, 0.12, gold);
  for (const k of [-1, 1]) for (let i = 0; i < 5; i++) beam(G, [-4.9 + k * 0.25, 9.3, 4.7], [-4.9 + k * (1.1 + i * 0.28), 10.6 - i * 0.55, 4.4], 0.14 - i * 0.012, st, 5);
  beam(G, [-5.9, 6.6, 5.6], [-3.9, 7.2, 5.3], 0.34, dk, 7); K.ball(G, -6.05, 6.55, 5.65, 0.3, dk); beam(G, [-4.3, 7.1, 5.3], [-3.3, 6.5, 5.7], 0.16, dk, 5);
  for (const x of [-8.3, -1.5]) K.statue(G, x, 6.3, 5.4, 2.3, st, { wings: true, arm: 0.3, ry: x < -4 ? 0.4 : -0.4 });
  /* Gothic tower: square foot, octagon with clocks, gablets and the slender green spire */
  const x = 4.1, z = -2.4, o8 = r => K.reg(8, r, x, z, Math.PI / 8);
  const foot = K.facade({ B: 3, H: 34, base: c }, p => { for (const y of [11.2, 22, 33.3]) p.band(y, 0.5); p.win(1.5, 14.5, 0.7, 2.6, { arch: 0.5, plain: 1 }); p.lancet(1.5, 24.5, 1.1, 6, { n: 2 }); });
  const bel = K.facade({ B: 2.8, H: 15, base: c, night: 0.4 }, p => { p.pil(0, 0, 14.4, 0.35); p.pil(2.8, 0, 14.4, 0.35); p.lancet(1.4, 1, 1.5, 8, { n: 2, glass: '#1d1b19' }); p.band(10.2, 0.4); p.band(14.5, 0.7, 1.1); });
  K.prism(G, o8(3.9), 0, 34, foot, st, { v: 0 }); K.cornice(G, o8(3.9), 34.1, st, 0.5, 0.6); K.prism(G, o8(3.45), 34, 49, bel, st); K.cornice(G, o8(3.45), 49.1, st, 0.55, 0.7);
  for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2, g = new THREE.Group(); g.position.set(x + Math.sin(a) * 3.3, 46.3, z + Math.cos(a) * 3.3); g.rotation.y = a; G.add(g); put(g, new THREE.CylinderGeometry(1.15, 1.15, 0.2, 20), K.stone(0x23282c, 0.8), 0, 0, 0).rotation.x = Math.PI / 2; put(g, new THREE.TorusGeometry(1.18, 0.11, 6, 22), gold, 0, 0, 0.12); beam(g, [0, 0, 0.16], [0, 0.9, 0.16], 0.05, gold); beam(g, [0, 0, 0.16], [0.6, -0.2, 0.16], 0.06, gold); }
  for (let i = 0; i < 8; i++) { const a = i / 8 * K.TAU, g = new THREE.Group(); g.position.set(x + Math.cos(a) * 3.1, 49.1, z + Math.sin(a) * 3.1); g.rotation.y = Math.PI / 2 - a; G.add(g); K.gable(g, -1.2, 1.2, -0.3, 0.2, 0, 2.8, st, st); K.pinn(G, x + Math.cos(a + Math.PI / 8) * 3.45, 48, z + Math.sin(a + Math.PI / 8) * 3.45, 0.45, 4.2, st); }
  K.spire(G, x, 49.5, z, 3.2, 27.5, green, 8, { crock: 12, cs: 0.2, cm: green }); K.ball(G, x, 77.2, z, 0.5, gold); K.cross(G, x, 77.6, z, 2.2, gold);
};
BUILD.minor = (G, S) => {
  const K = KIT, c = 0xd2c5a6, st = K.stone(c), dk = K.stone(0xb3a78d), roof = K.tiled(0x55453f), gold = K.M.gold(), wood = K.stone(0x4a3424), Z = 1.1, x0 = -18, x1 = 16.8, xm = -0.6;
  const wall = K.facade({ B: 7.6, H: 24.5, base: c, night: 0.38 }, p => { p.R(0, 0, 7.6, 1.4, 0.86); p.band(1.4, 0.35); p.lancet(3.8, 7, 3.4, 15, { n: 3 }); p.band(23.8, 0.7, 1.1); });
  /* the hall under its one great roof: gable to the west, hipped over the choir */
  const hall = K.rect(x0, x1, -38.5, Z); K.walls(G, hall, 0, 24.5, wall, { skip: (i, r) => r[i * 2 + 1] > 0 && r[((i + 1) % 4) * 2 + 1] > 0 }); K.cornice(G, hall, 24.6, st, 0.6, 0.8); K.gable(G, x0 - 0.3, x1 + 0.3, -38.8, Z, 24.6, 22.9, roof, K.facade({ B: 8, H: 8, base: c }, p => { p.lancet(2, 2, 1, 3, { n: 1 }); p.lancet(6, 2, 1, 3, { n: 1 }); }), { hip: 9 });
  beam(G, [xm, 47.6, -29.8], [xm, 47.6, Z], 0.25, dk, 5); K.cross(G, xm, 47.6, Z - 0.3, 2.4, gold);
  /* west front: great traceried window between two lancets */
  const front = K.facade({ B: x1 - x0, H: 24.5, base: c, night: 0.42, px: 58 }, p => { const m = (x1 - x0) / 2; p.R(0, 0, p.B, 1.4, 0.86); p.band(1.4, 0.35); p.band(10.8, 0.4); p.lancet(m, 12.4, 7.2, 11, { n: 5 }); for (const d of [-11.4, 11.4]) p.lancet(m + d, 10.4, 3.2, 12, { n: 3 }); p.band(23.8, 0.7, 1.1); });
  box(G, x1 - x0, 24.5, 0.6, front, xm, 0, Z - 0.3);
  for (const [x, h] of [[x0 + 0.6, 24], [xm - 6.4, 22], [xm + 6.4, 22], [x1 - 0.6, 24]]) { box(G, 1.7, h * 0.55, 1.9, st, x, 0, Z + 0.9); box(G, 1.4, h * 0.45, 1.2, st, x, h * 0.55, Z + 0.55); K.pinn(G, x, h, Z + 0.6, 1, 5.5, st); }
  /* the portals: stepped pointed arches, tympana with figures, gablets */
  const portal = (x, w, h, n) => { for (let i = 0; i < n; i++) K.openWall(G, x, 0, Z + 0.35 + (n - i) * 0.42, w + 2.4 - i * 0.1, h + 1.6 - i * 0.12, 0.42, [{ x: 0, y: 0.1, w: w - i * 0.45, h: h - i * 0.32, p: 1, a: 0.85 }], i % 2 ? dk : st);
    const wi = w - n * 0.45, hi = h - n * 0.32, sp = hi - wi * 0.85; box(G, wi, sp, 0.15, wood, x, 0, Z + 0.12);
    { const sh = new THREE.Shape(); sh.moveTo(-wi / 2, sp); sh.quadraticCurveTo(-wi / 2, sp + wi * 0.55, 0, hi); sh.quadraticCurveTo(wi / 2, sp + wi * 0.55, wi / 2, sp); sh.closePath(); put(G, new THREE.ExtrudeGeometry(sh, { depth: 0.2, bevelEnabled: false }), dk, x, 0, Z + 0.05); }
    box(G, wi, 0.3, 0.3, st, x, sp - 0.15, Z + 0.35); box(G, 0.24, sp, 0.24, st, x, 0, Z + 0.3);
    if (n > 3) { K.cross(G, x, sp + 0.2, Z + 0.4, hi - sp - 0.5, st); for (const k of [-1.5, -0.75, 0.75, 1.5]) K.statue(G, x + k * wi * 0.22, sp + 0.15, Z + 0.45, Math.abs(k) > 1 ? 1.1 : 1.5, st, { lo: true }); for (const k of [-1, 1]) for (let j = 0; j < 3; j++) K.statue(G, x + k * (wi / 2 + 0.35 + j * 0.42), 1.4, Z + 0.7 + j * 0.55, 2.1, st, { lo: true }); }
    else K.statue(G, x, sp + 0.15, Z + 0.4, hi - sp - 0.4, st, { lo: true });
    const zz = Z + 0.35 + n * 0.42; for (const k of [-1, 1]) { beam(G, [x + k * (w / 2 + 1), h - w * 0.45, zz], [x, h + w * 0.55, zz], 0.2, st, 5); K.pinn(G, x + k * (w / 2 + 1.45), 0, zz - 0.3, 0.55, h + 1.5, st); for (let j = 1; j < 6; j++) put(G, new THREE.OctahedronGeometry(0.22), st, x + k * (w / 2 + 1) * (1 - j / 6), h - w * 0.45 + w * j / 6 + 0.25, zz); }
    K.pinn(G, x, h + w * 0.55 - 0.2, zz, 0.45, 2, st); };
  portal(xm, 6.2, 9.6, 5); portal(xm - 11.4, 3.2, 6.4, 3); portal(xm + 11.4, 3.2, 6.4, 3); K.steps(G, xm, Z + 2.6, 12, 3, 0.16, 0.45, dk);
  /* buttresses along both sides */
  for (const z of [-1.2, -7.6, -15.2, -22.9, -30.6, -37.8]) for (const [x, k] of [[x0 - 0.8, -1], [x1 + 0.8, 1]]) { box(G, 1.7, 15, 1.2, st, x + k * 0.3, 0, z); box(G, 1.1, 8, 1.1, st, x, 15, z); K.gable(G, x - 0.6, x + 0.6, z - 0.6, z + 0.6, 23, 1.6, dk, st, { x: true }); }
  /* the arcade of 1900 on the south side */
  const za = -36, zb = -2, L = zb - za, n = 7; K.openWall(G, 22.4, 0, (za + zb) / 2, L, 7.6, 0.6, Array.from({ length: n }, (_, i) => ({ x: -L / 2 + (i + 0.5) * L / n, y: 0.5, w: L / n - 1.2, h: 6, p: 1, a: 0.7 })), st, Math.PI / 2);
  K.mesh(G, [22.8, 7.5, zb, 22.8, 7.5, za, x1, 10.6, za, 22.8, 7.5, zb, x1, 10.6, za, x1, 10.6, zb], [0, 0, L / 3, 0, L / 3, 2, 0, 0, L / 3, 2, 0, 2], roof); box(G, 0.7, 0.35, L + 0.4, dk, 22.2, 7.4, (za + zb) / 2);
  for (const z of [za, zb]) box(G, 22.4 - x1, 7.6, 0.5, st, (22.4 + x1) / 2, 0, z); for (let i = 0; i <= n; i++) K.pinn(G, 22.7, 6.2, za + i * L / n, 0.55, 3.4, st);
  /* chapel of St Anthony and sacristy with their domed roofs, behind the choir */
  const low = K.facade({ B: 4.2, H: 20, base: c }, p => { p.band(1.2, 0.35); p.win(2.1, 3, 1.4, 4.4, { arch: 0.5 }); p.win(2.1, 11, 1.4, 4.4, { arch: 0.5 }); p.band(19.2, 0.7, 1.1); });
  const cap = [-5.6, -43.4, -5.5, -38.5, -18, -38.3, -18.5, -42.9, -15.4, -45.8, -9.1, -46]; K.walls(G, cap, 0, 24, low); K.cornice(G, cap, 24.1, st, 0.5, 0.7); K.cap(G, [cap], 24.1, dk); K.prism(G, K.reg(8, 3.9, -11.8, -42.2, Math.PI / 8), 24, 29, low, dk); K.dome(G, -11.8, 29, -42.2, 4.2, 5.5, K.seam(0x6f9484), { seg: 8, ribs: 8 }); K.pinn(G, -11.8, 34, -42.2, 0.7, 3, st);
  const sac = [2.1, -43.5, 2.1, -38.5, 15.7, -38.6, 16.4, -44, 12.3, -47.1, 6.3, -46.9, 2.6, -45.3]; K.walls(G, sac, 0, 20, low); K.cornice(G, sac, 20.1, st, 0.5, 0.7); K.hip(G, sac, 20.1, 4, 6, roof); K.dome(G, 9.4, 25, -42.8, 3, 4, K.seam(0x6f9484), { seg: 16, ribs: 8 });
  /* the octagonal tower; its spire was lost in 1529, a low cap has covered it since */
  const tx = -3.7, tz = -40.2, o8 = r => K.reg(8, r, tx, tz, Math.PI / 8), tw = K.facade({ B: 3, H: 56, base: c, night: 0.38 }, p => { for (const y of [24, 36, 45, 55.3]) p.band(y, 0.6); p.lancet(1.5, 27, 0.8, 5, { n: 1 }); p.lancet(1.5, 46, 1.5, 7.6, { n: 2, glass: '#1d1b19' }); p.lancet(1.5, 38, 0.6, 3.4, { n: 1 }); });
  K.prism(G, o8(3.8), 0, 56, tw, st); K.cornice(G, o8(3.8), 56.1, st, 0.7, 0.9); K.balustrade(G, o8(3.9), 56.1, K.balM(c), 0); K.spire(G, tx, 56.3, tz, 3.7, 4.6, roof, 8); K.ball(G, tx, 61.2, tz, 0.4, gold); K.cross(G, tx, 61.4, tz, 1.8, gold);
};
