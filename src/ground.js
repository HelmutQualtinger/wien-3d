/* ---------------- Jonas-Reindl (Schottentor): the ground is left open over the oval of the two-storey tram loop and over its ramp (metres; see reindl.js) ---------------- */
const REINDL = { x: -400, u: 2171, a: [0.829, 0.559], h: 11.2, r: 25.5, ramp: [-400, 2251, -462, 2340, 4.2],
  inside(x, u, m = 0) { const seg = (ax, au, bx, bu) => { const dx = bx - ax, du = bu - au, t = Math.max(0, Math.min(1, ((x - ax) * dx + (u - au) * du) / (dx * dx + du * du))); return Math.hypot(x - ax - dx * t, u - au - du * t); };
    const [cx, cu] = this.a, h = this.h, [ax, au, bx, bu, w] = this.ramp; return seg(this.x - cx * h, this.u - cu * h, this.x + cx * h, this.u + cu * h) < this.r + m || seg(ax, au, bx, bu) < w + m; } };
/* ---------------- Stadtbahn station Pilgramgasse: the ground is left open over the station cutting and the Wien river (pilgram.js); rectangles in the frame of the sight, metres ---------------- */
const PILGRAM = { x: -943, u: -262, b: 19, rects: [[-6, 31, -62, 35], [13, 31, 35, 64]] };
/* the Palmenhaus stands on its terrace against the bastion: the ground under it is kept below its floor (28.6 m) */
{ const B = 232 * Math.PI / 180, c = Math.cos(B), n = Math.sin(B);
  for (let j = 0; j < TER.nu; j++) for (let i = 0; i < TER.nx; i++) { const dx = (TER.x0 + i * TER.step) / 10 + 3, du = (TER.u0 + j * TER.step) / 10 - 1157, x = -dx * c + du * n, z = dx * n + du * c;
    if (x > -88 && x < 48 && z > -19 && z < 10) TER.z[j * TER.nx + i] = Math.min(TER.z[j * TER.nx + i], 282); } }
/* ---------------- U4 beside the Wien from Pilgramgasse to Kettenbrückengasse: the ground is open over the cutting and the station (wienzeile.js).
 * TRENCH: pieces of the middle line between the tracks, metres: [x0, u0, x1, u1, half width, is station] ---------------- */
const TRENCH = (() => {
  const [A, B] = WZ.t, near = p => { let best = null, d = 1e9; for (let i = 1; i < B.length; i++) { const [ax, au] = B[i - 1], [bx, bu] = B[i], t = Math.max(0, Math.min(1, ((p[0] - ax) * (bx - ax) + (p[1] - au) * (bu - au)) / ((bx - ax) ** 2 + (bu - au) ** 2 || 1))), x = ax + (bx - ax) * t, u = au + (bu - au) * t, e = Math.hypot(p[0] - x, p[1] - u); if (e < d) { d = e; best = [x, u]; } } return [best, d]; };
  const P = [], out = [];
  for (let i = 1; i < A.length; i++) { const [ax, au] = A[i - 1], [bx, bu] = A[i], n = Math.max(1, Math.ceil(Math.hypot(bx - ax, bu - au) / 3)); for (let k = 0; k < n; k++) { const p = [ax + (bx - ax) * k / n, au + (bu - au) * k / n], [q, d] = near(p); P.push([(p[0] + q[0]) / 2, (p[1] + q[1]) / 2, d]); } }
  const kind = ([x, u]) => u > -155 && u < 161 ? 0 : x > -737 && x < -610 && u > 200 ? 1 : -1;
  for (let i = 0; i < P.length;) { const k = kind(P[i]); if (k < 0) { i++; continue; } let j = i; while (j + 1 < P.length && kind(P[j + 1]) === k && Math.hypot(P[j + 1][0] - P[i][0], P[j + 1][1] - P[i][1]) < 11) j++;
    const e = Math.min(P.length - 1, kind(P[j + 1] || [0, 0]) === k ? j + 1 : j); if (e > i) out.push([P[i][0], P[i][1], P[e][0], P[e][1], k ? 7.4 : P[i][2] / 2 + 2.3, k]); i = e > j ? e : j + 1; }
  return out; })();
const inTrench = (x, u, m = 0) => TRENCH.some(([ax, au, bx, bu, w]) => { const l = Math.hypot(bx - ax, bu - au), t = ((x - ax) * (bx - ax) + (u - au) * (bu - au)) / l; return t > -m - 0.3 && t < l + m + 0.3 && Math.abs((x - ax) * (bu - au) - (u - au) * (bx - ax)) / l < w + m; });
/* around the station Pilgramgasse the ground is levelled to the bridge (20 m), fading out over 40 m: the height data there jumps at the river */
{ const b = PILGRAM.b * Math.PI / 180, c = Math.cos(b), n = Math.sin(b);
  for (let j = 0; j < TER.nu; j++) for (let i = 0; i < TER.nx; i++) { const dx = (TER.x0 + i * TER.step) / 10 - PILGRAM.x, du = (TER.u0 + j * TER.step) / 10 - PILGRAM.u, x = -dx * c + du * n, z = dx * n + du * c;
    const t = Math.min(1, Math.max(0, -60 - x, x - 70, -90 - z, z - 110) / 90), k = j * TER.nx + i; if (t < 1) TER.z[k] = 200 + (TER.z[k] - 200) * t; } }
/* sights that stood clear of a slope (the Oberes Belvedere by more than 3 m at its sides): the ground is raised to their floor under them and 12 m around, running out over 40 m */
for (const key of ['belvo', 'belvu', 'neueb', 'schweiz', 'rupr']) { const S = DATA.sites[key]; if (!S) continue; const b = S.b * Math.PI / 180, c = Math.cos(b), n = Math.sin(b), Y = Math.round(S.y * 10);
  for (const [r] of S.out) { const P = []; for (let i = 0; i < r.length; i += 2) P.push([S.x - r[i] * c + r[i + 1] * n, S.u + r[i] * n + r[i + 1] * c]);
    const x0 = Math.min(...P.map(p => p[0])) - 52, x1 = Math.max(...P.map(p => p[0])) + 52, u0 = Math.min(...P.map(p => p[1])) - 52, u1 = Math.max(...P.map(p => p[1])) + 52;
    for (let j = 0; j < TER.nu; j++) for (let i = 0; i < TER.nx; i++) { const x = (TER.x0 + i * TER.step) / 10, u = (TER.u0 + j * TER.step) / 10, k = j * TER.nx + i; if (x < x0 || x > x1 || u < u0 || u > u1 || TER.z[k] >= Y) continue;
      let d = 1e9, inside = false; for (let a = 0, e = P.length - 1; a < P.length; e = a++) { const p = P[a], q = P[e], dx = q[0] - p[0], du = q[1] - p[1], t = Math.max(0, Math.min(1, ((x - p[0]) * dx + (u - p[1]) * du) / (dx * dx + du * du || 1)));
        d = Math.min(d, Math.hypot(x - p[0] - dx * t, u - p[1] - du * t)); if ((p[1] > u) !== (q[1] > u) && x < dx * (u - p[1]) / du + p[0]) inside = !inside; }
      const f = inside ? 1 : 1 - Math.max(0, d - 12) / 40; if (f > 0) TER.z[k] = Math.round(TER.z[k] + (Y - TER.z[k]) * f); } } }
/* ---------------- Ground: terrain grid (10 m) with a painted map of parks, paths, squares and pavements; a coarse skirt and the hills of the Vienna Woods outside ---------------- */
{
  const nx = TER.nx, nu = TER.nu, X0 = TER.x0, U0 = TER.u0, WX = (nx - 1) * TER.step, WU = (nu - 1) * TER.step;
  const CW = LITE ? 2048 : 4096, CH = Math.min(renderer.capabilities.maxTextureSize, LITE ? 2560 : 5120), cv = document.createElement('canvas'); cv.width = CW; cv.height = CH;
  { const g = cv.getContext('2d'), X = x => (x - X0) / WX * CW, Y = u => CH - (u - U0) / WU * CH, S = CW / WX;
    const ring = r => { for (let i = 0; i < r.length; i += 2) g[i ? 'lineTo' : 'moveTo'](X(r[i]), Y(r[i + 1])); g.closePath(); };
    const area = (rs, col) => { g.beginPath(); rs.forEach(ring); g.fillStyle = col; g.fill('evenodd'); };
    const line = (p, from, w, col) => { g.beginPath(); for (let i = from; i < p.length; i += 2) g[i > from ? 'lineTo' : 'moveTo'](X(p[i]), Y(p[i + 1])); g.lineWidth = Math.max(1, w * S); g.strokeStyle = col; g.stroke(); };
    g.lineCap = g.lineJoin = 'round'; g.fillStyle = '#aea89b'; g.fillRect(0, 0, CW, CH);
    for (const r of DATA.squares) area([r], '#beb6a7');
    const size = p => { let a = 0; const r = p[1]; for (let i = 0, j = r.length - 2; i < r.length; j = i, i += 2) a += r[j] * r[i + 1] - r[i] * r[j + 1]; return Math.abs(a); };
    const L = PARKS.map(p => [size(p), p]).sort((a, b) => b[0] - a[0]);
    for (const [, p] of L) if (p[0] === 0) area(p.slice(1), '#8fa86c');
    DATA.streets.forEach((l, i) => line(l, 0, DATA.sw[i] + 50, '#a5a097'));                       // pavements
    for (const [, p] of L) if (p[0] === 1) area(p.slice(1), '#769f51');
    for (const p of DATA.paths) if (!p[1]) line(p, 2, Math.max(p[0], 18), '#cdbf9f');
    for (const p of DATA.paths) if (p[1]) line(p, 2, p[0], '#bfb7a9');
    g.globalAlpha = 0.10; g.strokeStyle = '#5a5348'; g.lineWidth = 1; g.globalAlpha = 1; }
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  const pos = new Float32Array(nx * nu * 3), uv = new Float32Array(nx * nu * 2), idx = new Uint32Array((nx - 1) * (nu - 1) * 6);
  for (let j = 0; j < nu; j++) for (let i = 0; i < nx; i++) { const n = j * nx + i;
    pos[n * 3] = (X0 + i * TER.step) * DM; pos[n * 3 + 1] = GROUND_Y + TER.z[n] / 1000 * VE; pos[n * 3 + 2] = -(U0 + j * TER.step) * DM; uv[n * 2] = i / (nx - 1); uv[n * 2 + 1] = j / (nu - 1); }
  const [CUT, DRY] = DATA.cut || [[], []], gone = new Set(CUT);                                       // river channels: these cells are replaced by their dry pieces
  let q = 0; for (let j = 0; j < nu - 1; j++) for (let i = 0; i < nx - 1; i++) { if (gone.has(j * nx + i)) continue; const a = j * nx + i, b = a + 1, c = a + nx, d = c + 1; idx[q++] = a; idx[q++] = b; idx[q++] = c; idx[q++] = b; idx[q++] = d; idx[q++] = c; }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); g.setIndex(new THREE.BufferAttribute(idx, 1)); g.computeVertexNormals();
  const tm = new THREE.Mesh(g, cityShader(new THREE.MeshStandardMaterial({ map: tex, roughness: 0.95 }), 'ground')); tm.receiveShadow = true; tm.renderOrder = 0.5; content.add(tm); tileMesh(tm, 6);
  if (DRY.length) { const p = [], t = [], n = [], ix = [], N = g.attributes.normal, V = r => { const o = []; for (let i = 0; i < r.length; i += 2) o.push(new THREE.Vector2(r[i] / 1e4, r[i + 1] / 1e4)); return o; };
    for (const rs of DRY) { const [o, ...h] = rs.map(V), b = p.length / 3, all = [o, ...h].flat(); for (const f of THREE.ShapeUtils.triangulateShape(o, h)) ix.push(b + f[0], b + f[1], b + f[2]);
      for (const { x, y: u } of all) { p.push(x, meshY(x, u), -u); t.push((x * 1000 - X0) / WX, (u * 1000 - U0) / WU); const k = Math.max(0, Math.min(nu - 1, Math.round((u * 1000 - U0) / TER.step))) * nx + Math.max(0, Math.min(nx - 1, Math.round((x * 1000 - X0) / TER.step))); if (N.getY(k) > 0.3) n.push(N.getX(k), N.getY(k), N.getZ(k)); else n.push(0, 1, 0); } }
    const e = new THREE.BufferGeometry(); e.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); e.setAttribute('uv', new THREE.Float32BufferAttribute(t, 2)); e.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3)); e.setIndex(ix);
    const m = new THREE.Mesh(e, tm.material); m.receiveShadow = true; m.renderOrder = 0.5; content.add(m); }
  // outside the grid: a coarse surface that follows the height of the edge
  const axis = (a, n) => { const e = a + (n - 1) * 0.1, o = []; for (const d of [150, 90, 50, 25, 14, 8, 4, 2]) o.push(a - d); for (let i = 0; i < n - 1; i += 4) o.push(a + i * 0.1); o.push(e); for (const d of [2, 4, 8, 14, 25, 50, 90, 150]) o.push(e + d); return o; };
  const ax = axis(X0 * DM, nx), au = axis(U0 * DM, nu), sp = [], si = [], inX = v => v >= X0 * DM - 1e-6 && v <= (X0 + WX) * DM + 1e-6, inU = v => v >= U0 * DM - 1e-6 && v <= (U0 + WU) * DM + 1e-6;
  for (const u of au) for (const x of ax) sp.push(x, terrainY(x, u) - 0.0005, -u);
  for (let j = 0; j < au.length - 1; j++) for (let i = 0; i < ax.length - 1; i++) { if (inX(ax[i]) && inX(ax[i + 1]) && inU(au[j]) && inU(au[j + 1])) continue; const a = j * ax.length + i, b = a + 1, c = a + ax.length, d = c + 1; si.push(a, b, c, b, d, c); }
  const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.Float32BufferAttribute(sp, 3)); sg.setIndex(si); sg.computeVertexNormals();
  const sm = new THREE.Mesh(sg, cityShader(new THREE.MeshStandardMaterial({ color: 0x9d9d88, roughness: 1 }), 'ground')); sm.receiveShadow = true; content.add(sm);
  // Wienerwald: hills from the south-west over the west to the north (Kahlenberg, Leopoldsberg)
  const hp = [], hi = [], A = 120, K = 10; let seed = 5; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647, n1 = Array.from({ length: 24 }, rnd), n2 = Array.from({ length: 50 }, rnd);
  const nz = (t, a) => { const f = t * a.length, i = Math.floor(f), k = f - i; return a[i % a.length] * (1 - k) + a[(i + 1) % a.length] * k; };
  for (let k = 0; k < K; k++) for (let i = 0; i <= A; i++) { const t = i / A, an = t * Math.PI * 2, west = Math.max(0, Math.cos(an - Math.PI * 0.86)), r = 62 + k * 9, up = Math.sin(Math.min(1, k / 6) * Math.PI / 2);
    hp.push(Math.cos(an) * r, FAR_Y - 0.02 + up * (0.12 + west ** 1.5 * (1.1 + 2.0 * nz(t, n1) + 0.8 * nz(t, n2) * (k % 3) / 2)), -(MID_U + Math.sin(an) * r)); }
  for (let k = 0; k < K - 1; k++) for (let i = 0; i < A; i++) { const a = k * (A + 1) + i, b = a + 1, c = a + A + 1, d = c + 1; hi.push(a, c, b, b, c, d); }
  const hg = new THREE.BufferGeometry(); hg.setAttribute('position', new THREE.Float32BufferAttribute(hp, 3)); hg.setIndex(hi); hg.computeVertexNormals();
  content.add(new THREE.Mesh(hg, new THREE.MeshStandardMaterial({ color: 0x5f7a4c, roughness: 1, side: THREE.DoubleSide })));
}
