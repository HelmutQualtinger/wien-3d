// Checks the finished page: every triangle of the drawn scene against the space the riders need. Needs puppeteer-core and Google Chrome; the page must be served.
// node tools/check_lane.cjs <path of puppeteer-core> http://127.0.0.1:8231/wien.html
const [, , mod, url] = process.argv, pp = require(mod);
(async () => {
  const b = await pp.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: 'new', args: ['--use-angle=metal', '--enable-gpu', '--mute-audio'] });
  const p = await b.newPage(); p.setDefaultTimeout(300000); await p.goto(url, { waitUntil: 'domcontentloaded' }); await p.waitForFunction('window.__wien');
  const r = await p.evaluate(() => {
    const W = window.__wien, T = W.THREE, R = W.DATA.route, S = [], v = i => new T.Vector3();
    for (let i = 1; i < R.length; i++) { const [ax, au] = R[i - 1], [bx, bu] = R[i], L = Math.hypot(bx - ax, bu - au), n = Math.ceil(L / 15); for (let k = 0; k < n; k++) { const x = (ax + (bx - ax) * k / n) / 1000, u = (au + (bu - au) * k / n) / 1000; for (const h of [1.3, 2.1]) S.push([x, W.roadY(x, u) + h / 100, -u]); } }
    const cell = 0.05, G = new Map(), key = (a, c) => a * 100003 + c; S.forEach((q, i) => { const k = key(Math.floor(q[0] / cell), Math.floor(q[2] / cell)); if (!G.has(k)) G.set(k, []); G.get(k).push(i); });
    const inv = W.content.matrixWorld.clone().invert(), tri = new T.Triangle(), P = v(), c = v(), hits = new Map(), D = 0.013; let nt = 0, nm = 0;
    const owner = o => { let q = o; while (q) { const e = Object.entries(W.SIGHT_TARGETS).length && W.landmarkGroup.children.indexOf(q); if (e >= 0) return W.LANDMARKS[e].key; q = q.parent; } return o.name || o.geometry.type + ':' + (o.material.color ? o.material.color.getHexString() : o.material.type); };
    W.content.traverse(o => { if (!o.isMesh || o.isSkinnedMesh || !o.geometry.attributes.position) return; let q = o, dyn = false; while (q) { if (q === W.RIDE.group || q.userData.moving) dyn = true; q = q.parent; } if (dyn) return; if (o.isInstancedMesh || (o.material.color && ['34373c', 'ffd400', '000000'].includes(o.material.color.getHexString()))) return; nm++;
      const pos = o.geometry.attributes.position, ix = o.geometry.index, n = (ix ? ix.count : pos.count) / 3 | 0, ms = []; if (o.isInstancedMesh) { for (let i = 0; i < o.count; i++) { const m = new T.Matrix4(); o.getMatrixAt(i, m); ms.push(inv.clone().multiply(o.matrixWorld).multiply(m)); } } else ms.push(inv.clone().multiply(o.matrixWorld));
      const V = [v(), v(), v()]; for (const M of ms) { for (let t = 0; t < n; t++) { for (let k = 0; k < 3; k++) V[k].fromBufferAttribute(pos, ix ? ix.getX(t * 3 + k) : t * 3 + k).applyMatrix4(M); nt++;
        const x0 = Math.min(V[0].x, V[1].x, V[2].x) - D, x1 = Math.max(V[0].x, V[1].x, V[2].x) + D, z0 = Math.min(V[0].z, V[1].z, V[2].z) - D, z1 = Math.max(V[0].z, V[1].z, V[2].z) + D; if ((x1 - x0) * (z1 - z0) > 400) continue; const y0 = Math.min(V[0].y, V[1].y, V[2].y) - D, y1 = Math.max(V[0].y, V[1].y, V[2].y) + D;
        for (let a = Math.floor(x0 / cell); a <= Math.floor(x1 / cell); a++) for (let e = Math.floor(z0 / cell); e <= Math.floor(z1 / cell); e++) { const l = G.get(key(a, e)); if (!l) continue; for (const i of l) { const s = S[i]; if (s[1] < y0 || s[1] > y1 || s[0] < x0 || s[0] > x1 || s[2] < z0 || s[2] > z1) continue; tri.set(...V); P.set(...s); tri.closestPointToPoint(P, c); const d = c.distanceTo(P); if (d < D && Math.abs(c.y - s[1]) < 0.006) { const w = owner(o), k = w + '@' + Math.round(s[0] * 5) * 20 + ',' + Math.round(-s[2] * 5) * 20; if (!hits.has(k) || hits.get(k) > d) hits.set(k, d); } } } } } });
    return { samples: S.length, triangles: nt, meshes: nm, hits: [...hits].map(([k, d]) => k + ' ' + (d * 100).toFixed(2) + ' m').slice(0, 80), total: hits.size };
  });
  console.log(JSON.stringify(r, null, 1)); await b.close();
})();
