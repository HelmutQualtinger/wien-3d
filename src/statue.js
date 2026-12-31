/* ---------------- Julian Assange, gilt, 10 m tall, standing on a chair (after Davide Dormino's "Anything to say?"), the right hand raised to the temple in greeting, face and hand after a portrait photograph; on the Graben 100 m before the Pestsäule ----------------
 * Modelled at life size (1.8 m, looking to +z, his left = +x) and scaled; lofted sections as in figures.js. */
BUILD.assange = (G, S, L) => {
  const K = KIT, V = 10 / 1.8, F = new THREE.Group(); F.scale.setScalar(V); G.add(F);
  const gild = (color, glow) => new THREE.MeshStandardMaterial({ color, emissive: glow, metalness: 0.42, roughness: 0.3 });
  const gold = gild(0xffcc45, 0x5c4008), dark = gild(0xa87716, 0x2e1f03);
  const lf = (pts, o = {}, m = gold) => FIG.loft(F, pts, m, { seg: 24, sub: 5, ...o }), ball = (x, y, z, r, sy = 1, m = gold) => K.ball(F, x, y, z, r, m, sy, 12);
  const bar = (x, y0, z, w, h, d, m = gold) => box(F, w, h, d, m, x, y0, z);
  /* the chair */
  const SEAT = 0.48;
  bar(0, SEAT - 0.035, 0, 0.5, 0.035, 0.47); bar(0, SEAT - 0.07, 0.2, 0.44, 0.035, 0.025, dark); bar(0, SEAT - 0.07, -0.2, 0.44, 0.035, 0.025, dark);
  for (const x of [-0.215, 0.215]) { lf([[x * 1.08, 0, 0.21, 0.017], [x, SEAT - 0.035, 0.2, 0.023]], { seg: 10, sub: 1 }); lf([[x * 1.08, 0, -0.23, 0.018], [x, SEAT, -0.205, 0.025], [x * 0.98, 0.99, -0.25, 0.019]], { seg: 10 });
    lf([[x, 0.17, 0.205, 0.011], [x, 0.17, -0.215, 0.011]], { seg: 8, sub: 1 }); ball(x * 0.98, 1.0, -0.25, 0.025); }
  for (const [y, z] of [[0.17, 0.0], [0.11, -0.22]]) lf([[-0.215, y, z, 0.011], [0.215, y, z, 0.011]], { seg: 8, sub: 1 });
  bar(0, 0.91, -0.246, 0.43, 0.065, 0.022); bar(0, 0.7, -0.232, 0.43, 0.035, 0.018);
  const B = new THREE.Group(); B.position.y = SEAT; F.add(B);
  const b = (pts, o = {}, m = gold) => FIG.loft(B, pts, m, { seg: 24, sub: 5, ...o }), dot = (x, y, z, r, sy = 1, m = gold) => K.ball(B, x, y, z, r, m, sy, 10);
  /* boots with soles, welts, laces */
  for (const k of [-1, 1]) { const x = k * 0.12;
    b([[x, 0.016, -0.075, 0.052, 0.016], [x + k * 0.003, 0.016, 0, 0.069, 0.016], [x + k * 0.006, 0.016, 0.08, 0.069, 0.016], [x + k * 0.008, 0.018, 0.14, 0.05, 0.014]], { seg: 20 }, dark);
    b([[x, 0.075, -0.064, 0.047, 0.048], [x + k * 0.002, 0.08, -0.005, 0.063, 0.058], [x + k * 0.005, 0.06, 0.065, 0.064, 0.042], [x + k * 0.008, 0.05, 0.13, 0.05, 0.03]]);
    b([[x, 0.18, -0.006, 0.058, 0.062], [x, 0.11, -0.008, 0.055, 0.06], [x, 0.065, -0.01, 0.058, 0.064]]); b([[x, 0.19, -0.006, 0.062, 0.066], [x, 0.172, -0.006, 0.062, 0.066]], { sub: 1, cap: 0.05 }, dark);
    for (let i = 0; i < 5; i++) { const z = 0.052 + (i < 3 ? -i * 0.0 : 0), y = 0.103 + i * 0.015; b([[x - 0.028, y - 0.006, 0.047 - i * 0.002, 0.004], [x, y + 0.004, 0.056 - i * 0.003, 0.004], [x + 0.028, y - 0.006, 0.047 - i * 0.002, 0.004]], { seg: 6, sub: 2 }, dark); }
    /* trousers with their folds at knee and ankle */
    b([[k * 0.09, 0.96, -0.005, 0.088, 0.095], [k * 0.097, 0.78, 0.008, 0.078, 0.082], [k * 0.104, 0.6, 0.008, 0.063, 0.066], [k * 0.108, 0.5, 0.016, 0.06, 0.064], [k * 0.11, 0.4, 0.004, 0.061, 0.064], [k * 0.115, 0.27, -0.004, 0.064, 0.068], [k * 0.118, 0.2, -0.004, 0.06, 0.064], [k * 0.119, 0.165, -0.004, 0.066, 0.07]], { seg: 32, fold: 0.045, folds: 7, cap: 0.05 });
  }
  /* jacket: body, belt, zip, pockets with flaps and buttons, collar */
  b([[0, 0.925, -0.004, 0.158, 0.1], [0, 0.95, 0, 0.162, 0.108], [0, 1.03, 0, 0.148, 0.103], [0, 1.16, 0.006, 0.16, 0.112], [0, 1.3, 0.012, 0.188, 0.127], [0, 1.4, 0, 0.2, 0.115], [0, 1.47, -0.006, 0.155, 0.09], [0, 1.52, -0.006, 0.065, 0.06]], { seg: 56, fold: 0.022, folds: 13, cap: 0.05 });
  { const belt = new THREE.Mesh(new THREE.TorusGeometry(1, 0.05, 8, 48), dark); belt.position.set(0, 1.015, 0); belt.rotation.x = Math.PI / 2; belt.scale.set(0.16, 0.112, 0.16); B.add(belt); }
  box(B, 0.05, 0.035, 0.012, gold, 0, 0.998, 0.116);
  const zip = [[0, 0.9, 0.122], [0, 1.03, 0.11], [0, 1.16, 0.124], [0, 1.3, 0.144], [0, 1.4, 0.119], [0, 1.47, 0.088], [0, 1.515, 0.06]]; b(zip.map(p => [...p, 0.007, 0.004]), { seg: 8 }, dark);
  for (let i = 0; i < 6; i++) for (let j = 0; j < 5; j++) { const [, y0, z0] = zip[i], [, y1, z1] = zip[i + 1], t = j / 5; for (const k of [-1, 1]) dot(k * 0.005, y0 + (y1 - y0) * t, z0 + (z1 - z0) * t + 0.005, 0.0028); }
  box(B, 0.012, 0.035, 0.006, gold, 0, 1.43, 0.118);
  for (const k of [-1, 1]) { const x = k * 0.083; b([[x, 1.315, 0.128, 0.047, 0.008], [x, 1.23, 0.122, 0.047, 0.008]], { sub: 1, cap: 0.1 }); b([[x, 1.34, 0.129, 0.052, 0.01], [x, 1.31, 0.134, 0.052, 0.01]], { sub: 1, cap: 0.1 }); dot(x, 1.318, 0.146, 0.007, 1, dark);
    b([[k * 0.075, 1.09, 0.103, 0.006], [k * 0.125, 0.98, 0.092, 0.006]], { seg: 6, sub: 1 }, dark);                                                                        // slit pockets
    b([[k * 0.012, 1.525, 0.058, 0.012, 0.008], [k * 0.055, 1.51, 0.07, 0.034, 0.008], [k * 0.09, 1.455, 0.092, 0.012, 0.006]], { seg: 10 });                                       // collar points
    b([[k * 0.16, 1.45, 0.06, 0.004], [k * 0.19, 1.4, 0.075, 0.004], [k * 0.168, 1.33, 0.1, 0.004]], { seg: 6 }, dark); }                                                              // sleeve seams
  b([[-0.06, 1.515, 0.02, 0.018], [-0.04, 1.53, -0.045, 0.02], [0, 1.535, -0.062, 0.022], [0.04, 1.53, -0.045, 0.02], [0.06, 1.515, 0.02, 0.018]], { seg: 10 });
  /* left arm hanging, the hand open against the thigh */
  b([[0.09, 1.462, -0.005, 0.03], [0.115, 1.462, -0.005, 0.055], [0.17, 1.45, -0.005, 0.07], [0.225, 1.36, -0.005, 0.064], [0.258, 1.18, -0.012, 0.05], [0.268, 1.14, -0.012, 0.053], [0.278, 1.0, 0.006, 0.044], [0.283, 0.9, 0.022, 0.036]], { fold: 0.05, folds: 6 });
  b([[0.283, 0.905, 0.022, 0.04], [0.284, 0.88, 0.024, 0.038]], { sub: 1, cap: 0.05 }, dark);
  b([[0.284, 0.89, 0.025, 0.027, 0.018], [0.286, 0.845, 0.03, 0.043, 0.018], [0.286, 0.81, 0.032, 0.04, 0.015]], { ref: [0, 0, 1], seg: 14 });
  [[0.059, 0.066], [0.041, 0.078], [0.022, 0.072], [0.005, 0.056]].forEach(([z, l]) => b([[0.286, 0.815, z, 0.0095], [0.283, 0.815 - l * 0.55, z + 0.003, 0.0085], [0.272, 0.815 - l, z + 0.004, 0.0072]], { seg: 8, sub: 3 }));
  b([[0.28, 0.875, 0.05, 0.013], [0.272, 0.838, 0.075, 0.01], [0.266, 0.808, 0.078, 0.008]], { seg: 8 });
  /* right arm: the hand at the temple, palm to the front, fingers a little apart and leaning to the head, the thumb on the side of the face */
  b([[-0.085, 1.46, -0.005, 0.03], [-0.11, 1.46, -0.005, 0.055], [-0.165, 1.445, -0.005, 0.07], [-0.24, 1.39, 0.03, 0.064], [-0.335, 1.31, 0.075, 0.052], [-0.352, 1.315, 0.092, 0.05], [-0.3, 1.4, 0.1, 0.046], [-0.237, 1.505, 0.094, 0.036]], { fold: 0.05, folds: 6 });
  b([[-0.25, 1.483, 0.095, 0.043], [-0.232, 1.514, 0.093, 0.045]], { sub: 1, cap: 0.05 }, dark);
  { const H = [-0.227, 1.525, 0.093], D = new THREE.Vector3(0.42, 0.9, -0.1).normalize(), W = new THREE.Vector3(0.9, -0.42, 0).normalize(), N = new THREE.Vector3().crossVectors(D, W).multiplyScalar(-1);
    const at = (d, w, n = 0) => [0, 1, 2].map(i => H[i] + D.getComponent(i) * d + W.getComponent(i) * w + N.getComponent(i) * n), o = { ref: W.toArray(), seg: 18 };
    b([[...at(-0.01, 0), 0.027, 0.02], [...at(0.025, 0.002), 0.036, 0.019], [...at(0.06, 0), 0.044, 0.016], [...at(0.092, -0.002), 0.042, 0.012]], o);
    b([[...at(0.012, 0.018, 0.002), 0.016, 0.013], [...at(0.035, 0.022, 0.004), 0.017, 0.014], [...at(0.062, 0.024, 0.002), 0.012, 0.01]], o); b([[...at(0.01, -0.016, 0.002), 0.012, 0.012], [...at(0.04, -0.023, 0.003), 0.014, 0.013], [...at(0.075, -0.026, 0.001), 0.011, 0.01]], o);      // balls of thumb and little finger
    for (const [w, l, lean, bend] of [[0.031, 0.072, 0.006, 0.012], [0.01, 0.082, 0.005, 0.008], [-0.012, 0.078, 0.001, 0.006], [-0.033, 0.062, -0.006, 0.004]]) {
      b([[...at(0.086, w), 0.0094, 0.0088], [...at(0.086 + l * 0.3, w + lean * 0.3, 0.001), 0.0086, 0.0078], [...at(0.086 + l * 0.42, w + lean * 0.42, 0.001), 0.009, 0.0082], [...at(0.086 + l * 0.68, w + lean * 0.7, bend * 0.4), 0.0077, 0.007], [...at(0.086 + l, w + lean, bend), 0.0072, 0.0062]], { ref: W.toArray(), seg: 12 }); }
    b([[...at(0.018, 0.03, 0.006), 0.014], [...at(0.05, 0.05, 0.012), 0.0118], [...at(0.075, 0.056, 0.012), 0.0112], [...at(0.1, 0.055, 0.01), 0.008]], { seg: 12 }); }
  b([[0, 1.48, -0.006, 0.062, 0.06], [0, 1.53, 0, 0.056, 0.057], [0, 1.575, 0.004, 0.054, 0.056], [0, 1.62, -0.004, 0.05, 0.055]]);
  /* ---- the head: one fine skin whose relief (sockets, nose, folds, pressed lips, chin) is modelled after a portrait photograph ---- */
  const HD = new THREE.Group(); HD.rotation.set(0, 0.05, -0.04); HD.position.set(-0.04 * 1.56, 0, 0); B.add(HD);      // tilted a little towards the hand
  const fine = LITE ? 0.55 : 1, TAU = Math.PI * 2, smooth = (x, p, q) => { const t = Math.max(0, Math.min(1, (x - p) / (q - p))); return t * t * (3 - 2 * t); }, bump = (x, y, x0, y0, sx, sy) => Math.exp(-(((x - x0) / sx) ** 2) - ((y - y0) / sy) ** 2);
  /* outline by height: y, half width, front, back */
  const OUT = [[1.548, 0.004, 0.03, 0.0], [1.553, 0.03, 0.07, 0.022], [1.565, 0.0445, 0.0845, 0.034], [1.585, 0.0575, 0.0885, 0.05], [1.61, 0.0675, 0.0885, 0.066], [1.64, 0.0735, 0.0885, 0.08], [1.675, 0.0765, 0.0885, 0.092], [1.7, 0.0775, 0.0935, 0.096], [1.73, 0.0765, 0.0905, 0.096], [1.76, 0.068, 0.077, 0.084], [1.782, 0.049, 0.052, 0.06], [1.795, 0.022, 0.022, 0.028], [1.798, 0.002, 0.002, 0.003]];
  const outline = y => { let i = 0; while (i < OUT.length - 2 && OUT[i + 1][0] < y) i++; const P = k => OUT[Math.max(0, Math.min(OUT.length - 1, k))], A = P(i - 1), M = P(i), Q = P(i + 1), Z = P(i + 2), h = Q[0] - M[0], t = Math.max(0, Math.min(1, (y - M[0]) / h));
    return [1, 2, 3].map(k => { const m0 = i ? (Q[k] - A[k]) / (Q[0] - A[0]) * h : (Q[k] - M[k]), m1 = i < OUT.length - 2 ? (Z[k] - M[k]) / (Z[0] - M[0]) * h : (Q[k] - M[k]), t2 = t * t, t3 = t2 * t; return Math.max(0.001, (2 * t3 - 3 * t2 + 1) * M[k] + (t3 - 2 * t2 + t) * m0 + (3 * t2 - 2 * t3) * Q[k] + (t3 - t2) * m1); }); };
  const relief = (x, y) => { const X = Math.abs(x); let d = 0;
    { const t = (1.694 - y) / 0.05, up = smooth(t, -0.25, 0.25), low = 1 - smooth(y, 1.6455, 1.6315) ; const k = Math.max(0, Math.min(1, t)), w = 0.0078 + 0.0042 * k ** 1.5; d += (0.0045 + 0.0205 * k ** 1.15) * up * low * Math.exp(-((X / w) ** 2.3)); }      // bridge and tip of the nose
    d += 0.0095 * bump(X, y, 0.0135, 1.6435, 0.006, 0.0065) - 0.006 * bump(X, y, 0.0075, 1.6355, 0.0036, 0.0024) - 0.0022 * bump(X, y, 0.021, 1.6445, 0.0026, 0.0075);      // wings, nostrils
    d += -0.0125 * bump(X, y, 0.0315, 1.6755, 0.0165, 0.0095) - 0.0045 * bump(X, y, 0.0165, 1.682, 0.0065, 0.009);                                         // sockets
    d += 0.0062 * bump(X, y, 0.034, 1.6955 - (X - 0.034) ** 2 * 5, 0.022, 0.0062) + 0.003 * bump(X, y, 0.012, 1.696, 0.006, 0.006) - 0.0018 * bump(X, y, 0.0042, 1.701, 0.0018, 0.007);      // heavy brows, the crease between them
    d += 0.0052 * bump(X, y, 0.05, 1.6545, 0.018, 0.012) + 0.006 * bump(X, y, 0.043, 1.628, 0.017, 0.018) + 0.003 * bump(X, y, 0.05, 1.592, 0.014, 0.012);           // cheekbone, cheek, jowl
    d -= 0.0016 * bump(X, y, 0.031, 1.6615 - 0.06 * (X - 0.03), 0.013, 0.0017);                                                                             // bags under the eyes
    { const t = Math.max(0, Math.min(1, (1.646 - y) / 0.042)), xl = 0.0205 + 0.016 * t ** 1.3; d -= 0.0019 * Math.exp(-(((X - xl) / 0.0042) ** 2)) * smooth(y, 1.6, 1.618) * (1 - smooth(y, 1.641, 1.65)); }      // folds from nose to mouth
    const my = 1.6125 + 0.0035 * x / 0.026 * 0.6 + 0.0018 * (X / 0.026) ** 2, in1 = 1 - smooth(X, 0.021, 0.0285);                                              // the mouth: pressed, one corner higher
    d += 0.003 * bump(X, y, 0, 1.614, 0.03, 0.019) + in1 * (0.0032 * Math.exp(-(((y - my - 0.0042) / 0.0032) ** 2)) + 0.0042 * Math.exp(-(((y - my + 0.0048) / 0.0038) ** 2)) - 0.0052 * Math.exp(-(((y - my) / 0.0013) ** 2)));
    d -= 0.0022 * bump(X, y, 0.0285, 1.6145, 0.0036, 0.0042) + 0.0014 * bump(X, y, 0, 1.6255, 0.0026, 0.006) + 0.0042 * bump(X, y, 0, 1.598, 0.018, 0.0042);                 // corners, groove of the upper lip, hollow over the chin
    d += 0.0062 * bump(X, y, 0, 1.578, 0.0185, 0.012);
    for (const [y0, w] of [[1.714, 0.042], [1.722, 0.046], [1.7305, 0.04]]) d -= 0.0008 * Math.exp(-(((y - y0 - 0.002 * Math.cos(X * 70)) / 0.0012) ** 2)) * (1 - smooth(X, w * 0.6, w));      // lines of the brow
    return d; };
  const NA = Math.round(240 * fine), NY = Math.round(250 * fine);
  const skin = (NA2, NY2, at) => { const pos = [], idx = []; for (let j = 0; j <= NY2; j++) for (let i = 0; i < NA2; i++) pos.push(...at(i / NA2, j / NY2));
    for (let j = 0; j < NY2; j++) for (let i = 0; i < NA2; i++) { const q = (i + 1) % NA2, m = j * NA2; idx.push(m + i, m + q, m + NA2 + q, m + i, m + NA2 + q, m + NA2 + i); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(pos.length / 3 * 2), 2)); g.setIndex(idx); g.computeVertexNormals(); return g; };
  const headAt = (a, y, off = 0) => { const [w, f, r] = outline(y), c = Math.cos(a), n = Math.sin(a), flat = c > 0 ? 0.88 : 1, x = Math.sign(n) * Math.abs(n) ** flat * (w + off), z = c * ((c > 0 ? f : r) + off); return [x, y, z + (c > 0 ? relief(x, y) * smooth(c, 0.12, 0.5) : 0)]; };
  put(HD, skin(NA, NY, (u, v) => { const t = u * 2 - 1, a = Math.PI * (0.55 * t + 0.45 * t ** 3); return headAt(a, 1.548 + 0.25 * v); }), gold, 0, 0, 0);                    // finer towards the face
  /* eyes: narrow, under heavy lids, looking to his left */
  const hd = (pts, o = {}, m = gold) => FIG.loft(HD, pts, m, { seg: 10, sub: 5, ...o });
  for (const k of [-1, 1]) { const ex = k * 0.031, ey = 1.6755, ez = 0.0705; K.ball(HD, ex, ey, ez, 0.0125, gold, 1, 20);
    { const g = Math.asin(0.36), ix = ex + Math.sin(g) * 0.0118, iz = ez + Math.cos(g) * 0.0118; const iris = put(HD, new THREE.TorusGeometry(0.0046, 0.0007, 6, 24), dark, ix, ey + 0.0005, iz); iris.rotation.y = g; K.ball(HD, ix, ey + 0.0005, iz - 0.0006, 0.0023, dark, 1, 10); }
    const lid = (s, h, r, f) => hd([-1, -0.66, -0.33, 0, 0.33, 0.66, 1].map(t => { const x = ex + t * 0.0165, dy = h * (1 - t * t) * s; return [x, ey + dy - Math.abs(t) * 0.0006 - k * t * 0.0008, ez + Math.sqrt(Math.max(0, 0.0134 ** 2 - (t * 0.0118) ** 2 - dy * dy)) + f - (t * k > 0 ? 0.002 * t * t : 0), r * (1 - 0.5 * t * t), r * 0.8]; }));
    lid(1, 0.0044, 0.0027, 0.0004); lid(1, 0.0078, 0.0026, -0.0006); lid(-1, 0.0046, 0.0019, 0.0002);
    for (let i = 0; i < 26; i++) { const t = i / 25, x = k * (0.013 + t * 0.041), y = 1.6965 + 0.0052 * Math.sin(t * 2.5) - 0.004 * t, z = headAt(Math.asin(Math.min(0.95, Math.abs(x) / 0.0775)), y)[2] + 0.0012; hd([[x, y - 0.0022, z, 0.0009], [x + k * 0.003, y + 0.0006, z + 0.0008, 0.0011], [x + k * 0.0065, y + 0.0016, z - 0.0012, 0.0004]], { seg: 5, sub: 2 }); }      // hairs of the brow
    const ear = put(HD, new THREE.TorusGeometry(0.0155, 0.0046, 10, 30), gold, k * 0.081, 1.656, -0.006); ear.rotation.set(-0.12, Math.PI / 2 + k * 0.32, 0); ear.scale.set(0.8, 1.45, 1); K.ball(HD, k * 0.0785, 1.656, -0.006, 0.0135, gold, 1.5, 12); K.ball(HD, k * 0.08, 1.6325, -0.001, 0.0072, gold, 1.2, 10); }
  /* hair: full, swept back from the brow over the ears down to the collar. The grid runs from the brow over the crown to the nape (f) and across from ear to ear (q),
     so that the relief of the strands follows the comb; at its border the shell dives into the skin, which gives the hairline */
  { const C = [0, 1.69, -0.006], E = [0.0895, 0.123, 0.11], RAD = Math.PI / 180;
    const front = q => { const A = Math.abs(q); return (33 + 5 * smooth(A, 0.15, 0.55) - 50 * smooth(A, 0.75, 1.2)) * RAD; }, nape = q => (243 - 18 * smooth(Math.abs(q), 0.4, 1.2)) * RAD;
    const hairAt = (q, v, lift = 0) => { const f0 = front(q), f1 = nape(q), f = f0 + (f1 - f0) * v, e0 = (f - f0) / 0.16, e1 = (f1 - f) / 0.2, pole = smooth(Math.abs(q), 1.3, 1.5), k = Math.max(pole, smooth(e0, 0, 1) * smooth(e1, 0, 1));
      const x = Math.sin(q), y = Math.cos(q) * Math.sin(f), z = Math.cos(q) * Math.cos(f), r = 1 / Math.hypot(x / E[0], y / E[1], z / E[2]), Q = q + 0.05 * Math.sin(f * 2.3 + q * 3) + 0.03 * Math.sin(f * 5 + q * 9), c = 1 - 0.8 * pole;
      const strands = 0.0016 * Math.sin(Q * 34) + 0.0011 * Math.sin(Q * 71 + 1.3) + 0.0006 * Math.sin(Q * 139 + 2 * Math.sin(f * 2)), wave = 0.0045 * Math.exp(-(((f - f0 - 0.42) / 0.3) ** 2)) + 0.003 * Math.sin(f * 3.1 + q * 4) + 0.006 * smooth(f, 3.5, 4.1) * Math.cos(q);
      const R = r + (strands + wave) * c * k + lift - 0.02 * (1 - k); return [C[0] + x * R, C[1] + y * R, C[2] + z * R]; };
    const nq = Math.round(460 * fine), nf = Math.round(120 * fine), pos = [], idx = []; for (let j = 0; j <= nf; j++) for (let i = 0; i <= nq; i++) pos.push(...hairAt((i / nq * 2 - 1) * Math.PI / 2, j / nf));
    for (let j = 0; j < nf; j++) for (let i = 0; i < nq; i++) { const m = j * (nq + 1) + i, n = m + nq + 1; idx.push(m, m + 1, n + 1, m, n + 1, n); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(pos.length / 3 * 2), 2)); g.setIndex(idx); g.computeVertexNormals(); put(HD, g, gold, 0, 0, 0);
    let s = 7; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
    for (let i = 0; i < Math.round(170 * fine); i++) { const q = (r() * 2 - 1) * 1.22, v0 = 0.07 + r() * 0.5, v1 = Math.min(0.95, v0 + 0.25 + r() * 0.35), w = 0.0011 + r() * 0.0013, dq = (r() - 0.5) * 0.1, P = [];
      for (let j = 0; j <= 7; j++) { const t = j / 7; P.push([...hairAt(q + dq * t * t, v0 + (v1 - v0) * t, 0.0004 + 0.0012 * Math.sin(t * Math.PI)), w * Math.sin(0.3 + t * 2.6), w * 0.8]); } hd(P, { seg: 5, sub: 2 }); } }
  F.traverse(o => { if (o.isMesh) o.receiveShadow = false; });                              // at this size its own shadows only speckle it
};
