/* ---------------- Tack of the Lipizzaner, formal dress of the Spanish Riding School: white buckskin saddle, red saddle cloth with gold border, gilded buckles, breastplate and crupper ----------------
 * Fitted to the skin of the model (metres, +z forward) by cutting it with planes; every vertex takes the bone weights of the nearest point of the coat,
 * so the tack follows all the clips like the skin does. */
function horseTack(scene) {
  scene.updateMatrixWorld(true);
  let coat = null; scene.traverse(o => { if (o.isSkinnedMesh && /Coat/i.test(o.material.name)) coat = o; }); if (!coat) return;
  const V = (x, y, z) => new THREE.Vector3(x, y, z), pa = coat.geometry.attributes.position, ix = coat.geometry.index;
  const P = Array.from({ length: pa.count }, (_, i) => coat.getVertexPosition(i, V(0, 0, 0)).applyMatrix4(coat.matrixWorld));
  /* ---- the skin cut by a plane: distance from c to the first skin in the direction of angle t (0 = up, or towards `up`) ---- */
  function cut(c, n, up = V(0, 1, 0), R = 0.6) {
    n = n.clone().normalize(); const a = up.clone().addScaledVector(n, -up.dot(n)).normalize(), b = new THREE.Vector3().crossVectors(n, a), seg = [], d = [0, 0, 0];
    for (let i = 0; i < ix.count; i += 3) {
      const q = [P[ix.getX(i)], P[ix.getX(i + 1)], P[ix.getX(i + 2)]];
      for (let k = 0; k < 3; k++) d[k] = (q[k].x - c.x) * n.x + (q[k].y - c.y) * n.y + (q[k].z - c.z) * n.z;
      if ((d[0] > 0) === (d[1] > 0) && (d[1] > 0) === (d[2] > 0)) continue;
      const h = []; for (let k = 0; k < 3; k++) { const j = (k + 1) % 3; if ((d[k] > 0) !== (d[j] > 0)) { const p = q[k].clone().lerp(q[j], d[k] / (d[k] - d[j])).sub(c); h.push(p.dot(a), p.dot(b)); } }
      if (Math.hypot(h[0], h[1]) < R || Math.hypot(h[2], h[3]) < R) seg.push(h);
    }
    let last = 0.1;
    const at = (t, off = 0) => {
      const x = Math.cos(t), y = Math.sin(t); let best = 1e9;
      for (const [x1, y1, x2, y2] of seg) { const ex = x2 - x1, ey = y2 - y1, det = ex * y - x * ey; if (Math.abs(det) < 1e-12) continue; const r = (ex * y1 - x1 * ey) / det, s = (x * y1 - x1 * y) / det; if (s >= -0.001 && s <= 1.001 && r > 0.015 && r < best) best = r; }
      if (best > R) best = last; else last = best;
      const dir = a.clone().multiplyScalar(x).addScaledVector(b, y);
      return { p: c.clone().addScaledVector(dir, best + off), dir };
    };
    return { at, n };
  }
  /* ---- shapes, in model space ---- */
  const parts = new Map();                                                     // material -> triangles
  const tri = (m, ...q) => { let l = parts.get(m); if (!l) parts.set(m, l = []); l.push(...q); };
  const quad = (m, a, b, c, d) => { tri(m, a, b, c); tri(m, a, c, d); };
  const grid = (m, rows) => { for (let i = 0; i + 1 < rows.length; i++) for (let j = 0; j + 1 < rows[i].length; j++) quad(m, rows[i][j], rows[i + 1][j], rows[i + 1][j + 1], rows[i][j + 1]); };
  const mat = (color, rough, metal = 0) => new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: metal, side: THREE.DoubleSide });
  const LEATHER = mat(0x17120f, 0.42), CLOTH = mat(0xa8101c, 0.8), GOLD = mat(0xe0b450, 0.34, 0.7), BUCKSKIN = mat(0xeee6cf, 0.7);
  const tube = (m, pts, r, seg = 40, rr = 6) => { const g = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), seg, r, rr).toNonIndexed(), p = g.attributes.position; for (let i = 0; i < p.count; i += 3) tri(m, V(0, 0, 0).fromBufferAttribute(p, i), V(0, 0, 0).fromBufferAttribute(p, i + 1), V(0, 0, 0).fromBufferAttribute(p, i + 2)); };
  const ring = (m, c, axis, r, t) => { const g = new THREE.TorusGeometry(r, t, 6, 18).toNonIndexed(); g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(V(0, 0, 1), axis.clone().normalize())); g.translate(c.x, c.y, c.z); const p = g.attributes.position; for (let i = 0; i < p.count; i += 3) tri(m, V(0, 0, 0).fromBufferAttribute(p, i), V(0, 0, 0).fromBufferAttribute(p, i + 1), V(0, 0, 0).fromBufferAttribute(p, i + 2)); };
  const strap = (m, C, w, t0 = 0, t1 = Math.PI * 2, off = 0.008, N = 56) => grid(m, Array.from({ length: N + 1 }, (_, i) => { const s = C.at(t0 + (t1 - t0) * i / N, off); return [s.p.clone().addScaledVector(C.n, -w / 2), s.p.clone().addScaledVector(C.n, w / 2)]; }));
  /* ---- bridle ---- */
  const A = V(0, 1.91, 1.05), B = V(0, 1.55, 1.31), D = B.clone().sub(A), head = t => cut(A.clone().addScaledVector(D, t), D, V(0, 0.6, 0.8), 0.22), deg = Math.PI / 180;
  strap(LEATHER, head(0.7), 0.032);                                             // noseband
  strap(CLOTH, head(0.17), 0.032, -105 * deg, 105 * deg);                     // browband
  strap(GOLD, head(0.17), 0.008, -55 * deg, 55 * deg, 0.012);
  strap(LEATHER, cut(V(0, 1.83, 1.06), V(0, -0.75, -0.65), V(0, 0.6, 0.8), 0.22), 0.022);      // crown piece and throatlatch
  const cuts = [0.04, 0.16, 0.28, 0.4, 0.52, 0.64, 0.76, 0.88].map(head), bit = [];
  for (const side of [1, -1]) {
    const pts = cuts.map(C => [C.at(side * 92 * deg, 0.012), C.n]);
    grid(LEATHER, pts.map(([s]) => [s.p.clone().add(V(0, 0.009, 0.013)), s.p.clone().add(V(0, -0.009, -0.013))]));      // cheek piece
    const e = pts[pts.length - 1][0]; for (const k of [3, 5]) ring(GOLD, cuts[k].at(side * 92 * deg, 0.022).p, V(1, 0, 0), 0.014, 0.005); const c = e.p.clone().addScaledVector(e.dir, 0.012); bit.push(c); ring(GOLD, c, V(1, 0, 0), 0.032, 0.006);
    ring(GOLD, cuts[1].at(side * 92 * deg, 0.022).p, V(1, 0, 0), 0.02, 0.006);
  }
  tube(GOLD, [bit[0], head(0.88).at(0, 0).p.lerp(head(0.88).at(Math.PI, 0).p, 0.55), bit[1]], 0.007, 12);
  /* ---- saddle cloth, saddle, girth ---- */
  const body = z => cut(V(0, 1.2, z), V(0, 0, 1), V(0, 1, 0), 0.6), zs = (z0, z1, n) => Array.from({ length: n + 1 }, (_, i) => z0 + (z1 - z0) * i / n), cache = new Map(), at = (z, t, off) => { let C = cache.get(z); if (!C) cache.set(z, C = body(z)); return C.at(t, off).p; };
  const patch = (m, z0, z1, t0, t1, off, nz = 14, nt = 24) => grid(m, zs(z0, z1, nz).map((z, i) => Array.from({ length: nt + 1 }, (_, j) => at(z, t0(i / nz) + (t1(i / nz) - t0(i / nz)) * j / nt, off(i / nz, j / nt)))));
  const corner = u => 1 - 0.3 * Math.pow(Math.max(0, Math.abs(u - 0.5) * 2 - 0.6) / 0.4, 2);       // rounded corners of the cloth
  patch(CLOTH, -0.24, 0.43, u => -108 * deg * corner(u), u => 108 * deg * corner(u), () => 0.01, 16, 40);
  for (const [inset, r] of [[0, 0.01], [1, 0.005]]) { const z0 = -0.24 + inset * 0.035, z1 = 0.43 - inset * 0.035, th = e => (108 - inset * 7) * deg * corner(e);
    for (const s of [1, -1]) tube(GOLD, zs(z0, z1, 16).map((z, i) => at(z, s * th(i / 16), 0.013)), r, 48);
    for (const [z, e] of [[z0, 0], [z1, 1]]) tube(GOLD, Array.from({ length: 25 }, (_, j) => at(z, (j / 24 * 2 - 1) * th(e), 0.013)), r, 48); }
  for (const s of [1, -1]) ring(GOLD, at(-0.12, s * 82 * deg, 0.014), V(s, 0.15, 0), 0.035, 0.007);                                   // crest on the cloth
  const seat = (u, v) => 0.022 + 0.06 * Math.pow(1 - u, 3) * (1 - Math.abs(v - 0.5)) + 0.045 * Math.pow(u, 4) * (1 - Math.abs(v - 0.5));    // cantle behind, pommel in front
  patch(BUCKSKIN, -0.12, 0.33, () => -40 * deg, () => 40 * deg, seat, 18, 18);
  const UNDER = 0.008;                                                          // the panels: walls from the edge of the seat down onto the cloth
  for (const s of [1, -1]) grid(BUCKSKIN, zs(-0.12, 0.33, 18).map((z, i) => [at(z, s * 40 * deg, UNDER), at(z, s * 40 * deg, seat(i / 18, s > 0 ? 1 : 0))]));
  for (const [z, e] of [[-0.12, 0], [0.33, 1]]) grid(BUCKSKIN, Array.from({ length: 19 }, (_, j) => { const t = (j / 18 * 2 - 1) * 40 * deg; return [at(z, t, UNDER), at(z, t, seat(e, j / 18))]; }));
  for (const s of [1, -1]) {
    tube(BUCKSKIN, zs(-0.12, 0.33, 18).map((z, i) => at(z, s * 40 * deg, seat(i / 18, s > 0 ? 1 : 0) - 0.006)), 0.018, 36);
    patch(BUCKSKIN, 0.02, 0.34, u => s * 36 * deg, u => s * (68 + 20 * Math.sin(Math.PI * (0.25 + 0.6 * u))) * deg, () => 0.017, 8, 10);      // flap
    const top = at(0.2, s * 62 * deg, 0.028), low = at(0.17, s * 90 * deg, 0.026);
    tube(BUCKSKIN, [top, top.clone().lerp(low, 0.5).add(V(s * 0.012, 0, 0)), low], 0.009, 10); ring(GOLD, low.clone().add(V(s * 0.006, -0.045, 0)), V(1, 0, 0), 0.042, 0.008);      // stirrup, run up
  }
  for (const [z, e] of [[-0.12, 0], [0.33, 1]]) tube(BUCKSKIN, Array.from({ length: 19 }, (_, j) => at(z, (j / 18 * 2 - 1) * 40 * deg, seat(e, j / 18))), 0.012, 36);
  patch(BUCKSKIN, 0.23, 0.31, () => -Math.PI, () => Math.PI, () => 0.006, 4, 72);      // girth, each edge on its own cut of the belly
  /* ---- reins to the pommel, side reins to the girth ---- */
  for (const s of [1, -1]) {
    const i = s > 0 ? (bit[0].x > 0 ? 0 : 1) : (bit[0].x > 0 ? 1 : 0), b = bit[i], mid = (z, y, off) => cut(V(0, y, z), V(0, -0.55, 0.83), V(0, 1, 0), 0.4).at(s * 100 * deg, off).p;
    tube(LEATHER, [b, mid(0.93, 1.66, 0.035), mid(0.67, 1.47, 0.03), at(0.34, s * 14 * deg, 0.065)], 0.008, 48);
    const g = at(0.27, s * 92 * deg, 0.02); tube(LEATHER, [b, mid(0.92, 1.5, 0.045), at(0.62, s * 93 * deg, 0.05), at(0.44, s * 93 * deg, 0.045), g], 0.01, 56);
  }
  /* ---- breastplate round the base of the neck and crupper to the tail, with gilded bosses ---- */
  const chest = cut(V(0, 1.24, 0.6), V(0, 0.76, 0.65), V(0, 1, 0), 0.5);
  strap(BUCKSKIN, chest, 0.05, 0, Math.PI * 2, 0.008, 72); for (const off of [-0.022, 0.022]) tube(GOLD, Array.from({ length: 73 }, (_, i) => chest.at(i / 72 * Math.PI * 2, 0.012).p.addScaledVector(chest.n, off)), 0.004, 96);
  const boss = (p, dir, r) => { ring(GOLD, p, dir, r, r * 0.35); ring(GOLD, p, dir, r * 0.45, r * 0.4); };
  for (const t of [180, 120, -120]) { const q = chest.at(t * deg, 0.018); boss(q.p, q.dir, t === 180 ? 0.04 : 0.024); }
  const back = zs(-0.68, -0.12, 14);
  grid(BUCKSKIN, back.map(z => { const p = at(z, 0, 0.007); return [p.clone().add(V(-0.022, -0.002, 0)), p, p.clone().add(V(0.022, -0.002, 0))]; }));
  for (const z of [-0.6, -0.46, -0.32]) boss(at(z, 0, 0.012), V(0, 1, 0), 0.024);
  const hip = z => Array.from({ length: 25 }, (_, j) => at(z, (j / 24 * 2 - 1) * 82 * deg, 0.009)); tube(BUCKSKIN, hip(-0.5), 0.01, 64);
  for (const s of [1, -1]) boss(at(-0.5, s * 80 * deg, 0.015), V(s, 0.2, 0), 0.028);
  /* ---- bind to the skeleton ---- */
  const cell = 0.05, hash = new Map(), key = (i, j, k) => (i + 64) * 16384 + (j + 64) * 128 + (k + 64);
  P.forEach((p, n) => { const k = key(Math.floor(p.x / cell), Math.floor(p.y / cell), Math.floor(p.z / cell)); let l = hash.get(k); if (!l) hash.set(k, l = []); l.push(n); });
  const near = q => { const i = Math.floor(q.x / cell), j = Math.floor(q.y / cell), k = Math.floor(q.z / cell); let best = -1, bd = 1e9;
    for (let r = 1; r < 8 && best < 0; r++) for (let a = -r; a <= r; a++) for (let b = -r; b <= r; b++) for (let c = -r; c <= r; c++) for (const n of hash.get(key(i + a, j + b, k + c)) || []) { const d = P[n].distanceToSquared(q); if (d < bd) { bd = d; best = n; } }
    return Math.max(0, best); };
  const sk = coat.skeleton, si = coat.geometry.attributes.skinIndex, sw = coat.geometry.attributes.skinWeight, inverse = new Map(), m4 = new THREE.Matrix4();
  const bones = sk.bones.map((b, i) => new THREE.Matrix4().multiplyMatrices(coat.matrixWorld, coat.bindMatrixInverse).multiply(b.matrixWorld).multiply(sk.boneInverses[i]).multiply(coat.bindMatrix));
  const toLocal = n => { let M = inverse.get(n); if (M) return M; const e = new Array(16).fill(0); let sum = 0;
    for (let k = 0; k < 4; k++) { const w = sw.getComponent(n, k); if (!w) continue; sum += w; const q = bones[si.getComponent(n, k)].elements; for (let j = 0; j < 16; j++) e[j] += q[j] * w; }
    inverse.set(n, M = new THREE.Matrix4().fromArray(e.map(v => v / (sum || 1))).invert()); return M; };
  for (const [material, list] of parts) {
    const pos = new Float32Array(list.length * 3), I = new Uint16Array(list.length * 4), W = new Float32Array(list.length * 4);
    list.forEach((q, v) => { const n = near(q), p = q.clone().applyMatrix4(toLocal(n)); pos.set([p.x, p.y, p.z], v * 3); let sum = 0; for (let k = 0; k < 4; k++) sum += sw.getComponent(n, k);
      for (let k = 0; k < 4; k++) { I[v * 4 + k] = si.getComponent(n, k); W[v * 4 + k] = sw.getComponent(n, k) / (sum || 1); } });
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('skinIndex', new THREE.BufferAttribute(I, 4)); g.setAttribute('skinWeight', new THREE.BufferAttribute(W, 4)); g.computeVertexNormals();
    const mesh = new THREE.SkinnedMesh(g, material); mesh.name = 'tack'; mesh.position.copy(coat.position); mesh.quaternion.copy(coat.quaternion); mesh.scale.copy(coat.scale); mesh.castShadow = true; mesh.frustumCulled = false;
    coat.parent.add(mesh); mesh.updateMatrixWorld(true); mesh.bind(sk, coat.bindMatrix);
  }
}
