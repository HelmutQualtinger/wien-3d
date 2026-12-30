/* ---------------- The Wienzeile from Pilgramgasse to Kettenbrückengasse: U4 in its cutting beside the Wien, Otto Wagner's station Kettenbrückengasse,
 * his two houses Linke Wienzeile 38 (Medaillonhaus) and 40 (Majolikahaus), after photographs; trains; the streets the city data lacks. ---------------- */
/* ground as drawn (triangles on the 10 m lattice), metres above sea-level zero of the model, at a place x, u in metres */
const wzGround = (x, u) => { const X = x / 100, U = u / 100, i = Math.floor(X * 10), j = Math.floor(U * 10), a = X * 10 - i, b = U * 10 - j, t = (di, dj) => terrainY((i + di) / 10, (j + dj) / 10);
  return ((a + b <= 1 ? t(0, 0) + a * (t(1, 0) - t(0, 0)) + b * (t(0, 1) - t(0, 0)) : t(1, 1) + (1 - a) * (t(0, 1) - t(1, 1)) + (1 - b) * (t(1, 0) - t(1, 1))) - GROUND_Y) / VE * 100; };
/* from x, u (metres) to the frame of a sight */
const wzFrame = S => { const b = S.b * Math.PI / 180, c = Math.cos(b), n = Math.sin(b); return (x, u) => [-(x - S.x) * c + (u - S.u) * n, (x - S.x) * n + (u - S.u) * c]; };

BUILD.kettb = (G, S, L) => {
  const K = KIT, white = K.stone(0xf1efe6), stone = K.stone(0xcfc8b6), dark = K.stone(0x16181a, 0.05), green = K.stone(0x4d7a5e, 0.3), dgreen = K.stone(0x35584a, 0.22), gold = K.M.gold(), rail = mat(0x8d9093, { rough: 0.35, metal: 0.8, night: 0.15 }), ballast = K.stone(0x55514a, 0.12), paving = K.stone(0xb8b2a4, 0.2), asphalt = K.stone(0x55585c, 0.12);
  const T = wzFrame(S), y = (x, u) => wzGround(x, u) - S.y, P = (x, u, h) => { const [a, b] = T(x, u); return [a, h, b]; };
  const quad = (m, A, B, C, D) => { m.side = THREE.DoubleSide; K.mesh(G, [...A, ...B, ...C, ...A, ...C, ...D], [0, 0, 1, 0, 1, 1, 0, 0, 1, 1, 0, 1], m).castShadow = false; };
  const lining = K.facade({ B: 4, H: 8, base: 0xe4ded0, night: 0.3 }, p => { p.rustic(0, 2.4, 0.5, 0.86); p.pil(0, 2.4, 7.6, 0.55, 1.1); p.pil(4, 2.4, 7.6, 0.55, 1.1); p.R(0.8, 3.2, 2.4, 3, 0.95); p.R(0.8, 6.2, 2.4, 0.08, 0.7); p.band(7.5, 0.5, 1.12); });
  const railing = (a, b) => { const l = Math.hypot(b[0] - a[0], b[2] - a[2]), n = Math.max(1, Math.round(l / 2)), q = t => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
    for (const h of [0.18, 1.05]) beam(G, [a[0], a[1] + h, a[2]], [b[0], b[1] + h, b[2]], 0.05, green, 4);
    for (let i = 0; i < n; i++) { const [x, Y, z] = q(i / n); box(G, 0.14, 1.2, 0.14, green, x, Y, z); K.ball(G, x, Y + 1.27, z, 0.1, gold, 1, 5); for (let j = 1; j < 6; j++) { const [sx, sy, sz] = q((i + j / 6) / n); box(G, 0.04, 0.87, 0.04, green, sx, sy + 0.18, sz); } } };
  /* a train's floor level follows the ground, 5.6 m below */
  const bed = (x, u) => y(x, u) - 5.6;
  /* the cutting and the station, piece by piece */
  TRENCH.forEach(([ax, au, bx, bu, w, st], i) => { const l = Math.hypot(bx - ax, bu - au), nx = -(bu - au) / l, nu = (bx - ax) / l;
    const at = (t, o, h) => { const x = ax + (bx - ax) * t + nx * o, u = au + (bu - au) * t + nu * o; return P(x, u, h(x, u)); };
    quad(ballast, at(0, -w, bed), at(0, w, bed), at(1, w, bed), at(1, -w, bed));
    for (const s of [-1, 1]) { const top = (x, u) => y(x, u) + 0.15, A = at(0, s * w, bed), B = at(1, s * w, bed), C = at(1, s * w, top), D = at(0, s * w, top);
      quad(lining, A, B, C, D); beam(G, D, C, 0.18, stone, 4); railing(D, C); }
    for (let t = 0.05; t < 1; t += 0.8 / l) { const A = at(t, -w + 0.6, bed), B = at(t, w - 0.6, bed); beam(G, [A[0], A[1] + 0.05, A[2]], [B[0], B[1] + 0.05, B[2]], 0.07, dark, 4); }
    const prev = TRENCH[i - 1], next = TRENCH[i + 1], joined = (p, x, u) => p && (Math.hypot(p[0] - x, p[1] - u) < 1 || Math.hypot(p[2] - x, p[3] - u) < 1);
    for (const [t, open] of [[0, joined(prev, ax, au)], [1, joined(next, bx, bu)]]) if (!open) {            // end wall with the tunnel mouth
      const top = (x, u) => y(x, u) + 0.15, lintel = (x, u) => y(x, u) - 1.4, h = Math.min(3.6, w - 0.5);
      for (const [o0, o1] of [[-w, -h], [h, w]]) quad(stone, at(t, o0, bed), at(t, o1, bed), at(t, o1, top), at(t, o0, top));
      quad(stone, at(t, -h, lintel), at(t, h, lintel), at(t, h, top), at(t, -h, top));
      const k = t ? 1 + 0.6 / l : -0.6 / l; quad(dark, at(k, -h, bed), at(k, h, bed), at(k, h, lintel), at(k, -h, lintel)); railing(at(t, -w, top), at(t, w, top)); }
    if (st) for (const s of [-1, 1]) {                                                                      // side platforms with roofs on iron columns
      const pl = (x, u) => bed(x, u) + 1, roof = (x, u) => bed(x, u) + 4.4, i0 = w - 3.6, ry = Math.atan2(at(1, 0, bed)[0] - at(0, 0, bed)[0], at(1, 0, bed)[2] - at(0, 0, bed)[2]);
      quad(paving, at(0, s * i0, pl), at(0, s * w, pl), at(1, s * w, pl), at(1, s * i0, pl)); quad(white, at(0, s * i0, bed), at(1, s * i0, bed), at(1, s * i0, pl), at(0, s * i0, pl));
      quad(K.stone(0xe8c020, 0.3), at(0, s * (i0 + 0.15), (x, u) => pl(x, u) + 0.02), at(0, s * (i0 + 0.3), (x, u) => pl(x, u) + 0.02), at(1, s * (i0 + 0.3), (x, u) => pl(x, u) + 0.02), at(1, s * (i0 + 0.15), (x, u) => pl(x, u) + 0.02));
      quad(dgreen, at(0, s * (i0 + 0.2), roof), at(0, s * w, roof), at(1, s * w, roof), at(1, s * (i0 + 0.2), roof));
      for (let t = 0.2; t < 1; t += 6 / l) { const c = at(t, s * (w - 1), pl); cyl(G, 0.11, 0.13, 3.4, green, c[0], c[1], c[2], 8); box(G, 0.32, 0.28, 0.32, gold, c[0], c[1] + 3.1, c[2]); }
      if (i % 2 === 0) { const c = at(0.5, s * (w - 0.06), (x, u) => pl(x, u) + 2.2); K.text(G, 'Kettenbrückengasse', 4.2, 0.5, c[0] - Math.cos(ry) * s * 0.05, c[1], c[2] + Math.sin(ry) * s * 0.05, '#ffffff', ry + (s > 0 ? 1 : -1) * Math.PI / 2, 'Georgia, serif', '#2f5b45'); }
      for (let t = 0.3; t < 1; t += 8 / l) { const c = at(t, s * (i0 + 1.4 + (t * 7 % 1)), pl); FIG.person(G, c[0], c[1], c[2], 0.95, K.stone([0x2b3550, 0x7a2f28, 0x3c3c3c, 0x6b5a3a][(t * 11 | 0) % 4], 0.3), {}); }
    } });
  /* footbridge (Margaretensteg) over river and cutting */
  { const a = [-904, 89], b = [-880, 136], n = 12; for (let i = 0; i < n; i++) { const q = t => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t], l = Math.hypot(b[0] - a[0], b[1] - a[1]), ox = -(b[1] - a[1]) / l * 1.6, ou = (b[0] - a[0]) / l * 1.6, [x0, u0] = q(i / n), [x1, u1] = q((i + 1) / n), h = (x, u) => y(x, u) + 0.35;
      quad(paving, P(x0 + ox, u0 + ou, h(x0, u0)), P(x0 - ox, u0 - ou, h(x0, u0)), P(x1 - ox, u1 - ou, h(x1, u1)), P(x1 + ox, u1 + ou, h(x1, u1))); for (const s of [-1, 1]) railing(P(x0 + ox * s, u0 + ou * s, h(x0, u0)), P(x1 + ox * s, u1 + ou * s, h(x1, u1))); } }
  /* streets south of the city data, cut up along and across so that the ground does not stick through */
  for (const [w, r] of WZ.r) for (let i = 0; i + 3 < r.length; i += 2) { const ax = r[i], au = r[i + 1], bx = r[i + 2], bu = r[i + 3], l = Math.hypot(bx - ax, bu - au); if (!l) continue; const nx = -(bu - au) / l, nu = (bx - ax) / l, n = Math.ceil(l / 4), m = Math.ceil(w / 3);
    const at = (k, j) => { const x = ax + (bx - ax) * k / n + nx * w * (j / m - 0.5), u = au + (bu - au) * k / n + nu * w * (j / m - 0.5); return P(x, u, y(x, u) + 0.16); };
    for (let k = 0; k < n; k++) for (let j = 0; j < m; j++) { const x = ax + (bx - ax) * (k + 0.5) / n, u = au + (bu - au) * (k + 0.5) / n; if (inTrench(x, u, 2)) continue; const [lx, lz] = wzFrame(DATA.sites.pilgram)(x, u); if (lx > -7 && lx < 31 && lz > -62 && lz < 35) continue; quad(asphalt, at(k, j + 1), at(k, j), at(k + 1, j), at(k + 1, j + 1)); } }

  /* ---- the station house on Kettenbrückengasse: two white pavilions with the name, the green canopy on iron columns between them, the higher hall behind ---- */
  { const gY = y(S.x, S.u), h = new THREE.Group(); h.position.y = gY; G.add(h);
    const flank = K.facade({ B: 4, H: 6, base: 0xf1efe6, night: 0.45, px: 60 }, p => { p.R(0, 0, 4, 1, '#c9bfa6'); for (const x of [1, 2.2]) p.win(x + 0.4, 1.8, 0.75, 2.9, { plain: 1, wood: '#4d7a5e', frame: 0.14 }); p.band(5.1, 0.12, 1.08); p.band(5.6, 0.4, 1.12); });
    for (const s of [-1, 1]) { box(h, 5.4, 6, 4.5, white, s * 5.8, 0, 9.75); box(h, 5.8, 0.3, 4.9, white, s * 5.8, 6, 9.75); box(h, 5.9, 0.12, 5, dgreen, s * 5.8, 6.3, 9.75); box(h, 5.5, 0.9, 0.12, stone, s * 5.8, 0, 12.02);
      box(h, 3.6, 3, 0.08, stone, s * 5.8, 1.7, 12.02); box(h, 3.4, 2.8, 0.1, white, s * 5.8, 1.8, 12.04); K.text(h, ['KETTEN', 'BRÜCKEN', 'GASSE'], 3.2, 2.5, s * 5.8, 3.2, 12.12, '#2f5b45');
      for (let x = -2.4; x <= 2.4; x += 0.48) K.ball(h, s * 5.8 + x, 6.55, 12.15, 0.17, dark, 0.8, 5); }
    K.walls(h, K.rect(-8.5, 8.5, -12, 7.5), -0.6, 5.6, flank); K.cap(h, [K.rect(-8.5, 8.5, -12, 7.5)], 5.6, K.stone(0x8a9a90)); K.cornice(h, K.rect(-8.5, 8.5, -12, 7.5), 5.7, white, 0.45, 0.4);
    const hall = K.rect(-5.2, 5.2, -7, 9); K.walls(h, hall, 5.6, 9, white); K.cornice(h, hall, 9.1, white, 0.55, 0.45); K.hip(h, hall, 9.1, 3.6, 1.2, K.seam(0x6f9484));
    box(h, 8, 0.9, 0.2, white, 0, 9.3, 9.05); box(h, 5.2, 0.5, 0.2, white, 0, 10.2, 9.05); box(h, 6.2, 1.5, 0.08, stone, 0, 7, 9.04); box(h, 5.8, 1.2, 0.1, white, 0, 7.15, 9.06);
    for (const x of [-5.2, 5.2]) for (const z of [9, -7]) { box(h, 0.8, 2.3, 0.8, white, x, 8.4, z); box(h, 1, 0.22, 1, white, x, 10.7, z); K.lathe(h, [[0.18, 0], [0.42, 0.45], [0.3, 0.75], [0.1, 0.9], [0.16, 1.15], [0, 1.3]], dark, x, 10.9, z, 8); }
    /* entrance: green doors and glazing in the recess */
    const doors = K.facade({ B: 6.2, H: 5.3, base: 0x4d7a5e, night: 0.9, noise: 0.1, px: 90 }, p => { for (let i = 0; i < 4; i++) { p.R(0.25 + i * 1.5, 0.15, 1.2, 2.8, '#1f2a26'); p.R(0.83 + i * 1.5, 0.15, 0.06, 2.8, '#6b9a7c'); p.R(0.25 + i * 1.5, 3.4, 1.2, 1.5, '#2b3a36'); p.R(0.83 + i * 1.5, 3.4, 0.05, 1.5, '#6b9a7c'); } p.band(3.05, 0.25, 0.9); });
    const d = new THREE.Mesh(new THREE.PlaneGeometry(6.2, 5.3), doors); d.position.set(0, 2.65, 7.55); h.add(d);
    box(h, 7.4, 0.16, 6, dgreen, 0, 5.55, 9.8); box(h, 7.6, 0.55, 0.14, green, 0, 5.3, 12.8); box(h, 7.7, 0.1, 0.2, gold, 0, 5.86, 12.8); for (let x = -3.6; x <= 3.6; x += 0.45) box(h, 0.1, 0.3, 0.06, dgreen, x, 5, 12.82);
    for (const x of [-2.3, 2.3]) { cyl(h, 0.14, 0.2, 5.3, green, x, 0, 12.2, 10); box(h, 0.5, 0.5, 0.5, dgreen, x, 0, 12.2); put(h, new THREE.TorusGeometry(0.34, 0.07, 6, 16), green, x, 3.9, 12.22); for (const k of [-1, 1]) beam(h, [x, 4.4, 12.2], [x + k * 0.9, 5.3, 12.2], 0.05, green, 5); }
    K.ball(h, 0, 4.2, 10.4, 0.28, mat(0xfff1cc, { night: 1, glow: 0xffc860 }), 1, 10); box(h, 0.04, 1.1, 0.04, dark, 0, 4.4, 10.4);
    K.steps(h, 0, 12, 7, 2, 0.14, 0.35, stone); }

  /* ---- U4 trains: from the south through both stations and on towards Karlsplatz, one each way ---- */
  const side = K.facade({ B: 17.2, H: 2.7, base: 0xc9cdd2, night: 0.75, noise: 0, px: 56 }, p => { p.R(0, 0, 17.2, 0.55, '#8d9298'); p.R(0, 0.55, 17.2, 0.16, '#c8102e'); for (let x = 0.5; x < 17; x += 2.1) { p.R(x, 1.15, 1.6, 1.15, '#22303a'); p.R(x + 0.77, 1.15, 0.06, 1.15, '#c9cdd2'); } for (const x of [3, 9.4, 14]) { p.R(x, 0.55, 1.2, 1.9, '#c8102e'); p.R(x + 0.15, 1.2, 0.9, 1.05, '#22303a'); } });
  const front = K.facade({ B: 2.6, H: 2.7, base: 0xc8102e, night: 0.6, noise: 0 }, p => { p.R(0.25, 1.15, 2.1, 1.2, '#1c252b'); p.R(0.3, 0.45, 0.35, 0.2, '#fff6d0'); p.R(1.95, 0.45, 0.35, 0.2, '#fff6d0'); p.R(0.7, 2.42, 1.2, 0.2, '#ffd060'); });
  const east = t => { let best = 0, d = 1e9; for (const [x, u] of t) if (Math.abs(u) < d) { d = Math.abs(u); best = x; } return best; };
  WZ.t.forEach((track, k) => { const north = east(track) >= east(WZ.t[1 - k]);                       // trains keep to the right
    let pts = track.filter(([x]) => x < -440); if (!north) pts = pts.slice().reverse();
    const acc = [0]; for (let i = 1; i < pts.length; i++) acc.push(acc[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
    const len = acc[acc.length - 1], where = s => { s = Math.max(0, Math.min(len, s)); let i = 1; while (i < acc.length - 1 && acc[i] < s) i++; const t = (s - acc[i - 1]) / (acc[i] - acc[i - 1] || 1); return [pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * t, pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * t]; };
    const near = (x, u) => { let best = 0, d = 1e9; for (let s = 0; s < len; s += 2) { const [a, b] = where(s), e = Math.hypot(a - x, b - u); if (e < d) { d = e; best = s; } } return best + 26; };
    const stops = [near(-946, -266), near(-668, 235)].sort((a, b) => a - b), way = [0, ...stops, len + 55], legs = []; let T0 = 0;
    for (let i = 1; i < way.length; i++) { const dur = (way[i] - way[i - 1]) / 11 + 5; legs.push([T0, dur, way[i - 1], way[i]]); T0 += dur + (i < way.length - 1 ? 9 : 6); }
    const cars = [0, 1, 2].map(j => { const c = new THREE.Group(); G.add(c); box(c, 2.62, 2.7, 17.2, mat(0xc9cdd2, { rough: 0.4, metal: 0.5 }), 0, 0.55, 0); box(c, 2.3, 0.22, 16.6, rail, 0, 3.25, 0); box(c, 2.2, 0.5, 15, dark, 0, 0.1, 0);
      for (const s of [-1, 1]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(17.2, 2.7), side); m.position.set(s * 1.33, 1.9, 0); m.rotation.y = s * Math.PI / 2; c.add(m); }
      if (j !== 1) { const m = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 2.7), front); m.position.set(0, 1.9, j ? -8.62 : 8.62); if (j) m.rotation.y = Math.PI; c.add(m); } return c; });
    const move = now => { const q = ((now + (north ? 0 : T0 / 2)) % T0 + T0) % T0; let s = way[way.length - 1], gone = false;
      for (const [t0, dur, s0, s1] of legs) if (q >= t0) { const f = Math.min(1, (q - t0) / dur); s = s0 + (s1 - s0) * f * f * (3 - 2 * f); gone = s1 > len && f >= 1; }
      cars.forEach((c, j) => { const head = s - j * 17.8, a = where(head - 2.8), b = where(head - 14.4), A = T(...a), B = T(...b); c.position.set((A[0] + B[0]) / 2, bed((a[0] + b[0]) / 2, (a[1] + b[1]) / 2) + 0.1, (A[1] + B[1]) / 2); c.rotation.y = Math.atan2(A[0] - B[0], A[1] - B[1]); c.visible = !gone && head - 14.4 > 0; }); };
    move(0); SITE_ANIM.push(move);
    for (let s = 0; s < len; s += 6) { const a = where(s), b = where(s + 6), A = T(...a), B = T(...b), l = Math.hypot(B[0] - A[0], B[1] - A[1]) || 1, nx = -(B[1] - A[1]) / l * 0.72, nz = (B[0] - A[0]) / l * 0.72; if (!inTrench(...a)) continue;
      for (const d of [-1, 1]) beam(G, [A[0] + nx * d, bed(...a) + 0.16, A[1] + nz * d], [B[0] + nx * d, bed(...b) + 0.16, B[1] + nz * d], 0.06, rail, 4); } });
};

BUILD.wagnerh = (G, S, L) => {
  const K = KIT, T = wzFrame(S), white = K.stone(0xefeadc), green = K.stone(0x55755a, 0.25), eave = K.stone(0x6b3a2c, 0.15), gold = K.M.gold(), bronze = K.stone(0x56705c, 0.25);
  const rnd = (() => { let s = 9; return () => (s = s * 16807 % 2147483647) / 2147483647; })();
  const ring = i => { const r = DATA.b[i][0][0], o = []; for (let k = 0; k < r.length; k += 2) o.push(...T(r[k] / 10, r[k + 1] / 10)); return o; };
  const ground = i => { const r = DATA.b[i][0][0]; let h = 1e9; for (let k = 0; k < r.length; k += 2) h = Math.min(h, wzGround(r[k] / 10, r[k + 1] / 10)); return h - S.y; };
  /* a street front of w x H metres painted as a whole; draw(g, W) gets a context in metres with y up */
  const painting = (w, H, draw) => { const px = Math.min(64, 2048 / w), t = labelTex(Math.round(w * px), Math.round(H * px), (g, W, Hp) => { g.setTransform(px, 0, 0, -px, 0, Hp); draw(g, w); }); return mat(0xffffff, { map: t, night: 0.35 }); };
  const R = (g, x, y, w, h, c) => { g.fillStyle = c; g.fillRect(x, y, w, h); }, dot = (g, x, y, r, c) => { g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); };
  const window_ = (g, x, y, w, h) => { R(g, x - 0.1, y - 0.12, w + 0.2, h + 0.22, '#d9d2bf'); R(g, x, y, w, h, '#3f5a4a'); R(g, x + 0.09, y + 0.09, w - 0.18, h - 0.18, '#232d36'); R(g, x + w / 2 - 0.04, y, 0.08, h, '#3f5a4a'); R(g, x, y + h * 0.66, w, 0.07, '#3f5a4a'); };
  /* shop floor and mezzanine in green iron and glass, common to both houses */
  const shops = (g, w, n) => { R(g, 0, 0, w, 7.2, '#c9cbb4'); const b = w / n; for (let i = 0; i < n; i++) { const x = i * b; R(g, x + 0.18, 0.35, b - 0.36, 3.2, '#1f2b2c'); R(g, x + 0.18, 2.9, b - 0.36, 0.1, '#5d7d62'); R(g, x + b / 2 - 0.05, 0.35, 0.1, 3.2, '#5d7d62'); window_(g, x + 0.35, 4.55, b - 0.7, 2.3); R(g, x, 0, 0.18, 7.2, '#5d7d62'); }
    for (const y of [3.75, 7.15]) { R(g, 0, y, w, 0.28, '#5d7d62'); for (let x = 0.1; x < w; x += 0.22) R(g, x, y + 0.3, 0.05, 0.7, '#b49a45'); R(g, 0, y + 1, w, 0.07, '#b49a45'); } };
  const majolica = (g, w) => { R(g, 0, 7.2, w, 16.6, '#e9e2d0'); for (let x = 0; x < w; x += 0.3) R(g, x, 7.2, 0.012, 16.6, 'rgba(90,80,60,0.18)'); for (let y = 7.2; y < 23.8; y += 0.3) R(g, 0, y, w, 0.012, 'rgba(90,80,60,0.18)');
    const n = 9, m = 2.6, b = (w - 2 * m) / n, leaf = (x, y, a, c) => { g.save(); g.translate(x, y); g.rotate(a); g.fillStyle = c; g.beginPath(); g.ellipse(0, 0, 0.34, 0.13, 0, 0, 7); g.fill(); g.restore(); };
    const flower = (x, y, r) => { dot(g, x, y, r, '#b8545e'); for (let i = 0; i < 6; i++) dot(g, x + Math.cos(i) * r * 0.75, y + Math.sin(i) * r * 0.75, r * 0.52, i % 2 ? '#c96b72' : '#b04452'); dot(g, x, y, r * 0.4, '#d98a8a'); };
    for (let i = 0; i <= n; i++) { const x = m + i * b;                                          // a climbing rose on every pier, thicker towards the top
      g.strokeStyle = '#6f8a4a'; g.lineWidth = 0.07; for (const k of [-1, 0, 1]) { g.beginPath(); g.moveTo(x + k * 0.12, 7.4); g.bezierCurveTo(x - k * 0.9, 12, x + k * 0.9, 16, x + k * 0.55, 21.4); g.stroke(); }
      for (let y = 9; y < 21; y += 0.85) leaf(x + (rnd() - 0.5) * 1.1, y, rnd() * 3, rnd() < 0.5 ? '#5f8a5a' : '#4d8078');
      for (let j = 0; j < 26; j++) { const t = Math.pow(rnd(), 0.55), y = 9 + t * 12.3; flower(x + (rnd() - 0.5) * (0.4 + t * 1.3), y, 0.1 + t * 0.2); }
      dot(g, x, 22.1, 0.62, '#4d8078'); dot(g, x, 22.1, 0.45, '#c8a24a'); dot(g, x, 22.1, 0.28, '#e9e2d0'); for (const k of [-0.3, 0, 0.3]) R(g, x + k - 0.04, 20.6, 0.08, 1, '#4d8078'); }
    for (let x = 0.3; x < w; x += 0.9) flower(x, 7.9 + (x * 7 % 1) * 0.4, 0.2);
    for (let i = 0; i < n; i++) for (let f = 0; f < 4; f++) window_(g, m + i * b + b * 0.2, 8.5 + f * 3.35, b * 0.6, 2.2);
    for (const x of [0.5, w - 2.1]) for (let f = 0; f < 5; f++) { R(g, x, 7.6 + f * 3.1, 1.6, 2.7, '#2c3430'); window_(g, x + 0.25, 7.7 + f * 3.1, 1.1, 2.2); } };
  const medallion = (g, x, y) => { dot(g, x, y, 0.72, '#b88a26'); dot(g, x, y, 0.62, '#e2bb4e'); g.fillStyle = '#b88a26'; g.beginPath(); g.ellipse(x + 0.04, y + 0.02, 0.2, 0.3, 0.2, 0, 7); g.fill(); g.strokeStyle = '#c79a30'; g.lineWidth = 0.05; for (let i = 0; i < 5; i++) { g.beginPath(); g.moveTo(x - 0.05, y + 0.3); g.quadraticCurveTo(x - 0.55, y + 0.25 - i * 0.12, x - 0.4 + i * 0.07, y - 0.5); g.stroke(); } };
  const golden = (g, w) => { R(g, 0, 7.2, w, 16.8, '#ede8d8'); const n = Math.round(w / 3), b = w / n;
    for (let i = 0; i < n; i++) { for (let f = 0; f < 4; f++) window_(g, i * b + b * 0.22, 8.4 + f * 3.4, b * 0.56, 2.25); R(g, i * b + b * 0.15, 21.2, b * 0.7, 0.14, '#cdc6b0'); }
    R(g, 0, 23, w, 0.12, '#c79a30');
    for (let i = 0; i <= n; i++) { const x = i * b; medallion(g, x, 19.9); g.strokeStyle = '#c79a30'; g.lineWidth = 0.06;
      for (const k of [-0.45, -0.22, 0, 0.22, 0.45]) { const low = 16.2 + Math.abs(k) * 2.4; g.beginPath(); g.moveTo(x + k * 0.6, 19.2); g.quadraticCurveTo(x + k * 1.4, 18, x + k, low); g.stroke(); for (let y = 18.6; y > low; y -= 0.45) dot(g, x + k, y, 0.08, '#d6ad3e'); dot(g, x + k, low, 0.15, '#e2bb4e'); }
      for (let j = 0; j < 7; j++) { const a = -1.2 + j * 0.4; g.beginPath(); g.moveTo(x, 20.6); g.lineTo(x + Math.sin(a) * 1.15, 20.6 + Math.cos(a) * 1.2); g.stroke(); dot(g, x + Math.sin(a) * 1.15, 20.6 + Math.cos(a) * 1.2, 0.11, '#e2bb4e'); } } };
  /* a group on the edge a-b of a ring (frame metres) that looks outward along its +z */
  const edge = (r, i, y0) => { const n = r.length / 2, e = (i + 1) % n, ax = r[i * 2], az = r[i * 2 + 1], bx = r[e * 2], bz = r[e * 2 + 1], w = Math.hypot(bx - ax, bz - az); let area = 0; for (let k = 0; k < n; k++) { const j = (k + 1) % n; area += r[k * 2] * r[j * 2 + 1] - r[j * 2] * r[k * 2 + 1]; }
    const s = area > 0 ? 1 : -1, nx = (bz - az) / w * s, nz = -(bx - ax) / w * s, g = new THREE.Group(); g.position.set((ax + bx) / 2, y0, (az + bz) / 2); g.rotation.y = Math.atan2(nx, nz); G.add(g); return { g, w }; };
  const house = (i, top, fronts, plain, paint, nShop) => { const r = ring(i), y0 = ground(i), n = r.length / 2;
    let area = 0; for (let k = 0; k < n; k++) { const j = (k + 1) % n; area += r[k * 2] * r[j * 2 + 1] - r[j * 2] * r[k * 2 + 1]; }
    const ccw = []; for (let k = 0; k < n; k++) { const q = area > 0 ? n - 1 - k : k; ccw.push(r[q * 2], r[q * 2 + 1]); }           // the order K.walls expects (as in cw() of pilgram.js)
    K.walls(G, ccw, y0 - 0.3, y0 + top, plain); K.cap(G, [ccw], y0 + top, K.stone(0x70757a)); K.cornice(G, ccw, y0 + top + 0.1, eave, 0.9, 0.5);
    for (let k = 0; k < n; k++) { const e = (k + 1) % n; if (Math.hypot(r[e * 2] - r[k * 2], r[e * 2 + 1] - r[k * 2 + 1]) < 10) continue; const { g, w } = edge(r, k, y0); if (!fronts(g, w)) { G.remove(g); continue; }
      const m = new THREE.Mesh(new THREE.PlaneGeometry(w, top), painting(w, top, (c, W) => { paint(c, W); shops(c, W, Math.round(W / 3.3)); })); m.position.set(0, top / 2, 0.12); m.receiveShadow = true; g.add(m);
      box(g, w + 0.6, 0.35, 1.5, eave, 0, top, 0.6);
      for (const y of [4.05, 7.45]) { box(g, w, 0.18, 0.85, green, 0, y, 0.5); box(g, w, 0.07, 0.07, gold, 0, y + 1.1, 0.88); for (let x = -w / 2 + 0.15; x < w / 2; x += 0.42) box(g, 0.05, 0.95, 0.05, green, x, y + 0.16, 0.88); }
      if (i === 227) { for (const x of [-w / 2 + 1.3, w / 2 - 1.3]) for (let f = 0; f < 5; f++) { const y = 7.55 + f * 3.1; box(g, 1.9, 0.16, 0.8, green, x, y, 0.5); box(g, 1.9, 0.06, 0.06, gold, x, y + 1, 0.86); for (let k2 = -0.9; k2 <= 0.9; k2 += 0.2) box(g, 0.04, 0.9, 0.04, green, x + k2, y + 0.14, 0.86); }
        for (let x = -w / 2 + 3; x < w / 2 - 2; x += 2.55) K.ball(g, x, top - 0.55, 0.35, 0.28, K.stone(0xd9d2bf), 1.1, 8); } } };
  const pale = K.facade({ B: 3.2, H: 3.4, base: 0xe9e3d0, night: 0.45 }, p => { p.win(1.6, 0.8, 1.1, 2.1, { wood: '#3f5a4a' }); });
  const faces = a => g => { const d = g.rotation.y, lz = Math.cos(d), lx = Math.sin(d); return a.some(([x, z]) => lx * x + lz * z > 0.9); };
  /* Majolikahaus faces the Wienzeile (the front of this frame); the Medaillonhaus the Wienzeile and Köstlergasse */
  const toward = bearing => { const d = (bearing - S.b) * Math.PI / 180; return [-Math.sin(d), Math.cos(d)]; };
  house(227, 23.4, faces([toward(164)]), pale, majolica);
  house(4168, 23.8, faces([toward(164), toward(58)]), pale, golden);
  /* the rounded corner of the Medaillonhaus with its open top storey, and the bronze figures calling from the roof */
  { const y0 = ground(4168), [cx, cz] = T(-532.6, 340.6), R0 = 4.4;
    const turret = K.facade({ B: 2.76, H: 3.4, base: 0xede8d8, night: 0.45 }, p => { p.win(1.38, 0.7, 1.15, 2.2, { wood: '#3f5a4a' }); p.band(3.2, 0.2, 1.08); });
    K.prism(G, K.reg(20, R0, cx, cz), y0 + 7.2, y0 + 20.8, turret, white); K.prism(G, K.reg(20, R0 + 0.15, cx, cz), y0 - 0.2, y0 + 7.2, K.facade({ B: 1.38, H: 3.6, base: 0x55755a, night: 0.8 }, p => { p.R(0.12, 0.3, 1.14, 3, '#1f2b2c'); }), green);
    for (const y of [4.1, 7.3]) { K.prism(G, K.reg(20, R0 + 0.7, cx, cz), y0 + y, y0 + y + 0.18, green, green); put(G, new THREE.TorusGeometry(R0 + 0.66, 0.05, 4, 40), gold, cx, y0 + y + 1.1, cz).rotation.x = Math.PI / 2; }
    K.cornice(G, K.reg(20, R0, cx, cz), y0 + 20.9, white, 0.5, 0.4); K.prism(G, K.reg(20, R0 - 0.9, cx, cz), y0 + 21, y0 + 24, K.stone(0x2b3230, 0.1), white);
    for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; cyl(G, 0.16, 0.18, 3, white, cx + Math.cos(a) * (R0 - 0.25), y0 + 21, cz + Math.sin(a) * (R0 - 0.25), 8); }
    K.prism(G, K.reg(20, R0 + 0.5, cx, cz), y0 + 24, y0 + 24.45, eave, eave);
    for (let i = 0; i < 4; i++) { const a = i / 4 * Math.PI * 2 + 0.7; box(G, 0.8, 0.9, 0.8, white, cx + Math.cos(a) * 3, y0 + 24.45, cz + Math.sin(a) * 3); FIG.person(G, cx + Math.cos(a) * 3, y0 + 25.35, cz + Math.sin(a) * 3, 1.25, bronze, {}); } }
};
