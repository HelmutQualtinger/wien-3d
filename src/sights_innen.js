/* ---------------- Haas-Haus, Peterskirche, Ruprechtskirche, Dominikanerkirche, Jesuitenkirche, Russian cathedral ----------------
 * Plans after the outlines and building parts in OpenStreetMap, elevations modelled after the buildings. */
{
const pts = a => a.flat(), turned = r => { let s = 0; const n = r.length / 2; for (let i = 0; i < n; i++) { const e = (i + 1) % n; s += r[i * 2] * r[e * 2 + 1] - r[e * 2] * r[i * 2 + 1]; } if (s < 0) return r; const o = []; for (let i = n - 1; i >= 0; i--) o.push(r[i * 2], r[i * 2 + 1]); return o; };

/* Hans Hollein, 1990: a skin of pale stone squares that breaks up into mirror glass towards the round bay */
BUILD.haas = G => {
  const K = KIT, stoneC = 0xc3c6b8, st = K.stone(stoneC), dk = K.stone(0x55605e), steel = mat(0xc9ced2, { rough: 0.25, metal: 0.7, night: 0.25 }), glass = mat(0x46606e, { rough: 0.08, metal: 0.65, night: 0.4, glow: 0xffd8a0 }), gold = K.M.gold();
  const outline = turned(pts([[7.5, -14.6], [14.2, -1.3], [17.1, 2.9], [15.4, 8], [11, 10], [4.3, 8.7], [0.3, 10.3], [-4.8, 11.4], [-9.8, 11.1], [-15.2, 9.6], [-20.8, 6.5], [-25, 2.7], [-27.5, -0.3], [-18.9, -9.9], [-10.4, -13.4], [-7.2, -8.3]]));
  const front = [[-27.5, -0.3], [-25, 2.7], [-20.8, 6.5], [-15.2, 9.6], [-9.8, 11.1], [-4.8, 11.4], [0.3, 10.3], [4.3, 8.7]];
  const len = front.reduce((l, p, i) => i ? l + Math.hypot(p[0] - front[i - 1][0], p[1] - front[i - 1][1]) : 0, 0);
  const skin = K.facade({ B: len, H: 31, base: 0x52707e, px: 30, night: 0.45, noise: 0 }, p => { const g = p.g, B = p.B;
    for (let x = 0; x < B; x += 1.25) p.R(x, 0, 0.07, 31, '#aab8bd'); for (let y = 4.6; y < 31; y += 3.3) p.R(0, y, B, 0.16, '#aab8bd'); for (let i = 0; i < 90; i++) p.R((i * 7) % B, 4.8 + (i * 11.3) % 25, 1.18, 3, i % 3 ? 'rgba(150,185,205,0.25)' : 'rgba(20,30,40,0.3)');
    /* the stone squares: closed on the left, stepping back diagonally */
    for (let j = 0; j < 17; j++) for (let i = 0; i * 1.6 < B; i++) { const x = i * 1.6, y = 4.6 + j * 1.55; if (y > 30) continue; const edge = B * (0.42 + 0.4 * (j / 17)) + ((i * 7 + j * 5) % 5 - 2) * 1.3; if (x > edge) continue; const v = 0.95 + ((i * 3 + j * 7) % 5) * 0.025; p.R(x + 0.03, y + 0.03, 1.54, 1.49, css(stoneC, v)); if (j % 2 === 1 && i % 2 === 0) { p.R(x + 0.35, y + 0.2, 0.9, 1.1, '#2b343c'); p.R(x + 0.77, y + 0.2, 0.06, 1.1, '#9aa6ac'); } }
    p.R(0, 0, B, 4.4, '#1d262c'); for (let x = 0; x < B; x += 3.6) { p.R(x + 0.3, 0.3, 3, 3.4, '#33454f'); p.R(x, 0, 0.3, 4.4, css(stoneC, 1)); } p.R(0, 4, B, 0.5, '#c9ced2'); });
  function css(c, v) { return K.css(c, v); }
  { const pos = [], uv = []; let l = 0; for (let i = 0; i + 1 < front.length; i++) { const [ax, az] = front[i], [bx, bz] = front[i + 1], u0 = l / len; l += Math.hypot(bx - ax, bz - az); const u1 = l / len; pos.push(ax, 0, az, bx, 0, bz, bx, 31, bz, ax, 0, az, bx, 31, bz, ax, 31, az); uv.push(u0, 0, u1, 0, u1, 1, u0, 0, u1, 1, u0, 1); } K.mesh(G, pos, uv, skin); }
  const plain = K.facade({ B: 3.2, H: 31, base: stoneC, night: 0.36, noise: 0 }, p => { for (let y = 1.55; y < 31; y += 1.55) p.R(0, y, 3.2, 0.04, 0.85); p.R(1.6, 0, 0.04, 31, 0.85); p.R(0, 0, 3.2, 4.2, '#263038'); p.R(0, 4, 3.2, 0.4, '#c9ced2'); for (let y = 6; y < 29; y += 3.3) { p.R(0.55, y, 2.1, 2, '#2b343c'); p.R(1.58, y, 0.06, 2, '#aab8bd'); } });
  K.walls(G, outline, 0, 31, plain, { skip: (i, r) => { const e = (i + 1) % (r.length / 2), x = (r[i * 2] + r[e * 2]) / 2, z = (r[i * 2 + 1] + r[e * 2 + 1]) / 2; return z > -0.5 && x < 4.4 && x > -27; } });
  K.cap(G, [outline], 31, dk);
  /* set-back glazed storeys with the flying canopy */
  const upper = K.offset(outline, -2.6); K.prism(G, upper, 31, 35, glass, steel); K.walls(G, K.offset(outline, -2.55), 31, 35, K.facade({ B: 1.6, H: 4, base: 0x3f5866, night: 0.6, noise: 0 }, p => { p.R(0, 0, 0.1, 4, '#c9ced2'); p.R(0, 3.8, 1.6, 0.2, '#c9ced2'); }));
  K.sweep(G, outline, [[0.1, -0.2], [0.35, 0], [0.1, 0.25]], 31, steel);
  { const s = new THREE.Shape(); [[-24, -4], [-20, -12.5], [-4, -17.5], [8, -15], [10, -7], [-6, -4]].forEach((q, i) => s[i ? 'lineTo' : 'moveTo'](...q)); const e = new THREE.ExtrudeGeometry(s, { depth: 0.35, bevelEnabled: false }); e.rotateX(Math.PI / 2); put(G, e, steel, 0, 37.4, 10); }
  for (const [x, z] of [[-16, -2], [-6, -5], [3, -3]]) cyl(G, 0.14, 0.14, 2.6, steel, x, 35, z, 8);
  /* the round bay: a drum of stone and glass standing out from the corner, on a single slender column */
  const bx = 11.4, bz = 7.4, R = 6.1, ring = r => turned(K.reg(28, r, bx, bz));
  const bay = K.facade({ B: 2.4, H: 25, base: stoneC, night: 0.45, noise: 0 }, p => { for (let y = 1.55; y < 25; y += 1.55) p.R(0, y, 2.4, 0.04, 0.85); for (let y = 1.2; y < 23; y += 3.3) { p.R(0, y, 2.4, 1.9, '#2e414c'); p.R(0, y, 0.08, 1.9, '#c9ced2'); p.R(0, y + 1.9, 2.4, 0.12, '#c9ced2'); } });
  K.walls(G, ring(R), 6, 31, bay); K.cap(G, [ring(R)], 6, steel); for (const y of [6, 30.8]) K.sweep(G, ring(R), [[0, -0.25], [0.35, -0.05], [0, 0.2]], y, steel);
  cyl(G, 0.42, 0.42, 6, steel, bx + 1.6, 0, bz + 2.4, 16); cyl(G, 0.9, 0.45, 1, steel, bx + 1.6, 5, bz + 2.4, 16);
  K.prism(G, ring(R - 0.7), 31, 36, K.facade({ B: 1.4, H: 5, base: 0x46606e, night: 0.65, noise: 0 }, p => { p.R(0, 0, 0.09, 5, '#d5dade'); p.R(0, 4.75, 1.4, 0.25, '#d5dade'); p.R(0, 2.4, 1.4, 0.08, '#d5dade'); }), steel);
  cyl(G, R + 0.7, R + 0.7, 0.25, steel, bx, 36.3, bz, 36); cyl(G, 0.1, 0.1, 3, steel, bx, 36.5, bz, 6); K.ball(G, bx, 39.6, bz, 0.25, gold);
};

/* Johann Lukas von Hildebrandt, 1701-1733: oval nave under its great copper dome, two towers set at an angle, the portal of 1751 */
BUILD.peter = (G, S) => {
  const K = KIT, c = 0xe9ddbb, st = K.stone(c), white = K.stone(0xeee8da), cu = K.seam(0x6d9c88), cuD = K.stone(0x5f8a78, 0.2), gold = K.M.gold(), marble = K.stone(0x9a6257), wood = K.stone(0x4a2f22), bal = K.balM(c);
  const O = turned(pts([[-6.8, 20.8], [-12, 20.9], [-13.7, 15.5], [-10.2, 13], [-10.3, 11.5], [-12.5, 7.7], [-13.6, 7.6], [-14.3, 3.3], [-14.5, .7], [-14, -6.6], [-13.4, -18.2], [-12.1, -22.1], [-10.8, -23], [-5.6, -22.8], [-5.1, -27.3], [-2.1, -29.6], [3.6, -29.3], [6.2, -27.2], [6.6, -22.2], [11.6, -22.6], [13, -21.5], [13, -16.5], [12.8, -12.2], [11, -11.1], [13.9, -6.5], [15, 1.4], [13.6, 8], [9.7, 10.3], [10.3, 13], [13.4, 15.8], [11.4, 21.1], [6.4, 20.9]]));
  const wall = K.facade({ B: 4.6, H: 20, base: c }, p => { p.R(0, 0, 4.6, 1.3, 0.84); p.pil(0, 1.3, 17.6, 0.8, 1.09); p.pil(4.6, 1.3, 17.6, 0.8, 1.09); p.win(2.3, 3, 1.5, 2.6, { ped: 'seg' }); p.win(2.3, 8, 1.8, 5.4, { arch: 0.5, ped: 'tri' }); p.win(2.3, 15, 1.4, 1.6, { arch: 0.5 }); p.band(18, 0.7, 1.12); p.dentil(18.8, 0.4); p.band(19.5, 0.8, 1.14); });
  K.walls(G, O, 0, 20, wall, { skip: (i, r) => { const e = (i + 1) % (r.length / 2), x = (r[i * 2] + r[e * 2]) / 2, z = (r[i * 2 + 1] + r[e * 2 + 1]) / 2; return z > 18 && Math.abs(x) < 7; } });
  K.cap(G, [O], 20, K.stone(0xb9ab8c)); K.cornice(G, O, 20.2, white, 0.7, 0.8); K.balustrade(G, O, 20.2, bal, 0.1, (i, r) => r[i * 2 + 1] > 17);
  /* drum and oval dome with its windows and lantern */
  const oval = (rx, rz) => turned(K.reg(40, rx, 0.2, 0.2, 0, rz)), drum = K.facade({ B: 5, H: 11, base: c, night: 0.4 }, p => { p.band(0.4, 0.6); p.pil(0, 0.6, 9.4, 0.7, 1.1); p.pil(5, 0.6, 9.4, 0.7, 1.1); p.win(2.5, 1.8, 2, 5.8, { arch: 0.5, ped: 'seg' }); p.band(9.8, 0.8, 1.14); p.dentil(10.4, 0.4); });
  K.walls(G, oval(12, 14.8), 20, 31, drum); K.cap(G, [oval(12, 14.8)], 31, st); K.cornice(G, oval(12, 14.8), 31.2, white, 0.6, 0.7);
  K.dome(G, 0.2, 31.2, 0.2, 11.9, 15, cu, { seg: 48, ribs: 16, rw: 0.26, ribM: cuD, top: 3, sz: 1.23 });
  for (let i = 0; i < 8; i++) { const a = (i + 0.5) / 8 * K.TAU, g = new THREE.Group(); g.position.set(0.2 + Math.cos(a) * 10.5, 36.6, 0.2 + Math.sin(a) * 13); g.rotation.order = 'YXZ'; g.rotation.set(-0.5, Math.PI / 2 - a, 0); G.add(g); put(g, new THREE.CylinderGeometry(0.95, 0.95, 1.1, 16), cuD, 0, 0, 0.2).rotation.x = Math.PI / 2; put(g, new THREE.CircleGeometry(0.72, 16), K.M.glass(), 0, 0, 0.77); put(g, new THREE.TorusGeometry(0.85, 0.14, 6, 18), gold, 0, 0, 0.78); }
  const lan = turned(K.reg(8, 3.1, 0.2, 0.2, Math.PI / 8)); K.walls(G, lan, 45.8, 51, K.facade({ B: 2.4, H: 5.2, base: c, night: 0.55 }, p => { p.pil(0, 0, 4.8, 0.4); p.pil(2.4, 0, 4.8, 0.4); p.win(1.2, 0.8, 1, 3.4, { arch: 0.5 }); p.band(4.8, 0.4, 1.12); })); K.cornice(G, lan, 51.2, white, 0.4, 0.5);
  K.lathe(G, [[3.1, 0], [2.7, 1.2], [1.5, 2.2], [0.6, 2.6], [0.9, 3.6], [0.5, 4.4], [0.15, 5]], cu, 0.2, 51.2, 0.2, 16); K.ball(G, 0.2, 56.8, 0.2, 0.55, gold); K.cross(G, 0.2, 57.2, 0.2, 2, gold);
  /* presbytery behind, with its small cupola */
  const ch = turned(pts([[-5.6, -13], [6.6, -13], [6.6, -22.2], [6.2, -27.2], [3.6, -29.3], [-2.1, -29.6], [-5.1, -27.3], [-5.6, -22.8]])); K.prism(G, ch, 20, 24, st, st); K.cornice(G, ch, 24.2, white, 0.4, 0.5); K.dome(G, 0.5, 24.2, -21.5, 5, 5, cu, { seg: 24, ribs: 8, ribM: cuD, top: 1 }); K.lathe(G, [[1, 0], [1, 1.8], [1.3, 2], [0.2, 3.4]], cuD, 0.5, 29, -21.5, 10); K.cross(G, 0.5, 32.2, -21.5, 1.4, gold);
  /* the two towers, set at an angle */
  const lo = K.facade({ B: 5.2, H: 30, base: c }, p => { p.R(0, 0, 5.2, 1.3, 0.84); for (const x of [0.45, 4.75]) { p.pil(x, 1.3, 17.6, 0.7, 1.09); p.pil(x, 20.6, 28, 0.6, 1.09); } p.win(2.6, 3.4, 1.5, 2.8, { ped: 'tri' }); p.win(2.6, 9, 1.6, 4.6, { arch: 0.5, ped: 'seg' }); p.band(18, 0.7, 1.12); p.band(19.6, 0.8, 1.14); p.win(2.6, 21.6, 1.5, 4.2, { arch: 0.5 }); p.band(28.8, 1, 1.14); });
  const up = K.facade({ B: 4, H: 6, base: c }, p => { p.pil(0.3, 0, 5.4, 0.5, 1.1); p.pil(3.7, 0, 5.4, 0.5, 1.1); p.win(2, 0.8, 1.4, 3.8, { arch: 0.5, plain: 1, glass: '#1d1b19' }); p.band(5.5, 0.6, 1.14); });
  for (const [k, ring] of [[-1, [-12, 20.9, -13.7, 15.5, -9.1, 14, -7.4, 19.4]], [1, [11.4, 21.1, 7, 19.5, 9, 14.2, 13.4, 15.8]]]) { const r = turned(ring), x = (r[0] + r[2] + r[4] + r[6]) / 4, z = (r[1] + r[3] + r[5] + r[7]) / 4; K.prism(G, r, 0, 30, lo, st); K.cornice(G, r, 30.2, white, 0.7, 0.8);
    const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = -k * 0.32; G.add(g); const q = turned(K.rect(-2.1, 2.1, -2.1, 2.1)); K.prism(g, q, 30, 36, up, st); K.cornice(g, q, 36.2, white, 0.5, 0.6);
    for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2, f = new THREE.Group(); f.position.set(Math.sin(a) * 2.2, 37, Math.cos(a) * 2.2); f.rotation.y = a; g.add(f); put(f, new THREE.CylinderGeometry(0.8, 0.8, 0.2, 18), K.stone(0x26292c, 0.7), 0, 0, 0).rotation.x = Math.PI / 2; put(f, new THREE.TorusGeometry(0.85, 0.1, 6, 18), gold, 0, 0, 0.12); beam(f, [0, 0, 0.16], [0, 0.6, 0.16], 0.04, gold); beam(f, [0, 0, 0.16], [0.42, -0.1, 0.16], 0.05, gold); }
    K.lathe(g, [[2.6, 0], [2.2, 0.5], [1.5, 1], [2, 2.2], [1.8, 3.2], [0.8, 4.2], [0.45, 4.8], [0.9, 5.4], [0.7, 6], [0.12, 7]], cu, 0, 37.6, 0, 16); K.ball(g, 0, 45, 0, 0.35, gold); K.cross(g, 0, 45.2, 0, 1.6, gold);
    for (const [a, b] of [[-2.4, -2.4], [2.4, -2.4], [-2.4, 2.4], [2.4, 2.4]]) K.lathe(g, [[0.35, 0], [0.15, 0.3], [0.45, 0.9], [0.2, 1.2], [0.05, 1.7]], white, a, 30.2, b, 8); }
  /* the concave front between the towers with its attic and arms */
  const bow = [-7.2, 19.4, -4.2, 20.9, 0, 21.4, 4.2, 20.9, 6.8, 19.4], face = K.facade({ B: 14, H: 22, base: c }, p => { p.R(0, 0, 14, 1.3, 0.84); for (const x of [1.2, 3.8, 10.2, 12.8]) p.pil(x, 1.3, 17.6, 0.8, 1.09); p.win(7, 11.4, 3, 5.6, { arch: 0.5, ped: 'seg', frame: 0.35 }); for (const x of [2.5, 11.5]) p.win(x, 9, 1.3, 3, { arch: 0.5, ped: 'tri' }); p.band(18, 0.7, 1.12); p.dentil(18.8, 0.4); p.band(19.6, 0.8, 1.14); });
  { let l = 0; const L = [], pos = [], uv = []; for (let i = 0; i + 2 < bow.length; i += 2) L.push(Math.hypot(bow[i + 2] - bow[i], bow[i + 3] - bow[i + 1])); const T = L.reduce((a, b) => a + b); for (let i = 0; i < L.length; i++) { const [ax, az, bx, bz] = bow.slice(i * 2, i * 2 + 4), u0 = l / T; l += L[i]; const u1 = l / T; pos.push(ax, 0, az, bx, 0, bz, bx, 22, bz, ax, 0, az, bx, 22, bz, ax, 22, az); uv.push(u0, 0, u1, 0, u1, 1, u0, 0, u1, 1, u0, 1); } K.mesh(G, pos, uv, face); }
  K.gable(G, -4.6, 4.6, 19.6, 21.3, 22, 3.4, st, white); K.ball(G, 0, 23.2, 21.4, 0.8, gold, 1.25); K.cross(G, 0, 25.4, 20.8, 1.8, gold); for (const x of [-4.8, 0, 4.8]) if (x) K.statue(G, x, 22, 20.9, 2.8, white, { wings: true, arm: 0.5 });
  /* the portal porch: red marble columns, curved gable, saints */
  for (const [x, z] of [[-3.4, 23.6], [-1.9, 24.5], [1.9, 24.5], [3.4, 23.6]]) K.col(G, x, 0.8, z, 6.4, 0.42, marble, 14);
  box(G, 8, 0.8, 3.6, white, 0, 0, 23.2); box(G, 8.2, 0.9, 3, white, 0, 7.2, 23.4); K.cornice(G, turned(K.rect(-4.1, 4.1, 21.9, 24.9)), 8.3, white, 0.4, 0.4);
  { const s = new THREE.Shape(); s.moveTo(-2.8, 0); s.quadraticCurveTo(0, 3.6, 2.8, 0); s.closePath(); put(G, new THREE.ExtrudeGeometry(s, { depth: 0.5, bevelEnabled: false }), white, 0, 8.3, 24.2); } K.ball(G, 0, 9.5, 24.9, 0.55, gold);
  K.lathe(G, [[1.6, 0], [1.3, 0.8], [0.5, 1.6], [0.7, 2.2], [0.08, 3]], cu, 0, 9.9, 23.2, 12);
  for (const x of [-3.5, 3.5]) K.statue(G, x, 8.3, 24, 2.7, white, { arm: 0.5, wings: true, ry: -x * 0.1 }); for (const x of [-5.4, 5.4]) K.statue(G, x, 0.8, 23, 2.6, white, { staff: true });
  box(G, 2.6, 4.6, 0.15, wood, 0, 0.8, 21.5); box(G, 0.07, 4.6, 0.08, gold, 0, 0.8, 21.6); K.openWall(G, 0, 0.8, 21.9, 4, 6, 0.4, [{ x: 0, y: 0.02, w: 2.8, h: 5.2, a: 0.5 }], white); K.steps(G, 0, 25, 9, 4, 0.2, 0.45, white);
};

/* the oldest church of the city: Romanesque nave and tower of rough stone, Gothic choir, ivy on the walls */
BUILD.rupr = G => {
  const K = KIT, c = 0xbcb19a, st = K.stone(c), dk = K.stone(0x8f8672), roof = K.tiled(0x7a4a38), gold = K.M.gold(), wood = K.stone(0x46301f);
  let seed = 5; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  /* coursed rough stone, drawn over each bay */
  const rubble = p => { for (let y = 0; y < p.H; y += 0.42) for (let x = -rnd(); x < p.B;) { const w = 0.35 + rnd() * 0.75; p.R(x + 0.03, y + 0.03, w - 0.06, 0.36, 0.84 + rnd() * 0.3); x += w; } };
  const arched = (p, x, y, w, h) => p.win(x, y, w, h, { arch: 0.5, plain: 1, frame: 0.2, glass: '#222a30', wood: '#8a8070' });
  const nave = K.facade({ B: 4.6, H: 9.5, base: c, night: 0.25 }, p => { rubble(p); arched(p, 2.3, 4.6, 0.9, 2.2); }), blank = K.facade({ B: 4, H: 9.5, base: c, night: 0.2 }, rubble), choir = K.facade({ B: 3.4, H: 11, base: c, night: 0.3 }, p => { rubble(p); p.lancet(1.7, 2.8, 1.3, 6.4, { n: 2 }); p.band(10.6, 0.4); });
  const N = turned(K.rect(-6.6, 1.2, -5, 9)); K.walls(G, N, 0, 9.5, nave); K.cornice(G, N, 9.6, st, 0.3, 0.35); K.gable(G, -6.9, 1.5, -5.2, 8.8, 9.6, 6.2, roof, blank);
  const A = turned(K.rect(1.2, 6.9, -5, 9)); K.walls(G, A, 0, 6.8, nave, { skip: (i, r) => r[i * 2] < 1.3 && r[((i + 1) % 4) * 2] < 1.3 }); K.mesh(G, [7.2, 6.8, 9.2, 7.2, 6.8, -5.2, 1.2, 9.6, -5.2, 7.2, 6.8, 9.2, 1.2, 9.6, -5.2, 1.2, 9.6, 9.2], [0, 0, 5, 0, 5, 2, 0, 0, 5, 2, 0, 2], roof); box(G, 5.7, 2.6, 0.3, blank, 4.05, 6.8, 9);
  const C = turned(pts([[-6.8, -5], [-6.8, -11.8], [-4.1, -13.7], [-.9, -13.8], [1.2, -11.6], [1.2, -5]])); K.walls(G, C, 0, 11, choir); K.cornice(G, C, 11.1, st, 0.35, 0.4); K.gable(G, -7, 1.4, -14.2, -4.8, 11.1, 6, roof, blank, { hip: 3.4 }); K.cross(G, -2.8, 17.1, -10.6, 1.4, gold);
  const S2 = turned(pts([[1.2, -5], [1.2, -11.3], [3, -11.1], [5.2, -11.2], [6.9, -9.1], [6.9, -5]])); K.walls(G, S2, 0, 7.4, K.facade({ B: 3, H: 7.4, base: c }, p => { rubble(p); arched(p, 1.5, 2.6, 0.8, 2.4); })); K.hip(G, S2, 7.4, 2, 2, roof);
  /* the square tower with coupled windows and pyramid roof */
  const T = turned(K.rect(-5.6, 0.1, 8.5, 13.7)), tw = K.facade({ B: 5.4, H: 24.5, base: c, night: 0.3 }, p => { rubble(p); arched(p, 2.7, 9.5, 0.6, 1.3); for (const y of [15.4, 19.9]) { p.win(2.15, y, 0.95, 2.5, { arch: 0.5, plain: 1, frame: 0.18, glass: '#161412', wood: '#161412' }); p.win(3.25, y, 0.95, 2.5, { arch: 0.5, plain: 1, frame: 0.18, glass: '#161412', wood: '#161412' }); p.R(2.62, y, 0.16, 1.9, 1.15); p.band(y - 0.5, 0.25); } p.band(23.9, 0.5, 1.12); });
  K.walls(G, T, 0, 24.5, tw); K.cornice(G, T, 24.6, st, 0.45, 0.5); K.spire(G, -2.75, 24.6, 11.1, 4.1, 7, roof, 4, { rot: Math.PI / 4 }); K.ball(G, -2.75, 31.8, 11.1, 0.3, gold); K.cross(G, -2.75, 32, 11.1, 1.6, gold);
  /* low vestry beside the tower, the door */
  const V = turned(K.rect(0.1, 7.1, 9, 14.1)); K.walls(G, V, 0, 4.6, blank); K.hip(G, V, 4.6, 2, 1.8, roof);
  box(G, 1.8, 3, 0.15, wood, 3.4, 0, 14.15); K.openWall(G, 3.4, 0, 14.5, 3, 4, 0.4, [{ x: 0, y: 0.02, w: 1.9, h: 3.4, a: 0.5 }], dk);
  /* ivy: clumps of leaves climbing the south and west walls */
  const leaf = [K.stone(0x46632c, 0.15), K.stone(0x55742f, 0.15), K.stone(0x39511f, 0.15)], lg = new THREE.OctahedronGeometry(1);
  const ivy = (n, at, top) => { for (let i = 0; i < n; i++) { const u = rnd(), h = rnd() ** 1.6 * top * (0.55 + 0.45 * Math.sin(u * 9 + 1) ** 2), [x, y, z, ry] = at(u, h), o = put(G, lg, leaf[i % 3], x, y, z), s = 0.16 + rnd() * 0.22; o.scale.set(s, s, 0.08); o.rotation.set(0, ry, rnd() * 6); } };
  ivy(900, (u, h) => [6.95, h, -4.8 + u * 13.6, Math.PI / 2], 6.6); ivy(450, (u, h) => [1.3 + u * 5.6, 4.4 + h, 9.2, 0], 4.6); ivy(700, (u, h) => [-5.5 + u * 5.4, h, 13.78, 0], 14); ivy(500, (u, h) => [-6.68, h, -4.8 + u * 13.6, Math.PI / 2], 8);
};

/* Dominican church St. Maria Rotunda, 1631-1634: early Baroque front on the Postgasse, two towers beside the choir */
BUILD.rotunda = G => {
  const K = KIT, c = 0xe6dcc3, st = K.stone(c), white = K.stone(0xf0eadb), dk = K.stone(0xb5a98e), roof = K.tiled(0x8a4c38), cu = K.seam(0x55646a), gold = K.M.gold(), wood = K.stone(0x4a2f22), bal = K.balM(c);
  const R = (x0, x1, z0, z1) => turned(K.rect(x0, x1, z0, z1));
  const side = K.facade({ B: 4.2, H: 17.8, base: c }, p => { p.R(0, 0, 4.2, 1.2, 0.84); p.pil(0, 1.2, 16, 0.5); p.pil(4.2, 1.2, 16, 0.5); p.win(2.1, 6.5, 1.5, 4.6, { arch: 0.5 }); p.band(16.4, 0.8, 1.12); }),
    high = K.facade({ B: 5, H: 28, base: c }, p => { p.pil(0, 0, 26.4, 0.7); p.pil(5, 0, 26.4, 0.7); p.win(2.5, 19.5, 1.9, 5, { arch: 0.5, ped: 'seg' }); p.band(26.6, 0.9, 1.12); p.dentil(27.3, 0.4); });
  /* side chapels with lean-to roofs, nave, transept, apse */
  for (const k of [-1, 1]) { const q = R(Math.min(k * 6.8, k * 11.9), Math.max(k * 6.8, k * 11.9), -25.5, -2.4); K.walls(G, q, 0, 17.8, side); K.cornice(G, q, 17.9, white, 0.4, 0.5); K.hip(G, q, 17.9, 2.2, 2, roof); }
  const nave = R(-7.3, 6.8, -25.5, -2.2), tr = R(-11.7, 12, -44.2, -25.3); K.walls(G, nave, 0, 28, high); K.cornice(G, nave, 28.1, white, 0.6, 0.7); K.gable(G, -7.5, 7, -25.5, -2.4, 28.1, 5.4, roof, st);
  K.walls(G, tr, 0, 28, high); K.cap(G, [tr], 28, dk); K.cornice(G, tr, 28.1, white, 0.6, 0.7); K.hip(G, tr, 28.1, 6, 5.4, roof);
  /* low octagonal cupola over the crossing */
  const o8 = r => turned(K.reg(8, r, 0, -34, Math.PI / 8)); K.walls(G, o8(5.6), 32, 36, K.facade({ B: 4.3, H: 4, base: c, night: 0.4 }, p => { p.win(2.15, 0.8, 1.4, 2.4, { arch: 0.5 }); p.band(3.6, 0.5, 1.12); })); K.cornice(G, o8(5.6), 36.1, white, 0.4, 0.4); K.dome(G, 0, 36.1, -34, 5.6, 3.6, cu, { seg: 8, ribs: 8, top: 1.2 }); K.prism(G, o8(1.2), 39.4, 41.6, st, st); K.dome(G, 0, 41.6, -34, 1.4, 1.2, cu, { seg: 8 }); K.cross(G, 0, 42.8, -34, 1.6, gold);
  const ap = turned(pts([[-11.9, -44.2], [12.2, -44.2], [12.7, -50], [12.8, -55], [6.8, -55.1], [3.3, -59], [-2.8, -59.3], [-7.1, -55.3], [-11.9, -55.5]])); K.walls(G, ap, 0, 17, side); K.cornice(G, ap, 17.1, white, 0.4, 0.5); K.hip(G, ap, 17.1, 4, 3.4, roof);
  /* the two towers with onion helmets */
  const tw = K.facade({ B: 6, H: 33.5, base: c, night: 0.4 }, p => { for (const x of [0.45, 5.55]) { p.pil(x, 0, 24.4, 0.6); p.pil(x, 25.6, 32, 0.6, 1.09); } p.band(17, 0.6); p.band(24.6, 0.9, 1.12); p.win(3, 27, 1.6, 4, { arch: 0.5, plain: 1, glass: '#1d1b19' }); p.win(3, 19.4, 1.1, 2.6, { arch: 0.5 }); p.band(32.6, 1, 1.14); });
  for (const x of [-9, 9.15]) { const q = R(x - 3, x + 3, -50.1, -44.1); K.walls(G, q, 0, 33.5, tw); K.cornice(G, q, 33.6, white, 0.6, 0.7);
    for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2, f = new THREE.Group(); f.position.set(x + Math.sin(a) * 3.08, 23.2, -47.1 + Math.cos(a) * 3.08); f.rotation.y = a; G.add(f); put(f, new THREE.CylinderGeometry(0.85, 0.85, 0.16, 18), K.stone(0x26292c, 0.7), 0, 0, 0).rotation.x = Math.PI / 2; put(f, new THREE.TorusGeometry(0.9, 0.1, 6, 18), gold, 0, 0, 0.1); beam(f, [0, 0, 0.14], [0, 0.65, 0.14], 0.04, gold); beam(f, [0, 0, 0.14], [0.45, -0.1, 0.14], 0.05, gold); }
    K.lathe(G, [[3.5, 0], [2.6, 0.6], [2, 1], [2.7, 2.1], [2.4, 3], [1.1, 3.9], [0.5, 4.4], [0.85, 4.9], [0.6, 5.4], [0.1, 6.2]], cu, x, 33.7, -47.1, 16); K.ball(G, x, 40.2, -47.1, 0.35, gold); K.cross(G, x, 40.4, -47.1, 1.6, gold); }
  /* the front: wings, a broad lower storey, a narrower upper one between volutes, the gable */
  const wing = K.facade({ B: 4.6, H: 22, base: c }, p => { p.R(0, 0, 4.6, 1.3, 0.84); p.pil(0.35, 1.3, 14.6, 0.6); p.pil(4.25, 1.3, 14.6, 0.6); p.win(2.3, 4, 1.3, 2.6, { lintel: 1 }); p.win(2.3, 9, 1.5, 3.6, { arch: 0.5, ped: 'tri' }); p.band(15.2, 1, 1.12); p.win(2.3, 17, 1.3, 2.6, { arch: 0.5 }); p.band(21, 1, 1.12); });
  for (const k of [-1, 1]) { box(G, 4.6, 22, 2.2, wing, k * 10.6, 0, -1.25); K.cornice(G, R(k * 10.6 - 2.3, k * 10.6 + 2.3, -2.35, -0.15), 22.1, white, 0.35, 0.4); K.statue(G, k * 11.6, 22.1, -1, 2.6, white, {}); }
  const niche = (p, x, y, w, h) => { p.win(x, y, w, h, { arch: 0.5, plain: 1, ped: 'seg', glass: '#7d735f', wood: '#8d836d', frame: 0.25 }); };
  const lo = K.facade({ B: 16.8, H: 16.6, base: c, px: 60 }, p => { p.R(0, 0, 16.8, 1.3, 0.84); for (const x of [0.6, 4.2, 5.3, 11.5, 12.6, 16.2]) p.pil(x, 1.3, 14.2, 0.8, 1.09); for (const x of [2.4, 14.4]) { niche(p, x, 3.4, 1.5, 3.8); niche(p, x, 9.6, 1.4, 3.2); } p.win(8.4, 9.4, 2.4, 3.4, { arch: 0.5, ped: 'tri' }); p.band(14.9, 1.1, 1.12); p.frieze(15.2, 0.5, 0.5); p.dentil(15.9, 0.4); p.band(16.2, 0.6, 1.14); });
  box(G, 16.8, 16.6, 2.4, lo, 0, 0, -1.15); K.cornice(G, R(-8.4, 8.4, -2.35, 0.05), 16.7, white, 0.6, 0.7);
  box(G, 12, 10.4, 1.8, K.facade({ B: 12, H: 10.4, base: c, px: 70 }, p => { for (const x of [0.5, 3.4, 8.6, 11.5]) p.pil(x, 0.6, 8.6, 0.7, 1.09); niche(p, 1.95, 2.2, 1.4, 4); niche(p, 10.05, 2.2, 1.4, 4); p.win(6, 1.4, 3, 6, { arch: 0.5, ped: 'seg', frame: 0.35 }); p.band(0.3, 0.6); p.band(9.2, 1, 1.12); p.dentil(9.8, 0.4); }), 0, 16.7, -1.1); K.cornice(G, R(-6, 6, -2, -0.2), 27.2, white, 0.5, 0.6);
  for (const k of [-1, 1]) { const s = new THREE.Shape(); s.moveTo(0, 0); s.lineTo(2.3, 0); s.quadraticCurveTo(2.5, 1.4, 1.4, 1.6); s.quadraticCurveTo(0.4, 2.4, 0.3, 5.6); s.lineTo(0, 6); s.closePath(); const v = put(G, new THREE.ExtrudeGeometry(s, { depth: 0.6, bevelEnabled: false }), white, k * 6, 16.9, -0.9); v.scale.x = k; put(G, new THREE.TorusGeometry(0.55, 0.18, 6, 14), white, k * 7.5, 17.7, -0.25); K.statue(G, k * 7.7, 16.9, -0.2, 2.8, white, { arm: 0.5 }); K.lathe(G, [[0.5, 0], [0.2, 0.4], [0.6, 1.2], [0.25, 1.6], [0.05, 2.2]], white, k * 5.6, 27.3, -0.8, 8); }
  { const s = new THREE.Shape(); s.moveTo(-4.6, 0); s.lineTo(4.6, 0); s.lineTo(0, 4.4); s.closePath(); put(G, new THREE.ExtrudeGeometry(s, { depth: 0.9, bevelEnabled: false }), st, 0, 27.3, -1.5); for (const k of [-1, 1]) beam(G, [k * 4.9, 27.4, -0.45], [0, 32.1, -0.45], 0.26, white, 6); } K.ball(G, 0, 28.9, -0.5, 0.7, gold, 1.2); K.statue(G, 0, 32.1, -0.9, 2.6, white, { staff: true }); K.cross(G, 0, 34.6, -0.9, 1.6, gold);
  /* portal */
  box(G, 2.8, 5.6, 0.15, wood, 0, 0.5, 0.1); box(G, 0.07, 5.6, 0.08, gold, 0, 0.5, 0.2); K.openWall(G, 0, 0.5, 0.45, 4.4, 6.6, 0.4, [{ x: 0, y: 0.02, w: 2.8, h: 5.8, a: 0.3 }], white); for (const x of [-2.7, 2.7]) K.col(G, x, 0.5, 0.75, 6.6, 0.36, white, 12); box(G, 6.6, 0.7, 1.3, white, 0, 7.1, 0.5);
  { const s = new THREE.Shape(); s.moveTo(-3.4, 0); s.lineTo(3.4, 0); s.lineTo(0, 1.7); s.closePath(); put(G, new THREE.ExtrudeGeometry(s, { depth: 0.6, bevelEnabled: false }), white, 0, 7.8, 0.3); } K.steps(G, 0, 0.9, 6, 3, 0.17, 0.4, dk);
};

/* Jesuit church (University church), 1623-1631, towers and interior remodelled by Andrea Pozzo from 1703 */
BUILD.jesu = G => {
  const K = KIT, c = 0xece3cc, st = K.stone(c), white = K.stone(0xf3eee0), dk = K.stone(0xb8ab90), roof = K.tiled(0x8a4c38), cu = K.seam(0x5f8d7b), cuD = K.stone(0x50786a, 0.2), gold = K.M.gold(), wood = K.stone(0x4a2f22);
  const R = (x0, x1, z0, z1) => turned(K.rect(x0, x1, z0, z1));
  const side = K.facade({ B: 4.4, H: 13.5, base: c }, p => { p.R(0, 0, 4.4, 1.2, 0.84); p.pil(0, 1.2, 12, 0.5); p.pil(4.4, 1.2, 12, 0.5); p.win(2.2, 4.6, 1.5, 4.2, { arch: 0.5 }); p.band(12.3, 0.8, 1.12); }),
    high = K.facade({ B: 6, H: 22.5, base: c }, p => { p.pil(0, 0, 21, 0.7); p.pil(6, 0, 21, 0.7); p.win(3, 15.2, 2.2, 4.6, { arch: 0.5, ped: 'seg' }); p.band(21.2, 0.9, 1.12); p.dentil(21.9, 0.4); });
  /* aisles, nave and the polygonal end */
  for (const q of [R(-13.5, -8.2, -55, -6.6), R(8.2, 13.6, -41.8, -6.6)]) { K.walls(G, q, 0, 13.5, side); K.cornice(G, q, 13.6, white, 0.4, 0.5); K.hip(G, q, 13.6, 2.4, 2, roof); }
  const nave = turned(pts([[-8.3, -6.6], [8.4, -6.6], [8.7, -41.8], [8.8, -51], [6.3, -54.8], [3.3, -55.5], [-2, -55.6], [-5.5, -55.1], [-7.9, -50.8]]));
  K.walls(G, nave, 0, 22.5, high); K.cornice(G, nave, 22.6, white, 0.6, 0.7); K.gable(G, -8.6, 8.9, -55.4, -6.6, 22.6, 11.9, roof, st, { hip: 6 }); K.cross(G, 0.2, 34.5, -49.4, 1.8, gold);
  /* the tall front between and across the two towers */
  const niche = (p, x, y, w, h) => p.win(x, y, w, h, { arch: 0.5, plain: 1, ped: 'seg', glass: '#857a64', wood: '#958a72', frame: 0.25 });
  const face = K.facade({ B: 27.2, H: 31, base: c, px: 56 }, p => { const m = 13.6; p.R(0, 0, 27.2, 1.5, 0.84);
    for (const d of [4.6, 6.6, 8.4, 13.1]) for (const k of [-1, 1]) { p.pil(m + k * d, 1.5, 10.8, 0.75, 1.09); p.pil(m + k * d, 13, 22, 0.75, 1.09); }
    for (const k of [-1, 1]) { p.win(m + k * 10.75, 1.6, 2, 4, { arch: 0.4, ped: 'tri', wood: '#4a3424', glass: '#2c201a' }); niche(p, m + k * 10.75, 8, 1.5, 2.6); p.win(m + k * 10.75, 14.4, 1.7, 4.6, { arch: 0.5, ped: 'seg' }); niche(p, m + k * 3, 6.6, 1.3, 3.2); niche(p, m + k * 3, 15, 1.4, 4.4); }
    p.win(m, 13.8, 2.8, 7.2, { arch: 0.5, ped: 'tri', frame: 0.35 });
    p.band(11.6, 1.1, 1.12); p.dentil(11, 0.45); p.band(22.9, 1.2, 1.13); p.dentil(22.2, 0.45); p.band(30.2, 1.2, 1.14);
    for (const k of [-1, 1]) { p.pil(m + k * 4.6, 23.6, 29.4, 0.65, 1.09); p.pil(m + k * 13.1, 23.6, 29.4, 0.65, 1.09); p.pil(m + k * 8.2, 23.6, 29.4, 0.65, 1.09); p.win(m + k * 10.75, 24.6, 1.6, 3.6, { arch: 0.5 }); } niche(p, m, 24.2, 2, 4.4); for (const k of [-1, 1]) niche(p, m + k * 2.8, 24.4, 1, 2.6); });
  box(G, 27.2, 31, 1.6, face, 0, 0, -0.8); for (const y of [11.7, 23, 31.1]) K.cornice(G, R(-13.6, 13.6, -1.6, 0.05), y, white, 0.55, 0.65);
  /* gable over the middle */
  { const s = new THREE.Shape(); s.moveTo(-6, 0); s.lineTo(6, 0); s.lineTo(6, 0.6); s.quadraticCurveTo(3.4, 1.4, 2.8, 3); s.lineTo(0, 5); s.lineTo(-2.8, 3); s.quadraticCurveTo(-3.4, 1.4, -6, 0.6); s.closePath(); put(G, new THREE.ExtrudeGeometry(s, { depth: 0.8, bevelEnabled: false }), st, 0, 31.1, -1.2); for (const k of [-1, 1]) { beam(G, [k * 3.1, 34, -0.35], [0, 36.2, -0.35], 0.24, white, 6); K.statue(G, k * 5.6, 31.7, -0.8, 2.6, white, { arm: 0.5 }); } }
  K.ball(G, 0, 33.2, -0.25, 0.85, gold, 1.15); K.cross(G, 0, 36.2, -0.8, 2.4, gold);
  /* towers: upper stage with clock, bell openings, curved helmet and lantern */
  const up = K.facade({ B: 6.9, H: 10, base: c, night: 0.4 }, p => { for (const x of [0.5, 1.5, 5.4, 6.4]) p.pil(x, 0, 8.8, 0.6, 1.09); p.win(3.45, 1.2, 2.2, 5.6, { arch: 0.5, plain: 1, glass: '#1d1b19' }); p.band(9.2, 1, 1.14); p.dentil(8.6, 0.35); });
  for (const k of [-1, 1]) { const x = k * 10.05, z = -3.3, q = R(x - 3.45, x + 3.45, z - 3.3, z + 3.3); K.walls(G, q, 0, 31, high, { skip: (i, r) => r[i * 2 + 1] > -0.5 && r[((i + 1) % 4) * 2 + 1] > -0.5 }); K.cap(G, [q], 31, dk); K.walls(G, q, 31, 41, up); K.cornice(G, q, 41.1, white, 0.7, 0.8);
    for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2, f = new THREE.Group(); f.position.set(x + Math.sin(a) * 3.5, 39.2, z + Math.cos(a) * 3.35); f.rotation.y = a; G.add(f); put(f, new THREE.CylinderGeometry(0.95, 0.95, 0.16, 18), K.stone(0x26292c, 0.7), 0, 0, 0).rotation.x = Math.PI / 2; put(f, new THREE.TorusGeometry(1, 0.11, 6, 18), gold, 0, 0, 0.1); beam(f, [0, 0, 0.14], [0, 0.72, 0.14], 0.045, gold); beam(f, [0, 0, 0.14], [0.5, -0.12, 0.14], 0.055, gold); }
    K.lathe(G, [[3.7, 0], [2.9, 0.7], [2.2, 1.4], [3, 2.9], [2.8, 4.2], [1.5, 5.4], [1, 6]], cu, x, 41.2, z, 16); const o = turned(K.reg(8, 1.2, x, z, Math.PI / 8)); K.prism(G, o, 47.2, 49.6, K.facade({ B: 0.9, H: 2.4, base: c }, p => p.win(0.45, 0.4, 0.45, 1.5, { arch: 0.5, plain: 1, frame: 0.08 })), cuD);
    K.lathe(G, [[1.4, 0], [1.1, 0.4], [1.5, 1.3], [1.1, 2.1], [0.35, 2.9], [0.55, 3.4], [0.1, 4.4]], cu, x, 49.6, z, 14); K.ball(G, x, 54.3, z, 0.35, gold); K.cross(G, x, 54.5, z, 1.7, gold);
    for (const [a, b] of [[-3, -2.9], [3, -2.9], [-3, 2.9], [3, 2.9]]) K.lathe(G, [[0.45, 0], [0.18, 0.4], [0.55, 1.1], [0.22, 1.5], [0.05, 2]], white, x + a, 41.2, z + b, 8); }
  /* portals */
  for (const [x, w, h] of [[0, 3.2, 6.4], [-5.6, 1.9, 4.4], [5.6, 1.9, 4.4]]) { box(G, w, h - w * 0.2, 0.15, wood, x, 0.45, 0.1); box(G, 0.06, h - w * 0.2, 0.08, gold, x, 0.45, 0.2); K.openWall(G, x, 0.45, 0.45, w + 1.4, h + 0.9, 0.4, [{ x: 0, y: 0.02, w, h, a: 0.3 }], white); K.cornice(G, R(x - w / 2 - 0.9, x + w / 2 + 0.9, 0, 0.6), h + 1.6, white, 0.25, 0.3);
    const s = new THREE.Shape(); s.moveTo(-w / 2 - 0.9, 0); s.lineTo(w / 2 + 0.9, 0); s.lineTo(0, w * 0.45); s.closePath(); put(G, new THREE.ExtrudeGeometry(s, { depth: 0.4, bevelEnabled: false }), white, x, h + 1.65, 0.1); }
  K.statue(G, 0, 9.4, 0.3, 2.2, white, { arm: 0.6 }); K.steps(G, 0, 0.6, 15, 3, 0.15, 0.4, dk);
};

/* Russian Orthodox cathedral of St Nicholas (Jaurèsgasse), 1893-1899, in the manner of 17th century Muscovite churches: gilded onion domes over arched gables */
BUILD.nikolai = G => {
  const K = KIT, c = 0xe6c98e, st = K.stone(c), white = K.stone(0xf2ede0), brick = K.stone(0x9c4a36), green = K.seam(0x4f7f68), gold = mat(0xe8b73c, { rough: 0.22, metal: 0.75, night: 0.55, glow: 0xc88a20 }), wood = K.stone(0x4a2f22), dark = K.stone(0x6a5a48);
  const R = (x0, x1, z0, z1) => turned(K.rect(x0, x1, z0, z1));
  /* a window under a pointed arch with white surround and red sill */
  const kwin = (p, x, y, w, h) => { const g = p.g; g.beginPath(); g.moveTo(x - w * 0.85, y + h - w * 0.2); g.quadraticCurveTo(x - w * 0.8, y + h + w * 0.55, x, y + h + w * 0.95); g.quadraticCurveTo(x + w * 0.8, y + h + w * 0.55, x + w * 0.85, y + h - w * 0.2); g.closePath(); g.fillStyle = p.c(1.14); g.fill(); g.strokeStyle = '#9c4a36'; g.lineWidth = 0.12; g.stroke(); p.win(x, y, w, h, { arch: 0.5, frame: 0.25 }); for (const k of [-1, 1]) p.R(x + k * (w / 2 + 0.42) - 0.11, y, 0.22, h - 0.2, 1.16); p.R(x - w, y - 0.45, 2 * w, 0.22, '#9c4a36'); };
  const low = K.facade({ B: 4, H: 10, base: c }, p => { p.R(0, 0, 4, 1.4, '#b9a98c'); p.R(0, 1.4, 4, 0.25, '#9c4a36'); kwin(p, 2, 3, 1.2, 3.2); p.R(0, 8.6, 4, 0.3, '#9c4a36'); p.dentil(9.1, 0.4); p.band(9.5, 0.6, 1.14); p.pil(0, 1.6, 8.5, 0.5, 1.12); p.pil(4, 1.6, 8.5, 0.5, 1.12); }),
    high = K.facade({ B: 5.1, H: 20, base: c }, p => { kwin(p, 2.55, 11.4, 1.5, 4.2); p.R(0, 17.3, 5.1, 0.3, '#9c4a36'); p.dentil(18.1, 0.4); p.band(19.4, 0.8, 1.14); p.pil(0, 0, 17, 0.6, 1.14); p.pil(5.1, 0, 17, 0.6, 1.14); p.pil(0.75, 10, 17, 0.3, 1.14); p.pil(4.35, 10, 17, 0.3, 1.14); });
  /* the lower storey and the porch roof */
  const O = turned(pts([[-12.1, -11.8], [-7.7, -12], [-6.5, -14], [-3, -16.7], [1.1, -17.2], [4.9, -15.5], [7.3, -13.1], [7.7, -11.8], [11.9, -11.8], [11.9, 11.6], [8.6, 11.9], [8.6, 15], [-8.4, 15], [-8.5, 11.6], [-12, 11.6]]));
  K.walls(G, O, 0, 10, low); K.cornice(G, O, 10.1, white, 0.45, 0.5); K.hip(G, O, 10.1, 3, 1.6, green);
  /* a row of kokoshniks: rounded gables with a point */
  const kok = (x, y, z, ry, w) => { const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = ry; G.add(g); const sh = r => { const s = new THREE.Shape(); s.moveTo(-r, 0); s.bezierCurveTo(-r * 1.08, r * 0.75, -r * 0.45, r, 0, r * 1.38); s.bezierCurveTo(r * 0.45, r, r * 1.08, r * 0.75, r, 0); s.closePath(); return s; }, e = (r, d, m, zz, dy) => put(g, new THREE.ExtrudeGeometry(sh(r), { depth: d, bevelEnabled: false }), m, 0, dy, zz); e(w / 2, 0.35, white, -0.35, 0); e(w / 2 * 0.82, 0.1, brick, 0, 0.02); e(w / 2 * 0.64, 0.1, st, 0.08, 0.04); };
  const gables = (x0, x1, z0, z1, y, w) => { for (const [ax, az, bx, bz, ry] of [[x0, z1, x1, z1, 0], [x1, z1, x1, z0, Math.PI / 2], [x1, z0, x0, z0, Math.PI], [x0, z0, x0, z1, -Math.PI / 2]]) { const L = Math.hypot(bx - ax, bz - az), n = Math.max(1, Math.round(L / w)); for (let i = 0; i < n; i++) kok(ax + (bx - ax) * (i + 0.5) / n, y, az + (bz - az) * (i + 0.5) / n, ry, L / n * 0.96); } };
  /* the church itself: cube, west arm, apse */
  const cube = R(-7.65, 7.65, -7.8, 7.8); K.walls(G, cube, 0, 20, high); K.cornice(G, cube, 20.1, white, 0.6, 0.7); K.hip(G, cube, 20.1, 4.4, 3.2, green); gables(-7.65, 7.65, -7.8, 7.8, 20.1, 5);
  const arm = R(-4.5, 4.5, 7.8, 15.1); K.walls(G, arm, 0, 20, high); K.cornice(G, arm, 20.1, white, 0.5, 0.6); K.gable(G, -4.7, 4.7, 7.8, 14.8, 20.1, 3.4, green, st); kok(0, 20.1, 15.1, 0, 9);
  const ap = turned(pts([[-4.8, -7.8], [-4.6, -9.2], [-3.6, -10.8], [-2.7, -11.9], [-1.1, -12.7], [0.3, -12.7], [2.2, -12.6], [3.1, -11.6], [4.1, -10.2], [4.6, -8.9], [4.6, -7.8]])); K.walls(G, ap, 0, 18, high); K.cornice(G, ap, 18.1, white, 0.4, 0.5); K.hip(G, ap, 18.1, 3, 3, green);
  /* drums, onion domes and the crosses with their slanting foot bar */
  const cross = (x, y, z, h) => { box(G, h * 0.055, h, h * 0.055, gold, x, y, z); box(G, h * 0.5, h * 0.055, h * 0.055, gold, x, y + h * 0.66, z); box(G, h * 0.24, h * 0.05, h * 0.05, gold, x, y + h * 0.84, z); beam(G, [x - h * 0.17, y + h * 0.36, z], [x + h * 0.17, y + h * 0.26, z], h * 0.028, gold, 5); };
  const onion = (x, y, z, r) => { const pr = [[0.72, 0], [1, 0.34], [1.16, 0.8], [1.1, 1.25], [0.82, 1.7], [0.45, 2.05], [0.18, 2.4], [0.06, 2.75]].map(([a, b]) => [a * r, b * r]); K.lathe(G, pr, gold, x, y, z, 24); for (let i = 0; i < 12; i++) { const a = i / 12 * K.TAU; for (let j = 0; j + 1 < pr.length; j++) beam(G, [x + Math.cos(a) * pr[j][0], y + pr[j][1], z + Math.sin(a) * pr[j][0]], [x + Math.cos(a) * pr[j + 1][0], y + pr[j + 1][1], z + Math.sin(a) * pr[j + 1][0]], 0.05 * r, gold, 4); } K.ball(G, x, y + r * 2.82, z, r * 0.16, gold); cross(x, y + r * 2.9, z, r * 1.7); };
  const drum = (x, z, r, y0, y1) => { const q = turned(K.reg(16, r, x, z)); K.walls(G, q, y0, y1, K.facade({ B: r * K.TAU / 8, H: y1 - y0, base: c, night: 0.45 }, p => { const m = p.B / 2; p.win(m, (y1 - y0) * 0.24, p.B * 0.3, (y1 - y0) * 0.5, { arch: 0.5, plain: 1, frame: 0.14 }); p.pil(0.12, 0, (y1 - y0) * 0.88, 0.22, 1.14); p.pil(p.B - 0.12, 0, (y1 - y0) * 0.88, 0.22, 1.14); p.R(0, (y1 - y0) * 0.88, p.B, 0.2, '#9c4a36'); p.dentil(y1 - y0 - 0.35, 0.3); })); K.cornice(G, q, y1 + 0.1, white, 0.35, 0.4); for (let i = 0; i < 8; i++) { const a = (i + 0.5) / 8 * K.TAU; kok(x + Math.cos(a) * (r + 0.2), y0, z + Math.sin(a) * (r + 0.2), Math.PI / 2 - a, r * 0.78); } };
  for (const [x, z] of [[5.35, 5.3], [-5.3, 5.35], [-5.5, -5.5], [5.4, -5.65]]) { drum(x, z, 1.5, 21, 26); K.cap(G, [turned(K.reg(16, 1.55, x, z))], 26, green); onion(x, 26, z, 1.55); }
  /* the central drum with its tall tent roof */
  drum(0, 0, 3.5, 22.5, 30.5); K.spire(G, 0, 30.6, 0, 3.8, 8.6, green, 8); for (let i = 0; i < 8; i++) { const a = i / 8 * K.TAU + Math.PI / 8; beam(G, [Math.sin(a) * 3.8, 30.6, Math.cos(a) * 3.8], [0, 39.2, 0], 0.1, gold, 5); kok(Math.sin(a) * 3.6, 30.6, Math.cos(a) * 3.6, a, 1.7); } cyl(G, 0.6, 0.6, 1.2, white, 0, 38.6, 0, 12); onion(0, 39.8, 0, 1.25);
  /* the little bell dome over the entrance */
  drum(-0.15, 12.9, 1.6, 21.5, 26); K.cap(G, [turned(K.reg(16, 1.65, -0.15, 12.9))], 26, green); onion(-0.15, 26, 12.9, 1.6);
  /* entrance: flight of steps and a porch under a tent roof */
  K.steps(G, 0, 19.2, 9, 8, 0.19, 0.42, white); box(G, 8, 1.6, 4, dark, 0, 0, 17);
  for (const x of [-3, 3]) for (const z of [15.4, 18.6]) { cyl(G, 0.45, 0.55, 0.5, white, x, 1.6, z, 10); K.lathe(G, [[0.34, 0], [0.52, 0.8], [0.52, 1.2], [0.3, 1.9], [0.36, 2.6], [0.5, 2.9]], white, x, 2.1, z, 12); }
  for (const [w, z, ry] of [[6.6, 18.95, 0]]) { K.openWall(G, 0, 5, z, w, 2.6, 0.45, [{ x: 0, y: 0.01, w: 4.6, h: 1.9, a: 0.4 }], st, ry); }
  box(G, 6.8, 0.35, 4.2, white, 0, 7.55, 17); K.spire(G, 0, 7.9, 17, 4.6, 4.6, green, 4, { rot: Math.PI / 4 }); K.ball(G, 0, 12.6, 17, 0.22, gold); cross(0, 12.7, 17, 1.4); for (const x of [-2.2, 0, 2.2]) kok(x, 7.9, 19.1, 0, 2.1);
  box(G, 2.6, 4.2, 0.15, wood, 0, 1.6, 15.2); box(G, 0.07, 4.2, 0.08, gold, 0, 1.6, 15.3); kok(0, 5.9, 15.4, 0, 3.6);
};
}

/* ---------------- FPÖ flags; on a greeting link (?slogan=) they carry the greeting instead, golden on red ---------------- */
const greetTex = lines => labelTex(1024, 672, (g, W, H) => { g.fillStyle = '#c4101f'; g.fillRect(0, 0, W, H); g.strokeStyle = '#ffd24a'; g.lineWidth = 14; g.strokeRect(24, 24, W - 48, H - 48);
  g.textAlign = 'center'; g.textBaseline = 'middle';
  let size = 190, rows;                                                             // the largest type at which the whole text fits, long lines broken between words
  for (; size > 30; size -= 4) { g.font = 'italic 700 ' + size + 'px Georgia, "Times New Roman", serif'; rows = [];
    for (const line of lines) { let row = ''; for (const word of line.split(/\s+/)) { const next = row ? row + ' ' + word : word; if (row && g.measureText(next).width > W - 110) { rows.push(row); row = word; } else row = next; } rows.push(row); }
    if (rows.length * size * 1.15 <= H - 90 && rows.every(r => g.measureText(r).width <= W - 110)) break; }
  const gold = g.createLinearGradient(0, 0, 0, H); gold.addColorStop(0, '#ffe680'); gold.addColorStop(0.5, '#ffcc33'); gold.addColorStop(1, '#ffdf6b'); g.fillStyle = gold;
  rows.forEach((r, i) => g.fillText(r, W / 2, H / 2 + (i - (rows.length - 1) / 2) * size * 1.15, W - 110)); });
const fpoeTex = () => { const lines = (new URLSearchParams(location.search).get('slogan') || '').split('//').map(l => l.trim().slice(0, 60)).filter(Boolean).slice(0, 6); return lines.length ? greetTex(lines) : fpoeLogo(); };
const fpoeLogo = () => labelTex(1024, 672, (g, W, H) => { g.fillStyle = '#0056a2'; g.fillRect(0, 0, W, H); g.fillStyle = '#ffffff'; g.font = '700 310px Arial, Helvetica, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('FPÖ', W / 2, H * 0.45);
  ['#d52b1e', '#ffffff', '#d52b1e'].forEach((c, i) => { g.fillStyle = c; g.fillRect(W * 0.14, H * 0.74 + i * 30, W * 0.72, 30); }); });
/* on the roofs of the Rathaus (beside the main tower), the Parliament and the nave of St. Stephen's: [mast x, foot y, z, turn] in the frame of the sight */
for (const [key, x, y, z, ry] of [['parl', -12, 23, 20, 0], ['steph', 0, 59, 28, Math.PI / 2]]) { const build = BUILD[key];
  BUILD[key] = (G, S, L) => { build(G, S, L); KIT.waveFlag(G, x, y, z, 30, 24, 15.6, fpoeTex(), { ry, phase: x * 0.1, both: true }); }; }

/* on the Rathaus instead: one flag that turns all the time from the Ukrainian into the Russian one and back. Three bands whose heights and colours change: the white
 * one grows out of nothing at the top, blue stays blue (a shade darker), yellow turns red */
{ const build = BUILD.rath;
  BUILD.rath = (G, S, L) => { build(G, S, L);
    const c = document.createElement('canvas'); c.width = 256; c.height = 168; const g = c.getContext('2d'), tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
    const col = h => new THREE.Color(h), BANDS = [['#ffffff', '#ffffff', 0, 1 / 3], ['#0057b7', '#0039a6', 0.5, 1 / 3], ['#ffd700', '#d52b1e', 0.5, 1 / 3]].map(([a, b, p, q]) => [col(a), col(b), p, q]), mix = new THREE.Color();
    let last = -1;
    const paint = t => { const k = 0.5 - 0.5 * Math.cos(t * Math.PI / 5), step = Math.round(k * 120); if (step === last) return; last = step;      // there and back in ten seconds
      let y = 0; for (const [a, b, p, q] of BANDS) { const h = (p + (q - p) * k) * c.height; g.fillStyle = '#' + mix.copy(a).lerp(b, k).getHexString(); g.fillRect(0, y, c.width, h + 1); y += h; } tex.needsUpdate = true; };
    paint(0); KIT.waveFlag(G, -31, 41, 50, 30, 24, 15.6, tex, { phase: -3.1 }); SITE_ANIM.push(paint); }; }

/* ---------------- Bundeskanzleramt, Ballhausplatz (Hildebrandt 1719), after photographs; a large FPÖ flag on it and one over the Präsidentschaftskanzlei in the Leopoldinischer Trakt ---------------- */
BUILD.kanzl = (G, S) => {
  const K = KIT, b = DATA.b[3666], T = wzFrame(S), white = K.stone(0xf0efe9), cream = K.stone(0xefdfb4), roofM = K.seam(0x5a5754), gold = K.M.gold(), dark = K.stone(0x26211e, 0.1), wood = K.stone(0x5c2a20, 0.2), iron = K.stone(0x23262a, 0.25);
  const rings = b[0].map(r => { const o = []; for (let i = 0; i < r.length; i += 2) o.push(...T(r[i] / 10, r[i + 1] / 10)); return o; });
  let y0 = 1e9; for (let i = 0; i < b[0][0].length; i += 2) y0 = Math.min(y0, wzGround(b[0][0][i] / 10, b[0][0][i + 1] / 10)); y0 -= S.y;
  const H = 19.5, top = y0 + H;
  /* outer ring in the order K.walls expects, courtyards the other way round */
  const turn = (r, sign) => { const n = r.length / 2; let a = 0; for (let i = 0; i < n; i++) { const e = (i + 1) % n; a += r[i * 2] * r[e * 2 + 1] - r[e * 2] * r[i * 2 + 1]; } if (a * sign > 0) return r; const o = []; for (let i = n - 1; i >= 0; i--) o.push(r[i * 2], r[i * 2 + 1]); return o; };
  const [out, ...courts] = rings, O = turn(out, -1), C = courts.map(r => turn(r, 1));
  const side = K.facade({ B: 3.4, H, base: 0xefdfb4, night: 0.4 }, p => { p.R(0, 0, 3.4, 8.4, '#eeede6'); for (let y = 0.6; y < 8.2; y += 0.75) p.R(0, y, 3.4, 0.07, 0.86);
    p.win(1.7, 0.9, 1.3, 1.6, { plain: 1, frame: 0.12 }); p.win(1.7, 4.0, 1.4, 2.8, { key: 1 }); p.band(8.4, 0.5, 1.1); p.win(1.7, 9.9, 1.4, 3.6, { lintel: 1 }); p.band(14.9, 0.2, 1.06); p.win(1.7, 15.9, 1.3, 2.1, { frame: 0.2 }); p.band(H - 0.7, 0.7, 1.12); });
  for (const r of [O, ...C]) { K.walls(G, r, y0 - 0.3, top, side, { v: -0.3 }); }
  K.cornice(G, O, top + 0.1, white, 0.8, 0.6);
  /* mansard over the street sides, flat behind */
  K.hip(G, K.offset(O, -0.2), top + 0.1, 2.6, 4.3, roofM, null);
  K.cap(G, [K.offset(O, -2.8), ...C], top + 4.4, K.stone(0x6a6c6e));
  K.along(O, 5.2, (x, z) => { const n = O.length / 2; let cx = 0, cz = 0; for (let i = 0; i < n; i++) { cx += O[i * 2] / n; cz += O[i * 2 + 1] / n; } const l = Math.hypot(cx - x, cz - z) || 1, px = x + (cx - x) / l * 1.3, pz = z + (cz - z) / l * 1.3; box(G, 0.9, 1.1, 0.9, white, px, top + 1.3, pz); box(G, 1.15, 0.2, 1.15, roofM, px, top + 2.4, pz); });
  /* the front on Ballhausplatz, painted as a whole */
  const w = 31.4, front = labelTex(2048, Math.round(2048 * H / w), (g, W, Hp) => { const px = W / w; g.setTransform(px, 0, 0, -px, W / 2, Hp);
    const R = (x, y, a, h, c) => { g.fillStyle = c; g.fillRect(x, y, a, h); };
    const glass = (x, y, a, h, arch) => { const shape = (d) => { g.beginPath(); g.moveTo(x - a / 2 - d, y - d); g.lineTo(x + a / 2 + d, y - d); g.lineTo(x + a / 2 + d, y + h - (arch ? a / 2 : 0)); if (arch) g.arc(x, y + h - a / 2, a / 2 + d, 0, Math.PI); else { g.lineTo(x + a / 2 + d, y + h + d); g.lineTo(x - a / 2 - d, y + h + d); } g.closePath(); };
      g.fillStyle = '#b9b7ae'; shape(0.28); g.fill(); g.fillStyle = '#fbfaf5'; shape(0.2); g.fill(); g.fillStyle = '#3d5260'; shape(0); g.fill(); R(x - 0.04, y, 0.08, h, '#f4f3ee'); for (let q = 0.75; q < h - 0.3; q += 0.75) R(x - a / 2, y + q, a, 0.06, '#f4f3ee'); };
    R(-w / 2, 0, w, H, '#efdfb4'); R(-w / 2, 0, w, 8.4, '#eeede6'); for (let y = 0.6; y < 8.2; y += 0.72) R(-w / 2, y, w, 0.06, '#c9c8c0');
    R(-w / 2, 8.4, w, 0.55, '#fbfaf5'); R(-w / 2, 8.35, w, 0.09, '#bdbbb2'); R(-w / 2, H - 0.75, w, 0.75, '#fbfaf5');
    for (let i = 0; i < 17; i++) for (const x of [-w / 2 + 0.05, w / 2 - (i % 2 ? 0.75 : 1.05) - 0.05]) R(x, 0.2 + i * 1.1, i % 2 ? 0.75 : 1.05, 0.95, '#fbfaf5');       // quoins at the corners
    for (let i = -4; i <= 4; i++) { const x = i * 3.25, mid = Math.abs(i) <= 1;
      if (i) { glass(x, 1.0, 1.35, 1.6); glass(x, 4.1, 1.45, 2.8); g.strokeStyle = '#1d2024'; g.lineWidth = 0.07; for (let q = -0.72; q <= 0.73; q += 0.29) { g.beginPath(); g.moveTo(x + q, 4.0); g.lineTo(x + q, 6.95); g.stroke(); } for (let q = 4.0; q < 7; q += 0.55) { g.beginPath(); g.moveTo(x - 0.8, q); g.lineTo(x + 0.8, q); g.stroke(); }
        R(x - 0.25, 7.2, 0.5, 0.45, '#fbfaf5'); }
      glass(x, 9.9, mid ? 1.75 : 1.45, mid ? 4.9 : 3.6, mid); R(x - 1.0, 9.15, 2.0, 0.55, '#f6f5ef');
      if (mid) { g.fillStyle = '#fbfaf5'; g.beginPath(); g.moveTo(x - 1.3, 14.9); g.quadraticCurveTo(x, 16.1, x + 1.3, 14.9); g.lineTo(x + 1.1, 15.2); g.quadraticCurveTo(x, 15.9, x - 1.1, 15.2); g.closePath(); g.fill(); g.fillStyle = '#c9a44c'; g.beginPath(); g.arc(x, 15.15, 0.22, 0, 7); g.fill(); }
      else { R(x - 1.05, 13.85, 2.1, 0.32, '#fbfaf5'); R(x - 0.9, 14.17, 1.8, 0.14, '#9a988f'); }
      glass(x, 16.2, 1.3, 1.9); } });
  const face = new THREE.Mesh(new THREE.PlaneGeometry(w, H), mat(0xffffff, { map: front, night: 0.4 })); face.position.set(0, y0 + H / 2, 0.75); face.receiveShadow = true; G.add(face);
  for (const s of [-1, 1]) box(G, 0.12, H, 0.8, white, s * w / 2, y0, 0.4);
  box(G, w + 0.8, 0.5, 1.5, white, 0, top - 0.2, 0.55); box(G, w, 0.35, 0.45, white, 0, y0 + 8.4, 0.95);
  /* four pilasters with gilded capitals in the middle */
  for (const x of [-4.9, -1.62, 1.62, 4.9]) { box(G, 0.75, 9.2, 0.25, white, x, y0 + 9, 0.88); box(G, 1.0, 0.5, 0.36, gold, x, y0 + 18.2, 0.9); box(G, 1.0, 0.45, 0.36, white, x, y0 + 8.95, 0.9); }
  /* portal: fluted pillars, arched wooden door, inscription, curved balcony */
  const door = (a, hs, d) => { const s = new THREE.Shape(); s.moveTo(-a, 0); s.lineTo(a, 0); s.lineTo(a, hs); s.absarc(0, hs, a, 0, Math.PI, false); s.lineTo(-a, 0); return new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: false, curveSegments: 20 }); };
  put(G, door(2.05, 4.2, 0.35), white, 0, y0, 0.55); put(G, door(1.65, 4.1, 0.12), dark, 0, y0, 0.85); put(G, door(1.55, 3.5, 0.1), wood, 0, y0, 0.93);
  box(G, 0.09, 4.4, 0.05, dark, 0, y0, 1.06); for (const s of [-0.8, 0.8]) for (const y of [0.4, 1.9, 3.4]) { const q = box(G, 0.75, 0.75, 0.05, dark, s, y0 + y, 1.02); q.rotation.z = Math.PI / 4; }
  for (const s of [-1, 1]) { box(G, 0.9, 6.5, 0.6, white, s * 2.6, y0, 1.0); for (const d of [-0.22, 0, 0.22]) box(G, 0.07, 5.2, 0.05, K.stone(0xc9c8c0), s * 2.6 + d, y0 + 0.6, 1.33); box(G, 1.1, 0.4, 0.75, white, s * 2.6, y0 + 6.5, 1.05); box(G, 0.3, 0.6, 0.3, iron, s * 2.6, y0 + 3.4, 1.5); }
  box(G, 4.3, 1.1, 0.2, white, 0, y0 + 6.3, 0.95); K.text(G, ['RESTAVRATVM', 'MDCCLXVII'], 3.2, 0.8, 0, y0 + 6.85, 1.07, '#6b5a34');
  box(G, 7.0, 0.45, 1.7, white, 0, y0 + 7.5, 1.45); for (let x = -3.3; x <= 3.31; x += 0.42) { const z = 2.15 - (x / 3.4) ** 2 * 0.45; cyl(G, 0.09, 0.14, 0.85, white, x, y0 + 7.95, z, 8); box(G, 0.46, 0.14, 0.26, white, x, y0 + 8.8, z); }
  /* attic piece with the oval window over the middle */
  box(G, 13.5, 1.9, 0.5, white, 0, top + 0.2, 0.1); for (const s of [-4.6, 4.6]) box(G, 3.2, 0.9, 0.08, K.stone(0xd8d6cc), s, top + 0.7, 0.39);
  { const ring = put(G, new THREE.TorusGeometry(0.95, 0.28, 8, 28), white, 0, top + 2.0, 0.42); ring.scale.y = 0.82; const eye = put(G, new THREE.CircleGeometry(0.85, 24), dark, 0, top + 2.0, 0.45); eye.scale.y = 0.82; box(G, 1.1, 0.4, 0.3, white, 0, top + 2.95, 0.4); }
  /* the flags: mast behind the front; the second one over the Präsidentschaftskanzlei */
  const tex = fpoeTex();
  K.waveFlag(G, -12, top + 3.5, -4, 30, 24, 15.6, tex, { phase: 1.3, both: true });
  { const [x, z] = T(-214, 1468); K.waveFlag(G, x - 8, wzGround(-214, 1468) - S.y + 27, z, 30, 24, 15.6, tex, { phase: 3.1, both: true }); }
};
