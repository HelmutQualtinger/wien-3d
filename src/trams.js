/* ---------------- Trams on the real tracks (red and white, three sections). They go round the Ring without a timetable; during a ride they wait for the riders and are never drawn on them. ---------------- */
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
  const paint = (g, hex, glow = 0) => { g = g.index ? g.toNonIndexed() : g; const c = new THREE.Color(hex), n = g.attributes.position.count, a = new Float32Array(n * 3), q = new Float32Array(n).fill(glow); for (let i = 0; i < n; i++) c.toArray(a, i * 3); g.setAttribute('color', new THREE.BufferAttribute(a, 3)); g.setAttribute('aGlow', new THREE.BufferAttribute(q, 1)); return g; };
  const bx = (w, h, d, x, y, z, hex, glow) => paint(new THREE.BoxGeometry(w, h, d).translate(x, y, z), hex, glow), LEN = 8.8;
  const section = nose => { const q = [bx(LEN, 1.0, 2.36, 0, 0.75, 0, 0xc8102e), bx(LEN, 0.42, 2.38, 0, 1.44, 0, 0xf2efe6), bx(LEN - 0.1, 1.05, 2.3, 0, 2.15, 0, 0x1c242b), bx(LEN, 0.5, 2.38, 0, 2.9, 0, 0xf2efe6), bx(LEN - 0.3, 0.22, 2.0, 0, 3.25, 0, 0xb9bdbf), bx(LEN - 1, 0.3, 2.0, 0, 0.2, 0, 0x202225)];
    for (let x = -3.4; x <= 3.5; x += 1.36) q.push(bx(0.1, 1.05, 2.37, x, 2.15, 0, 0xf2efe6)); q.push(bx(1.2, 2.1, 2.4, -0.7, 1.55, 0, 0x2a333a), bx(0.06, 2.1, 2.42, -0.7, 1.55, 0, 0xc8102e));
    if (nose) { q.push(bx(0.5, 2.6, 2.1, LEN / 2 + 0.2, 1.7, 0, 0xc8102e), bx(0.1, 1.2, 1.9, LEN / 2 + 0.44, 2.2, 0, 0x161c22), bx(0.1, 0.3, 1.3, LEN / 2 + 0.45, 3.0, 0, 0xffb347, 0.8)); for (const z of [-0.75, 0.75]) q.push(bx(0.08, 0.2, 0.3, LEN / 2 + 0.47, 1.1, z, 0xfff6d8, 1)); }
    else q.push(bx(0.1, 0.1, 2.0, 0, 3.9, 0, 0x33373a), bx(1.4, 0.06, 0.06, 0, 3.6, 0.4, 0x33373a));
    q.push(bx(0.7, 2.7, 2.0, -LEN / 2 - 0.3, 1.75, 0, 0x26292c)); const g = mergeGeometries(q); g.scale(0.01, 0.01, 0.01); return g; };
  const mt = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.4, metalness: 0.1 }); mt.onBeforeCompile = sh => { sh.uniforms.uK = TRAFFIC_GLOW; sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nattribute float aGlow; varying float vG;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvG = aGlow;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vG; uniform float uK;').replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance += diffuseColor.rgb * vG * uK * 2.4 + diffuseColor.rgb * 0.12 * uK;'); };
  const NT = 14, SEC = [0, 1, 2], nose = new THREE.InstancedMesh(section(true), mt, NT * 2), mid = new THREE.InstancedMesh(section(false), mt, NT); for (const m of [nose, mid]) { m.castShadow = true; m.frustumCulled = false; trafficGroup.add(m); }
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
      for (const O of list) if (O !== T && O.L === T.L) { const gap = (((O.s - T.s) % T.L.len) + T.L.len) % T.L.len; if (gap < 0.65) want = Math.min(want, gap < 0.45 ? 0 : 0.5); }      // keep behind the tram ahead
      T.f += (want - T.f) * (1 - Math.exp(-dt * 1.5)); T.s = (T.s + T.v * T.f * dt) % T.L.len;
      let hidden = false;                                              // last resort, for the whole tram: it is never drawn through a rider
      for (let d = 0.01; d < 0.31 && !hidden; d += 0.05) hidden = inWay(at(T.L, T.s - d), at(T.L, T.s - d + 0.02), 0.028, 0.028, 0.015);
      SEC.forEach(k => { const c = T.s - (5 + k * 10) * 0.01, a = at(T.L, c + 0.04), b = at(T.L, c - 0.04), mesh = k === 1 ? mid : nose, slot = k === 1 ? n : n * 2 + (k ? 1 : 0); if (hidden) { mesh.setMatrixAt(slot, zero); return; }
        const s = k === 2 ? -1 : 1, ya = roadY(a[0], a[1]), yb = roadY(b[0], b[1]); xA.set((a[0] - b[0]) * s, (ya - yb) * s, -(a[1] - b[1]) * s).normalize(); zA.crossVectors(xA, yA.set(0, 1, 0)).normalize(); yA.crossVectors(zA, xA); m4.makeBasis(xA, yA, zA).setPosition((a[0] + b[0]) / 2, (ya + yb) / 2 + 0.0055, -(a[1] + b[1]) / 2); mesh.setMatrixAt(slot, m4); }); });
    nose.instanceMatrix.needsUpdate = mid.instanceMatrix.needsUpdate = true; } };
} catch (e) { console.warn('trams failed', e); return { list: [], loops: [], step() { } }; } })();
