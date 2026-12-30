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
      const TAIL = 80, GOLD_HEAD = [1, 0.95, 0.8], GOLD_TAIL = [1, 0.6, 0.15], SL = 12, PN = 520, M = SL * PN, pos = new Float32Array(M * 3), col = new Float32Array(M * 3);
      const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
      const pts = new THREE.Points(geo, new THREE.PointsMaterial({ size: 0.055, vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, map: sparkTex }));
      pts.frustumCulled = false; grp.add(pts);
      const slots = [], PAL = [[1, 0, 0.05], [1, 0.45, 0], [1, 0.85, 0], [0, 1, 0.2], [0, 0.85, 1], [0.1, 0.25, 1], [0.7, 0.05, 1], [1, 0, 0.6]];      // pure, saturated colours
      const reset = (s, t) => { s.t0 = t + Math.random() * 1.2; s.x = X + (Math.random() - 0.5) * 1.6; s.u = U + (Math.random() - 0.5) * 1.6; s.h = 0.9 + Math.random() * 1.1; s.v = 0.6 + Math.random() * 0.35;
        s.fl = false; s.bu = false; s.c = PAL[Math.floor(Math.random() * PAL.length)]; s.c2 = PAL[Math.floor(Math.random() * PAL.length)];
        s.d = []; for (let i = 0; i < PN; i++) { const z = Math.random() * 2 - 1, a = Math.random() * TAU2, r = Math.sqrt(1 - z * z); s.d.push([r * Math.cos(a), z, r * Math.sin(a), 0.6 + 0.4 * Math.random(), Math.random() < 0.5]); } };
      for (let i = 0; i < SL; i++) { const s = {}; reset(s, 0); s.t0 = Math.random() * 5; slots.push(s); }
      /* the writing in the sky: the text of ?slogan= in joined handwriting if given (see writeSky), else sparks burst from one point into the letters FPÖ over a red-white-red bar. It turns to whoever looks. */
      const slogan = (new URLSearchParams(location.search).get('slogan') || '').split('//').map(l => l.trim().slice(0, 60)).filter(Boolean).slice(0, 6);
      const logo = () => {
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
      };
      const sky = slogan.length ? writeSky(slogan) : logo();
      /* each line is set in the calligraphic font, its strokes filled in their full width (the hairlines kept by the thinned path of the pen) and lit from left to right, the first line on top, one line after the other */
      function writeSky(lines) {
        const m = new THREE.Points(new THREE.BufferGeometry(), new THREE.PointsMaterial({ size: 0.058, vertexColors: true, transparent: true, depthWrite: false, toneMapped: false, map: sparkTex })); m.frustumCulled = false; grp.add(m);      // painted over the sky, not added to it: the colours stay full
        const halo = new THREE.Points(m.geometry, new THREE.PointsMaterial({ size: 0.2, opacity: 0.09, vertexColors: true, transparent: true, depthWrite: false, toneMapped: false, blending: THREE.AdditiveBlending, map: glowTex })); halo.frustumCulled = false; m.add(halo); m.renderOrder = 20; halo.renderOrder = 21;      // the dazzle round every spark; drawn last, or the night sky would be painted over the letters
        const FS = 170, PITCH = 160, TIPS = 24, TRAIL = 90, RISE = 2, shade = new THREE.Color(), eye = new THREE.Vector3(); let span = 0, P = null, R = [], H = Y + 2.6, WRITE = 0, K = 0.005, t0 = null, burst = false, last = -1;
        Promise.all(SLOGAN_FONT.map(([src, unicodeRange]) => new FontFace('WienScript', 'url(' + src + ')', { unicodeRange }).load())).then(fonts => {
          fonts.forEach(f => document.fonts.add(f));
          const c = document.createElement('canvas'), g = c.getContext('2d', { willReadFrequently: true }), font = FS + "px WienScript, cursive";
          g.font = font; const widths = lines.map(l => Math.ceil(g.measureText(l).width)), wide = Math.max(...widths, 1);
          K = Math.min(0.0052, 6.4 / wide, 3.4 / (PITCH * lines.length));                    // scene units per canvas pixel
          const total = PITCH * lines.length * K; H = Y + 1.7 + total / 2; span = wide * K;
          const all = [], rockets = []; let start = 0;
          lines.forEach((line, li) => {
            const W = widths[li] + 80, Hc = 320; c.width = W; c.height = Hc; g.font = font; g.fillStyle = '#fff'; g.textBaseline = 'alphabetic'; g.fillText(line, 40, 205);
            const d = g.getImageData(0, 0, W, Hc).data, on = new Uint8Array(W * Hc); let ink = []; const body = [];
            for (let i = W; i < W * (Hc - 1); i++) if (d[i * 4 + 3] > 110 && i % W && i % W < W - 1) { on[i] = 1; ink.push(i); const x = i % W, y = (i / W) | 0; if (y % 4 === 0 && (x + y / 2) % 4 === 0) body.push([x, y]); }   // the full width of the nib: broad down strokes, fine up strokes
            for (let changed = true; changed;) { changed = false;                            // Zhang-Suen thinning
              for (const pass of [0, 1]) { const del = [];
                for (const i of ink) { const n = [on[i - W], on[i - W + 1], on[i + 1], on[i + W + 1], on[i + W], on[i + W - 1], on[i - 1], on[i - W - 1]];
                  let s = 0, t = 0; for (let k = 0; k < 8; k++) { s += n[k]; if (!n[k] && n[(k + 1) % 8]) t++; }
                  if (s < 2 || s > 6 || t !== 1) continue;
                  if (pass ? n[0] && n[2] && n[6] || n[0] && n[4] && n[6] : n[0] && n[2] && n[4] || n[2] && n[4] && n[6]) continue;
                  del.push(i); }
                if (del.length) { changed = true; for (const i of del) on[i] = 0; ink = ink.filter(i => on[i]); } } }
            const cells = new Map(); for (const i of ink) { const x = i % W, y = (i / W) | 0; cells.set((x >> 2) + ',' + (y >> 2), [x, y]); }
            body.forEach((q, i) => cells.set('b' + i, q));
            const pts = [...cells.values()].sort((a, b) => a[0] - b[0]); if (!pts.length) return;
            const x0 = pts[0][0], x1 = pts[pts.length - 1][0], dur = Math.max(1.2, (x1 - x0) * K / 1.5), oy = ((lines.length - 1) / 2 - li) * PITCH * K;
            for (const [x, y] of pts) { const along = (x - x0) / Math.max(1, x1 - x0); shade.setHSL((0.98 + li * 0.27 + 0.24 * along) % 1, 1, 0.5);   // every line its own colours
              all.push({ u: (x - W / 2) * K, v: oy + (165 - y) * K, c: [shade.r, shade.g, shade.b], tb: start + dur * along, r: Math.random() }); }
            const first = all[all.length - pts.length]; rockets.push({ u: first.u, v: first.v, t: start, c: first.c });   // a rocket climbs to where the line begins
            start += dur + 0.35;
          });
          WRITE = start; R = rockets; const N = all.length + TIPS + rockets.length * TRAIL;
          m.geometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array(N * 3), 3)); m.geometry.setAttribute('color', new THREE.BufferAttribute(new Float32Array(N * 3), 3)); P = all;
          if (window.__wien) look(); else fit();
        }).catch(e => console.warn('slogan writing failed', e));
        /* a narrow screen (a phone held upright): the sight steps back until the whole text is in the picture */
        const byUrl = new URLSearchParams(location.search).get('sight') === 'fireworks';
        const fit = () => { const T = SIGHT_TARGETS.fireworks; if (!T || !span) return;
          const need = span / 2 * 1.12 / (Math.tan(camera.fov * Math.PI / 360) * camera.aspect) / 0.9;
          T.dist = Math.max(7, need); T.pos.copy(content.localToWorld(P3(need > 7 ? H : Y + out.fire.aim))); out.fire.hear = T.dist; };
        const P3 = y => new THREE.Vector3(X, y, -U), look = () => { fit(); if (byUrl) flyToSight(SIGHT_TARGETS.fireworks, 0); };
        let tall = window.innerHeight > window.innerWidth;
        window.addEventListener('wienstart', look);
        if (byUrl) window.addEventListener('wienstart', () => {                              // a greeting link: the menus out of the way of the text
          document.querySelectorAll('.fp:not(.min)').forEach(el => { el.classList.add('min'); const b = el.querySelector('.fpMin'); if (b) b.textContent = '+'; });      // (not remembered)
          const d = document.getElementById('dock'); d.style.visibility = 'hidden';
          setTimeout(() => window.addEventListener('pointerdown', () => { d.style.visibility = ''; }, { once: true }), 0);                   // back at the next tap or click
        });
        window.addEventListener('resize', () => { const now = window.innerHeight > window.innerWidth; if (now !== tall && window.__wien) { tall = now; setTimeout(look, 100); } });      // the phone was turned
        return { m, fit, step(t, gn) {
          if (!P) return;
          if (t0 === null || t - last > 1) { t0 = t; burst = false; } last = t;
          const HOLD = 8, END = 3.5; let a = t - t0; if (a > RISE + WRITE + HOLD + END + 1.5) { t0 = t; a = 0; burst = false; }
          content.worldToLocal(eye.copy(camera.position)); let dx = eye.x - X, dz = eye.z + U; const l = Math.hypot(dx, dz) || 1; dx /= l; dz /= l;
          const pos = m.geometry.attributes.position, col = m.geometry.attributes.color, pp = pos.array, cc = col.array, e = a - RISE, fall = Math.max(0, e - WRITE - HOLD);
          if (e >= 0 && !burst) { burst = true; if (sfxHook) sfxHook('burst', X, U, H); }
          let head = null;
          const put = (i, u, v, r, g, b) => { const o = i * 3; pp[o] = X + dz * u; pp[o + 1] = r + g + b > 0.02 ? H + v : -1e4; pp[o + 2] = -U - dx * u; cc[o] = r; cc[o + 1] = g; cc[o + 2] = b; };      // an unlit spark is put out of sight
          const fade = Math.max(0, 1 - fall / END); m.material.opacity = fade; halo.material.opacity = 0.09 * fade;
          P.forEach((q, i) => {
            const age = e - q.tb; if (age < 0) { put(i, q.u, q.v, 0, 0, 0); return; }
            if (age < 0.12 && !fall) head = q;
            const hot = Math.max(0, 1 - age / 0.8), f = fade > 0 ? 0.93 + 0.07 * Math.sin(t * 9 + q.r * 40) : 0;
            const w = Math.max(0.7 * hot, Math.pow(Math.max(0, Math.sin(t * 3.1 + q.r * 977)), 120)); put(i, q.u + (q.r - 0.5) * fall * 0.12, q.v - fall * fall * (0.02 + 0.05 * q.r), f * (q.c[0] + (1 - q.c[0]) * w), f * (q.c[1] + (1 - q.c[1]) * w), f * (q.c[2] + (1 - q.c[2]) * w));
          });
          for (let k = 0; k < TIPS; k++) {                                                   // sparks spraying from the pen
            if (!head) { put(P.length + k, 0, 0, 0, 0, 0); continue; }
            const an = Math.random() * TAU2, r = Math.random() * 0.14; put(P.length + k, head.u + Math.cos(an) * r, head.v + Math.sin(an) * r, gn, gn * 0.9, gn * 0.7);
          }
          R.forEach((q, j) => { const rise = (e - q.t + RISE) / RISE;                          // the rockets with their tails of sparks
            for (let k = 0; k < TRAIL; k++) { const i = P.length + TIPS + j * TRAIL + k, f = rise - k * 0.004;
              if (f < 0 || f > 1) { put(i, 0, 0, 0, 0, 0); continue; }
              const up = 1 - (1 - f) * (1 - f), g = gn * (1 - k / TRAIL) * 1.3, head = k < 6;
              put(i, q.u * up + (Math.random() - 0.5) * k * 0.0007, Y - H + (q.v - Y + H) * up, g, g * (head ? 0.95 : 0.6), g * (head ? 0.8 : 0.15)); } });
          pos.needsUpdate = col.needsUpdate = true;
        } };
      }
      out.fire = { x: X, u: U, y: Y, aim: 1.8 + Math.max(0, slogan.length - 2) * 0.5, fit: sky.fit, step(t) {   // the camera looks higher for a long text
        pts.visible = sky.m.visible = window.__started === true && (night() > 0.3 || RIDE.finished);      // not before Start, so nothing is missed if (!pts.visible) return;
        const gn = 1.0 + 0.4 * night(), TL = 2.2, TE = 5.0;
        slots.forEach((s, si) => {
          let a = t - s.t0; if (a > TL + TE + 0.3) { reset(s, t + 0.8 + Math.random() * 2.0); a = t - s.t0; }
          if (a >= 0 && !s.fl) { s.fl = true; if (sfxHook) sfxHook('launch', s.x, s.u, Y); }
          if (a >= TL && !s.bu) { s.bu = true; if (sfxHook) sfxHook('burst', s.x, s.u, Y + s.h); }
          for (let i = 0; i < PN; i++) {
            const o = (si * PN + i) * 3, d = s.d[i]; let px, py, pz, f;
            if (a < 0) { f = 0; px = s.x; py = Y; pz = -s.u; }
            else if (a < TL) { const e = Math.max(0, a / TL - (i < TAIL ? i * 0.0035 : 0)); py = Y + s.h * (1 - (1 - e) * (1 - e)); px = s.x + (i < TAIL ? (Math.random() - 0.5) * i * 0.0006 : 0); pz = -s.u; f = i < TAIL && e > 0 ? (1 - i / TAIL) * 1.2 : 0; }
            else { const e = a - TL, sp = s.v * d[3], dr = 1 - Math.exp(-e * 0.9);
              px = s.x + d[0] * sp * dr * 2.1; py = Y + s.h + d[1] * sp * dr * 2.1 - 0.5 * 0.05 * e * e; pz = -s.u + d[2] * sp * dr * 2.1; f = Math.max(0, 1 - e / TE); f *= f; if (d[4]) f *= 0.6 + 0.4 * Math.sin(t * 14 + i * 7) ; }
            pos[o] = px; pos[o + 1] = py; pos[o + 2] = pz;
            const c = a >= 0 && a < TL ? (i < 5 ? GOLD_HEAD : GOLD_TAIL) : (i % 3 === 0 ? s.c2 : s.c); col[o] = c[0] * f * gn; col[o + 1] = c[1] * f * gn; col[o + 2] = c[2] * f * gn;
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
  scene.updateMatrixWorld(true); const F = FX3[k], to = SIGHT_TARGETS.fireworks = { pos: content.localToWorld(P(F.x, F.u, F.y + F.aim)), dist, from: SIGHT_TARGETS.rath && SIGHT_TARGETS.rath.from, el: 0.06 };      // also ?sight=fireworks
  b.addEventListener('click', () => { if (F.fit) F.fit(); flyToSight(to); });
  document.getElementById('sightList').appendChild(b);
}
