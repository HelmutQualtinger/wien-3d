/* ---------------- Kleine Neugasse (4th district): the houses front by front ----------------
 * The masses come from the city's building model (neugasse_data.js, built into the other houses). Here each front on the lane is painted: floors and age of
 * every house from the city's building register; no. 9 (Emil Hoppe), no. 21 (Gemeindebau 1977-79), no. 10 (Schlupfwinkel) and the block Mittersteig 2 with its
 * two turrets after photographs (Wikimedia Commons). The other fronts are typical of their time, not portraits. */
BUILD.kngasse = (G, S) => {
  const K = KIT, T = wzFrame(S), [ax, au] = KN.a, [tx, tu] = KN.t, nx = -tu, nu = tx;
  const at = (s, v) => T(ax + tx * s + nx * v, au + tu * s + nu * v), floorAt = (s, v) => wzGround(ax + tx * s + nx * v, au + tu * s + nu * v) - S.y;
  const stone = K.stone(0xeae6da), lead = K.stone(0x8d949a, 0.25), dark = K.stone(0x3a3d42, 0.2);
  const R = (g, x, y, w, h, c) => { g.fillStyle = c; g.fillRect(x, y, w, h); };
  const arch = (g, x, y, w, h, c) => { g.fillStyle = c; g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + h - w / 2); g.arc(x + w / 2, y + h - w / 2, w / 2, Math.PI, 0, true); g.lineTo(x + w, y); g.closePath(); g.fill(); };
  const win = (g, x, y, w, h, frame = '#f4f2ea', round) => { if (round) { arch(g, x - 0.16, y - 0.08, w + 0.32, h + 0.24, frame); arch(g, x, y, w, h, '#33434f'); } else { R(g, x - 0.12, y - 0.1, w + 0.24, h + 0.22, frame); R(g, x, y, w, h, '#33434f'); }
    R(g, x + w / 2 - 0.035, y, 0.07, h - (round ? w / 2 : 0), frame); R(g, x, y + h * 0.66, w, 0.07, frame); R(g, x + 0.08, y + h * 0.7, w * 0.3, h * 0.2, 'rgba(255,255,255,0.14)'); };
  const door = (g, x, w, c = '#4a3222') => { R(g, x - 0.25, 0, w + 0.5, 3.45, '#e8e3d6'); R(g, x, 0, w, 3.1, c); R(g, x + w / 2 - 0.04, 0, 0.08, 2.4, '#1e1712'); R(g, x + 0.12, 2.45, w - 0.24, 0.5, '#26333d'); };
  /* a house of the Gründerzeit: rusticated ground floor, windows with cornices and gables, a main cornice */
  const old = (g, w, H, fl, i) => { const C = [['#e6d3a3', '#f6efd9'], ['#d9c9b0', '#f2ede0'], ['#c9d0bd', '#edf0e4'], ['#e3c0a8', '#f5e6da'], ['#d8d6cf', '#f3f2ee'], ['#efe1bd', '#fbf6e6']][i % 6], gh = 4.2, fh = (H - gh - 1.1) / Math.max(1, fl - 1), n = Math.max(2, Math.round(w / 2.7)), b = w / n;
    R(g, 0, 0, w, H, C[0]); R(g, 0, 0, w, gh, C[1]); for (let y = 0.5; y < gh - 0.2; y += 0.5) R(g, 0, y, w, 0.05, '#b9b2a2'); R(g, 0, 0, w, 0.45, '#9b948a');
    for (let k = 0; k < n; k++) if (k !== (n >> 1)) win(g, k * b + b / 2 - 0.6, 1.1, 1.2, 2.3, C[1], i % 2 === 0); door(g, (n >> 1) * b + b / 2 - 0.75, 1.5);
    R(g, 0, gh, w, 0.3, '#fbf8ee'); R(g, 0, gh - 0.08, w, 0.08, '#a9a394');
    for (let f = 0; f < fl - 1; f++) { const y = gh + 0.3 + f * fh, wh = Math.min(2.2, fh * 0.66), y0 = y + fh * 0.18;
      for (let k = 0; k < n; k++) { const x = k * b + b / 2 - 0.56; win(g, x, y0, 1.12, wh, C[1], f === 1 && i % 3 === 1); R(g, x - 0.28, y0 - 0.2, 1.68, 0.14, '#fbf8ee');
        if (f === 0 && i % 2) { g.fillStyle = C[1]; g.beginPath(); g.moveTo(x - 0.3, y0 + wh + 0.22); g.lineTo(x + 0.56, y0 + wh + 0.68); g.lineTo(x + 1.42, y0 + wh + 0.22); g.fill(); }
        else if (f < 3) { R(g, x - 0.25, y0 + wh + 0.2, 1.62, 0.18, '#fbf8ee'); R(g, x - 0.2, y0 + wh + 0.15, 1.52, 0.05, '#a9a394'); } }
      if (f === 0 || f === fl - 3) R(g, 0, y + fh - 0.06, w, 0.12, '#fbf8ee'); }
    for (const x of [0.05, w - 0.5]) for (let y = gh + 0.5; y < H - 1.3; y += 0.62) R(g, x, y, 0.45, 0.48, C[1]);
    R(g, 0, H - 0.75, w, 0.75, '#f7f3e8'); for (let x = 0.15; x < w; x += 0.55) R(g, x, H - 0.98, 0.22, 0.23, '#cfc8b6'); };
  /* a house built after 1945: flat plaster, wide plain windows */
  const plain = (g, w, H, fl, i) => { const C = ['#d9d4c6', '#c9b98f', '#cfd3d4', '#e4ddd0'][i % 4], gh = 3.6, fh = (H - gh - 0.5) / Math.max(1, fl - 1), n = Math.max(2, Math.round(w / 2.9)), b = w / n;
    R(g, 0, 0, w, H, C); R(g, 0, 0, w, gh, '#8d8a85'); for (let f = 0; f < fl - 1; f++) for (let k = 0; k < n; k++) { const ww = (k + i) % 3 ? 1.5 : 2.1; win(g, k * b + (b - ww) / 2, gh + f * fh + fh * 0.28, ww, Math.min(1.55, fh * 0.56)); }
    for (let k = 0; k < n; k++) if (k !== 1) win(g, k * b + 0.5, 1.1, b - 1, 1.6, '#d8d8d8'); door(g, b + b / 2 - 0.7, 1.4, '#55606a'); R(g, 0, H - 0.3, w, 0.3, '#8a8f93'); };
  const special = {
    'Kleine Neugasse 9': (g, w, H) => { const gh = 4.9, fh = (H - gh - 2.3) / 4, x0 = w * 0.1, b = w * 0.8 / 7, cx = k => x0 + b * (k + 0.5);
      R(g, 0, 0, w, H, '#f4f3f0'); R(g, 0, 0, w, 1.2, '#cfc4ba'); R(g, 0, 1.2, w, gh - 1.2, '#e9e6e0'); for (let k = 0; k < 6; k++) R(g, k * w / 6 + w / 12 - 0.35, 1.5, 0.7, gh - 2.2, '#b9b0a8');
      for (let k = 0; k < 6; k++) { const x = (k + 0.5) * w / 6; if (k < 5) win(g, x - 0.55, 1.8, 1.1, 2.1); g.strokeStyle = '#cfccc4'; g.lineWidth = 0.22; g.beginPath(); g.arc(x, gh - 0.35, w / 12 - 0.1, 0, Math.PI); g.stroke(); }
      door(g, w * 5.5 / 6 - 0.65, 1.3); R(g, w - 0.9, 3.9, 0.5, 0.35, '#c9a032');
      for (let y = gh + 0.45; y < gh + fh; y += 0.3) R(g, 0, y, w, 0.07, '#a9a8a6'); for (let y = gh + fh; y < gh + 2 * fh; y += 0.3) for (const x of [0, w * 0.9]) R(g, x, y, w * 0.1, 0.07, '#a9a8a6');
      for (let f = 0; f < 4; f++) { const y = gh + f * fh + fh * 0.2; for (const k of (f < 2 ? [0, 1, 2.55, 3.5, 4.45, 6, 7] : [0, 1, 2.55, 4.45, 6, 7])) { const x = cx(k * 6 / 7); win(g, x - 0.42, y, 0.84, fh * 0.64, '#e3e0d8'); R(g, x - 0.6, y - 0.42, 1.2, 0.3, '#dedbd3'); R(g, x - 0.55, y + fh * 0.64 + 0.15, 1.1, 0.16, '#cbc8c0'); }
        if (f === 2) for (const x of [w * 0.29, w * 0.5, w * 0.71]) R(g, x - 0.65, y - 0.3, 1.3, fh * 1.05, '#d4d2cc'); }
      for (const y of [gh + 3 * fh, gh + 4 * fh]) for (let x = 0.1, k = 0; x < w - 0.3; x += 0.42, k++) if (Math.floor(k / 5) % 2 === 0) { R(g, x, y - 0.12, 0.3, 0.1, '#3c4470'); R(g, x, y + 0.08, 0.3, 0.1, '#3c4470'); }
      for (const x of [w * 0.32, w * 0.5, w * 0.68]) for (const d of [-0.3, 0, 0.3]) { g.strokeStyle = '#c4c1b9'; g.lineWidth = 0.08; g.beginPath(); g.arc(x + d, gh + 3 * fh - 0.45, 0.14, 0, 7); g.stroke(); }
      for (let x = w * 0.1; x < w * 0.9; x += w * 0.16) R(g, x, H - 2.0, w * 0.09, 0.7, '#e2e0da'); R(g, 0, H - 2.3, w, 0.18, '#cbc8c0'); R(g, w * 0.07, H - 1.05, w * 0.86, 0.85, '#d9d7d1'); for (let x = w * 0.08; x < w * 0.92; x += 0.75) R(g, x, H - 1.05, 0.08, 0.85, '#55595f'); },
    'Kleine Neugasse 21': (g, w, H) => { const gh = 3.4, fh = (H - gh - 0.9) / 5; R(g, 0, 0, w, H, '#c9c7cc'); R(g, 0, 0, w, 0.9, '#a9a7ac');
      for (let f = 0; f < 5; f++) { const y = gh + f * fh + fh * 0.3, h = fh * 0.55; for (const x of [0.04, 0.82]) { R(g, w * x, y - 0.75, w * 0.14, 0.7, '#9d9ca2'); for (let k = 0; k < 3; k++) win(g, w * x + 0.08 + k * w * 0.046, y, w * 0.04, h); }
          for (const x of [0.3, 0.44, 0.72]) win(g, w * x, y, w * 0.05, h * 0.82); for (let k = 0; k < 2; k++) win(g, w * (0.56 + k * 0.052), y, w * 0.046, h * 0.82); }
      win(g, w * 0.05, 1.0, w * 0.13, 1.7); door(g, w * 0.3, 1.2, '#8b898f'); door(g, w * 0.56, 1.7, '#77767c'); win(g, w * 0.44, 1.2, 0.8, 1.4); win(g, w * 0.72, 1.2, 0.7, 1.3); win(g, w * 0.84, 1.2, 1.6, 1.3);
      g.save(); g.translate(w * 0.63, 3.55); g.scale(0.01, -0.01); g.fillStyle = '#8a1f24'; g.font = '700 42px Arial, sans-serif'; g.textAlign = 'center'; g.fillText('WOHNHAUS DER', 0, -40); g.fillText('GEMEINDE WIEN', 0, 4); g.font = '600 22px Arial, sans-serif'; g.fillText('ERRICHTET IN DEN JAHREN 1977–1979', 0, 36); g.restore(); },
    'Kleine Neugasse 10': (g, w, H) => { const gh = 4.4, fh = (H - gh - 1) / 3, n = Math.max(3, Math.round(w / 2.3)), b = w / n;
      R(g, 0, 0, w, H, '#a8503f'); for (let y = gh; y < H - 1; y += 0.42) R(g, 0, y, w, 0.04, '#8c3f31'); R(g, 0, 0, w, gh, '#f1eee6'); for (let y = 0.55; y < 3.4; y += 0.55) R(g, 0, y, w, 0.06, '#c3beb1'); R(g, 0, 0, w, 0.5, '#b6b1a6'); R(g, 0, gh - 0.35, w, 0.35, '#e2ddcf');
      for (let k = 0; k < n; k++) { const x = k * b + b / 2; if (k !== (n >> 1)) win(g, x - 0.5, 0.9, 1.0, 2.2, '#2f5a45'); for (let f = 0; f < 3; f++) win(g, x - 0.52, gh + f * fh + fh * 0.2, 1.04, fh * 0.66, '#f0ece2', f === 0); R(g, x - 0.7, gh + 0.05, 1.4, 0.5, '#d9d0bd'); }
      const dx = (n >> 1) * b + b / 2; door(g, dx - 0.75, 1.5, '#1f4436'); g.fillStyle = '#f7f4ec'; g.beginPath(); g.moveTo(dx - 1.15, 3.5); g.lineTo(dx, 4.15); g.lineTo(dx + 1.15, 3.5); g.fill();
      for (const x of [dx - 2.0, dx + 1.25]) { R(g, x, 1.2, 0.75, 1.8, '#17191b'); g.save(); g.translate(x + 0.38, 2.1); g.scale(0.01, -0.01); g.rotate(-0.25); g.fillStyle = '#e8e6df'; g.font = 'italic 700 17px Georgia, serif'; g.textAlign = 'center'; g.fillText('Schlupf-', 0, -6); g.fillText('Winkel', 0, 16); g.restore(); }
      R(g, 0, H - 0.8, w, 0.8, '#e9e3d4'); },
    'Mittersteig 2 (Kleine Neugasse 2)': (g, w, H) => { const gh = 5, fh = (H - gh - 1) / 4, n = Math.round(w / 2.2), b = w / n;
      R(g, 0, 0, w, H, '#efede7'); R(g, 0, 0, w, 0.6, '#8f8b84'); for (let x = 0.2; x < w - 1; x += b) { R(g, x, 0.6, 0.45, gh - 1.1, '#f9f8f4'); R(g, x + 0.75, 0.8, b - 1.1, gh - 1.5, '#38302a'); R(g, x + 0.75, 2.5, b - 1.1, 0.5, '#6b4433'); }
      door(g, w / 2 - 0.7, 1.4); R(g, 0, gh - 0.45, w, 0.45, '#dcd8cd');
      for (let f = 0; f < 4; f++) { for (let k = 0; k < n; k++) { const x = k * b + b / 2 - 0.45, y = gh + f * fh + fh * 0.18; win(g, x, y, 0.9, fh * 0.64, '#dedad0', f === 1); R(g, x - 0.25, y - 0.2, 1.4, 0.14, '#c9c4b6'); if (f < 3) { R(g, x - 0.2, y + fh * 0.64 + 0.2, 1.3, 0.2, '#d6d1c4'); g.fillStyle = '#cbc5b5'; g.beginPath(); g.arc(x + 0.45, y + fh * 0.64 + 0.5, 0.2, 0, 7); g.fill(); } }
        R(g, 0, gh + (f + 1) * fh - 0.08, w, 0.14, '#d9d5ca'); }
      R(g, 0, H - 0.9, w, 0.9, '#e4e0d5'); for (let x = 0.1; x < w; x += 0.5) R(g, x, H - 1.15, 0.22, 0.26, '#c2bdae'); },
  };
  KN.f.forEach((f, i) => {
    const [s0, s1] = f.s, w = s1 - s0, v = f.d - f.side * 0.18, turret = f.nr.startsWith('Mittersteig 2 (');
    let y0 = Math.min(floorAt(s0, v), floorAt((s0 + s1) / 2, v), floorAt(s1, v)) - 0.1;
    const H = f.h + 0.25, px = Math.min(52, 2048 / w), paint = special[f.nr] || (f.new ? plain : old);
    const tex = labelTex(Math.round(w * px), Math.round(H * px), (g, W, Hp) => { g.setTransform(px, 0, 0, -px, 0, Hp); paint(g, w, H, f.fl, i); }); tex.anisotropy = 8;
    /* seen from the lane, x runs to the right: along the lane for the houses of the + side, back towards its start for the others */
    const [x1, z1] = at(f.side > 0 ? s0 : s1, v), [x2, z2] = at(f.side > 0 ? s1 : s0, v), group = new THREE.Group();
    group.position.set((x1 + x2) / 2, y0, (z1 + z2) / 2); group.rotation.y = Math.atan2(z1 - z2, x2 - x1); G.add(group);
    const face = new THREE.Mesh(new THREE.PlaneGeometry(w, H), mat(0xffffff, { map: tex, night: 0.4 })); face.position.y = H / 2; face.receiveShadow = true; group.add(face);
    box(group, w, 0.28, f.new ? 0.35 : 0.75, f.new ? dark : stone, 0, H - 0.05, 0.1);                                  // main cornice
    if (f.nr === 'Kleine Neugasse 9') { box(group, w * 0.86, 0.14, 1.5, stone, 0, H - 0.2, 0.7); for (let x = -w * 0.41; x <= w * 0.42; x += 0.75) box(group, 0.07, 0.08, 1.55, dark, x, H - 0.27, 0.7); }      // the wide canopy of Hoppe
    if (turret) for (const x of [-w / 2 + 0.9, w / 2 - 0.9]) {
      K.lathe(group, [[0.05, 4.2], [0.9, 4.9], [1.9, 5.6], [2.05, 5.9], [1.75, 6.05], [1.75, H - 0.6], [2.15, H], [2.15, H + 0.35], [1.6, H + 0.55], [1.5, H + 1], [1.15, H + 1.5], [1.1, H + 2.9]], K.stone(0xefede7), x, 0, -0.2);
      K.lathe(group, [[1.1, H + 2.9], [1.5, H + 3.1], [1.6, H + 3.55], [1.35, H + 4.1], [0.75, H + 4.55], [0, H + 4.75]], lead, x, 0, -0.2);
      for (let k = 0; k < 5; k++) K.lathe(group, [[1.75, 0], [2.2, 0.25], [2.2, 0.45], [1.75, 0.6]], K.stone(0xd9d5ca), x, 6 + k * (H - 6.6) / 4, -0.2);      // the ledges between the storeys
      for (let k = 0; k < 4; k++) for (const a of [-0.55, 0.55]) box(group, 0.62, 1.5, 0.12, dark, x + Math.sin(a) * 1.73, 7 + k * (H - 8) / 4, -0.2 + Math.cos(a) * 1.73).rotation.y = a; }
  });
};
