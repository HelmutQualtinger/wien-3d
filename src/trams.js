/* ---------------- A Viennese car of the 1940s (metres; x along the car, y from the rail): two axles, red and cream, lantern roof. motor: with bow collector, headlamps and line disc; else a trailer ---------------- */
function oldTramGeo(motor) {
  const q = [], paint = (g, hex, glow = 0) => { g = g.index ? g.toNonIndexed() : g; const c = new THREE.Color(hex), n = g.attributes.position.count, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) c.toArray(a, i * 3); g.setAttribute('color', new THREE.BufferAttribute(a, 3)); g.setAttribute('aGlow', new THREE.BufferAttribute(new Float32Array(n).fill(glow), 1)); q.push(g); };
  const bx = (w, h, d, x, y, z, hex, glow) => paint(new THREE.BoxGeometry(w, h, d).translate(x, y, z), hex, glow);
  const cy = (r, h, x, y, z, hex, glow, axis) => { const g = new THREE.CylinderGeometry(r, r, h, 14); if (axis === 'x') g.rotateZ(Math.PI / 2); if (axis === 'z') g.rotateX(Math.PI / 2); paint(g.translate(x, y, z), hex, glow); };
  const rod = (a, b, r, hex) => { const A = new THREE.Vector3(...a), d = new THREE.Vector3(...b).sub(A), g = new THREE.CylinderGeometry(r, r, d.length(), 5); g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.clone().normalize())); A.addScaledVector(d, 0.5); paint(g.translate(A.x, A.y, A.z), hex); };
  /* a slab with the plan of the car: the platforms narrow towards both ends */
  const slab = (y0, y1, hex, glow, k = 0) => { const L = 5.1 - k, W = 1.1 - k, s = new THREE.Shape(), P = [[-L, -W * 0.62], [-L + 0.8, -W], [L - 0.8, -W], [L, -W * 0.62], [L, W * 0.62], [L - 0.8, W], [-L + 0.8, W], [-L, W * 0.62]];
    P.forEach(([x, z], i) => s[i ? 'lineTo' : 'moveTo'](x, z)); const g = new THREE.ExtrudeGeometry(s, { depth: y1 - y0, bevelEnabled: false }); g.rotateX(-Math.PI / 2); paint(g.translate(0, y0, 0), hex, glow); };
  const RED = 0xa8141c, CREAM = 0xeadfbe, BLACK = 0x1d1c1a, ROOF = 0x6e6a62, GLASS = 0x2a2c28, WOOD = 0x7a5230;
  /* running gear */
  for (const x of [-1.8, 1.8]) for (const z of [-0.74, 0.74]) { cy(0.38, 0.12, x, 0.38, z, BLACK, 0, 'z'); cy(0.12, 0.2, x, 0.38, z, 0x55504a, 0, 'z'); }
  for (const z of [-0.84, 0.84]) bx(4.8, 0.22, 0.1, 0, 0.5, z, BLACK);
  slab(0.62, 0.82, BLACK, 0, 0.08);
  for (const e of [-1, 1]) { bx(0.1, 0.12, 1.3, e * 4.75, 0.34, 0, 0x3a3631); bx(0.9, 0.14, 0.12, e * 5.45, 0.66, 0, BLACK); }
  /* body: red sides, cream waist, windows with wooden frames, cream head board */
  slab(0.82, 1.82, RED); slab(1.82, 1.94, CREAM, 0, -0.015); slab(1.94, 2.82, GLASS, 0.55, 0.03); slab(2.82, 3.14, CREAM);
  for (let x = -3.3; x <= 3.31; x += 0.825) for (const z of [-1.08, 1.08]) bx(0.13, 0.9, 0.05, x, 2.38, z, CREAM);
  for (const z of [-1.085, 1.085]) { bx(6.6, 0.07, 0.04, 0, 2.62, z, WOOD); bx(6.6, 0.05, 0.03, 0, 1.0, z, CREAM); bx(6.6, 0.05, 0.03, 0, 1.68, z, CREAM); }
  for (const e of [-1, 1]) { for (const z of [-0.68, 0, 0.68]) bx(0.05, 0.9, 0.09, e * 5.09, 2.38, z, CREAM);
    for (const z of [-1, 1]) { bx(0.82, 1.98, 0.04, e * 3.88, 1.83, z * 1.1, 0x35231a); bx(0.66, 0.8, 0.03, e * 3.88, 2.34, z * 1.13, GLASS, 0.55); bx(0.06, 1.98, 0.05, e * 3.88, 1.83, z * 1.13, WOOD);
      for (const d of [-0.46, 0.46]) rod([e * 3.88 + d, 1.0, z * 1.18], [e * 3.88 + d, 2.3, z * 1.18], 0.022, 0xc9a54a);
      bx(1.0, 0.07, 0.24, e * 3.88, 0.5, z * 1.12, WOOD); } }
  /* roof with the raised lantern and its small lights */
  slab(3.14, 3.22, ROOF, 0, -0.04); slab(3.22, 3.32, ROOF, 0, 0.16);
  bx(7.0, 0.32, 1.25, 0, 3.47, 0, CREAM); for (let x = -3.0; x <= 3.01; x += 0.75) for (const z of [-0.63, 0.63]) bx(0.5, 0.15, 0.02, x, 3.48, z, GLASS, 0.55);
  bx(7.5, 0.09, 1.45, 0, 3.68, 0, ROOF);
  if (motor) {
    /* bow collector (Lyrabuegel), headlamps, line disc with its letter at both ends */
    for (const z of [-1, 1]) { rod([0, 3.72, z * 0.35], [0.1, 4.35, z * 0.22], 0.035, BLACK); rod([0.1, 4.35, z * 0.22], [0.28, 4.95, z * 0.62], 0.035, BLACK); }
    rod([0.28, 4.95, -0.8], [0.28, 4.95, 0.8], 0.04, BLACK); bx(1.0, 0.08, 0.9, 0, 3.76, 0, BLACK);
    for (const e of [-1, 1]) { cy(0.19, 0.14, e * 5.13, 1.28, 0, BLACK, 0, 'x'); cy(0.14, 0.05, e * 5.21, 1.28, 0, 0xfff2c8, 1, 'x');
      cy(0.43, 0.06, e * 4.6, 3.78, 0, BLACK, 0, 'x'); cy(0.38, 0.1, e * 4.6, 3.78, 0, 0xf6f1dc, 0.7, 'x');
      const X = e * 4.665, D = [[-0.12, -0.22], [-0.12, 0.22], [0.05, 0.2], [0.15, 0.09], [0.15, -0.09], [0.05, -0.2], [-0.12, -0.22]];      // the letter D, a line on the Ring
      for (let i = 1; i < D.length; i++) rod([X, 3.78 + D[i - 1][1], -e * D[i - 1][0]], [X, 3.78 + D[i][1], -e * D[i][0]], 0.03, BLACK); }
  } else for (const e of [-1, 1]) cy(0.09, 0.06, e * 5.13, 1.2, 0.45, 0xff3824, 0.8, 'x');
  return mergeGeometries(q);
}
function oldTramMat() {
  const mt = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.45, metalness: 0.1 }); mt.onBeforeCompile = sh => { sh.uniforms.uK = TRAFFIC_GLOW; sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nattribute float aGlow; varying float vG;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvG = aGlow;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vG; uniform float uK;').replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance += mix(diffuseColor.rgb, vec3(1.0, 0.72, 0.36), step(0.5, vG) * step(vG, 0.6) * 0.8) * vG * uK * 2.0 + diffuseColor.rgb * 0.12 * uK;'); };
  return mt;
}
/* ---------------- Trams on the real tracks (1940s cars: a motor car and two trailers). They go round the Ring without a timetable; during a ride they wait for the riders and are never drawn on them. ---------------- */
const TRAMS = (() => { try {
  /* The trams go round two closed loops of the Ring and the Franz-Josefs-Kai, one each way. The loops are found on the mapped tracks (each drawn in its direction of travel):
   * the tracks are cut where others begin or end, and the shortest way round through five places on the Ring is taken, without sharp turns. */
  const LOOPS = (() => {
    /* a loop with a point every 2 m, evened out over 14 m: the joints between mapped pieces of track would make the cars twitch */
    const smooth = L => { const n = Math.ceil(L.len / 0.02), q = []; let i = 1;
      for (let k = 0; k < n; k++) { const s = k * L.len / n; while (L.c[i] < s) i++; const f = (s - L.c[i - 1]) / ((L.c[i] - L.c[i - 1]) || 1), a = L.p[i - 1], b = L.p[i]; q.push([a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f]); }
      const p = q.map((_, k) => { let x = 0, u = 0; for (let d = -3; d <= 3; d++) { const v = q[(k + d + n) % n]; x += v[0]; u += v[1]; } return [x / 7, u / 7]; }); p.push(p[0]);
      const c = [0]; for (let k = 1; k < p.length; k++) c.push(c[k - 1] + Math.hypot(p[k][0] - p[k - 1][0], p[k][1] - p[k - 1][1]));
      return { p, c, len: c[c.length - 1] }; };
    const lines = DATA.trams.map(l => { const p = []; for (let i = 0; i < l.length; i += 2) p.push([l[i] * DM, l[i + 1] * DM]); return p; });
    const pts = [], node = p => { let n = pts.findIndex(q => Math.hypot(p[0] - q[0], p[1] - q[1]) < 0.08); if (n < 0) n = pts.push(p) - 1; return n; };     // ends within 8 m are one junction
    const ends = new Set(); for (const t of lines) ends.add(node(t[0])).add(node(t[t.length - 1]));
    const E = []; for (const t of lines) { let from = 0; for (let j = 1; j < t.length; j++) if (j === t.length - 1 || ends.has(node(t[j]))) { E.push(t.slice(from, j + 1)); from = j; } }
    const starts = new Map(); E.forEach((e, i) => { const k = node(e[0]); if (!starts.has(k)) starts.set(k, []); starts.get(k).push(i); });
    const len = E.map(e => e.reduce((a, q, j) => j ? a + Math.hypot(q[0] - e[j - 1][0], q[1] - e[j - 1][1]) : 0, 0));
    const head = (a, b) => Math.atan2(b[1] - a[1], b[0] - a[0]);
    const next = E.map((e, i) => (starts.get(node(e[e.length - 1])) || []).filter(j => { const d = head(E[j][0], E[j][1]) - head(e[e.length - 2], e[e.length - 1]); return Math.abs(Math.atan2(Math.sin(d), Math.cos(d))) < 1.2; }));
    const trees = new Map(), from = a => {                              // shortest ways from the end of track a
      let T = trees.get(a); if (T) return T; const D = new Map([[a, 0]]), P = new Map(), q = [[0, a]];
      while (q.length) { let m = 0; for (let k = 1; k < q.length; k++) if (q[k][0] < q[m][0]) m = k; const [d, i] = q.splice(m, 1)[0]; if (d > D.get(i)) continue;
        for (const j of next[i]) { const nd = d + len[i]; if (nd < (D.has(j) ? D.get(j) : 1e9)) { D.set(j, nd); P.set(j, i); q.push([nd, j]); } } }
      trees.set(a, T = { D, P }); return T; };
    /* Staatsoper, Parlament, Schottentor, Schwedenplatz, Stubentor */
    const W = [[1.5, 8.9], [-5.6, 15.6], [-3.3, 22.8], [7.8, 18.9], [8.9, 13.3]], dist = (i, w) => Math.min(...E[i].map(v => Math.hypot(v[0] - w[0], v[1] - w[1])));
    const cand = W.map(w => E.map((_, i) => [dist(i, w), i]).sort((a, b) => a[0] - b[0]).slice(0, 8).map(a => a[1]));
    const loop = order => {
      let best = null;
      for (const first of cand[order[0]]) {
        let layer = new Map([[first, [0, [first]]]]);
        for (let n = 1; n <= order.length; n++) { const nxt = new Map();
          for (const c of n < order.length ? cand[order[n]] : [first]) for (const [a, [d, r]] of layer) { const { D, P } = from(a); if (!D.has(c) || c === a) continue;
            const way = [c]; while (way[0] !== a) way.unshift(P.get(way[0]));
            const nd = d + D.get(c); if (!nxt.has(c) || nd < nxt.get(c)[0]) nxt.set(c, [nd, r.concat(way.slice(1))]); }
          layer = nxt; }
        const got = layer.get(first); if (got && (!best || got[0] < best[0])) best = got;
      }
      if (!best) return null;
      const p = []; for (const i of best[1].slice(0, -1)) for (const v of E[i]) { const q = p[p.length - 1]; if (!q || Math.hypot(v[0] - q[0], v[1] - q[1]) > 0.005) p.push(v); }
      p.push(p[0]); const c = [0]; for (let i = 1; i < p.length; i++) c.push(c[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]));
      return { p, c, len: c[c.length - 1] };
    };
    const one = loop([4, 3, 2, 1, 0]); if (!one) return [];
    /* the other way round: along the neighbouring track. The first loop is followed backwards, and every 5 m the nearest mapped rail running that way (within 17 m) is taken;
     * the sideways step is evened out over 25 samples, so that switches and turning loops beside the line are not followed. */
    const segs = []; for (const t of lines) for (let j = 1; j < t.length; j++) segs.push([t[j - 1], t[j]]);
    const back = one.p.slice().reverse(), sm = [];
    for (let i = 1; i < back.length; i++) { const a = back[i - 1], b = back[i], L = Math.hypot(b[0] - a[0], b[1] - a[1]); for (let k = 0; k < Math.ceil(L / 0.05); k++) { const f = k / Math.ceil(L / 0.05); sm.push([a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f]); } }
    const M = sm.length, off = sm.map((q, i) => { const n = sm[(i + 1) % M], o = sm[(i + M - 1) % M], hx = n[0] - o[0], hu = n[1] - o[1], h = Math.hypot(hx, hu) || 1; let best = 0.17, got = null;
      for (const [a, b] of segs) { const vx = b[0] - a[0], vu = b[1] - a[1], l = Math.hypot(vx, vu) || 1; if ((vx * hx + vu * hu) / (l * h) < 0.8) continue;
        const t = Math.max(0, Math.min(1, ((q[0] - a[0]) * vx + (q[1] - a[1]) * vu) / (l * l))), x = a[0] + vx * t - q[0], u = a[1] + vu * t - q[1], d = Math.hypot(x, u); if (d < best) { best = d; got = [x, u]; } }
      return got; });
    for (let i = 0; i < 2 * M; i++) if (!off[i % M]) off[i % M] = off[(i + M - 1) % M];
    const median = (i, k) => { const v = []; for (let d = -12; d <= 12; d++) { const o = off[(i + d + M) % M]; if (o) v.push(o[k]); } v.sort((a, b) => a - b); return v[v.length >> 1] || 0; };
    const p = sm.map((q, i) => [q[0] + median(i, 0), q[1] + median(i, 1)]); p.push(p[0]);
    const c = [0]; for (let i = 1; i < p.length; i++) c.push(c[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]));
    return [one, { p, c, len: c[c.length - 1] }].map(smooth);
  })();
  if (!LOOPS.length) throw new Error('no tram loop');
  let seed = 11; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const car = motor => oldTramGeo(motor).scale(0.01, 0.01, 0.01), mt = oldTramMat();
  const NT = 14, SEC = [0, 1, 2], lead = new THREE.InstancedMesh(car(true), mt, NT), trail = new THREE.InstancedMesh(car(false), mt, NT * 2); for (const m of [lead, trail]) { m.castShadow = true; m.frustumCulled = false; trafficGroup.add(m); }
  const list = Array.from({ length: NT }, (_, n) => { const L = LOOPS[n % LOOPS.length];          // evenly spread over their loop
    return { L, s: (Math.floor(n / LOOPS.length) + 0.5 * rnd()) * L.len / Math.ceil(NT / LOOPS.length), v: 0.07, f: 1, stop: 0 }; });
  const at = (L, s) => { s = ((s % L.len) + L.len) % L.len; let lo = 1, hi = L.c.length - 1; while (lo < hi) { const m = (lo + hi) >> 1; if (L.c[m] < s) lo = m + 1; else hi = m; }
    const f = (s - L.c[lo - 1]) / ((L.c[lo] - L.c[lo - 1]) || 1), a = L.p[lo - 1], b = L.p[lo]; return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f]; };
  const m4 = new THREE.Matrix4(), xA = new THREE.Vector3(), yA = new THREE.Vector3(), zA = new THREE.Vector3(), zero = new THREE.Matrix4().makeScale(0, 0, 0);
  /* is a rider or horse in the space from `back` to `ahead` (units) along the direction h of a point, no further than `side` beside it? */
  const inWay = (p, q, back, ahead, side) => { if (!TRAFFIC_AVOID.on) return false; const hx = q[0] - p[0], hu = q[1] - p[1], h = Math.hypot(hx, hu) || 1;
    return TRAFFIC_AVOID.xs.some((x, k) => { const dx = x - p[0], du = TRAFFIC_AVOID.us[k] - p[1], al = (dx * hx + du * hu) / h; return al > -back && al < ahead && Math.abs(dx * hu - du * hx) / h < side; }); };
  return { list, loops: LOOPS, step(dt) { if (!trafficGroup.visible) return; dt = Math.min(dt, 0.1);
    list.forEach((T, n) => { let want = 1; if (T.stop > 0) { T.stop -= dt; want = 0; } else if (rnd() < dt / 45) T.stop = 8;        // a halt of 8 s now and then
      for (let d = 0; d < 0.2 && want; d += 0.05) if (inWay(at(T.L, T.s + d), at(T.L, T.s + d + 0.02), 0.03, 0.03, 0.025)) want = 0;   // wait only for riders on the track ahead, not for those passing beside it
      if (want && TRAFFIC_AVOID.on) { const A = TRAFFIC_AVOID;                                      // priority at crossings: stop short of where a rider will be within 4 s
        for (let d = 0.03; d < 0.3 && want; d += 0.03) { const p = at(T.L, T.s + d); if (A.xs.some((x, k) => [1, 2, 3, 4].some(tau => Math.hypot(x + A.vx[k] * tau - p[0], A.us[k] + A.vu[k] * tau - p[1]) < 0.035))) { want = 0; T.f = Math.min(T.f, Math.max(0, (d - 0.04) / 0.2)); } } }
      for (const O of list) if (O !== T && O.L === T.L) { const gap = (((O.s - T.s) % T.L.len) + T.L.len) % T.L.len; if (gap < 0.65) want = Math.min(want, gap < 0.45 ? 0 : 0.5); }      // keep behind the tram ahead
      T.f += (want - T.f) * (1 - Math.exp(-dt * 1.5)); T.s = (T.s + T.v * T.f * dt) % T.L.len;
      let hidden = false;                                              // last resort, for the whole tram: it is never drawn through a rider
      for (let d = 0.01; d < 0.36 && !hidden; d += 0.05) hidden = inWay(at(T.L, T.s - d), at(T.L, T.s - d + 0.02), 0.028, 0.028, 0.015);
      SEC.forEach(k => { const c = T.s - (5.6 + k * 11) * 0.01, a = at(T.L, c + 0.02), b = at(T.L, c - 0.02), mesh = k ? trail : lead, slot = k ? n * 2 + k - 1 : n; if (hidden) { mesh.setMatrixAt(slot, zero); return; }
        const ya = roadY(a[0], a[1]), yb = roadY(b[0], b[1]); xA.set(a[0] - b[0], ya - yb, -(a[1] - b[1])).normalize(); zA.crossVectors(xA, yA.set(0, 1, 0)).normalize(); yA.crossVectors(zA, xA); m4.makeBasis(xA, yA, zA).setPosition((a[0] + b[0]) / 2, (ya + yb) / 2 + 0.0055, -(a[1] + b[1]) / 2); mesh.setMatrixAt(slot, m4); }); });
    lead.instanceMatrix.needsUpdate = trail.instanceMatrix.needsUpdate = true; } };
} catch (e) { console.warn('trams failed', e); return { list: [], loops: [], step() { } }; } })();
