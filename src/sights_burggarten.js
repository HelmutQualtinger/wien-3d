/* ---------------- Burggarten: Palmenhaus and Mozart monument (metres; x right, y up, z towards the front) ---------------- */

/* Palmenhaus (Friedrich Ohmann, 1902-1906): 128 m of iron and glass on a raised terrace along the old bastion; a tall central hall with a great arch between two stone pylons
 * (figures after Myslbek), two barrel-vaulted wings and an end pavilion on each side. The glass is see-through, with palms inside. */
BUILD.palmen = (G, S, L) => {
  const K = KIT, TAU = Math.PI * 2, C = -20, stone = K.stone(0xe8ddc4, 0.3), shade = K.stone(0xcdbf9f, 0.25), iron = mat(0x9db4a6, { rough: 0.5, metal: 0.4, night: 0.25 }), gold = K.M.gold(),
    leaf = K.stone(0x3f7d36, 0.55), leaf2 = K.stone(0x5d9440, 0.55), trunk = K.stone(0x7a5c3c, 0.35), bronze = K.stone(0xd9cfb6, 0.4), red = K.stone(0xb8372c, 0.3), floorM = K.stone(0xb59a7a, 0.6);
  const glass = mat(0xbfe4e0, { rough: 0.06, metal: 0.35, night: 0.32, glow: 0xffc978, side: THREE.DoubleSide }); glass.transparent = true; glass.opacity = 0.3; glass.depthWrite = false;
  const rod = (a, b, r = 0.07, m = iron) => beam(G, a, b, r, m, 5);
  const poly = (pts, r, m) => { for (let i = 1; i < pts.length; i++) rod(pts[i - 1], pts[i], r, m); };
  const pane = (pts) => { const pos = [], uv = []; for (let i = 1; i + 1 < pts.length; i++) for (const p of [pts[0], pts[i], pts[i + 1]]) { pos.push(...p); uv.push(0, 0); } const o = K.mesh(G, pos, uv, glass); o.castShadow = false; return o; };
  const sheet = (a, b) => { for (let i = 1; i < a.length; i++) pane([a[i - 1], b[i - 1], b[i], a[i]]); };       // glass between two curves

  /* ---- terrace with retaining wall, balustrade and the flight of steps to the garden ---- */
  const gy = (x, z) => K.ground(L, S, x, z), X0 = -85, X1 = 45, ZT = 9.5;
  const wall = K.facade({ B: 4, H: 6, base: 0xd8ccaf, px: 48 }, p => { p.rustic(0, 6, 0.6); });
  K.walls(G, K.rect(X0, X1, -13.4, ZT), -6, -0.05, wall); slab(G, X0 - 0.3, X1 + 0.3, -13.5, ZT + 0.3, -0.3, 0, stone, floorM);
  const balus = K.balM(0xe8ddc4);
  for (const r of [K.rect(X0, C - 8, ZT - 0.3, ZT), K.rect(C + 8, X1, ZT - 0.3, ZT), K.rect(X0, X0 + 0.3, 0, ZT), K.rect(X1 - 0.3, X1, 0, ZT)]) K.walls(G, r, 0, 1.1, balus);
  for (let x = X0; x <= X1; x += 10.8) if (Math.abs(x - C) > 8.5) { box(G, 0.7, 1.35, 0.7, stone, x, 0, ZT - 0.15); K.lathe(G, [[0.12, 0], [0.3, 0.2], [0.38, 0.5], [0.2, 0.62], [0.3, 0.72], [0.02, 0.8]], stone, x, 1.35, ZT - 0.15, 12); }
  { const h = Math.max(1, -gy(C, ZT + 6)), n = Math.ceil(h / 0.16); K.steps(G, C, ZT, 15, n, h / n, 0.34, stone, -h); for (const s of [-1, 1]) { slab(G, C + s * 7.5 - 0.5, C + s * 7.5 + 0.5, ZT, ZT + n * 0.34, -h - 0.5, -h * 0.55, stone); } }

  /* ---- the long back wall against the bastion and the stone plinth ---- */
  const back = K.facade({ B: 5, H: 10, base: 0xd9cdb1, px: 44 }, p => { p.rustic(0, 2.4, 0.6); p.pil(0.3, 2.4, 8.8, 0.6); p.win(2.6, 3.4, 2.4, 4.2, { arch: 0.5, frame: 0.3 }); p.band(9, 0.6, 1.1); p.dentil(9.4); });
  K.walls(G, K.rect(-81.5, 41.5, -13.2, -12.4), 0, 10, back); box(G, 123.4, 0.35, 1.2, stone, C, 10, -12.8);

  /* ---- a wing: glazed front, barrel vault back to the wall ---- */
  const Z0 = 0, Z1 = -12.4, SP = 5.6, RISE = 4.4;
  const vault = (x, zf, zb, sp, rise, n = 14) => Array.from({ length: n + 1 }, (_, i) => { const a = i / n * Math.PI, zc = (zf + zb) / 2, d = (zf - zb) / 2; return [x, sp + Math.sin(a) * rise, zc + Math.cos(a) * d]; });
  for (const [a, b] of [[-68.5, -36], [-4, 28.5]]) {
    const n = 12, w = (b - a) / n;
    box(G, b - a, 0.9, 0.5, stone, (a + b) / 2, 0, Z0);
    for (let i = 0; i <= n; i++) { const x = a + i * w, major = i % 3 === 0, r = major ? 0.13 : 0.06;
      poly(vault(x, Z0, Z1, SP, RISE), major ? 0.11 : 0.055); rod([x, 0.9, Z0], [x, SP, Z0], r);
      if (major) { box(G, 0.45, 1.1, 0.7, stone, x, 0, Z0); K.ball(G, x, SP + 0.25, Z0 + 0.1, 0.22, gold, 1, 8); }
      if (i === n) break;
      const xm = x + w / 2, arc = Array.from({ length: 9 }, (_, k) => [xm - Math.cos(k / 8 * Math.PI) * (w / 2 - 0.12), 4.2 + Math.sin(k / 8 * Math.PI) * (w / 2 - 0.12), Z0 + 0.03]);
      poly(arc, 0.05); rod([xm, 0.9, Z0], [xm, 4.2, Z0], 0.035); for (const k of [-1, 1]) rod([xm, 4.2, Z0], [xm + k * w * 0.27, 4.2 + w * 0.33, Z0], 0.03);
      sheet(vault(x, Z0, Z1, SP, RISE), vault(x + w, Z0, Z1, SP, RISE)); pane([[x, 0.9, Z0], [x + w, 0.9, Z0], [x + w, SP, Z0], [x, SP, Z0]]); }
    for (const y of [1.9, 4.2, SP]) rod([a, y, Z0], [b, y, Z0], y === SP ? 0.14 : 0.04);
    for (const k of [3, 7, 11]) { const p = vault(a, Z0, Z1, SP, RISE)[k], q = vault(b, Z0, Z1, SP, RISE)[k]; rod(p, q, k === 7 ? 0.12 : 0.05); }
    /* lantern along the ridge */
    const top = SP + RISE; box(G, b - a - 2, 0.5, 1.8, iron, (a + b) / 2, top - 0.05, -6.2); box(G, b - a - 2.4, 0.18, 2.1, stone, (a + b) / 2, top + 0.45, -6.2);
    for (let x = a + 1.5; x < b - 1; x += 1.7) { K.ball(G, x, top + 0.82, -6.2, 0.11, gold, 1.6, 6); }
  }

  /* ---- a hall with its vault running back from a great arch in the front ---- */
  const hall = (xc, half, zf, sp, rise) => {
    const N = 22, arch = (z, k = 1, y0 = sp) => Array.from({ length: N + 1 }, (_, i) => { const a = i / N * Math.PI; return [xc - Math.cos(a) * half * k, y0 + Math.sin(a) * rise * k, z]; });
    for (const z of [zf, zf - 3.2, zf - 6.4, -9.6, -12.3]) poly(arch(z), z === zf ? 0.24 : 0.09, iron);
    sheet(arch(zf), arch(-12.3)); for (const i of [3, 7, 11, 15, 19]) rod(arch(zf)[i], arch(-12.3)[i], 0.07);
    /* the glazed front: mullions, transoms, the fan of the arch and two rings of ornament */
    pane([...arch(zf), [xc + half, 0.9, zf], [xc - half, 0.9, zf]]); box(G, half * 2, 0.9, 0.5, stone, xc, 0, zf);
    const hy = x => sp + Math.sqrt(Math.max(0, 1 - ((x - xc) / half) ** 2)) * rise, n = Math.round(half / 1.1);
    for (let i = 0; i <= n; i++) { const x = xc - half + 2 * half * i / n; rod([x, 0.9, zf], [x, sp, zf], i % 3 ? 0.05 : 0.12); }
    for (const y of [2.1, 4.6, sp - 0.6]) rod([xc - half, y, zf], [xc + half, y, zf], y > 5 ? 0.16 : 0.05); rod([xc - half, sp, zf], [xc + half, sp, zf], 0.16);
    poly(arch(zf, 0.62), 0.09); poly(arch(zf, 0.3), 0.09); for (let i = 1; i < 12; i++) { const a = i / 12 * Math.PI, p = k => [xc - Math.cos(a) * half * k, sp + Math.sin(a) * rise * k, zf]; rod(p(0.3), p(1), 0.055);
      const m = p(0.81); put(G, new THREE.TorusGeometry(half * 0.035, 0.05, 5, 12), gold, m[0], m[1], m[2] + 0.05); }
    box(G, 0.5, 0.9, 0.55, stone, xc, hy(xc) - 0.25, zf + 0.05); K.ball(G, xc, hy(xc) + 0.95, zf + 0.05, 0.36, gold, 1.2, 10);
  };

  /* ---- central hall between the pylons ---- */
  hall(C, 10, 3, 9, 6.2);
  for (const s of [-1, 1]) {
    const x = C + s * 12; K.prism(G, K.rect(x - 1.9, x + 1.9, 0.4, 4), 0, 11.6, K.facade({ B: 3.8, H: 11.6, base: 0xe8ddc4, px: 56 }, p => { p.rustic(0, 2.6, 0.55); p.raise(0.55, 3.2, 2.7, 6.6, 1.06); p.win(1.9, 4, 1.3, 4, { arch: 0.5, key: 1, frame: 0.25 }); p.band(10.4, 0.5, 1.1); p.frieze(10.8, 0.5, 0.5); }), stone);
    K.cornice(G, [K.rect(x - 1.9, x + 1.9, 0.4, 4)], 11.8, stone, 0.6, 0.7); slab(G, x - 1.5, x + 1.5, 0.8, 3.6, 11.8, 13, stone);
    /* a woman holding up a wreath, two boys and vases */
    FIG.person(G, x, 13, 2.2, 1.5, bronze, { robe: 1, hat: 'hood', R: [[-0.3, 1.45, 0.15], [-0.22, 1.85, 0.25]], L: [[0.32, 1.15, 0.05], [0.3, 0.92, 0.2]] });
    put(G, new THREE.TorusGeometry(0.34, 0.09, 7, 20), gold, x - 0.33, 15.95, 2.57);
    for (const k of [-1, 1]) putto(G, x + k * 1.15, 13, 3.1, 1.1, bronze, { ry: k * 0.5, up: k === s });
    for (const k of [-1, 1]) K.lathe(G, [[0.2, 0], [0.12, 0.25], [0.5, 0.75], [0.55, 1.15], [0.28, 1.35], [0.42, 1.55], [0.05, 1.7]], stone, x + k * 1.35, 11.9, 0.8, 14);
    /* the short glazed links to the wings */
    const a = C + s * 13.9, b = C + s * 16; for (const x2 of [a, b]) rod([x2, 0.9, 0.2], [x2, 7.6, 0.2], 0.12); pane([[a, 0.9, 0.2], [b, 0.9, 0.2], [b, 7.6, 0.2], [a, 7.6, 0.2]]); box(G, 2.3, 0.4, 0.5, stone, (a + b) / 2, 7.6, 0.2); box(G, 2.3, 0.9, 0.5, stone, (a + b) / 2, 0, 0.2); sheet(vault(a, 0.2, Z1, 7.6, 3.6), vault(b, 0.2, Z1, 7.6, 3.6)); poly(vault(b, 0.2, Z1, 7.6, 3.6), 0.1); }
  K.text(G, 'PALMENHAUS', 6.6, 0.75, C, 8.15, 3.3, '#5a4c33', 0, 'Georgia, serif', '#e8ddc4');

  /* ---- end pavilions ---- */
  for (const xc of [C - 55, C + 55]) { hall(xc, 5.2, 1, 6.6, 4.6);
    for (const s of [-1, 1]) { const x = xc + s * 5.85; slab(G, x - 0.65, x + 0.65, -0.4, 1.6, 0, 8.6, stone); K.cornice(G, [K.rect(x - 0.65, x + 0.65, -0.4, 1.6)], 8.8, stone, 0.3, 0.4);
      K.lathe(G, [[0.2, 0], [0.12, 0.2], [0.45, 0.65], [0.48, 1.0], [0.24, 1.15], [0.36, 1.35], [0.04, 1.5]], stone, x, 8.9, 0.6, 14); for (const y of [2.6, 4.6, 6.6]) box(G, 1.4, 0.18, 2.1, shade, x, y, 0.6); } }

  /* ---- inside: palms, beds, the cafe in the middle ---- */
  let seed = 5; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const palm = (x, z, h) => { const lean = (rnd() - 0.5) * 0.6; rod([x, 0, z], [x + lean, h, z], 0.16, trunk);
    for (let i = 0; i < 9; i++) { const a = i / 9 * TAU + rnd(), l = 1.6 + rnd() * 1.1, pts = [0, 1, 2, 3].map(k => [x + lean + Math.cos(a) * l * k / 3, h + Math.sin(k / 3 * 2.3) * 0.8 - k * k * 0.09, z + Math.sin(a) * l * k / 3]);
      for (let k = 0; k < 3; k++) { const p = pts[k], q = pts[k + 1], nx = -Math.sin(a) * 0.3 * (1 - k * 0.28), nz = Math.cos(a) * 0.3 * (1 - k * 0.28), m = i % 2 ? leaf : leaf2; m.side = THREE.DoubleSide;
        K.mesh(G, [p[0] + nx, p[1], p[2] + nz, p[0] - nx, p[1], p[2] - nz, q[0], q[1], q[2]], [0, 0, 1, 0, 0.5, 1], m); } } };
  for (const [a, b] of [[-78, -38], [-2, 38]]) for (let x = a + 1.5; x < b; x += 4.2) { palm(x + rnd(), -8 - rnd() * 2.5, 3 + rnd() * 3.6); for (let k = 0; k < 3; k++) K.ball(G, x + rnd() * 3, 0.5, -3 - rnd() * 8, 0.45 + rnd() * 0.5, k % 2 ? leaf : leaf2, 1.1, 8); }
  for (const x of [C - 7.5, C + 7.5]) palm(x, -8, 7.5);
  for (let x = C - 7; x <= C + 7; x += 3.5) for (const z of [-4.5, -1, 6.5, 8]) { if (z > 3 && Math.abs(x - C) < 5) continue; cyl(G, 0.05, 0.05, 0.72, iron, x, 0, z, 6); cyl(G, 0.45, 0.45, 0.04, K.stone(0xf3f0e8, 0.6), x, 0.72, z, 14); for (const k of [-0.75, 0.75]) { box(G, 0.42, 0.45, 0.42, red, x + k, 0, z); box(G, 0.06, 0.5, 0.42, red, x + k * 1.25, 0.45, z); } }
  for (let x = -76; x <= 36; x += 14) { cyl(G, 0.06, 0.06, 3.2, iron, x, 0, 4.5, 8); K.ball(G, x, 3.35, 4.5, 0.24, mat(0xfff2cf, { night: 2 }), 1, 9); }
};

/* a winged or unwinged little boy, 1 m high at scale 1; up: one arm raised */
function putto(G, x, y, z, s, m, o = {}) {
  const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = o.ry || 0; g.scale.setScalar(s); G.add(g); const q = { seg: 10, sub: 3 }, L = (p, qq) => FIG.loft(g, p, m, qq || q), sit = !!o.sit, hip = sit ? 0.14 : 0.42;
  for (const k of [-1, 1]) if (sit) L([[k * 0.08, hip, 0, 0.085], [k * 0.11, hip + 0.02, 0.2, 0.065], [k * 0.12, hip - 0.2, 0.25, 0.045], [k * 0.12, hip - 0.3, 0.3, 0.035]]); else L([[k * 0.075, hip, 0, 0.085], [k * 0.09, 0.22, k > 0 ? 0.06 : 0, 0.062], [k * 0.095, 0.03, k > 0 ? 0.03 : -0.02, 0.042], [k * 0.1, 0.02, 0.08, 0.035]]);
  L([[0, hip - 0.03, 0, 0.12, 0.1], [0, hip + 0.1, 0.01, 0.115, 0.1], [0, hip + 0.24, 0.01, 0.125, 0.095], [0, hip + 0.31, 0, 0.05, 0.05]]);
  for (const k of [-1, 1]) { const raised = o.up && k > 0; L([[k * 0.12, hip + 0.26, 0, 0.05], [k * 0.22, hip + (raised ? 0.33 : 0.14), 0.05, 0.04], [k * (raised ? 0.24 : 0.13), hip + (raised ? 0.52 : 0.12), 0.17, 0.028]]); }
  KIT.ball(g, 0, hip + 0.44, 0.015, 0.12, m, 1.05, 12); KIT.ball(g, 0, hip + 0.43, 0.13, 0.022, m, 1, 6); for (let i = 0; i < 11; i++) { const a = i / 11 * Math.PI * 2; KIT.ball(g, Math.cos(a) * 0.095, hip + 0.52 + (i % 3) * 0.012, Math.sin(a) * 0.085 - 0.015, 0.045, m, 1, 7); }
  if (o.wings) for (const k of [-1, 1]) for (let i = 0; i < 4; i++) L([[k * 0.05, hip + 0.22, -0.09, 0.03, 0.05], [k * (0.2 + i * 0.025), hip + 0.33 - i * 0.055, -0.15, 0.025, 0.09], [k * (0.33 + i * 0.01), hip + 0.3 - i * 0.1, -0.16, 0.012, 0.025]], { seg: 8, sub: 3 });
  return g;
}

/* Mozart monument (Viktor Tilgner with Karl König, 1896), 7.5 m: Laas marble on steps of dark diorite, reliefs from Don Giovanni in front and of the child Mozart making music behind,
 * putti round the foot, a half ring of balustrade and, in the lawn before it, a treble clef of red flowers */
BUILD.mozart = (G, S, L) => {
  const K = KIT, TAU = Math.PI * 2, marble = K.stone(0xf0ece2, 0.5, { rough: 0.55 }), shade = K.stone(0xd8d2c4, 0.4), diorite = K.stone(0x44474a, 0.25, { rough: 0.45 }), sterz = K.stone(0xdfdcd2, 0.35), sand = K.stone(0xcdbd93, 0.35), gold = K.M.gold();
  const block = (w, d, y0, y1, m = marble) => slab(G, -w / 2, w / 2, -d / 2, d / 2, y0, y1, m);
  const mould = (w, d, y, out, h) => K.cornice(G, [K.rect(-w / 2, w / 2, -d / 2, d / 2)], y, marble, out, h);
  /* steps, plinth, die with its corner consoles, cornice, upper socle */
  [[5.4, 4.4], [4.6, 3.7], [3.8, 3.0]].forEach(([w, d], i) => block(w, d, i ? i * 0.22 : -0.6, (i + 1) * 0.22, diorite));
  block(2.55, 2.0, 0.66, 1.15); mould(2.55, 2.0, 1.15, 0.08, 0.16);
  block(2.15, 1.65, 1.15, 3.5); mould(2.15, 1.65, 3.5, 0.28, 0.36); block(2.15, 1.65, 3.5, 3.56);
  for (let x = -1.0; x <= 1.01; x += 0.125) for (const z of [-0.93, 0.93]) box(G, 0.07, 0.09, 0.1, marble, x, 3.12, z);
  block(1.65, 1.3, 3.56, 4.55); mould(1.65, 1.3, 4.55, 0.14, 0.22); block(1.42, 1.12, 4.55, 4.9);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) { const x = sx * 1.08, z = sz * 0.83;
    FIG.loft(G, [[x * 1.2, 1.2, z * 1.2, 0.17], [x * 1.14, 1.55, z * 1.14, 0.1], [x, 2.3, z, 0.09], [x * 1.02, 2.95, z * 1.02, 0.15], [x * 1.1, 3.2, z * 1.1, 0.1]], marble, { seg: 10 });
    put(G, new THREE.TorusGeometry(0.1, 0.035, 6, 14), marble, x * 1.17, 1.38, z * 1.17).rotation.y = Math.atan2(sx, sz) + Math.PI / 2; }
  /* garlands of flowers and masks round the upper socle */
  const garland = (a, b, sag, z0) => { for (let i = 0; i <= 14; i++) { const t = i / 14, p = a.map((v, k) => v + (b[k] - v) * t); p[1] -= Math.sin(t * Math.PI) * sag; const r = 0.05 + Math.sin(t * Math.PI) * 0.055;
    for (let k = 0; k < 3; k++) K.ball(G, p[0] + Math.sin(i * 2.3 + k * 2) * r * 0.7, p[1] + Math.cos(i * 1.7 + k * 2) * r * 0.7, p[2] + Math.sin(i + k) * r * 0.4, r * 0.7, k ? marble : shade, 1, 6); } };
  for (const s of [-1, 1]) { garland([-0.78, 4.42, s * 0.72], [0, 4.42, s * 0.72], 0.34); garland([0, 4.42, s * 0.72], [0.78, 4.42, s * 0.72], 0.34); garland([s * 0.9, 4.42, -0.6], [s * 0.9, 4.42, 0.6], 0.36);
    for (const [x, z, ry] of [[0, s * 0.68, s > 0 ? 0 : Math.PI], [s * 0.86, 0, s * Math.PI / 2]]) FIG.head(G, x, 3.98, z, 1.35, marble, { ry, curls: 1 }); }
  /* reliefs: a frame and flat figures on the die. front: the Stone Guest; back: the six-year-old at the piano, his father with the violin, his sister singing */
  const relief = side => { const g = new THREE.Group(); g.position.set(0, 1.35, side * 0.84); g.rotation.y = side > 0 ? 0 : Math.PI; g.scale.z = 0.34; G.add(g);
    box(g, 1.62, 1.6, 0.06, shade, 0, 0, 0); for (const [w, h, x, y] of [[1.74, 0.07, 0, 0], [1.74, 0.07, 0, 1.56], [0.07, 1.6, -0.84, 0], [0.07, 1.6, 0.84, 0]]) box(g, w, h, 0.22, marble, x, y, 0); return g; };
  { const g = relief(1); FIG.person(g, -0.48, 0.07, 0.17, 0.7, marble, { robe: 1, hat: 'hood', ry: 0.5, R: [[-0.3, 1.25, 0.1], [-0.45, 1.5, 0.25]], L: [[0.3, 1.2, 0.1], [0.5, 1.3, 0.3]] });
    FIG.person(g, -0.02, 0.07, 0.19, 0.74, marble, { ry: 0.9, cloak: 1, sword: 1, R: [[-0.32, 1.3, 0.1], [-0.3, 1.55, 0.3]], L: [[0.35, 1.2, 0.2], [0.55, 1.2, 0.4]] });
    FIG.person(g, 0.5, 0.07, 0.17, 0.8, marble, { ry: -0.9, cloak: 1, hat: 'crown', R: [[-0.3, 1.3, 0.25], [-0.25, 1.4, 0.6]] }); }
  { const g = relief(-1); FIG.person(g, -0.45, 0.07, 0.17, 0.74, marble, { ry: 0.6, hat: 'wig', R: [[-0.3, 1.35, 0.1], [-0.05, 1.42, 0.25]], L: [[0.3, 1.25, 0.2], [0.05, 1.3, 0.3]], staff: [[-0.3, 1.38, 0.3], [0.28, 1.5, 0.3]] });
    box(g, 0.52, 0.09, 0.3, marble, 0.2, 0.55, 0.2); box(g, 0.5, 0.55, 0.04, marble, 0.2, 0.07, 0.2); FIG.person(g, -0.02, 0.07, 0.22, 0.48, marble, { ry: 1.3, R: [[-0.3, 1.15, 0.2], [-0.2, 1.05, 0.55]], L: [[0.3, 1.15, 0.2], [0.2, 1.05, 0.55]] });
    FIG.person(g, 0.56, 0.07, 0.17, 0.64, marble, { robe: 1, hat: 'wig', ry: -0.6, R: [[-0.2, 1.15, 0.2], [-0.05, 1.2, 0.4]], L: [[0.2, 1.15, 0.2], [0.05, 1.2, 0.4]] }); }
  /* putti round the foot, with a lyre, a horn, a music sheet and a wreath */
  putto(G, -1.58, 0.82, 1.18, 1.1, marble, { ry: -0.6, sit: 1, wings: 1 }); putto(G, 1.58, 0.66, 1.18, 1.1, marble, { ry: 0.6, up: 1, wings: 1 }); putto(G, -1.66, 0.66, -0.15, 1.0, marble, { ry: -1.5, up: 1 }); putto(G, 1.66, 0.82, -0.15, 1.0, marble, { ry: 1.5, sit: 1 });
  putto(G, -1.35, 0.66, -1.25, 0.95, marble, { ry: -2.5, wings: 1 }); putto(G, 1.35, 0.82, -1.25, 0.95, marble, { ry: 2.5, sit: 1, wings: 1 });
  for (const [x, z] of [[-1.58, 1.18], [1.66, -0.15], [1.35, -1.25]]) box(G, 0.4, 0.17, 0.36, marble, x, 0.66, z);                                    // the little stools of the sitting ones
  put(G, new THREE.TorusGeometry(0.15, 0.022, 6, 16, Math.PI), gold, -1.71, 1.12, 1.4).rotation.z = Math.PI; for (let i = -2; i <= 2; i++) box(G, 0.008, 0.2, 0.008, gold, -1.71 + i * 0.05, 0.97, 1.4);
  { const h = put(G, new THREE.ConeGeometry(0.075, 0.4, 14, 1, true), gold, 1.8, 1.6, 1.46); h.rotation.set(-0.7, 0, -2.2); }
  put(G, new THREE.TorusGeometry(0.2, 0.05, 6, 18), shade, -1.98, 1.7, -0.2).rotation.y = Math.PI / 2;
  /* Mozart, with the music stand at his left hand and the cloak falling behind him */
  const y = 4.9, sc = 1.42;
  cyl(G, 0.72, 0.66, 0.1, marble, 0, y, 0, 20);
  FIG.person(G, -0.08, y + 0.1, 0.02, sc, marble, { hat: 'wig', cloak: 1, look: -0.25, R: [[-0.37, 1.2, 0.12], [-0.57, 1.1, 0.38]], L: [[0.34, 1.15, 0.06], [0.45, 1.09, 0.24]] });
  for (let i = 0; i < 6; i++) K.ball(G, -0.08, y + 1.5 + i * 0.13, 0.215, 0.022, shade, 1, 6);                                           // buttons
  for (let i = 0; i < 3; i++) K.ball(G, -0.08, y + 2.12 - i * 0.07, 0.2 - i * 0.005, 0.07 - i * 0.012, marble, 0.8, 8);                  // jabot
  K.lathe(G, [[0.2, 0], [0.09, 0.12], [0.06, 0.4], [0.09, 0.9], [0.05, 1.35], [0.07, 1.45]], marble, 0.6, y + 0.1, 0.36, 12);
  { const desk = new THREE.Group(); desk.position.set(0.6, y + 1.64, 0.36); desk.rotation.set(-0.6, -0.5, 0); G.add(desk); box(desk, 0.55, 0.4, 0.035, marble, 0, -0.1, 0); box(desk, 0.5, 0.35, 0.012, K.stone(0xfbf8ee, 0.55), 0, -0.07, 0.03); for (let i = 0; i < 5; i++) box(desk, 0.42, 0.007, 0.004, diorite, 0, 0.02 + i * 0.04, 0.038); }
  K.text(G, 'MOZART', 1.3, 0.26, 0, 0.9, 1.02, '#8a6d22');
  /* the half ring of balustrade behind, with a stone pillar at each end */
  const R = 6.4, at = a => [Math.cos(a) * R, -Math.sin(a) * R * 0.72];
  for (let i = 0; i <= 40; i++) { const [x, z] = at(i / 40 * Math.PI), ry = i / 40 * Math.PI;
    if (i % 8 === 0 && i > 0 && i < 40) box(G, 0.42, 1.12, 0.42, sterz, x, 0, z); else if (i > 0 && i < 40) K.lathe(G, [[0.1, 0], [0.08, 0.06], [0.14, 0.24], [0.06, 0.52], [0.05, 0.7], [0.09, 0.78]], sterz, x, 0.16, z, 10);
    if (i < 40) { const [x2, z2] = at((i + 1) / 40 * Math.PI), len = Math.hypot(x2 - x, z2 - z) + 0.04, rot = -Math.atan2(z2 - z, x2 - x); for (const [h, yy, w] of [[0.16, 0, 0.42], [0.18, 0.94, 0.4]]) box(G, len, h, w, sterz, (x + x2) / 2, yy, (z + z2) / 2).rotation.y = rot; } }
  for (const s of [-1, 1]) { const x = s * R; slab(G, x - 0.45, x + 0.45, -0.45, 0.45, -0.2, 2.1, sand); K.cornice(G, [K.rect(x - 0.45, x + 0.45, -0.45, 0.45)], 2.3, sand, 0.16, 0.26); K.lathe(G, [[0.18, 0], [0.1, 0.16], [0.36, 0.5], [0.38, 0.75], [0.18, 0.88], [0.26, 1.0], [0.03, 1.12]], sand, x, 2.3, 0, 14); }
  /* the treble clef of flowers, read from the Ring */
  const P = [[-1.1, 1.1], [-0.65, 0.35], [0.15, 0.2], [0.7, 0.8], [0.66, 1.8], [0.42, 3.0], [0.15, 4.5], [-0.12, 6.0], [-0.36, 7.5], [-0.3, 8.8], [0.15, 9.8], [0.62, 9.4], [0.66, 8.4], [0.1, 7.4], [-0.9, 6.3], [-1.7, 5.0], [-1.8, 3.8], [-1.1, 2.7], [0.2, 2.4], [1.3, 2.9], [1.6, 4.0], [1.0, 4.9], [0.0, 5.0], [-0.62, 4.3], [-0.52, 3.5], [0.1, 3.2]];
  const curve = new THREE.CatmullRomCurve3(P.map(([x, v]) => new THREE.Vector3(x * 2.9, 0, 24 - v * 1.75))), red = K.stone(0xd5141c, 0.6), deep = K.stone(0xa00d18, 0.5), green = K.stone(0x35692c, 0.3), gy = (x, z) => K.ground(L, S, x, z);
  const bloom = new THREE.IcosahedronGeometry(1, 0); let seed = 3; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const N = Math.ceil(curve.getLength() / 0.2);
  for (let i = 0; i <= N; i++) { const t = i / N, p = curve.getPointAt(t), d = curve.getTangentAt(t), w = 0.55 * Math.min(1, 0.45 + 2.2 * Math.min(t, 1 - t) + 0.3 * Math.sin(t * Math.PI));
    put(G, bloom, green, p.x, gy(p.x, p.z) + 0.02, p.z).scale.set(w, 0.1, w);
    for (let k = 0; k < 7; k++) { const o = (rnd() - 0.5) * 2 * w, x = p.x - d.z * o + (rnd() - 0.5) * 0.15, z = p.z + d.x * o + (rnd() - 0.5) * 0.15, r = 0.09 + rnd() * 0.05; const f = put(G, bloom, rnd() < 0.7 ? red : deep, x, gy(x, z) + 0.13 + rnd() * 0.05, z); f.scale.set(r, r * 0.7, r); f.castShadow = false; } }
};
