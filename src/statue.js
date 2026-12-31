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
  /* right arm: the finger tips at the hair of the temple, palm to the front */
  b([[-0.085, 1.46, -0.005, 0.03], [-0.11, 1.46, -0.005, 0.055], [-0.165, 1.445, -0.005, 0.07], [-0.24, 1.385, 0.03, 0.064], [-0.325, 1.315, 0.07, 0.053], [-0.338, 1.33, 0.088, 0.051], [-0.278, 1.43, 0.095, 0.046], [-0.212, 1.543, 0.09, 0.036]], { fold: 0.05, folds: 6 });
  b([[-0.226, 1.521, 0.091, 0.043], [-0.206, 1.555, 0.09, 0.046]], { sub: 1, cap: 0.05 }, dark);
  { const H = [-0.201, 1.566, 0.09], D = new THREE.Vector3(0.36, 0.92, -0.12).normalize(), W = new THREE.Vector3(0.92, -0.36, 0).normalize(), N = new THREE.Vector3().crossVectors(D, W).multiplyScalar(-1);
    const at = (d, w, n = 0) => [0, 1, 2].map(i => H[i] + D.getComponent(i) * d + W.getComponent(i) * w + N.getComponent(i) * n), o = { ref: W.toArray(), seg: 22 };
    b([[...at(-0.015, 0), 0.027, 0.02], [...at(0.02, 0.002), 0.034, 0.019], [...at(0.055, 0.001), 0.041, 0.016], [...at(0.085, -0.001), 0.0425, 0.0135], [...at(0.1, -0.002), 0.039, 0.0095]], o);
    b([[...at(0.004, 0.014, 0.003), 0.014, 0.012], [...at(0.03, 0.022, 0.005), 0.0175, 0.0145], [...at(0.06, 0.025, 0.003), 0.012, 0.01]], o); b([[...at(0.006, -0.015, 0.002), 0.012, 0.012], [...at(0.04, -0.022, 0.003), 0.015, 0.0135], [...at(0.075, -0.026, 0.001), 0.011, 0.01]], o);      // balls of thumb and little finger
    for (const [w, l, lean, bend] of [[0.0305, 0.074, 0.002, 0.016], [0.0105, 0.084, 0.003, 0.012], [-0.0105, 0.079, 0.002, 0.01], [-0.0305, 0.062, -0.003, 0.008]]) {
      const f = [[-0.24, 0.0085, 0.008], [0, 0.0102, 0.0094], [0.16, 0.0104, 0.0098], [0.3, 0.0095, 0.0084], [0.36, 0.0092, 0.008], [0.46, 0.0098, 0.0092], [0.6, 0.0088, 0.0078], [0.65, 0.0086, 0.0075], [0.8, 0.0088, 0.0082], [0.93, 0.0078, 0.0068], [1, 0.006, 0.005]];      // pads between the creases of the joints
      b(f.map(([t, r, q]) => [...at(0.093 + l * t, w + lean * t, bend * Math.max(0, t) ** 1.7), r, q]), { ref: W.toArray(), seg: 14, sub: 3 }); }
    b([[...at(0.02, 0.026, 0.005), 0.015], [...at(0.045, 0.043, 0.01), 0.0125], [...at(0.066, 0.051, 0.012), 0.0112], [...at(0.08, 0.053, 0.012), 0.0118], [...at(0.1, 0.052, 0.009), 0.009]], { seg: 14 }); }
  b([[0, 1.48, -0.006, 0.066, 0.062], [0, 1.53, 0, 0.06, 0.06], [-0.004, 1.575, 0.004, 0.058, 0.059], [-0.008, 1.62, -0.004, 0.05, 0.055]]);
  /* ---- the head after a portrait photograph: full face with a high brow, hooded narrow eyes looking to his left, broad tip of the nose, lips pressed together with the corners down, short round chin.
     One height field; hollows are darker like the patina in the creases of a gilt bronze ---- */
  const HD = new THREE.Group(), TILT = 0.13; HD.rotation.set(0, 0.05, TILT); HD.position.set(Math.sin(TILT) * 1.56, 1.56 * (1 - Math.cos(TILT)), 0); B.add(HD);      // leaning towards the hand
  const tone = (rough, glow) => new THREE.MeshStandardMaterial({ color: 0xffcc45, emissive: glow, metalness: 0.42, roughness: rough, vertexColors: true }), skinM = tone(0.43, 0x3c2905), hairM = tone(0.36, 0x46300a), deep = gild(0x2c1903, 0x080400);
  const fine = LITE ? 0.55 : 1, smooth = (x, p, q) => { const t = Math.max(0, Math.min(1, (x - p) / (q - p))); return t * t * (3 - 2 * t); }, bump = (x, y, x0, y0, sx, sy) => Math.exp(-(((x - x0) / sx) ** 2) - ((y - y0) / sy) ** 2), groove = (d, w) => Math.exp(-((d / w) ** 2));
  const curve = (T, x) => { let i = 0; while (i < T.length - 2 && T[i + 1][0] < x) i++; const t = smooth(x, T[i][0], T[i + 1][0]); return T[i][1] + (T[i + 1][1] - T[i][1]) * t; };
  /* grid of nx * ny quads over at(u, v), with the colour of the hollows measured at two scales */
  const sheet = (nx, ny, at, m, gain) => { const pos = [], idx = [], w = nx + 1; for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) pos.push(...at(i / nx, j / ny));
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const q = j * w + i; idx.push(q, q + 1, q + w + 1, q, q + w + 1, q + w); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(pos.length / 3 * 2), 2)); g.setIndex(idx); g.computeVertexNormals();
    const nr = g.attributes.normal, col = new Float32Array(pos.length); for (let j = 0; j <= ny; j++) { nr.setXYZ(j * w, ...[0, 1, 2].map(k => (nr.array[j * w * 3 + k] + nr.array[(j * w + nx) * 3 + k]) / 2)); nr.setXYZ(j * w + nx, nr.getX(j * w), nr.getY(j * w), nr.getZ(j * w)); }      // no seam at the back
    for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) { const p = (j * w + i) * 3; let c = 0; for (const [n0, f] of [[2, 1], [7, 0.4]]) { const n = Math.max(1, Math.round(n0 * fine)), L = [j * w + (i - n + nx) % nx, j * w + (i + n) % nx, Math.max(0, j - n) * w + i, Math.min(ny, j + n) * w + i]; for (let k = 0; k < 3; k++) c += f * (L.reduce((a, q) => a + pos[q * 3 + k], 0) / 4 - pos[p + k]) * nr.array[p + k]; }
      c = Math.max(0.3, Math.min(1.12, 1.02 - c * gain)); col[p] = c; col[p + 1] = c ** 1.25; col[p + 2] = c ** 1.7; }
    g.setAttribute('color', new THREE.BufferAttribute(col, 3)); return put(HD, g, m, 0, 0, 0); };
  /* outline by height: y, half width, front, back */
  const OUT = [[1.562, 0.004, 0.03, 0.001], [1.566, 0.027, 0.066, 0.022], [1.576, 0.0425, 0.082, 0.034], [1.592, 0.0575, 0.0875, 0.048], [1.612, 0.0685, 0.0885, 0.064], [1.64, 0.0755, 0.0885, 0.08], [1.675, 0.0765, 0.0885, 0.092], [1.7, 0.0775, 0.0925, 0.096], [1.73, 0.0765, 0.0905, 0.096], [1.76, 0.068, 0.077, 0.084], [1.782, 0.049, 0.052, 0.06], [1.795, 0.022, 0.022, 0.028], [1.798, 0.002, 0.002, 0.003]];
  const outline = y => { let i = 0; while (i < OUT.length - 2 && OUT[i + 1][0] < y) i++; const P = k => OUT[Math.max(0, Math.min(OUT.length - 1, k))], A = P(i - 1), M = P(i), Q = P(i + 1), Z = P(i + 2), h = Q[0] - M[0], t = Math.max(0, Math.min(1, (y - M[0]) / h));
    return [1, 2, 3].map(k => { const m0 = i ? (Q[k] - A[k]) / (Q[0] - A[0]) * h : (Q[k] - M[k]), m1 = i < OUT.length - 2 ? (Z[k] - M[k]) / (Z[0] - M[0]) * h : (Q[k] - M[k]), t2 = t * t, t3 = t2 * t; return Math.max(0.001, (2 * t3 - 3 * t2 + 1) * M[k] + (t3 - 2 * t2 + t) * m0 + (3 * t2 - 2 * t3) * Q[k] + (t3 - t2) * m1); }); };
  const EX = 0.0315, EY = 1.6755, EZ = 0.0662, ER = 0.0127;
  const relief = (x, y) => { const X = Math.abs(x), k = Math.sign(x) || 1; let d = 0;
    { const t = (1.694 - y) / 0.05, up = smooth(t, -0.3, 0.3), low = smooth(y, 1.629, 1.6465), q = Math.max(0, Math.min(1, t)), w = 0.0092 + 0.0028 * q ** 1.5; d += (0.0035 + 0.0165 * q ** 1.1) * up * low * Math.exp(-((X / w) ** 2.4)); }      // bridge of the nose
    d += 0.0095 * bump(X, y, 0, 1.6432, 0.0125, 0.0088) + 0.0088 * bump(X, y, 0.0148, 1.641, 0.0062, 0.0068) - 0.0042 * bump(X, y, 0.0078, 1.6325, 0.0038, 0.0022) - 0.0022 * bump(X, y, 0.0212, 1.6425, 0.0026, 0.0068);      // broad tip, wings, nostrils
    d += -0.0105 * bump(X, y, 0.031, 1.675, 0.0175, 0.0105) - 0.0045 * bump(X, y, 0.0165, 1.681, 0.0062, 0.0095);                                         // sockets
    d += 0.0052 * bump(X, y, 0.034, 1.695 - (X - 0.03) ** 2 * 6, 0.024, 0.0072) + 0.0022 * bump(X, y, 0.011, 1.698, 0.008, 0.007) - 0.0008 * bump(X, y, 0.0048, 1.7, 0.0016, 0.006);      // brows
    { const by = 1.6955 + 0.0062 * Math.sin((X - 0.012) * 56) - 0.05 * Math.max(0, X - 0.034), q = (y - by) / 0.0042; d += Math.exp(-(q ** 4)) * smooth(X, 0.011, 0.016) * (1 - smooth(X, 0.047, 0.058)) * (0.0008 + 0.0004 * Math.sin((X - 0.7 * (y - by)) * 2500 + 1.6 * Math.sin(X * 330))); }      // their hair
    d += 0.005 * bump(X, y, 0.05, 1.6535, 0.018, 0.013) + 0.0088 * bump(X, y, 0.0445, 1.626, 0.0195, 0.021) + 0.0042 * bump(X, y, 0.043, 1.598, 0.015, 0.012);           // cheekbone, full cheek, jowl
    d -= 0.0013 * smooth(X, 0.014, 0.021) * (1 - smooth(X, 0.042, 0.05)) * groove(y - 1.6612 + 0.1 * (X - 0.028) - 5 * (X - 0.03) ** 2, 0.0015); d += 0.0016 * bump(X, y, 0.03, 1.6655, 0.013, 0.0032);      // bags under the eyes
    { const t = Math.max(0, Math.min(1, (1.6445 - y) / 0.04)), xl = 0.0212 + 0.0125 * t ** 1.4, s = smooth(y, 1.6, 1.616) * (1 - smooth(y, 1.64, 1.648)); d -= s * (0.0007 * groove(X - xl, 0.0026) + 0.0012 * groove(X - xl + 0.002, 0.007)); }      // folds from nose to mouth
    const m = X / 0.0245, my = 1.6135 - 0.0021 * m * m + 0.0004 * Math.cos(m * 5) + 0.035 * x, in1 = 1 - smooth(X, 0.0185, 0.0258);                          // the mouth: pressed, corners down
    d += 0.0036 * bump(X, y, 0, 1.6135, 0.028, 0.017) + in1 * (0.0027 * Math.exp(-(((y - my - 0.0036) / 0.0029) ** 2)) * (1 - 0.35 * groove(X, 0.003)) + 0.005 * Math.exp(-(((y - my + 0.0046) / 0.004) ** 2)) * (1 - 0.25 * m * m)) - 0.0046 * groove(y - my, 0.0011) * (1 - smooth(X, 0.0225, 0.0262));
    d -= 0.0016 * bump(X, y, 0.0262, my - 0.0004, 0.0038, 0.004) + 0.0005 * groove(X - 0.0275 - 0.35 * (1.6085 - y), 0.0019) * smooth(y, 1.592, 1.6) * (1 - smooth(y, 1.606, 1.611)); d += 0.0012 * bump(X, y, 0.0335, 1.612, 0.0045, 0.009);      // corners and the creases going down from them
    d -= 0.0009 * bump(X, y, 0, 1.6255, 0.0026, 0.0055); d += 0.0005 * (bump(X, y, 0.0046, 1.625, 0.0016, 0.006)); d -= 0.0028 * groove(y - 1.6008 + 7 * X * X, 0.0036) * (1 - smooth(X, 0.012, 0.024));         // groove of the upper lip, hollow over the chin
    d += 0.0068 * bump(X, y, 0, 1.5865, 0.0215, 0.0125);                 // short round chin
    for (const [y0, w, h, c, f] of [[1.7105, 0.035, 0.0005, 0.003, 60], [1.7165, 0.044, 0.0009, 0.0022, 75], [1.7225, 0.048, 0.0008, 0.002, 66], [1.729, 0.042, 0.0006, 0.0016, 82], [1.7355, 0.03, 0.0003, 0.0012, 70]]) d -= h * groove(y - y0 - c * Math.cos(X * f) - 0.0006 * Math.sin(x * 210 + y0 * 900), 0.0011) * (1 - smooth(X, w * 0.55, w)) * (0.75 + 0.25 * Math.sin(x * 130 + y0 * 3000));      // lines of the brow
    for (const [y0, q] of [[1.6805, 0.35], [1.6745, 0], [1.6685, -0.4]]) d -= 0.0007 * groove(y - y0 - q * (X - 0.052), 0.001) * smooth(X, 0.05, 0.054) * (1 - smooth(X, 0.06, 0.066));                                    // crow's feet
    return d; };
  /* lids over the eyeball: a height field in x, y; the aperture is narrow, the skin under the brow hangs over its outer half */
  const lidOf = (x, y, z) => { const X = Math.abs(x) - EX, Y = y - EY, r2 = X * X + Y * Y; if (Math.abs(X) > 0.03 || Math.abs(Y) > 0.022) return z;
    const t = X / 0.0158, open = 1 - t * t, tilt = -0.0012 * t, up = tilt + 0.0041 * Math.max(0, open) ** 0.7 - 0.0012 * Math.max(0, t), lo = tilt - 0.0036 * Math.max(0, open) ** 0.8, ball = r2 < ER * ER ? EZ + Math.sqrt(ER * ER - r2) : -1;
    const RR = ER + 0.0021, rx = X * 0.86, q2 = rx * rx + Y * Y, lid = q2 < RR * RR ? EZ + Math.sqrt(RR * RR - q2) : 0, h = Math.max(-1, Math.min(1, (lid - z) / 0.0035)), skin = lid ? Math.max(z, lid) + 0.0035 * 0.25 * (1 - Math.abs(h)) ** 2 : z;
    const hood = 0.0042 * bump(X, Y, 0.005, 0.0108, 0.0155, 0.0042) - 0.0016 * groove(Y - 0.0078 + 9 * X * X - 0.0005, 0.0011) * (1 - smooth(Math.abs(X), 0.011, 0.0165)), rim = 0.0005 * (groove(Y - up - 0.0011, 0.0009) + groove(Y - lo + 0.001, 0.0009)) * smooth(open, 0, 0.2);
    const inside = open > 0 ? smooth(Y, lo - 0.0002, lo + 0.0004) * (1 - smooth(Y, up - 0.0004, up + 0.0002)) : 0, tear = 0.0012 * bump(X, Y, -0.0142, -0.0003, 0.0018, 0.0016); return (skin + hood + rim) * (1 - inside) + (Math.max(ball, z - 0.004) + tear) * inside; };
  const headAt = (a, y, off = 0) => { const [w, f, r] = outline(y), c = Math.cos(a), n = Math.sin(a), flat = c > 0 ? 0.88 : 1, x = Math.sign(n) * Math.abs(n) ** flat * (w + off); let z = c * ((c > 0 ? f : r) + off); if (c > 0) { z += relief(x, y) * smooth(c, 0.12, 0.5); if (c > 0.4) z = lidOf(x, y, z); } return [x, y, z]; };
  const rows = [[0, 1.562], [0.12, 1.594], [0.74, 1.706], [0.88, 1.745], [1, 1.798]], rowY = v => { let i = 0; while (i < 3 && rows[i + 1][0] < v) i++; return rows[i][1] + (rows[i + 1][1] - rows[i][1]) * (v - rows[i][0]) / (rows[i + 1][0] - rows[i][0]); };
  sheet(Math.round(380 * fine), Math.round(330 * fine), (u, v) => { const t = u * 2 - 1; return headAt(Math.PI * (0.36 * t + 0.64 * t ** 3), rowY(v)); }, skinM, 900);                    // finest in the face
  /* the eyes behind the lids: dark iris and pupil turned to his left, a glint */
  for (const k of [-1, 1]) { const eye = new THREE.Group(); eye.position.set(k * EX, EY, EZ); eye.rotation.set(-0.02, 0.36, 0); HD.add(eye); const cap = (r, th, m) => { const q = put(eye, new THREE.SphereGeometry(r, 28, 8, 0, Math.PI * 2, 0, th), m, 0, 0, 0); q.rotation.x = Math.PI / 2; };
    cap(ER + 0.00025, 0.49, deep); cap(ER + 0.0004, 0.42, dark); cap(ER + 0.00055, 0.19, deep); K.ball(eye, -0.0021, 0.0022, ER + 0.0005, 0.0008, gold, 1, 8);
    const ear = put(HD, new THREE.TorusGeometry(0.0155, 0.0042, 10, 30), gold, k * 0.081, 1.658, -0.006); ear.rotation.set(-0.12, Math.PI / 2 + k * 0.32, 0); ear.scale.set(0.8, 1.4, 1); K.ball(HD, k * 0.0785, 1.656, -0.006, 0.0135, gold, 1.5, 12); K.ball(HD, k * 0.0805, 1.6355, -0.001, 0.0075, gold, 1.3, 12); }
  /* hair: parted high on his left; every strand runs from the parting over the crown or across the temple down to the rim, over the tops of the ears and behind them to the collar */
  { const C = [0, 1.69, -0.006], E = [0.0925, 0.122, 0.11], part = [0.03, 0.093, 0.062];
    const RIM = [[-3.1416, 1.59], [-2.4, 1.59], [-1.98, 1.598], [-1.76, 1.655], [-1.5, 1.668], [-1.22, 1.685], [-0.92, 1.702], [-0.6, 1.728], [-0.33, 1.746], [0, 1.756], [0.35, 1.7615], [0.6, 1.756], [0.92, 1.733], [1.2, 1.7], [1.45, 1.672], [1.76, 1.655], [1.98, 1.598], [2.4, 1.59], [3.1416, 1.59]];
    const Q = new THREE.Vector3(), hairAt = (a, v, lift = 0) => { const A = Math.abs(a), hang = smooth(A, 1.25, 1.7), y0 = curve(RIM, a) + 0.0012 * Math.sin(a * 13) + 0.0005 * Math.sin(a * 47 + 1), q = headAt(a, y0, -0.003 + hang * (0.012 + 0.007 * smooth(A, 1.8, 2.2))), p = q.map((c, i) => c - C[i] - (i === 1 ? 0.05 * smooth(A, 1.8, 2.15) : 0)), over = smooth(A, 0.5, 1.7);
      const mid = [(p[0] + part[0]) / 2 * (1 - over) + p[0] * 1.05 * over, ((p[1] + part[1]) / 2 + 0.006) * (1 - over) + 0.115 * over, (p[2] + part[2]) / 2 * (1 - over) + (p[2] * 1.0 - 0.02) * over], u = v * 0.985;
      Q.set(...[0, 1, 2].map(i => (1 - u) ** 2 * p[i] + 2 * u * (1 - u) * mid[i] + u * u * part[i])); const f = 1 / Math.hypot(Q.x / E[0], Q.y / E[1], Q.z / E[2]), w = a + 0.22 * Math.sin(v * 4 + a * 2) * (1 - v), k = Math.max(smooth(v, 0, 0.16), hang * 0.75), root = 1 - smooth(v, 0.72, 1);
      const lock = 0.0032 * Math.sin(w * 8 + 1.2 * Math.sin(w * 3)) + 0.0016 * Math.sin(w * 21 + 2 * v) + 0.0008 * Math.sin(w * 58 + 3 * Math.sin(v * 3)) + 0.0006 * Math.sin(w * 131 + 5 * v), full = 0.0045 * bump(v, 0, 0.55, 0, 0.28, 1) * (1 - 0.6 * over) - 0.004 * smooth(v, 0.82, 1), L = Q.length(), R = L + (f * L - L) * k + (lock * (0.2 + 0.8 * smooth(v, 0, 0.2)) + full) * root + lift + (full < 0 ? full * (1 - root) : 0);
      return [0, 1, 2].map(i => C[i] + Q.getComponent(i) / L * R); };
    sheet(Math.round(560 * fine), Math.round(110 * fine), (u, v) => hairAt((u * 2 - 1) * Math.PI, v), hairM, 420);
    let s = 7; const r = () => (s = s * 16807 % 2147483647) / 2147483647, hd = (pts, o) => FIG.loft(HD, pts, gold, o);
    for (let i = 0; i < Math.round(120 * fine); i++) { const a = (r() * 2 - 1) * Math.PI, v0 = 0.35 + r() * 0.5, v1 = Math.abs(a) > 1.4 ? -0.0 + r() * 0.2 : 0.03 + r() * 0.25, w = 0.0007 + r() * 0.0011, da = (r() - 0.5) * 0.14, P = [];
      for (let j = 0; j <= 6; j++) { const t = j / 6; P.push([...hairAt(a + da * t * t, v0 + (v1 - v0) * t, 0.0004 + 0.0014 * Math.sin(t * Math.PI)), w * Math.sin(0.3 + t * 2.6), w * 0.8]); } hd(P, { seg: 5, sub: 2 }); } }
  F.traverse(o => { if (o.isMesh) o.receiveShadow = false; });                              // at this size its own shadows only speckle it
  /* at the foot of the chair a screen with a video: still picture and play symbol, a click opens the video in a tab of its own (clickGo in page.html).
   * The uploader does not allow embedding, so it cannot play on the screen itself. Metres of the sight. */
  { const cv = document.createElement('canvas'); cv.width = 640; cv.height = 360; const g = cv.getContext('2d'), tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
    const draw = img => { g.fillStyle = '#10141c'; g.fillRect(0, 0, 640, 360); if (img) g.drawImage(img, 0, 0, 640, 360);
      g.fillStyle = 'rgba(0,0,0,0.65)'; g.beginPath(); g.arc(320, 172, 54, 0, Math.PI * 2); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.moveTo(303, 142); g.lineTo(303, 202); g.lineTo(355, 172); g.closePath(); g.fill();
      g.fillStyle = 'rgba(0,0,0,0.75)'; g.fillRect(0, 306, 640, 54); g.fillStyle = '#fff'; g.font = '600 27px system-ui, sans-serif'; g.textAlign = 'center'; g.fillText('Julian Assange · London, 19.08.2012 · YouTube', 320, 342); tex.needsUpdate = true; };
    draw(); const img = new Image(); img.crossOrigin = 'anonymous'; img.onload = () => draw(img); img.src = 'https://i.ytimg.com/vi/VvrLTBvWpd8/mqdefault.jpg';
    const frame = new THREE.MeshStandardMaterial({ color: 0x15171a, roughness: 0.4, metalness: 0.6 });
    box(G, 9.0, 5.25, 0.3, frame, 0, 0.9, 2.5); for (const x of [-3.3, 3.3]) { box(G, 0.27, 0.9, 0.27, frame, x, 0, 2.5); box(G, 0.42, 0.12, 1.8, frame, x, 0, 2.5); }
    const screen = put(G, new THREE.PlaneGeometry(8.52, 4.8), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false }), 0, 3.525, 2.665);
    screen.userData.video = 'https://www.youtube.com/watch?v=VvrLTBvWpd8'; screen.castShadow = false; screen.receiveShadow = false; }
};
