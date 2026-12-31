{
  const dmToSite = (idx, cx, cu, bdeg, ring = 0) => { const br = bdeg * Math.PI / 180, c = Math.cos(br), n = Math.sin(br), o = DATA.b[idx][0][ring], out = []; for (let i = 0; i < o.length; i += 2) { const dx = o[i] / 10 - cx, du = o[i + 1] / 10 - cu; out.push(-dx * c + du * n, dx * n + du * c); } return out; };
  DATA.sites.reindl = { x: REINDL.x, u: REINDL.u, y: 19.2, b: 146, out: [], parts: [] };
  DATA.sites.palmen = { x: -3, u: 1157, y: 28.6, b: 232, out: [], parts: [] };
  DATA.sites.mozart = { x: -166.1, u: 1065.2, y: 27.7, b: 214, out: [], parts: [] };
  DATA.sites.corps = { x: -245, u: 1157, y: 26.9, b: 318, out: [DATA.b[5220][0].map((_, k) => dmToSite(5220, -245, 1157, 318, k))], parts: [] };
  DATA.sites.michk = { x: 2.0, u: 1503, y: 23.4, b: 285, out: [[dmToSite(917, 2.0, 1503, 285)]], parts: [] };
  DATA.sites.minor = { x: -256, u: 1676, y: 23.8, b: 294, out: [[[-18, 1, 17, 1, 22, -5, 22, -38, 16, -47, -15, -46, -21, -38, -20, -2]]], parts: [] };
  DATA.sites.haas = { x: 338, u: 1540, y: 21.2, b: 150, out: [[[7, -14, 17, 3, 12, 13, -10, 11, -27, 0, -19, -10, -10, -13]]], parts: [] };
  DATA.sites.peter = { x: 220.2, u: 1659.3, y: 22.3, b: 228, out: [[[-12, 21, 11, 21, 15, 1, 12, -22, 0, -29, -12, -22, -14, 1]]], parts: [] };
  DATA.sites.rupr = { x: 550, u: 1943, y: 21.5, b: 305, out: [[[-7, 14, 7, 14, 7, -10, -1, -14, -7, -12]]], parts: [] };
  DATA.sites.rotunda = { x: 882.65, u: 1601.5, y: 18.6, b: 309, out: [[[-13, 0, 13, 0, 12, -55, 3, -59, -12, -55]]], parts: [] };
  DATA.sites.jesu = { x: 780.6, u: 1604.45, y: 19, b: 209.6, out: [[[-14, 0, 14, 0, 14, -42, 6, -55, -13, -55]]], parts: [] };
  DATA.sites.nikolai = { x: 1339.1, u: 327.8, y: 22.4, b: 272.7, out: [[[-12, -12, -3, -17, 1, -17, 8, -12, 12, -12, 12, 15, -12, 15]]], parts: [] };
  DATA.sites.kanzl = { x: -237.45, u: 1541.55, y: (terrainY(-2.3745, 15.4155) - 0.2) * 100, b: 164, out: [], parts: [] };
  DATA.sites.kettb = { x: -601, u: 255, y: (terrainY(-6.01, 2.55) - 0.2) * 100, b: 73, out: [], parts: [] };
  DATA.sites.wagnerh = { x: -563, u: 328, y: (terrainY(-5.63, 3.27) - 0.2) * 100, b: 164, out: [], parts: [] };
  DATA.sites.kngasse = { x: -307, u: -161, y: (terrainY(-3.07, -1.61) - 0.2) * 100, b: 41, out: [], parts: [] };
  /* the gilt statue on the Graben, 100 m before the Pestsäule, facing the riders; the drone goes round it */
  DATA.sites.assange = { x: 290.5, u: 1525, y: (terrainY(2.905, 15.25) - 0.2) * 100, b: 124, out: [], parts: [] };
  COLL.add([[2.89, 15.235, 2.92, 15.235, 2.92, 15.265, 2.89, 15.265]], terrainY(2.905, 15.25) + 0.135);
  for (const [k, x, u, b] of [['riesen', 2143.5, 2461, 277], ['pturm', 2552, 2224, 300], ['wurstel', 2250, 2320, 0], ['tegett', 1750, 2609, 225], ['bahnhof', 1868, 2673, 264]]) DATA.sites[k] = { x, u, y: (terrainY(x / 100, u / 100) - 0.2) * 100, b, out: [], parts: [] };
  COLL.add([[21.36, 24.3, 21.51, 24.3, 21.51, 24.93, 21.36, 24.93]], terrainY(21.43, 24.6) + 0.66); COLL.add([[25.48, 22.2, 25.56, 22.2, 25.56, 22.28, 25.48, 22.28]], terrainY(25.52, 22.24) + 1.17);      // the drone stays out of wheel and tower
  COLL.add([[18.4, 26.02, 18.98, 26.02, 18.98, 27.45, 18.4, 27.45]], terrainY(18.68, 26.73) + 0.18);      // and out of the station
  DATA.sites.pilgram = { x: PILGRAM.x, u: PILGRAM.u, y: 20, b: PILGRAM.b, out: [], parts: [] };
  DATA.sites.synag = { x: 578.9, u: 1910.6, y: 18.0, b: 0, out: [], parts: [] };
  DATA.sites.leop = { x: -193.8, u: 1449.9, y: 25.4, b: 228, out: [[dmToSite(5069, -193.8, 1449.9, 228)]], parts: [], gate: dmToSite(4892, -193.8, 1449.9, 228) };
  DATA.sites.fest = { x: -125.0, u: 1327.0, y: 25.4, b: 228, out: [[dmToSite(4884, -125.0, 1327.0, 228)]], parts: [] };
  for (const L of LANDMARKS) {
    const S = DATA.sites[L.key], x = S.x / 100, u = S.u / 100, y = GROUND_Y + S.y / 100 * VE, b = S.b * Math.PI / 180, holder = new THREE.Group();
    holder.position.copy(P(x, u, y)); holder.rotation.y = Math.PI - b; holder.scale.set(0.01, 0.01 * VE, 0.01); landmarkGroup.add(holder); L.x = x; L.u = u;
    const a0 = SITE_ANIM.length;
    try { if (BUILD[L.key]) BUILD[L.key](holder, S, L); } catch (e) { console.error('sight failed', L.key, e); }
    holder.updateMatrixWorld(true);
    try { mergeStatic(holder, SITE_ANIM.slice(a0)); } catch (e) { console.warn('sight not merged', L.key, e); }
    scene.updateMatrixWorld(true); holder.updateMatrixWorld(true); holder.traverse(o => { if (o.isMesh && o.layers.mask) try { farVersion(o); } catch (e) { console.warn('no far version', L.key, e); } });
    if (L.solid) { const ring = r => { const o = []; for (let i = 0; i < r.length; i += 2) o.push(...SITE_AT(L.key, r[i], r[i + 1])); return o; };
      if (L.key !== 'mq') for (const o of S.out) COLL.add(o.map(ring), y + L.solid / 100); for (const p of S.parts) if ((p.h || 0) > 4) COLL.add(p.p.map(ring), y + p.h / 100, p.m > 2 ? y + p.m / 100 : undefined); }
    const [ax, au] = L.at ? SITE_AT(L.key, ...L.at) : [x, u];
    SIGHT_TARGETS[L.key] = { pos: content.localToWorld(P(ax, au, y + (L.h || 0.1))), dist: L.dist || 1.5, from: Math.atan2(-Math.cos(b), Math.sin(b)) + (L.turn || 0), el: L.el ?? 0.25 };
    const btn = document.getElementById('sight_' + L.key); if (btn) btn.disabled = false;
  }
}
