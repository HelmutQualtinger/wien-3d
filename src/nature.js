/* ---------------- Water, tram tracks, hedges and trees ---------------- */
let stepTrees = () => { };
let treeTop = () => 0;                      // (x, u, y, margin): top of a tree whose crown the point is in (or within the margin of), else 0
{
  const mk = c => new THREE.MeshStandardMaterial({ color: c, roughness: 0.16, metalness: 0.1, emissive: c, emissiveIntensity: 0.05, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
  const canal = mk(0x4d6b5c), pond = mk(0x3f7f86); canal.onBeforeCompile = pond.onBeforeCompile = sh => { Object.assign(sh.uniforms, SKY_U);      // the surface mirrors the sky, with small waves
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWp;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvWp = (modelMatrix * vec4(position, 1.0)).xyz;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vWp; uniform float uTime; ${SKY_GLSL}`).replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
      { vec3 V = normalize(vWp - cameraPosition); vec2 q = vWp.xz * 9.0; float a = texture2D(uNoise, q + uTime * 0.012).r - 0.5, b = texture2D(uNoise, q.yx * 0.7 - uTime * 0.009).r - 0.5; vec3 N = normalize(vec3(a * 0.10, 1.0, b * 0.10)), R = reflect(V, N);
        float fr = 0.12 + 0.88 * pow(1.0 - max(dot(-V, N), 0.0), 4.0); totalEmissiveRadiance += skyColour(normalize(vec3(R.x, abs(R.y) + 0.02, R.z))) * fr * 0.75; }`); };
  const stoneBed = new THREE.MeshStandardMaterial({ color: 0x9a9384, roughness: 0.95 });      // paved sides of the Wien, dry except at high water
  for (const w of DATA.water) { const s = new THREE.Shape(ringPts(w.o)); s.holes = w.h.map(h => new THREE.Path(ringPts(h))); const g = new THREE.ShapeGeometry(s); g.rotateX(-Math.PI / 2);
    if (w.s) { const p = g.attributes.position; for (let i = 0; i < p.count; i++) p.setY(i, (w.s[2] + (w.s[3] - w.s[2]) * Math.max(0, Math.min(1, (-p.getZ(i) / DM - w.s[0]) / (w.s[1] - w.s[0]))) - w.y) / 1000 * VE + (w.r === 3 ? 0.003 : 0)); g.computeVertexNormals(); }
    const m = new THREE.Mesh(g, w.r === 3 ? stoneBed : w.r ? canal : w.f || w.o.length < 160 && !(Math.abs(w.o[0]) > 9000) ? pond : canal); m.position.y = GROUND_Y + w.y / 1000 * VE + (w.f ? 0.004 : 0.001); m.receiveShadow = true; content.add(m); }
  // tram tracks: a strip of paving with two rails
  { const c = document.createElement('canvas'); c.width = 64; c.height = 8; const g = c.getContext('2d'); g.fillStyle = '#77736b'; g.fillRect(0, 0, 64, 8); for (const x of [9, 49]) { g.fillStyle = '#3c3b39'; g.fillRect(x - 1, 0, 8, 8); g.fillStyle = '#c9ccce'; g.fillRect(x + 1, 0, 4, 8); }
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; const pos = [], uv = [], idx = [];
    for (const l of DATA.trams) { const n = l.length / 2, h = 0.0105; let base = -1; const pts = [];
      for (let i = 0; i < n - 1; i++) { const ax = l[i * 2] * DM, au = l[i * 2 + 1] * DM, bx = l[i * 2 + 2] * DM, bu = l[i * 2 + 3] * DM, k = Math.max(1, Math.ceil(Math.hypot(bx - ax, bu - au) / 0.1)); for (let q = 0; q < k; q++) pts.push([ax + (bx - ax) * q / k, au + (bu - au) * q / k]); } pts.push([l[n * 2 - 2] * DM, l[n * 2 - 1] * DM]);
      pts.forEach(([x, u], i) => { const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)], L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = -(b[1] - a[1]) / L * h, nu = (b[0] - a[0]) / L * h;
        for (const s of [1, -1]) { pos.push(x + nx * s, Math.max(roadY(x, u) + 0.0052, meshY(x + nx * s, u + nu * s) + 0.003), -(u + nu * s)); uv.push(s > 0 ? 0 : 1, 0); } const o = pos.length / 3 - 2; if (i && !REINDL.inside(x * 100, u * 100) && !REINDL.inside(pts[i - 1][0] * 100, pts[i - 1][1] * 100)) idx.push(o - 2, o - 1, o, o - 1, o + 1, o); }); /* none over the Jonas-Reindl */ }
    const q = new THREE.BufferGeometry(); q.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); q.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); q.setIndex(idx); q.computeVertexNormals();
    const m = new THREE.Mesh(q, new THREE.MeshStandardMaterial({ map: t, roughness: 0.7, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 })); m.receiveShadow = true; m.renderOrder = 0.45; content.add(m); tileMesh(m, 6, 14); streetGroup.push(m); }
  // clipped hedges
  { const pos = [], idx = []; for (const l of DATA.hedges) { const h = l[0] * DM, w = 0.005; for (let i = 3; i < l.length - 1; i += 2) { const ax = l[i - 2] * DM, au = l[i - 1] * DM, bx = l[i] * DM, bu = l[i + 1] * DM, L = Math.hypot(bx - ax, bu - au); if (L < 1e-3) continue; const nx = -(bu - au) / L * w, nu = (bx - ax) / L * w, b = pos.length / 3;
      for (const [x, u] of [[ax + nx, au + nu], [ax - nx, au - nu], [bx + nx, bu + nu], [bx - nx, bu - nu]]) { const y = terrainY(x, u); pos.push(x, y - 0.002, -u, x, y + h, -u); } idx.push(b, b + 5, b + 1, b, b + 4, b + 5, b + 2, b + 3, b + 7, b + 2, b + 7, b + 6, b + 1, b + 5, b + 7, b + 1, b + 7, b + 3, b, b + 1, b + 3, b, b + 3, b + 2, b + 4, b + 7, b + 5, b + 4, b + 6, b + 7); } }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); const f = g.toNonIndexed(); f.computeVertexNormals(); const m = new THREE.Mesh(f, new THREE.MeshStandardMaterial({ color: 0x3f6b34, roughness: 1, side: THREE.DoubleSide })); m.castShadow = m.receiveShadow = true; content.add(m); }
  // trees of the city's tree register (via OpenStreetMap): full crowns near the camera, a light version farther off
  let seed = 7; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const tree = full => { const pos = [], col = [], c = new THREE.Color(), add = (g, hex, sh) => { g = g.index ? g.toNonIndexed() : g; const p = g.attributes.position; let lo = 1e9, hi = -1e9; for (let i = 0; i < p.count; i++) { lo = Math.min(lo, p.getY(i)); hi = Math.max(hi, p.getY(i)); }
      for (let i = 0; i < p.count; i++) { pos.push(p.getX(i), p.getY(i), p.getZ(i)); c.setHex(hex).multiplyScalar(sh ? 0.55 + 0.55 * (p.getY(i) - lo) / (hi - lo) + 0.12 * (rnd() - 0.5) : 1); col.push(c.r, c.g, c.b); } };
    add(new THREE.CylinderGeometry(0.018, 0.03, 0.42, full ? 7 : 3, 1, true).translate(0, 0.21, 0), 0x6b5845);
    if (full) { for (let i = 0; i < 4; i++) add(new THREE.CylinderGeometry(0.006, 0.013, 0.28, 4, 1, true).translate(0, 0.14, 0).rotateZ(0.7).rotateY(i * 1.57 + 0.4).translate(0, 0.34, 0), 0x6b5845);
      for (let i = 0; i < 9; i++) { const g = new THREE.IcosahedronGeometry(0.17 + 0.05 * rnd(), 1), p = g.attributes.position; const seen = new Map(); for (let k = 0; k < p.count; k++) { const q = [p.getX(k), p.getY(k), p.getZ(k)].map(v => v.toFixed(3)).join(); let f = seen.get(q); if (!f) seen.set(q, f = 0.78 + 0.44 * rnd()); p.setXYZ(k, p.getX(k) * f, p.getY(k) * f * 0.9, p.getZ(k) * f); }
        const a = i * 2.4, r = i < 6 ? 0.17 : 0.07; g.translate(Math.cos(a) * r, i < 6 ? 0.52 + 0.13 * (i % 3) : 0.72 + 0.09 * (i - 6), Math.sin(a) * r); add(g, [0x5d8a3c, 0x6b9a45, 0x54803a][i % 3], true); } }
    else add(new THREE.IcosahedronGeometry(0.31, 1).scale(1, 1.12, 1).translate(0, 0.64, 0), 0x5b873c, true);
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.computeVertexNormals(); return g; };
  const mt = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, side: THREE.DoubleSide, flatShading: true }), T = DATA.trees.filter((v, i, a) => !REINDL.inside(a[i - i % 3] / 10, a[i - i % 3 + 1] / 10, 2) && !inTrench(a[i - i % 3] / 10, a[i - i % 3 + 1] / 10, 2)), N = T.length / 3, M = new Float32Array(N * 16), X = new Float32Array(N), U = new Float32Array(N), mm = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(), tint = [];
  for (let i = 0; i < N; i++) { const x = X[i] = T[i * 3] * DM, u = U[i] = T[i * 3 + 1] * DM, h = T[i * 3 + 2] * DM, w = h * (0.75 + 0.35 * rnd()); q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), rnd() * 6.28); mm.compose(P(x, u, terrainY(x, u) - 0.001), q, s.set(w, h, w)).toArray(M, i * 16); tint.push(new THREE.Color().setHSL(0.24 + 0.05 * rnd(), 0.1, 0.8 + 0.2 * rnd())); }
  const pair = [true, false].map(f => { const m = new THREE.InstancedMesh(tree(f), mt, f ? 1200 : N); m.castShadow = m.receiveShadow = true; m.frustumCulled = false; m.count = 0; m.setColorAt(0, tint[0]); content.add(m); return m; });
  { const grid = new Map(), key = (i, j) => i * 100003 + j;
    for (let i = 0; i < N; i++) { const e = i * 16, w = Math.hypot(M[e], M[e + 1], M[e + 2]), h = Math.hypot(M[e + 4], M[e + 5], M[e + 6]), y = M[e + 13];
      const k = key(Math.floor(X[i] / 0.5), Math.floor(U[i] / 0.5)); let l = grid.get(k); if (!l) grid.set(k, l = []); l.push([X[i], U[i], 0.36 * w, y + 0.33 * h, y + 1.02 * h]); }
    treeTop = (x, u, y, m = 0.015) => { const a = Math.floor(x / 0.5), b = Math.floor(u / 0.5); let top = 0;
      for (let i = a - 1; i <= a + 1; i++) for (let j = b - 1; j <= b + 1; j++) for (const t of grid.get(key(i, j)) || []) if (y > t[3] - m && y < t[4] + m && Math.hypot(x - t[0], u - t[1]) < t[2] + m) top = Math.max(top, t[4]);
      return top; }; }
  const seen = new THREE.Vector3(1e9, 0, 0), here = new THREE.Vector3(), dir = new THREE.Vector3(), was = new THREE.Vector3();
  stepTrees = () => { content.worldToLocal(here.copy(camera.position)); camera.getWorldDirection(dir); if (here.distanceTo(seen) < 0.25 && dir.dot(was) > 0.985) return; seen.copy(here); was.copy(dir); const n = [0, 0];
    for (let i = 0; i < N; i++) { const dx = X[i] - here.x, dz = -U[i] - here.z, d = Math.hypot(dx, dz, here.y - 0.25); if (d > 0.8 && (dx * dir.x + dz * dir.z) < -0.4 * d && dir.y > -0.6) continue; let k = d < 1.7 && n[0] < 1200 ? 0 : 1; const o = n[k]++; pair[k].instanceMatrix.array.set(M.subarray(i * 16, i * 16 + 16), o * 16); tint[i].toArray(pair[k].instanceColor.array, o * 3); }
    pair.forEach((m, k) => { m.count = n[k]; m.instanceMatrix.needsUpdate = m.instanceColor.needsUpdate = true; }); };
  window.__trees = () => pair.map(m => m.count);
}
