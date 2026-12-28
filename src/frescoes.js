/* ---------------- Frescoes in the manner of Gustav Klimt on the house fronts along the Naschmarkt, on the side of the 6th district (Linke Wienzeile) ----------------
 * Own designs: gold ground, tall figures in patterned robes, trees of spirals, mosaics. They are painted on the walls above the ground floor, the windows stay open.
 * A picture is 4 bays wide (128 x 160 pixels a bay and storey), as high as the wall has upper storeys, and repeats along the wall. The two Otto Wagner houses keep their own decoration. */
{
  const BW = 128, SH = 160, W = BW * 4;
  let seed = 1862; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647, pick = a => a[Math.floor(rnd() * a.length)], TAU = Math.PI * 2;
  const GOLD = ['#d9a520', '#e8bd3c', '#c8901a', '#f2d060', '#b97f14'], JEWEL = ['#14636b', '#8c1c2e', '#1d3a78', '#2f6b3a', '#5a2466', '#e2641e', '#111111', '#f4ead0'];
  function picture(v, storeys) {
    const Ht = SH * storeys, c = document.createElement('canvas'); c.width = W; c.height = Ht; const g = c.getContext('2d');
    const dot = (x, y, r, col) => { g.fillStyle = col; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); };
    const box = (x, y, w, h, col) => { g.fillStyle = col; g.fillRect(x, y, w, h); };
    const spiral = (x, y, r, col, lw, turn = 1) => { g.strokeStyle = col; g.lineWidth = lw; g.lineCap = 'round'; g.beginPath(); for (let t = 0; t <= 1; t += 0.02) { const a = turn * t * TAU * 2.4, q = r * (1 - t * 0.92); g[t ? 'lineTo' : 'moveTo'](x + Math.cos(a) * q, y + Math.sin(a) * q); } g.stroke(); };
    const eye = (x, y, r) => { g.fillStyle = '#f4ead0'; g.beginPath(); g.ellipse(x, y, r * 1.7, r, 0, 0, TAU); g.fill(); dot(x, y, r * 0.75, pick(JEWEL)); dot(x, y, r * 0.3, '#111'); };
    // gold ground with flecks of leaf
    box(0, 0, W, Ht, ['#c7961f', '#b98a24', '#a87a1a'][v % 3]);
    for (let i = 0; i < 1300 * storeys; i++) box(rnd() * W, rnd() * Ht, 3 + rnd() * 7, 3 + rnd() * 7, pick(GOLD));
    for (let i = 0; i < 42 * storeys; i++) { const x = rnd() * W, y = rnd() * Ht, r = 7 + rnd() * 17; spiral(x, y, r, pick(['#6b4708', '#fbe38a', '#3f2d0a']), 2.5, rnd() < 0.5 ? 1 : -1); }
    // on the piers between the windows: alternately a figure and a tree of life
    for (let b = 0; b <= 4; b++) { const x = b * BW;
      if ((b + v) % 2 === 0) {                                                  // a tall woman with closed eyes and flowing hair, wrapped in a patterned cloak
        const top = 110 + (b % 4 === 1 ? 50 : 0), hair = ['#a8420f', '#2a1a10', '#c2641c'][(b + v) % 3];
        g.fillStyle = pick(['#8c1c2e', '#14636b', '#1d3a78', '#e0ac2c']); g.beginPath(); g.moveTo(x, top + 10); g.bezierCurveTo(x + 70, top + 30, x + 46, Ht - 250, x + 58, Ht); g.lineTo(x - 58, Ht); g.bezierCurveTo(x - 46, Ht - 250, x - 70, top + 30, x, top + 10); g.fill();
        g.save(); g.clip();
        for (let i = 0; i < 260; i++) { const px = x - 62 + rnd() * 124, py = top + rnd() * (Ht - top), k = rnd(); if (k < 0.35) { dot(px, py, 8, pick(JEWEL)); dot(px, py, 5, pick(GOLD)); dot(px, py, 2, pick(JEWEL)); } else if (k < 0.6) { const h = 9 + rnd() * 16; box(px, py, 8, h, pick(JEWEL)); box(px + 2, py + 2, 4, h - 4, pick(GOLD)); } else if (k < 0.75) eye(px, py, 5); else spiral(px, py, 9, pick(GOLD), 2.5); }
        g.restore(); g.strokeStyle = '#3a2606'; g.lineWidth = 4; g.stroke();
        dot(x, top - 6, 42, hair); for (let i = 0; i < 22; i++) { const s = i % 2 ? 1 : -1, x0 = x + s * (14 + rnd() * 24); g.strokeStyle = hair; g.lineWidth = 3 + rnd() * 5; g.beginPath(); g.moveTo(x0, top - 10); g.bezierCurveTo(x0 + s * 34, top + 50, x0 - s * 20, top + 100, x0 + s * (10 + rnd() * 30), top + 130 + rnd() * 90); g.stroke(); }
        for (let i = 0; i < 24; i++) { const a = Math.PI + rnd() * Math.PI, r = 22 + rnd() * 24; dot(x + Math.cos(a) * r, top - 8 + Math.sin(a) * r, 3 + rnd() * 3, pick(['#f4ead0', '#e2641e', '#14636b', '#fbe38a'])); }
        g.fillStyle = '#f1cfb0'; g.beginPath(); g.ellipse(x + 3, top, 22, 30, 0.22, 0, TAU); g.fill(); g.strokeStyle = '#5a3020'; g.lineWidth = 2.2;
        for (const s of [-1, 1]) { g.beginPath(); g.arc(x + 3 + s * 9, top - 5, 6, 0.25, Math.PI - 0.25); g.stroke(); g.beginPath(); g.arc(x + 3 + s * 9, top - 9, 9, Math.PI * 1.2, Math.PI * 1.8); g.stroke(); dot(x + 3 + s * 12, top + 8, 4.5, 'rgba(214,80,70,0.4)'); }
        g.fillStyle = '#a81f2c'; g.beginPath(); g.ellipse(x + 1, top + 15, 7, 3.4, 0.22, 0, TAU); g.fill();
      } else {                                                                 // tree of life: a trunk that ends in coils
        g.strokeStyle = '#5b3c07'; g.lineCap = 'round'; g.lineWidth = 20; g.beginPath(); g.moveTo(x, Ht); g.bezierCurveTo(x - 16, Ht - 200, x + 16, 330, x, 190); g.stroke();
        for (let i = 0; 110 + i * 46 < Ht - 90; i++) { const y = 110 + i * 46, s = i % 2 ? 1 : -1, ex = x + s * 44, r = 20 + rnd() * 10; g.strokeStyle = '#5b3c07'; g.lineWidth = 7; g.beginPath(); g.moveTo(x, y + 80); g.quadraticCurveTo(x + s * 4, y + 8, ex, y - r + 3); g.stroke();
          spiral(ex, y, r, '#5b3c07', 6, s); spiral(ex, y, r - 3, '#fbe38a', 2, s); eye(ex - s * 26, y + 30, 5); }
        for (let i = 0; i < 30; i++) box(x - 9 + rnd() * 14, 200 + rnd() * (Ht - 220), 5, 5, pick(JEWEL));
      } }
    // under the windows: rows of mosaic
    for (let s = 1; s < storeys; s++) for (let x = 0; x < W; x += 16) { const y = s * SH - 16; box(x, y, 15, 15, pick(JEWEL)); box(x + 4, y + 4, 7, 7, pick(GOLD)); if (rnd() < 0.5) dot(x + 8, y + 24, 6, pick(JEWEL)); }
    // frieze along the top
    box(0, 0, W, 24, '#111111'); for (let x = 16; x < W; x += 32) { spiral(x, 12, 11, '#f2d060', 3, x % 64 < 32 ? 1 : -1); box(x + 13, 4, 6, 16, pick(JEWEL.slice(0, 6))); }
    // the windows stay open, each in a painted gilt frame
    for (let b = 0; b < 4; b++) for (let s = 0; s < storeys; s++) { const x = b * BW + BW * 0.28, y = s * SH + SH * 0.2, w = BW * 0.44, h = SH * 0.66;
      g.strokeStyle = '#111'; g.lineWidth = 13; g.strokeRect(x - 4, y - 4, w + 8, h + 8); g.strokeStyle = '#f2d060'; g.lineWidth = 7; g.strokeRect(x - 4, y - 4, w + 8, h + 8);
      g.clearRect(x, y, w, h); for (let q = x; q < x + w; q += 14) box(q, y - 8, 7, 7, pick(JEWEL)); }
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; return t;
  }
  /* the market's axis from its south-western end; a front belongs to the 6th district side if it lies north-west of it, looks towards it and nothing stands in front */
  const A = [-5.28, 2.43], B = [-1.0, 5.89], len = Math.hypot(B[0] - A[0], B[1] - A[1]), tx = (B[0] - A[0]) / len, tu = (B[1] - A[1]) / len;
  const fronts = FRESCO_WALLS.filter(w => { const mx = (w.ax + w.bx) / 2, mu = (w.au + w.bu) / 2, l = Math.hypot(w.bx - w.ax, w.bu - w.au), nx = (w.bu - w.au) / l, nu = -(w.bx - w.ax) / l;
    const t = (mx - A[0]) * tx + (mu - A[1]) * tu, d = -(mx - A[0]) * tu + (mu - A[1]) * tx;
    if (t < -0.2 || t > len + 0.2 || d < 0.1 || d > 0.75 || nx * tu - nu * tx < 0.8) return false;
    for (let s = 0.015; s < 0.17; s += 0.01) if (COLL.blocked(mx + nx * s, mu + nu * s, w.y0 + 0.05, 0.002)) return false;
    w.nx = nx; w.nu = nu; return true; });
  const sets = new Map();                                              // one mesh for each picture: design and number of storeys
  let done = 0;
  for (const w of fronts) {
    const nb = w.nb, nf = w.nf; if (nf < 2) continue;
    const key = (done * 2) % 5 + 10 * (nf - 1); let S = sets.get(key); if (!S) sets.set(key, S = { pos: [], uv: [], idx: [] });
    const y1 = w.y0 + (w.top - w.y0) / nf, y2 = w.top - 0.012, o = S.pos.length / 3, ex = w.nx * 0.0012, eu = w.nu * 0.0012, u0 = (done % 4) / 4;
    S.pos.push(w.ax + ex, y1, -(w.au + eu), w.bx + ex, y1, -(w.bu + eu), w.bx + ex, y2, -(w.bu + eu), w.ax + ex, y2, -(w.au + eu));
    S.uv.push(u0, 0, u0 + nb / 4, 0, u0 + nb / 4, 1, u0, 1); S.idx.push(o, o + 1, o + 2, o, o + 2, o + 3); done++;
  }
  sets.forEach((S, key) => { const t = picture(key % 10, Math.floor(key / 10)), g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(S.pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(S.uv, 2)); g.setIndex(S.idx); g.computeVertexNormals();
    const m = new THREE.MeshStandardMaterial({ map: t, alphaTest: 0.5, roughness: 0.45, metalness: 0.15, emissive: 0xffffff, emissiveMap: t, side: THREE.DoubleSide });
    m.onBeforeCompile = sh => { sh.uniforms.uK = TRAFFIC_GLOW; sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uK;')
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance *= 0.1 + 0.42 * min(uK, 1.0);'); };      // a little shine by day, lit up after dark
    const mesh = new THREE.Mesh(g, m); mesh.receiveShadow = true; content.add(mesh); });
  HOUSE_STATS.frescoes = done;
}
