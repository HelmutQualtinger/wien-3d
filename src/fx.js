let sfxHook = null;                                                // set below: sfxHook(kind, x, u, y) for one-off sounds
/* ---------------- Extras: Hochstrahlbrunnen and fireworks (moving points) ---------------- */
const FX3 = (() => { try {
  const TAU2 = Math.PI * 2;
  const grp = new THREE.Group(); content.add(grp);
  const night = () => Math.min(1, TRAFFIC_GLOW.value);
  const pip = (p, x, u) => { let c = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++)
    if ((p[i].y > u) !== (p[j].y > u) && x < (p[j].x - p[i].x) * (u - p[i].y) / (p[j].y - p[i].y) + p[i].x) c = !c; return c; };
  const glowTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'), gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    gr.addColorStop(0, 'rgba(255,255,255,0.95)'); gr.addColorStop(0.4, 'rgba(255,255,255,0.3)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 64, 64);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })();
  const sparkTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 32; const g = c.getContext('2d'), gr = g.createRadialGradient(16, 16, 0, 16, 16, 16);      // small hard spark
    gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.45, 'rgba(255,255,255,1)'); gr.addColorStop(0.62, 'rgba(255,255,255,0.25)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 32, 32);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })();
  const glow = (color, size) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false })); s.scale.setScalar(size); return s; };
  const out = { jet: null, fire: null };

  /* ---- Hochstrahlbrunnen: a high jet in the middle, a ring of arcs and small jets along the rim; lit in colours at night ---- */
  { const w = DATA.water.find(w => w.f && Math.hypot(w.o[0] * DM - 6.74, w.o[1] * DM - 4.31) < 0.35), [bx, bu] = [6.74, 4.31], wy = w ? GROUND_Y + w.y / 1000 * VE + 0.006 : terrainY(bx, bu) + 0.01;
    const jets = [[0, 0, 0.25, 0, 0.006]]; for (let i = 0; i < 12; i++) jets.push([Math.cos(i / 12 * TAU2) * 0.055, Math.sin(i / 12 * TAU2) * 0.055, 0.11, -0.035, 0.003]); for (let i = 0; i < 40; i++) jets.push([Math.cos(i / 40 * TAU2) * 0.165, Math.sin(i / 40 * TAU2) * 0.165, 0.035, -0.09, 0.0015]);
    const PN = i => i === 0 ? 900 : i < 13 ? 110 : 40, M = jets.reduce((a, _, i) => a + PN(i), 0), pos = new Float32Array(M * 3), sd = Array.from({ length: M }, () => [Math.random(), Math.random() * TAU2, Math.random()]);
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); const mt = new THREE.PointsMaterial({ color: 0xf2f8ff, size: 0.011, transparent: true, opacity: 0.6, depthWrite: false, map: glowTex }), pts = new THREE.Points(geo, mt); pts.frustumCulled = false; grp.add(pts);
    const rings = Array.from({ length: 48 }, (_, i) => { const m = new THREE.Mesh(new THREE.RingGeometry(0.82, 1, 20), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, depthWrite: false })); m.rotation.x = -Math.PI / 2; grp.add(m); return { m, p: i / 48, n: -1 }; });
    const ripple = t => rings.forEach((q, i) => { const c = t * 0.55 + q.p, n = Math.floor(c), f = c - n; if (n !== q.n) { q.n = n; const a = Math.random() * TAU2, r = i % 3 ? 0.07 + Math.random() * 0.035 : 0.02 + Math.random() * 0.14; q.m.position.set(bx + Math.cos(a) * r, wy + 0.0015, -(bu + Math.sin(a) * r)); } q.m.scale.setScalar(0.002 + 0.014 * f); q.m.material.opacity = 0.55 * (1 - f); });
    out.jet = { x: bx, u: bu, y: wy, step(t) { let k = 0; ripple(t); jets.forEach(([x, u, H, r, s], j) => { const c = Math.hypot(x, u) || 1, dx = x / c, du = u / c, h0 = H * (j ? 0.9 + 0.1 * Math.sin(t * 2.1 + j * 0.9) : 0.82 + 0.13 * Math.sin(t * 1.1) + 0.05 * Math.sin(t * 3.7)); for (let i = 0; i < PN(j); i++, k++) { const q = sd[k], f = (t * (j ? 1.0 : 0.62) + q[0]) % 1, a = q[1], rr = s * (0.4 + 3.5 * f * q[2]);
        pos[k * 3] = bx + x + dx * r * f + Math.cos(a) * rr; pos[k * 3 + 1] = wy + 4 * h0 * f * (1 - f); pos[k * 3 + 2] = -(bu + u + du * r * f) + Math.sin(a) * rr; } }); geo.attributes.position.needsUpdate = true; const n = night(); if (n > 0.05) mt.color.setHSL((t * 0.03) % 1, 0.75 * n, 0.72); else mt.color.setHex(0xf2f8ff); } }; }
  /* ---- fireworks over the Rathausplatz: at night and when you have finished ---- */
  { { const X = SITE_AT('rath', 0, 150)[0], U = SITE_AT('rath', 0, 150)[1], Y = terrainY(X, U);
      const SL = 12, PN = 520, M = SL * PN, pos = new Float32Array(M * 3), col = new Float32Array(M * 3);
      const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
      const pts = new THREE.Points(geo, new THREE.PointsMaterial({ size: 0.055, vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, map: sparkTex }));
      pts.frustumCulled = false; grp.add(pts);
      const slots = [], PAL = [[1, 0, 0.05], [1, 0.45, 0], [1, 0.85, 0], [0, 1, 0.2], [0, 0.85, 1], [0.1, 0.25, 1], [0.7, 0.05, 1], [1, 0, 0.6]];      // pure, saturated colours
      const reset = (s, t) => { s.t0 = t + Math.random() * 1.2; s.x = X + (Math.random() - 0.5) * 1.6; s.u = U + (Math.random() - 0.5) * 1.6; s.h = 0.9 + Math.random() * 1.1; s.v = 0.6 + Math.random() * 0.35;
        s.fl = false; s.bu = false; s.c = PAL[Math.floor(Math.random() * PAL.length)]; s.c2 = PAL[Math.floor(Math.random() * PAL.length)];
        s.d = []; for (let i = 0; i < PN; i++) { const z = Math.random() * 2 - 1, a = Math.random() * TAU2, r = Math.sqrt(1 - z * z); s.d.push([r * Math.cos(a), z, r * Math.sin(a), 0.6 + 0.4 * Math.random(), Math.random() < 0.5]); } };
      for (let i = 0; i < SL; i++) { const s = {}; reset(s, 0); s.t0 = Math.random() * 5; slots.push(s); }
      /* the writing in the sky: sparks burst from one point into the letters FPÖ over a red-white-red bar, hold, sink and fade. It turns to whoever looks. */
      const sky = (() => {
        const CW = 300, CH = 150, c = document.createElement('canvas'); c.width = CW; c.height = CH; const g = c.getContext('2d', { willReadFrequently: true });
        g.fillStyle = '#00f'; g.font = '900 112px Arial, Helvetica, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.fillText('FPÖ', CW / 2, 112);
        for (const [y, col] of [[122, '#f00'], [130, '#fff'], [138, '#f00']]) { g.fillStyle = col; g.fillRect(34, y, CW - 68, 7); }
        const d = g.getImageData(0, 0, CW, CH).data, P0 = [];
        for (let y = 1; y < CH; y += 3) for (let x = 1; x < CW; x += 3) { const k = (y * CW + x) * 4; if (d[k + 3] < 128) continue;
          const col = d[k] > 200 && d[k + 1] > 200 ? [1, 1, 1] : d[k] > 128 ? [1, 0.04, 0.08] : [0.12, 0.5, 1];
          P0.push([(x - CW / 2 + Math.random() - 0.5) * 0.016, (CH / 2 - y + Math.random() - 0.5) * 0.016, col, Math.random()]); }
        const n = P0.length, pp = new Float32Array(n * 3), cc = new Float32Array(n * 3), gm = new THREE.BufferGeometry(); gm.setAttribute('position', new THREE.BufferAttribute(pp, 3)); gm.setAttribute('color', new THREE.BufferAttribute(cc, 3));
        const m = new THREE.Points(gm, new THREE.PointsMaterial({ size: 0.085, vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, map: sparkTex })); m.frustumCulled = false; grp.add(m);
        const H = Y + 2.6, eye = new THREE.Vector3(); let t0 = null, burst = false, last = -1;
        return { m, step(t, gn) {
          if (t0 === null || t - last > 1) { t0 = t; burst = false; } last = t;                 // starts afresh each time the fireworks come into play
          let a = t - t0; const RISE = 2, OPEN = 1.4, HOLD = 9, END = 3.5; if (a > RISE + OPEN + HOLD + END + 1.5) { t0 = t; a = 0; burst = false; }
          if (a >= RISE && !burst) { burst = true; if (sfxHook) sfxHook('burst', X, U, H); }
          content.worldToLocal(eye.copy(camera.position)); let dx = eye.x - X, dz = eye.z + U; const l = Math.hypot(dx, dz) || 1; dx /= l; dz /= l;
          for (let i = 0; i < n; i++) { const [u, v, col, r] = P0[i], o = i * 3; let px = X, py, pz = -U, f;
            if (a < RISE) { const e = a / RISE; py = Y + (H - Y) * (1 - (1 - e) * (1 - e)) - (i < 8 ? i * 0.025 : 0); f = i < 8 ? 1 - i / 9 : 0; }
            else { const e = a - RISE, q = Math.min(1, e / OPEN), open = 1 - (1 - q) ** 3, fall = Math.max(0, e - OPEN - HOLD);
              px = X + dz * u * open; pz = -U - dx * u * open; py = H + v * open - fall * fall * (0.02 + 0.05 * r); px += (r - 0.5) * fall * 0.12;
              f = Math.max(0, 1 - fall / END) * (0.78 + 0.22 * Math.sin(t * 9 + r * 40)); }
            pp[o] = px; pp[o + 1] = py; pp[o + 2] = pz; cc[o] = col[0] * f * gn; cc[o + 1] = col[1] * f * gn; cc[o + 2] = col[2] * f * gn; }
          gm.attributes.position.needsUpdate = gm.attributes.color.needsUpdate = true;
        } };
      })();
      out.fire = { x: X, u: U, y: Y, step(t) {
        pts.visible = sky.m.visible = night() > 0.3 || RIDE.finished; if (!pts.visible) return;
        const gn = 1.0 + 0.4 * night(), TL = 2.2, TE = 5.0;
        slots.forEach((s, si) => {
          let a = t - s.t0; if (a > TL + TE + 0.3) { reset(s, t + 0.8 + Math.random() * 2.0); a = t - s.t0; }
          if (a >= 0 && !s.fl) { s.fl = true; if (sfxHook) sfxHook('launch', s.x, s.u, Y); }
          if (a >= TL && !s.bu) { s.bu = true; if (sfxHook) sfxHook('burst', s.x, s.u, Y + s.h); }
          for (let i = 0; i < PN; i++) {
            const o = (si * PN + i) * 3, d = s.d[i]; let px, py, pz, f;
            if (a < 0) { f = 0; px = s.x; py = Y; pz = -s.u; }
            else if (a < TL) { const e = a / TL; py = Y + s.h * (1 - (1 - e) * (1 - e)); px = s.x; pz = -s.u; f = i === 0 ? 1 : (i < 6 ? 0.5 * (1 - e) * (i / 6) : 0); py -= (i < 6 ? i * 0.01 : 0); }
            else { const e = a - TL, sp = s.v * d[3], dr = 1 - Math.exp(-e * 0.9);
              px = s.x + d[0] * sp * dr * 2.1; py = Y + s.h + d[1] * sp * dr * 2.1 - 0.5 * 0.05 * e * e; pz = -s.u + d[2] * sp * dr * 2.1; f = Math.max(0, 1 - e / TE); f *= f; if (d[4]) f *= 0.6 + 0.4 * Math.sin(t * 14 + i * 7) ; }
            pos[o] = px; pos[o + 1] = py; pos[o + 2] = pz;
            const c = (i % 3 === 0 ? s.c2 : s.c); col[o] = c[0] * f * gn; col[o + 1] = c[1] * f * gn; col[o + 2] = c[2] * f * gn;
          }
        });
        geo.attributes.position.needsUpdate = true; geo.attributes.color.needsUpdate = true;
        sky.step(t, gn);
      } };
    }
  }
  return { ...out, step(t) { for (const k of ['jet', 'fire']) if (out[k]) out[k].step(t); } };
} catch (e) { console.warn('extras failed', e); return { step() {} }; } })();
let fxOk = true;
let sfxOk = true;                                                  // apart from each other: a fault in the sound must not stop the water
const stepFx = t => { if (fxOk) try { FX3.step(t); } catch (e) { fxOk = false; console.warn('extras stopped', e); } if (sfxOk) try { SFX.step(t); } catch (e) { sfxOk = false; console.warn('sound effects stopped', e); } };
for (const [id, label, k, dist] of [['sight_fireworks', 'Fireworks (Rathausplatz, at night)', 'fire', 7]]) {
  if (!FX3[k]) continue;
  const b = document.createElement('button'); b.id = id; b.textContent = label;
  scene.updateMatrixWorld(true); const F = FX3[k], to = SIGHT_TARGETS.fireworks = { pos: content.localToWorld(P(F.x, F.u, F.y + 1.8)), dist, from: SIGHT_TARGETS.rath && SIGHT_TARGETS.rath.from, el: 0.06 };      // also ?sight=fireworks
  b.addEventListener('click', () => flyToSight(to));
  document.getElementById('sightList').appendChild(b);
}
