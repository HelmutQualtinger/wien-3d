/* ---------------- Frescoes in the manner of Gustav Klimt on the house fronts along the Naschmarkt, on the side of the 6th district (Linke Wienzeile) ----------------
 * Own designs, one for every house: trees of spirals, embracing couples in golden cloaks, peacocks, sunflowers, water, mosaics and more. They are painted on the walls above the ground floor, the windows stay open.
 * A picture is 4 bays wide (128 x 160 pixels a bay and storey), as high as the wall has upper storeys, and repeats along the wall. The two Otto Wagner houses keep their own decoration. */
{
  const BW = 128, SH = 160, W = BW * 4;
  let seed = 1862; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647, pick = a => a[Math.floor(rnd() * a.length)], TAU = Math.PI * 2;
  const GOLD = ['#d9a520', '#e8bd3c', '#c8901a', '#f2d060', '#b97f14'], JEWEL = ['#14636b', '#8c1c2e', '#1d3a78', '#2f6b3a', '#5a2466', '#e2641e', '#111111', '#f4ead0'];
  /* one theme for each house: gold ground or coloured ground, colours, what stands on the piers, the frieze */
  const THEMES = [
    { name: 'tree of life', ground: '#c7961f', fleck: GOLD, coil: '#5b3c07', piers: ['tree'], cols: JEWEL },
    { name: 'the embrace', ground: '#b98a24', fleck: GOLD, coil: '#6b4708', piers: ['couple', 'column'], cols: ['#8c1c2e', '#111111', '#f4ead0', '#2f6b3a'] },
    { name: 'peacocks', ground: '#103f56', fleck: ['#14636b', '#1d5a78', '#0e3348', '#d9a520'], coil: '#d9a520', piers: ['peacock', 'column'], cols: ['#1fa08a', '#1d3a78', '#e8bd3c', '#0c1a30'] },
    { name: 'sunflowers', ground: '#2f5a2c', fleck: ['#3d6b33', '#234a22', '#5c8a3a', '#c8901a'], coil: '#d9b23c', piers: ['sunflower'], cols: ['#f2c21c', '#e8890c', '#6a3a10', '#8fbf4a'] },
    { name: 'flowing hair', ground: '#7c1b2a', fleck: ['#8c1c2e', '#661522', '#a8323a', '#d9a520'], coil: '#e8bd3c', piers: ['woman', 'column'], cols: ['#e2641e', '#f4ead0', '#e8bd3c', '#14636b'] },
    { name: 'birch wood', ground: '#c9c6b4', fleck: ['#d8d6c6', '#b7b8a4', '#e8e4d2', '#d9a520'], coil: '#8a7a40', piers: ['birch'], cols: ['#c2641c', '#e8bd3c', '#7a8a3a', '#8c1c2e'] },
    { name: 'starry night', ground: '#14193d', fleck: ['#1d2558', '#0d1030', '#2a2f6a', '#3a2a6a'], coil: '#8ea0e8', piers: ['moon', 'column'], cols: ['#f4ead0', '#f2d060', '#9fb4ff', '#c58be0'] },
    { name: 'water', ground: '#1c6a72', fleck: ['#23808a', '#155560', '#3a9a94', '#d9a520'], coil: '#bfe8d8', piers: ['water'], cols: ['#f2a63a', '#e2641e', '#f4ead0', '#e8bd3c'] },
    { name: 'poppies', ground: '#6f8a3a', fleck: ['#819a45', '#5a7430', '#a0a84a', '#d9a520'], coil: '#f2d060', piers: ['poppy'], cols: ['#c8201c', '#e8481c', '#f4ead0', '#5a2466'] },
    { name: 'mosaic', ground: '#171310', fleck: ['#201a14', '#2b2218', '#0e0b09', '#8a6a1c'], coil: '#d9a520', piers: ['mosaic'], cols: GOLD.concat(['#f4ead0', '#8c1c2e']) },
    { name: 'roses', ground: '#b9606e', fleck: ['#c9788a', '#a84c5e', '#dc97a0', '#e8bd3c'], coil: '#7a2438', piers: ['rose'], cols: ['#e8506a', '#f4a0b0', '#f4ead0', '#a81f3c'] },
    { name: 'lovers of the garden', ground: '#4a2a68', fleck: ['#5a3478', '#3a1f55', '#6f4a90', '#d9a520'], coil: '#e8bd3c', piers: ['couple', 'rose'], cols: ['#e8bd3c', '#14636b', '#f4ead0', '#e8506a'] }];
  function picture(theme, storeys, n) {
    const Ht = SH * storeys, T = THEMES[theme % THEMES.length], c = document.createElement('canvas'); c.width = W; c.height = Ht; const g = c.getContext('2d');
    seed = 1862 + n * 7919;
    const C = T.cols;
    const dot = (x, y, r, col) => { g.fillStyle = col; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); };
    const box = (x, y, w, h, col) => { g.fillStyle = col; g.fillRect(x, y, w, h); };
    const oval = (x, y, rx, ry, col, a = 0) => { g.fillStyle = col; g.beginPath(); g.ellipse(x, y, rx, ry, a, 0, TAU); g.fill(); };
    const spiral = (x, y, r, col, lw, turn = 1) => { g.strokeStyle = col; g.lineWidth = lw; g.lineCap = 'round'; g.beginPath(); for (let t = 0; t <= 1; t += 0.02) { const a = turn * t * TAU * 2.4, q = r * (1 - t * 0.92); g[t ? 'lineTo' : 'moveTo'](x + Math.cos(a) * q, y + Math.sin(a) * q); } g.stroke(); };
    const line = (x0, y0, x1, y1, x2, y2, col, lw) => { g.strokeStyle = col; g.lineWidth = lw; g.lineCap = 'round'; g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo(x1, y1, x2, y2); g.stroke(); };
    const eye = (x, y, r) => { oval(x, y, r * 1.7, r, '#f4ead0'); dot(x, y, r * 0.75, pick(C)); dot(x, y, r * 0.3, '#111'); };
    const flower = (x, y, r, petal, heart, k = 8) => { for (let i = 0; i < k; i++) { const a = i / k * TAU; oval(x + Math.cos(a) * r * 0.6, y + Math.sin(a) * r * 0.6, r * 0.55, r * 0.3, petal, a); } dot(x, y, r * 0.38, heart); };
    const face = (x, y, tilt, skin = '#f1cfb0') => { oval(x, y, 17, 23, skin, tilt); g.strokeStyle = '#5a3020'; g.lineWidth = 2; for (const s of [-1, 1]) { g.beginPath(); g.arc(x + s * 7, y - 4, 4.5, 0.25, Math.PI - 0.25); g.stroke(); } oval(x + tilt * 6, y + 11, 5.5, 2.6, '#a81f2c', tilt); };
    /* a long cloak, strewn with ornament */
    const cloak = (x, top, col, orn) => { g.save(); g.fillStyle = col; g.beginPath(); g.moveTo(x, top); g.bezierCurveTo(x + 58, top + 20, x + 34, Ht - 220, x + 42, Ht); g.lineTo(x - 42, Ht); g.bezierCurveTo(x - 34, Ht - 220, x - 58, top + 20, x, top); g.fill(); g.strokeStyle = '#3a2606'; g.lineWidth = 3; g.stroke(); g.clip();
      for (let i = 0; i < (Ht - top) / 3; i++) orn(x - 40 + rnd() * 80, top + rnd() * (Ht - top)); g.restore(); };
    const STAND = {
      tree: x => { line(x, Ht, x - 14, Ht * 0.6, x, 120, T.coil, 17); for (let i = 0; 90 + i * 46 < Ht - 70; i++) { const y = 90 + i * 46, s = i % 2 ? 1 : -1, ex = x + s * 30, r = 16 + rnd() * 9; line(x, y + 70, x + s * 4, y + 6, ex, y - r + 3, T.coil, 6); spiral(ex, y, r, T.coil, 5, s); spiral(ex, y, r - 3, '#fbe38a', 2, s); eye(x - s * 22, y + 28, 4.5); } },
      couple: x => { const top = Ht - Math.min(Ht - 20, 430); cloak(x, top + 6, '#e0ac2c', (px, py) => { if (px < x) box(px, py, 7, 13, pick(['#111111', '#f4ead0', '#8a6a1c'])); else { flower(px, py, 8, pick(C), '#fbe38a', 6); } });
        oval(x - 8, top + 8, 25, 27, '#2a1a10'); face(x - 6, top + 14, 0.55, '#e0b08c'); oval(x + 17, top + 36, 23, 25, '#a8420f'); face(x + 11, top + 40, -0.6); for (let i = 0; i < 14; i++) flower(x - 30 + rnd() * 62, top - 8 + rnd() * 26, 6, pick(C), '#fbe38a', 5);
        line(x - 30, top + 90, x + 6, top + 44, x + 26, top + 66, '#e0b08c', 7); line(x + 34, top + 90, x + 8, top + 100, x - 14, top + 78, '#f1cfb0', 6); },
      woman: x => { const top = Ht - Math.min(Ht - 20, 440), hair = pick(['#a8420f', '#2a1a10', '#c2641c', '#e8bd3c']); cloak(x, top + 16, pick(['#14636b', '#1d3a78', '#e0ac2c', '#111111']), (px, py) => { dot(px, py, 7, pick(C)); dot(px, py, 3, pick(GOLD)); });
        dot(x, top + 4, 32, hair); for (let i = 0; i < 20; i++) { const s = i % 2 ? 1 : -1, x0 = x + s * (10 + rnd() * 18); g.strokeStyle = hair; g.lineWidth = 3 + rnd() * 4; g.beginPath(); g.moveTo(x0, top); g.bezierCurveTo(x0 + s * 30, top + 50, x0 - s * 18, top + 100, x0 + s * rnd() * 26, top + 130 + rnd() * 120); g.stroke(); }
        face(x + 2, top + 12, 0.2); for (let i = 0; i < 12; i++) { const a = Math.PI + rnd() * Math.PI; flower(x + Math.cos(a) * 30, top + 2 + Math.sin(a) * 30, 5, pick(C), '#fbe38a', 5); } },
      column: x => { for (let y = 34; y < Ht; y += 40) { dot(x, y, 17, T.coil); spiral(x, y, 15, pick(C), 4, rnd() < 0.5 ? 1 : -1); box(x - 4, y + 17, 8, 8, pick(C)); } },
      peacock: x => { for (let y = Ht - 30; y > 90; y -= 34) for (const s of [-1, 0, 1]) { const px = x + s * 22 + (rnd() - 0.5) * 8, py = y + Math.abs(s) * 14; line(x, Ht, x + s * 8, py + 60, px, py, '#1fa08a', 3); oval(px, py, 11, 15, '#1fa08a'); oval(px, py, 8, 11, '#e8bd3c'); oval(px, py + 1, 5.5, 7.5, '#1d3a78'); dot(px, py + 2, 2.5, '#0c1a30'); }
        oval(x, 92, 15, 30, '#1660c0'); line(x, 80, x - 8, 50, x + 3, 36, '#1660c0', 10); dot(x + 4, 34, 9, '#1660c0'); dot(x + 7, 32, 2.5, '#111'); line(x + 11, 36, x + 18, 38, x + 24, 42, '#e8bd3c', 4); for (const d of [-9, 0, 9]) { line(x, 28, x + d, 16, x + d, 14, '#e8bd3c', 1.5); dot(x + d, 12, 3.5, '#1fa08a'); } },
      sunflower: x => { line(x, Ht, x + 12, Ht / 2, x - 4, 60, '#4d7a26', 8); for (let y = 58; y < Ht - 30; y += 70) { const px = x + (rnd() - 0.5) * 24; for (const s of [-1, 1]) oval(x + s * 17, y + 40 + rnd() * 10, 19, 9, pick(['#5c8a3a', '#3d6b33', '#8fbf4a']), s * 0.5); flower(px, y, 31 - rnd() * 6, '#f2c21c', '#6a3a10', 14); for (let i = 0; i < 16; i++) dot(px + (rnd() - 0.5) * 17, y + (rnd() - 0.5) * 17, 2, pick(['#e8890c', '#2a1606'])); } },
      birch: x => { for (const [dx, w] of [[-20, 13], [8, 17], [28, 8]]) { box(x + dx - w / 2, 26, w, Ht, '#eeeade'); for (let y = 30; y < Ht; y += 9 + rnd() * 16) box(x + dx - w / 2 + rnd() * w * 0.4, y, w * (0.3 + rnd() * 0.6), 2 + rnd() * 3, '#2a261c'); } for (let i = 0; i < Ht / 5; i++) oval(x + (rnd() - 0.5) * 74, rnd() * Ht, 4.5, 2.5, pick(C), rnd() * 3); },
      moon: x => { const y = 70 + rnd() * 30; dot(x, y, 30, '#f2d060'); dot(x + 12, y - 8, 25, T.ground); face(x - 13, y + 2, -0.25, '#fbe9b0'); for (let i = 0; i < Ht / 14; i++) { const px = x + (rnd() - 0.5) * 72, py = y + 46 + rnd() * (Ht - y - 50), r = 3 + rnd() * 6; flower(px, py, r, pick(C), '#ffffff', 4 + Math.floor(rnd() * 3)); } for (let y2 = y + 60; y2 < Ht; y2 += 90) spiral(x, y2, 24, T.coil, 3, rnd() < 0.5 ? 1 : -1); },
      water: x => { for (let k = -3; k <= 3; k++) { g.strokeStyle = pick(['#bfe8d8', '#4ab8b0', '#e8bd3c', '#0e4650']); g.lineWidth = 3 + rnd() * 4; g.beginPath(); for (let y = 24; y <= Ht; y += 8) g[y === 24 ? 'moveTo' : 'lineTo'](x + k * 11 + Math.sin(y / 38 + k * 0.7) * 11, y); g.stroke(); }
        for (let y = 70; y < Ht - 30; y += 92) { const s = rnd() < 0.5 ? 1 : -1, col = pick(C), px = x + (rnd() - 0.5) * 16; oval(px, y, 24, 12, col, s * 0.3); g.fillStyle = col; g.beginPath(); g.moveTo(px - s * 20, y - s * 6); g.lineTo(px - s * 38, y - 18); g.lineTo(px - s * 36, y + 8); g.fill(); eye(px + s * 12, y - 1, 3.5); for (let i = 0; i < 3; i++) dot(px + s * (26 + i * 5), y - 14 - i * 9, 2.5 + i, '#dff6ee'); } },
      poppy: x => { for (let y = 40; y < Ht - 20; y += 44) { const px = x + (rnd() - 0.5) * 40; line(x, Ht, x, y + 80, px, y, '#3d5a1c', 3); flower(px, y, 17 + rnd() * 9, pick(C), '#171006', 5); } for (let i = 0; i < Ht / 8; i++) flower(x + (rnd() - 0.5) * 76, rnd() * Ht, 4, pick(['#f4ead0', '#f2d060', '#5a2466']), '#171006', 4); },
      mosaic: x => { for (let y = 26; y < Ht; y += 12) for (let dx = -36; dx < 36; dx += 12) { const d = Math.abs(dx + 6) + Math.abs(((y + 6) % 96) - 48); box(x + dx + 1, y + 1, 10, 10, d < 24 ? pick(['#f4ead0', '#8c1c2e']) : pick(GOLD)); if (rnd() < 0.08) eye(x + dx + 6, y + 6, 4); } for (let y = 74; y < Ht; y += 96) { dot(x, y, 16, '#111'); spiral(x, y, 14, '#f2d060', 3); } },
      rose: x => { line(x - 14, Ht, x + 22, Ht / 2, x - 6, 30, '#2f5a2c', 6); for (let y = 46; y < Ht - 16; y += 38) { const px = x + Math.sin(y / 47) * 20 + (rnd() - 0.5) * 12, r = 13 + rnd() * 7; oval(px + 19, y + 12, 11, 6, '#3d6b33', 0.6); dot(px, y, r, pick(C)); spiral(px, y, r - 2, '#7a1530', 2.5, rnd() < 0.5 ? 1 : -1); } } };
    box(0, 0, W, Ht, T.ground);
    for (let i = 0; i < 1100 * storeys; i++) box(rnd() * W, rnd() * Ht, 3 + rnd() * 7, 3 + rnd() * 7, pick(T.fleck));
    for (let i = 0; i < 26 * storeys; i++) spiral(rnd() * W, rnd() * Ht, 7 + rnd() * 15, rnd() < 0.5 ? T.coil : pick(T.fleck), 2.2, rnd() < 0.5 ? 1 : -1);
    for (let b = 0; b <= 4; b++) STAND[T.piers[b % T.piers.length]](b * BW);
    // under the windows: a band in one of four patterns
    const band = n % 4;
    for (let s = 1; s < storeys; s++) { const y = s * SH - 6;
      for (let x = 8; x < W; x += 16) { if (band === 0) { box(x - 8, y - 8, 15, 15, pick(C)); box(x - 4, y - 4, 7, 7, pick(GOLD)); } else if (band === 1) { dot(x, y, 8, pick(C)); dot(x, y, 4, pick(GOLD)); } else if (band === 2) { g.fillStyle = pick(C); g.beginPath(); g.moveTo(x - 8, y + 8); g.lineTo(x, y - 9); g.lineTo(x + 8, y + 8); g.fill(); } else spiral(x, y, 8, pick(C.concat(GOLD)), 3, x % 32 < 16 ? 1 : -1); } }
    // frieze along the top
    box(0, 0, W, 24, '#111111'); for (let x = 16; x < W; x += 32) { if (theme % 3 === 0) spiral(x, 12, 11, '#f2d060', 3, x % 64 < 32 ? 1 : -1); else if (theme % 3 === 1) eye(x, 12, 6); else flower(x, 12, 11, pick(C), '#f2d060'); box(x + 14, 4, 4, 16, pick(GOLD)); }
    // the windows stay open, each in a painted frame
    const rim = theme % 2 ? '#f2d060' : pick(['#f4ead0', '#e8bd3c']);
    for (let b = 0; b < 4; b++) for (let s = 0; s < storeys; s++) { const x = b * BW + BW * 0.28, y = s * SH + SH * 0.2, w = BW * 0.44, h = SH * 0.66;
      g.strokeStyle = '#111'; g.lineWidth = 12; g.strokeRect(x - 4, y - 4, w + 8, h + 8); g.strokeStyle = rim; g.lineWidth = 6; g.strokeRect(x - 4, y - 4, w + 8, h + 8);
      g.clearRect(x, y, w, h); for (let q = x; q < x + w; q += 14) box(q, y - 8, 7, 7, pick(C)); }
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; return t;
  }
  /* the market's axis from its south-western end; a front belongs to the 6th district side if it lies north-west of it, looks towards it and nothing stands in front */
  const A = [-5.28, 2.43], B = [-1.0, 5.89], len = Math.hypot(B[0] - A[0], B[1] - A[1]), tx = (B[0] - A[0]) / len, tu = (B[1] - A[1]) / len;
  const fronts = FRESCO_WALLS.filter(w => { const mx = (w.ax + w.bx) / 2, mu = (w.au + w.bu) / 2, l = Math.hypot(w.bx - w.ax, w.bu - w.au), nx = (w.bu - w.au) / l, nu = -(w.bx - w.ax) / l;
    const t = (mx - A[0]) * tx + (mu - A[1]) * tu, d = -(mx - A[0]) * tu + (mu - A[1]) * tx;
    if (t < -0.2 || t > len + 0.2 || d < 0.1 || d > 0.75 || nx * tu - nu * tx < 0.8) return false;
    for (let s = 0.015; s < 0.17; s += 0.01) if (COLL.blocked(mx + nx * s, mu + nu * s, w.y0 + 0.05, 0.002)) return false;
    w.nx = nx; w.nu = nu; return true; });
  /* every house gets the next theme in the order along the market, so that neighbours never look alike; all its walls share it */
  const along = w => (w.ax - A[0]) * tx + (w.au - A[1]) * tu, houses = new Map();
  for (const w of fronts.filter(w => w.nf > 1).sort((p, q) => along(p) - along(q))) if (!houses.has(w.house)) houses.set(w.house, houses.size);
  const sets = new Map();                                              // one mesh for each picture: house and number of storeys
  let done = 0;
  for (const w of fronts) {
    const nb = w.nb, nf = w.nf; if (nf < 2) continue;
    const n = houses.get(w.house), key = n * 100 + nf - 1; let S = sets.get(key); if (!S) sets.set(key, S = { pos: [], uv: [], idx: [] });
    const y1 = w.y0 + (w.top - w.y0) / nf, y2 = w.top - 0.012, o = S.pos.length / 3, ex = w.nx * 0.0012, eu = w.nu * 0.0012;
    S.pos.push(w.ax + ex, y1, -(w.au + eu), w.bx + ex, y1, -(w.bu + eu), w.bx + ex, y2, -(w.bu + eu), w.ax + ex, y2, -(w.au + eu));
    S.uv.push(0, 0, nb / 4, 0, nb / 4, 1, 0, 1); S.idx.push(o, o + 1, o + 2, o, o + 2, o + 3); done++;
  }
  sets.forEach((S, key) => { const n = Math.floor(key / 100), t = picture(n, key % 100, n), g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(S.pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(S.uv, 2)); g.setIndex(S.idx); g.computeVertexNormals();
    const m = new THREE.MeshStandardMaterial({ map: t, alphaTest: 0.5, roughness: 0.45, metalness: 0.15, emissive: 0xffffff, emissiveMap: t, side: THREE.DoubleSide });
    m.onBeforeCompile = sh => { sh.uniforms.uK = TRAFFIC_GLOW; sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uK;')
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance *= 0.1 + 0.42 * min(uK, 1.0);'); };      // a little shine by day, lit up after dark
    const mesh = new THREE.Mesh(g, m); mesh.receiveShadow = true; content.add(mesh); });
  HOUSE_STATS.frescoes = done; HOUSE_STATS.frescoHouses = houses.size;
}
