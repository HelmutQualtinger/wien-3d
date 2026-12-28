/* ---------------- LED light lines (bridges and ships): coloured tubes with moving patterns and their glow on the water, only at night ---------------- */
const LED = (() => {
  const U = { uT: { value: 0 }, uN: TRAFFIC_GLOW }, VS = 'attribute vec4 aL; attribute float aF; varying vec4 vL; varying float vF; void main() { vL = aL; vF = aF; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }';
  // aL: hue, metres along the line, pattern (0 steady, 1 rainbow, 2 running light, 3 fairy lights), saturation; aF: 1 at the line, 0 at the edge of its glow
  const COL = `uniform float uT, uN; varying vec4 vL; varying float vF; vec3 hsv(float h, float s) { return mix(vec3(1.0), clamp(abs(fract(h + vec3(0.0, 2.0 / 3.0, 1.0 / 3.0)) * 6.0 - 3.0) - 1.0, 0.0, 1.0), s); }
    vec3 led() { float m = floor(vL.z + 0.5), h = vL.x, k = 0.9 + 0.1 * sin(uT * 1.1 + vL.y * 0.05); if (m == 1.0) h = fract(vL.y * 0.012 - uT * 0.05); if (m == 2.0) { h += 0.06 * sin(vL.y * 0.09 - uT * 0.7); k = 0.35 + 0.95 * pow(0.5 + 0.5 * sin(vL.y * 0.22 - uT * 2.2), 2.0); }
      if (m == 3.0) k = step(0.45, fract(vL.y * 0.9)) * (0.65 + 0.35 * sin(uT * 2.3 + floor(vL.y * 0.9) * 2.4)); return hsv(h, vL.w) * k; }`;
  const tube = new THREE.ShaderMaterial({ uniforms: U, vertexShader: VS, side: THREE.DoubleSide, fragmentShader: COL + ' void main() { gl_FragColor = vec4(mix(vec3(0.30), led() * 1.7 + 0.12, min(uN, 1.0)), 1.0); }' });
  const glow = new THREE.ShaderMaterial({ uniforms: U, vertexShader: VS, side: THREE.DoubleSide, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4,
    fragmentShader: COL + ' void main() { float w = 0.8 + 0.2 * sin(vF * 40.0 + uT * 2.0 + vL.y * 0.7); gl_FragColor = vec4(led() * vF * vF * w * 0.55 * min(uN, 1.0), 1.0); }' });
  const set = () => ({ p: [], l: [], f: [], i: [], gp: [], gl: [], gf: [], gi: [] });
  /* pts: [x, y, z] in the units of the set, m: metres per unit, r: half thickness; water: { y, side: [x, z] outward, w: width of the glow } */
  const line = (S, pts, { h = 0.1, sat = 0.9, mode = 0, r = 0.06, m = 1, water = null }) => { let d = 0; for (let k = 1; k < pts.length; k++) { const a = pts[k - 1], b = pts[k], dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2], L = Math.hypot(dx, dy, dz); if (L < 1e-7) continue; const hz = Math.hypot(dx, dz) || 1e-9, n = [-dz / hz * r, 0, dx / hz * r], v = hz < 1e-6 ? [r, 0, 0] : [0, r, 0], e = d + L * m, b0 = S.p.length / 3;
      for (const [q, s] of [[a, d], [b, e]]) for (const [i, j] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { S.p.push(q[0] + n[0] * i + v[0] * j, q[1] + v[1] * j, q[2] + n[2] * i); S.l.push(h, s, mode, sat); S.f.push(1); }
      for (let j = 0; j < 4; j++) { const j2 = (j + 1) % 4; S.i.push(b0 + j, b0 + j2, b0 + 4 + j2, b0 + j, b0 + 4 + j2, b0 + 4 + j); }
      if (water) { const g = S.gp.length / 3, o = water.side, w = water.w; for (const [q, s] of [[a, d], [b, e]]) for (const f of [1, 0]) { S.gp.push(q[0] + o[0] * w * (1 - f), water.y, q[2] + o[1] * w * (1 - f)); S.gl.push(h, s, mode, sat); S.gf.push(f); } S.gi.push(g, g + 1, g + 3, g, g + 3, g + 2); }
      d = e; } };
  const build = (S, parent) => { for (const [p, l, f, i, mt] of [[S.p, S.l, S.f, S.i, tube], [S.gp, S.gl, S.gf, S.gi, glow]]) { if (!i.length) continue; const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('aL', new THREE.Float32BufferAttribute(l, 4)); g.setAttribute('aF', new THREE.Float32BufferAttribute(f, 1)); g.setIndex(i); const q = new THREE.Mesh(g, mt); if (mt === glow) q.renderOrder = 2; parent.add(q); } };
  return { U, set, line, build };
})();
const RIVER_Y = GROUND_Y + ((DATA.water.find(w => w.r === 1) || { y: 0 }).y) / 1000 * VE + 0.001;      // surface of the Donaukanal
/* ---------------- River channels (quay walls) and the bridges over the Donaukanal and the Wien ---------------- */
{
  const geo = () => ({ p: [], i: [] }), quad = (g, a, b, c, d) => { const n = g.p.length / 3; g.p.push(...a, ...b, ...c, ...d); g.i.push(n, n + 1, n + 2, n, n + 2, n + 3); };
  const put = (g, col, o = {}) => { if (!g.i.length) return; const q = new THREE.BufferGeometry(); q.setAttribute('position', new THREE.Float32BufferAttribute(g.p, 3)); q.setIndex(g.i); q.computeVertexNormals();
    const m = new THREE.Mesh(q, new THREE.MeshStandardMaterial({ color: col, roughness: o.rough ?? 0.9, metalness: o.metal ?? 0, side: THREE.DoubleSide })); m.receiveShadow = true; m.castShadow = o.cast ?? true; content.add(m); };
  const beam = (g, x0, u0, y0, x1, u1, y1, w, h) => { const L = Math.hypot(x1 - x0, u1 - u0) || 1, nx = -(u1 - u0) / L * w / 2, nu = (x1 - x0) / L * w / 2, A = (x, u, y, s, k) => [x + nx * s, y + k * h, -(u + nu * s)];
    for (const [s, k, s2, k2] of [[-1, 0, -1, 1], [-1, 1, 1, 1], [1, 1, 1, 0], [1, 0, -1, 0]]) quad(g, A(x0, u0, y0, s, k), A(x1, u1, y1, s, k), A(x1, u1, y1, s2, k2), A(x0, u0, y0, s2, k2)); };
  const M = 0.01, wall = geo(), cope = geo(), deck = geo(), side = geo(), rail = geo(), pier = geo(), WL = Math.min(...DATA.water.filter(w => w.r).map(w => w.y)) / 1000 * VE + GROUND_Y - 0.01;
  // quay walls from the bank down below the water, with a coping stone
  for (const r of DATA.bank || []) for (let i = 2; i < r.length; i += 2) { const x0 = r[i - 2] * DM, u0 = r[i - 1] * DM, x1 = r[i] * DM, u1 = r[i + 1] * DM, y0 = meshY(x0, u0), y1 = meshY(x1, u1); quad(wall, [x0, WL, -u0], [x1, WL, -u1], [x1, y1, -u1], [x0, y0, -u0]); beam(cope, x0, u0, y0 - 0.002, x1, u1, y1 - 0.002, 0.006, 0.0035); }
  const bed = geo(); for (const c of (DATA.cut || [[]])[0]) { const x = (TER.x0 + c % TER.nx * TER.step) * DM, u = (TER.u0 + Math.floor(c / TER.nx) * TER.step) * DM, s = TER.step * DM, y = WL; quad(bed, [x, y, -u], [x + s, y, -u], [x + s, y, -u - s], [x, y, -u - s]); }      // river bed
  /* look of each bridge. hist: iron arches of 1900 with stone pylons and lanterns; girder: riveted steel; flat: concrete box girder. led: hue, saturation, pattern */
  const LOOK = [[/Radetzky/, { hist: 1, py: [2.0, 6.0], led: [0.11, 0.55, 0] }], [/Marxer/, { hist: 1, py: [1.5, 4.2], led: [0.11, 0.55, 0] }], [/Stuben/, { hist: 1, py: [1.7, 4.8], led: [0.11, 0.55, 0] }], [/Zollamt/, { arch: 1, led: [0, 0.9, 1] }], [/Ungar/, { hist: 1, py: [0.7, 2.2], led: [0.11, 0.55, 0] }], [/Stadtpark/, { hist: 1, py: [0.7, 2.2], led: [0.11, 0.55, 0] }],
    [/Augarten/, { girder: 1, led: [0.76, 0.85, 2] }], [/Schweden/, { flat: 1, led: [0.55, 0.95, 2] }], [/Marien/, { flat: 1, led: [0.93, 0.85, 2] }], [/Aspern/, { flat: 1, led: [0.47, 0.9, 2] }], [/Salztor/, { flat: 1, led: [0.1, 0.8, 2] }], [/Ro.auer/, { flat: 1, led: [0.36, 0.85, 2] }]];
  const stone = geo(), iron = geo(), conc = geo(), steel = geo(), mast = geo(), lamps = [], leds = LED.set();
  const post = (g, x, u, y, a, h, d) => beam(g, x - d.dx * a / 2, u - d.du * a / 2, y, x + d.dx * a / 2, u + d.du * a / 2, y, a, h);
  for (const d of DECKS) {
    const S = (LOOK.find(q => q[0].test(d.n)) || [0, {}])[1], wide = d.w > 8, face = S.hist || S.arch ? iron : S.girder ? iron : S.flat ? conc : side, rl = S.hist || S.arch || S.girder ? rail : steel;
    const o = []; for (let i = 0; i < d.o.length; i += 2) o.push(new THREE.Vector2(d.o[i] * DM, d.o[i + 1] * DM));
    // outline in short steps, so that the deck follows its camber
    const e = []; o.forEach((a, i) => { const b = o[(i + 1) % o.length], n = Math.max(1, Math.ceil(a.distanceTo(b) / 0.03)); for (let k = 0; k < n; k++) e.push(new THREE.Vector2(a.x + (b.x - a.x) * k / n, a.y + (b.y - a.y) * k / n)); });
    const top = p => deckH(d, p.x, p.y) + 0.0012, low = p => { const t = 2 * deckT(d, p.x, p.y) - 1; return top(p) - (S.hist ? 0.0055 + (wide ? 0.024 : 0.013) * t * t : d.c && wide ? (S.girder ? 0.015 : 0.011) + 0.017 * t ** 2 : wide ? 0.011 : 0.006); };
    // the surface is cut across into strips
    const N = Math.max(2, Math.ceil(d.len / 0.03)), clip = (q, t, s) => { const f = p => s * ((p.x - d.ax) * d.dx + (p.y - d.au) * d.du - t), r = []; q.forEach((a, i) => { const b = q[(i + 1) % q.length], fa = f(a), fb = f(b); if (fa >= 0) r.push(a); if (fa * fb < 0) r.push(new THREE.Vector2().lerpVectors(a, b, fa / (fa - fb))); }); return r; };
    for (let k = 0; k < N; k++) { let q = o; if (k) q = clip(q, d.len * k / N, 1); if (k < N - 1) q = clip(q, d.len * (k + 1) / N, -1); if (q.length < 3) continue;
      for (const [h, g] of [[top, deck], [low, face]]) { const b = g.p.length / 3; for (const p of q) g.p.push(p.x, h(p), -p.y); for (const f of THREE.ShapeUtils.triangulateShape(q, [])) g.i.push(b + f[0], b + f[1], b + f[2]); } }
    let run = 0; const strips = [[], []];
    // the two long sides of the deck: runs of the outline along the axis, without the short pieces at skew ends and notches
    const ok = e.map((a, i) => { const b = e[(i + 1) % e.length], L = a.distanceTo(b) || 1, tm = ((a.x + b.x) / 2 - d.ax) * d.dx + ((a.y + b.y) / 2 - d.au) * d.du; return Math.abs((b.x - a.x) * d.dx + (b.y - a.y) * d.du) / L > 0.85 && tm > 0 && tm < d.len; });
    { const n = e.length, s0 = Math.max(0, ok.indexOf(false)); let from = -1, len = 0; for (let q = 0; q <= n; q++) { const i = (s0 + q) % n; if (q < n && ok[i]) { if (from < 0) { from = q; len = 0; } len += e[i].distanceTo(e[(i + 1) % n]); } else if (from >= 0) { if (len < 0.35 * d.len) for (let j = from; j < q; j++) ok[(s0 + j) % n] = false; from = -1; } } }
    e.forEach((a, i) => { const b = e[(i + 1) % e.length]; quad(face, [a.x, low(a), -a.y], [b.x, low(b), -b.y], [b.x, top(b), -b.y], [a.x, top(a), -a.y]);
      const L = a.distanceTo(b); if (L < 1e-5) return; const cx = (b.x - a.x) / L, cu = (b.y - a.y) / L, al = cx * d.dx + cu * d.du, tm = ((a.x + b.x) / 2 - d.ax) * d.dx + ((a.y + b.y) / 2 - d.au) * d.du; if (!ok[i]) return;
      const nx = cu, nu = -cx, ya = top(a), yb = top(b), out = (q, w) => [q.x + nx * w, q.y + nu * w];                                      // the outline runs counter-clockwise: outside is to the right
      if (wide) { const [ax, au] = out(a, 0.0015), [bx, bu] = out(b, 0.0015); beam(S.hist ? stone : conc, ax, au, ya - 0.0032, bx, bu, yb - 0.0032, 0.0052, 0.0046); }                              // cornice
      const H = S.hist ? 0.0112 : 0.0105; beam(rl, a.x, a.y, ya + H, b.x, b.y, yb + H, 0.0016, 0.0011); beam(rl, a.x, a.y, ya + 0.0016, b.x, b.y, yb + 0.0016, 0.0009, 0.0007); beam(rl, a.x, a.y, ya + H * 0.72, b.x, b.y, yb + H * 0.72, 0.0007, 0.0006);
      const st = S.hist ? 0.0045 : 0.0075; for (let k = Math.ceil(run / st); k * st < run + L; k++) { const f = (k * st - run) / L, x = a.x + (b.x - a.x) * f, u = a.y + (b.y - a.y) * f, y = ya + (yb - ya) * f, big = k % (S.hist ? 5 : 3) === 0, w = big ? 0.0011 : 0.0005; beam(rl, x, u, y, x + cx * w, u + cu * w, y, w, H + (big ? 0.0012 : 0)); }
      if ((S.hist || S.girder) && wide) for (let k = Math.ceil(run / 0.02); k * 0.02 < run + L; k++) { const f = (k * 0.02 - run) / L, q = { x: a.x + (b.x - a.x) * f, y: a.y + (b.y - a.y) * f }, [x, u] = out(q, 0.0007), y = low(q); beam(face, x, u, y, x + cx * 0.0022, u + cu * 0.0022, y, 0.0018, top(q) - y - 0.003); }      // stiffeners
      if (S.led && !S.arch) { const w = wide ? 0.0045 : 0.0008, yo = wide ? -0.0012 : -0.003, t = strips[al > 0 ? 0 : 1]; t.push({ m: tm, p: [[a.x + nx * w, ya + yo, -(a.y + nu * w)], [b.x + nx * w, yb + yo, -(b.y + nu * w)]], n: [nx, -nu] }); }
      run += L; });
    for (const t of strips) for (const q of t) { const b0 = leds.l.length, g0 = leds.gl.length; LED.line(leds, q.p, { h: S.led[0], sat: S.led[1], mode: S.led[2], r: 0.0009, m: 100, water: d.c ? { y: RIVER_Y + 0.001, side: q.n, w: 0.10 } : null }); const m = (((q.p[0][0] - d.ax) * d.dx + (-q.p[0][2] - d.au) * d.du)) * 100, m1 = (((q.p[1][0] - d.ax) * d.dx + (-q.p[1][2] - d.au) * d.du)) * 100; for (let k = b0; k < leds.l.length; k += 4) leds.l[k + 1] = (k - b0) < 16 ? m : m1; for (let k = g0; k < leds.gl.length; k += 4) leds.gl[k + 1] = (k - g0) < 8 ? m : m1; }
    const at = (t, n) => [d.ax + d.dx * t - d.du * n, d.au + d.du * t + d.dx * n], hw = d.w / 200;
    // abutments below both ends of the wide bridges
    if (wide) for (const t of [0.004, d.len - 0.004]) { const [x, u] = at(t, 0), y = low({ x, y: u }), a = at(t, -hw * 0.94), b = at(t, hw * 0.94); beam(pier, ...a, WL, ...b, WL, 0.02, y - WL); }
    // stone pylons with lanterns at the four corners
    if (S.py) for (const t of [0.008, d.len - 0.008]) for (const s of [-1, 1]) { const [a, h] = S.py.map(v => v * M), [x, u] = at(t, s * (hw + a * 0.35)), y = top({ x, y: u }); post(stone, x, u, y - 0.03, a * 1.25, 0.034, d); post(stone, x, u, y, a, h * 0.8, d); post(stone, x, u, y + h * 0.8, a * 1.3, h * 0.06, d); post(stone, x, u, y + h * 0.86, a * 0.8, h * 0.08, d); lamps.push([x, y + h * 0.94 + a * 0.45, u, Math.max(0.0035, a * 0.32)]); }
    // lamps along both sides
    if (wide) { const n = Math.max(1, Math.round(d.len / 0.24)); for (let k = 0; k < n; k++) for (const s of [-1, 1]) { const t = d.len * (k + 0.5) / n, [x, u] = at(t, s * (hw - 0.006)); if (deckAt(x, u) !== d) continue; const y = top({ x, y: u }), h = S.hist ? 0.042 : 0.075; post(mast, x, u, y, 0.0022, 0.006, d); post(mast, x, u, y, 0.0011, h, d);
      if (S.hist) for (const q of [-0.006, 0, 0.006]) { const lx = x + d.dx * q, lu = u + d.du * q; if (q) beam(mast, x, u, y + h * 0.88, lx, lu, y + h * 0.88, 0.0007, 0.0007); lamps.push([lx, y + h * (q ? 0.9 : 1) + 0.0025, lu, 0.0021]); }
      else { const [ex, eu] = at(t, s * (hw - 0.022)); beam(mast, x, u, y + h, ex, eu, y + h + 0.003, 0.0009, 0.0008); lamps.push([ex, y + h + 0.0022, eu, 0.0022]); } } }
    // the Zollamtssteg hangs from two steel arches
    if (S.arch) for (const s of [-1, 1]) { const P2 = t => { const [x, u] = at(d.len * t, s * hw); return [x, u, deckH(d, x, u) + 0.055 * 4 * t * (1 - t)]; }, l = [];
      for (let k = 0; k < 32; k++) { const a = P2(k / 32), b = P2((k + 1) / 32); beam(iron, ...a, ...b, 0.0045, 0.0055); l.push([a[0], a[2] + 0.0062, -a[1]]); if (k === 31) l.push([b[0], b[2] + 0.0062, -b[1]]); if (k && k % 2 === 0) { const y = deckH(d, a[0], a[1]); beam(iron, a[0], a[1], y, a[0] + d.dx * 0.001, a[1] + d.du * 0.001, y, 0.001, a[2] - y); } }
      LED.line(leds, l, { mode: 1, r: 0.0008, m: 100 }); }
  }
  LED.build(leds, content);
  put(stone, 0xd6cdb8); put(iron, 0x4a6f58, { rough: 0.55, metal: 0.2 }); put(conc, 0xc3beb2); put(steel, 0x8b9498, { rough: 0.45, metal: 0.5, cast: false }); put(mast, 0x2e3a35, { rough: 0.5, metal: 0.4 });
  // lamp globes and their halos at night
  { const g = new THREE.SphereGeometry(1, 10, 8), m = new THREE.MeshStandardMaterial({ color: 0xf4efe0, emissive: 0xffd9a0, emissiveIntensity: 0, roughness: 0.4 }), q = new THREE.InstancedMesh(g, m, lamps.length), M4 = new THREE.Matrix4(); lamps.forEach(([x, y, u, r], i) => q.setMatrixAt(i, M4.makeScale(r, r, r).setPosition(x, y, -u))); q.frustumCulled = false; q.onBeforeRender = () => { m.emissiveIntensity = 2.2 * Math.min(1, TRAFFIC_GLOW.value); }; content.add(q);
    const c = document.createElement('canvas'); c.width = c.height = 64; const k = c.getContext('2d'), gr = k.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(255,255,255,0.8)'); gr.addColorStop(0.3, 'rgba(255,255,255,0.22)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); k.fillStyle = gr; k.fillRect(0, 0, 64, 64);
    const b = new THREE.BufferGeometry(); b.setAttribute('position', new THREE.Float32BufferAttribute(lamps.flatMap(([x, y, u]) => [x, y, -u]), 3)); const h = new THREE.Points(b, new THREE.PointsMaterial({ map: new THREE.CanvasTexture(c), color: 0xffc57a, size: 0.05, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending })); h.frustumCulled = false; h.renderOrder = 3; h.onBeforeRender = () => { h.material.opacity = 0.75 * Math.min(1, TRAFFIC_GLOW.value); }; content.add(h); }
  put(bed, 0x6f6a5c, { cast: false }); put(wall, 0x9c9588); put(cope, 0xb9b2a3); put(deck, 0xa9a59b, { cast: false }); put(side, 0x7f8682, { rough: 0.6 }); put(rail, 0x33604a, { rough: 0.5, metal: 0.3, cast: false }); put(pier, 0x9c9588);
}
