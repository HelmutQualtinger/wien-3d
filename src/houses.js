/* ---------------- Houses: OpenStreetMap footprints in the manner of Viennese Gründerzeit and Jugendstil ----------------
 * Facades: a texture array, one layer = one bay (about 3.2 m) by one storey; the shader picks the layer from the storey, the style and a random number.
 * The rgb of a layer is multiplied with the wall colour (0.86 = plain plaster, lighter = ornament), alpha marks window glass (mirrors the sky, lit at night).
 * Bays and storeys are fitted to the length and the height of every wall, so that no window is cut. */
const LAYER = {};
const FACADES = (() => {
  const S = 256, list = [], c = document.createElement('canvas'), m = document.createElement('canvas'); c.width = c.height = m.width = m.height = S;
  const g = c.getContext('2d', { willReadFrequently: true }), k = m.getContext('2d', { willReadFrequently: true });
  let seed = 77; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const grey = v => { v = Math.round(v * 255); return `rgb(${v},${v},${v})`; };
  const R = (x, y, w, h, col) => { g.fillStyle = typeof col === 'number' ? grey(col) : col; g.fillRect(x, y, w, h); };
  const raise = (x, y, w, h, v = 0.99) => { R(x + 3, y + 4, w, h, 0.58); R(x, y, w, h, v); R(x, y + h - 2, w, 2, 0.72); };            // a raised part with its shadow
  const poly = (p, col) => { g.beginPath(); p.forEach(([x, y], i) => g[i ? 'lineTo' : 'moveTo'](x, y)); g.closePath(); g.fillStyle = typeof col === 'number' ? grey(col) : col; g.fill(); };
  const rustic = (y0, y1, step = 32) => { for (let y = y0; y < y1; y += step) { R(0, y, S, 4, 0.60); R(0, y + 4, S, 2, 0.97); } };
  function glass(x, y, w, h, arch = 0, bars = true, wood = '#e9e4d8') {                            // Kastenfenster: reveal, wooden frame, middle post and transom
    const shape = (t, d) => { t.beginPath(); t.moveTo(x + d, y + h - d); t.lineTo(x + d, y + arch + d); if (arch) t.ellipse(x + w / 2, y + arch + d, w / 2 - d, arch, 0, Math.PI, 0); else t.lineTo(x + w - d, y + d); t.lineTo(x + w - d, y + h - d); t.closePath(); };
    shape(g, 0); g.fillStyle = grey(0.42); g.fill(); shape(g, 4); g.fillStyle = wood; g.fill();
    const gr = g.createLinearGradient(0, y, 0, y + h); gr.addColorStop(0, '#2b333c'); gr.addColorStop(0.5, '#3d4852'); gr.addColorStop(1, '#262c33'); shape(g, 9); g.fillStyle = gr; g.fill(); shape(k, 9); k.fillStyle = '#fff'; k.fill();
    if (bars) for (const t of [g, k]) { t.fillStyle = t === g ? wood : '#000'; t.fillRect(x + w / 2 - 3, y, 6, h - 4); t.fillRect(x + 4, y + h * 0.32, w - 8, 6); }
    g.fillStyle = 'rgba(0,0,0,0.35)'; g.fillRect(x + 4, y + arch * 0.6 + 4, w - 8, 7);
  }
  const frame = (x, y, w, h, t = 13) => raise(x - t, y - t, w + 2 * t, h + t, 0.97);
  const sill = (x, y, w) => { raise(x - 18, y, w + 36, 9, 1); R(x - 8, y + 10, 10, 12, 0.93); R(x + w - 2, y + 10, 10, 12, 0.93); };
  const layer = (name, draw) => { g.setTransform(1, 0, 0, 1, 0, 0); R(0, 0, S, S, 0.86); k.fillStyle = '#000'; k.fillRect(0, 0, S, S);
    for (let i = 0; i < 500; i++) { g.fillStyle = `rgba(${rnd() < 0.5 ? '0,0,0' : '255,255,255'},0.025)`; g.fillRect(rnd() * S, rnd() * S, 4 + rnd() * 22, 3 + rnd() * 12); }
    draw(); const a = g.getImageData(0, 0, S, S).data, b = k.getImageData(0, 0, S, S).data, o = new Uint8Array(S * S * 4); for (let i = 0; i < o.length; i += 4) { o[i] = a[i]; o[i + 1] = a[i + 1]; o[i + 2] = a[i + 2]; o[i + 3] = b[i]; }
    LAYER[name] = list.length; list.push(o); };
  const gold = '#f0c050', X = 80, W = 96;                                                             // window axis
  layer('blank', () => { });
  layer('gShop', () => { rustic(0, 40, 20); raise(12, 40, 232, 26, 0.93); R(22, 47, 212, 12, '#4a4038'); R(18, 70, 220, 186, 0.5); R(24, 72, 208, 184, '#3a2e26'); g.fillStyle = '#39454f'; g.fillRect(32, 82, 118, 140); g.fillRect(162, 82, 62, 168); k.fillStyle = '#fff'; k.fillRect(32, 82, 118, 140); k.fillRect(162, 82, 62, 168); R(0, 0, S, 8, 1); });
  layer('gArch', () => { rustic(8, 230, 30); raise(X - 22, 62, W + 44, 172, 0.95); for (let i = 0; i < 9; i++) { const a = Math.PI * (1 + i / 8); g.save(); g.translate(128, 112); g.rotate(a); R(50, -1, 24, 3, 0.62); g.restore(); } glass(X, 72, W, 152, 46); raise(118, 46, 20, 28, 1); R(0, 0, S, 9, 1); R(0, 9, S, 4, 0.55); R(0, 232, S, 24, 0.74); });
  layer('gPortal', () => { rustic(8, 230, 30); raise(X - 34, 34, W + 68, 222, 0.98); g.beginPath(); g.moveTo(68, 256); g.lineTo(68, 110); g.ellipse(128, 110, 60, 56, 0, Math.PI, 0); g.lineTo(188, 256); g.fillStyle = '#4a3423'; g.fill(); g.beginPath(); g.ellipse(128, 108, 50, 46, 0, Math.PI, 0); g.fillStyle = '#2e3a44'; g.fill(); k.beginPath(); k.ellipse(128, 108, 50, 46, 0, Math.PI, 0); k.fillStyle = '#fff'; k.fill(); R(126, 112, 4, 144, '#2a1c12'); for (const x of [78, 138]) for (const y of [124, 186]) { R(x, y, 40, 52, '#5d4430'); R(x + 5, y + 5, 30, 42, '#472f1e'); } raise(116, 26, 24, 34, 1); R(0, 0, S, 9, 1); });
  layer('gMezz', () => { rustic(10, 250, 40); frame(X + 4, 70, W - 8, 130, 10); glass(X + 4, 70, W - 8, 130); raise(116, 40, 24, 32, 1); sill(X + 4, 202, W - 8); R(0, 240, S, 10, 1); R(0, 250, S, 6, 0.55); });
  const belEtage = seg => () => { for (const x of [0, 236]) { raise(x, 6, 20, 240, 0.93); R(x + 4, 24, 12, 204, 0.84); }                                   // pilaster strips between the bays
    raise(X - 20, 74, 14, 126, 0.98); raise(X + W + 6, 74, 14, 126, 0.98); frame(X, 78, W, 124, 6); glass(X, 78, W, 124); raise(X - 30, 60, W + 60, 13, 1);
    if (seg) { g.beginPath(); g.ellipse(128, 60, 80, 38, 0, Math.PI, 0); g.fillStyle = grey(0.55); g.fill(); g.beginPath(); g.ellipse(128, 57, 78, 36, 0, Math.PI, 0); g.fillStyle = grey(1); g.fill(); g.beginPath(); g.ellipse(128, 58, 60, 24, 0, Math.PI, 0); g.fillStyle = grey(0.78); g.fill(); }
    else { poly([[46, 62], [128, 16], [210, 62]], 0.55); poly([[46, 58], [128, 12], [210, 58]], 1); poly([[72, 55], [128, 25], [184, 55]], 0.78); }
    g.beginPath(); g.arc(128, 47, 7, 0, 7); g.fillStyle = grey(0.98); g.fill(); raise(X - 26, 203, W + 52, 8, 1); for (let x = X - 20; x < X + W + 20; x += 12) { R(x, 212, 7, 26, 0.99); R(x + 7, 212, 5, 26, 0.55); } raise(X - 26, 238, W + 52, 9, 0.98); R(0, 248, S, 8, 0.74); };
  layer('gTri', belEtage(false)); layer('gSeg', belEtage(true));
  layer('gReg', () => { for (const x of [0, 240]) R(x, 0, 16, S, 0.92); frame(X, 76, W, 130); glass(X, 76, W, 130); raise(X - 26, 48, W + 52, 12, 1); R(X - 16, 60, 10, 20, 0.95); R(X + W + 6, 60, 10, 20, 0.95); sill(X, 208, W); raise(X + 6, 232, W - 12, 14, 0.92); });
  layer('gUp', () => { for (const x of [0, 240]) R(x, 0, 16, S, 0.92); frame(X + 2, 72, W - 4, 128); glass(X + 2, 72, W - 4, 128); raise(118, 46, 20, 28, 1); sill(X + 2, 202, W - 4); });
  layer('gTop', () => { R(0, 0, S, 10, 1); for (let x = 8; x < S; x += 32) { raise(x, 12, 14, 26, 1); } R(0, 42, S, 5, 0.6); raise(10, 54, 44, 60, 0.94); R(16, 60, 32, 48, 0.78); raise(202, 54, 44, 60, 0.94); R(208, 60, 32, 48, 0.78); frame(X + 4, 92, W - 8, 106, 10); glass(X + 4, 92, W - 8, 106); sill(X + 4, 200, W - 8); R(0, 246, S, 8, 0.98); R(0, 253, S, 3, 0.6); });
  // Jugendstil: smooth plaster, lines, gold
  const disc = (x, y, r) => { g.beginPath(); g.arc(x + 2, y + 3, r, 0, 7); g.fillStyle = grey(0.6); g.fill(); g.beginPath(); g.arc(x, y, r, 0, 7); g.fillStyle = gold; g.fill(); g.beginPath(); g.arc(x, y, r * 0.45, 0, 7); g.fillStyle = '#c08a24'; g.fill(); };
  const swing = (pts, w, col) => { g.beginPath(); g.moveTo(...pts[0]); g.bezierCurveTo(...pts[1], ...pts[2], ...pts[3]); g.lineWidth = w; g.strokeStyle = col; g.stroke(); };
  layer('jGround', () => { for (let y = 30; y < 230; y += 50) R(0, y, S, 3, 0.7); R(30, 74, 196, 182, 0.55); R(36, 78, 184, 178, '#2f4038'); g.beginPath(); g.ellipse(128, 112, 88, 30, 0, Math.PI, 0); g.fillStyle = '#2f4038'; g.fill(); for (const t of [g, k]) { t.fillStyle = t === g ? '#3b4851' : '#fff'; t.fillRect(46, 92, 76, 132); t.fillRect(134, 92, 76, 132); } R(0, 0, S, 8, 1); R(0, 10, S, 4, gold); });
  layer('jMid', () => { frame(58, 74, 140, 130, 7); glass(58, 74, 140, 130, 0, false, '#dfe5dc'); for (const t of [g, k]) { t.fillStyle = t === g ? '#dfe5dc' : '#000'; t.fillRect(102, 74, 6, 126); t.fillRect(148, 74, 6, 126); t.fillRect(62, 108, 132, 5); }
    for (const x of [24, 232]) { disc(x, 44, 13); for (const d of [-7, 0, 7]) R(x + d - 1, 58, 3, 92 - Math.abs(d) * 3, gold); } raise(54, 206, 148, 7, 1); for (let x = 66; x < 200; x += 20) R(x, 222, 10, 10, gold); });
  layer('jWave', () => { frame(74, 84, 108, 122, 8); glass(74, 66, 108, 140, 26, true, '#e6e2d2'); g.lineCap = 'round'; for (const [w, c2] of [[9, grey(0.62)], [6, grey(1)]]) for (const s of [-1, 1]) { swing([[128 + s * 8, 34], [128 + s * 40, 20], [128 + s * 96, 40], [128 + s * 78, 100]], w, c2); swing([[128 + s * 78, 100], [128 + s * 70, 150], [128 + s * 100, 190], [128 + s * 84, 238]], w * 0.7, c2); swing([[128 + s * 86, 70], [128 + s * 120, 60], [128 + s * 118, 24], [128 + s * 100, 22]], w * 0.6, c2); }
    disc(128, 32, 12); for (const s of [-1, 1]) for (const [x, y] of [[96, 24], [84, 238]]) { g.beginPath(); g.ellipse(128 + s * x, y, 10, 5, s * 0.7, 0, 7); g.fillStyle = gold; g.fill(); } });
  layer('jTop', () => { R(0, 0, S, 12, 1); R(0, 14, S, 26, '#d9d3bd'); for (let x = 12; x < S; x += 24) { R(x, 19, 14, 14, gold); R(x + 4, 23, 6, 6, '#8a6a1c'); } R(0, 42, S, 4, 0.62); frame(66, 88, 124, 112, 7); glass(66, 72, 124, 128, 22, true, '#e6e2d2'); for (const x of [22, 234]) { g.beginPath(); g.arc(x, 92, 15, 0, 7); g.lineWidth = 8; g.strokeStyle = '#7f9450'; g.stroke(); g.lineWidth = 3; g.strokeStyle = gold; g.stroke(); for (const d of [-5, 5]) R(x + d - 1, 108, 3, 70, gold); } raise(60, 202, 136, 7, 1); });
  layer('jMaj', () => { R(0, 0, S, S, '#ece6da'); for (let i = 0; i < 17; i++) { const x = (i * 97) % 256, y = (i * 61 + 20) % 256; swing([[x, y + 34], [x + 26, y + 10], [x - 22, y - 8], [x + 8, y - 30]], 4, '#7da06a'); g.beginPath(); g.arc(x, y, 12, 0, 7); g.fillStyle = '#d98a93'; g.fill(); g.beginPath(); g.arc(x - 2, y - 2, 6, 0, 7); g.fillStyle = '#b4485c'; g.fill(); g.beginPath(); g.ellipse(x + 18, y + 12, 11, 5, 0.6, 0, 7); g.fillStyle = '#8fb06f'; g.fill(); } frame(X, 72, W, 130, 9); glass(X, 72, W, 130); sill(X, 204, W); });
  // older, plain town houses, courtyards, modern buildings
  layer('sGround', () => { R(0, 236, S, 20, 0.72); frame(X, 84, W, 122, 8); glass(X, 84, W, 122, 14); R(0, 0, S, 8, 0.99); R(0, 8, S, 3, 0.6); });
  layer('sUp', () => { frame(X + 4, 68, W - 8, 126, 9); glass(X + 4, 68, W - 8, 126); raise(X - 12, 50, W + 24, 8, 0.98); raise(X - 8, 196, W + 16, 7, 0.98); });
  layer('court', () => { glass(X + 6, 74, W - 12, 118); R(X, 194, W, 5, 0.95); });
  layer('mGrid', () => { R(0, 0, S, S, 0.9); glass(34, 60, 188, 142, 0, false, '#7d8488'); for (const t of [g, k]) { t.fillStyle = t === g ? '#7d8488' : '#000'; t.fillRect(126, 60, 5, 140); } });
  layer('mBand', () => { R(0, 0, S, S, 0.92); R(0, 64, S, 140, '#6f7a80'); for (const t of [g, k]) { t.fillStyle = t === g ? '#33414c' : '#fff'; t.fillRect(4, 72, 120, 124); t.fillRect(132, 72, 120, 124); } });
  layer('mGround', () => { R(0, 30, S, 226, '#4b5257'); for (const t of [g, k]) { t.fillStyle = t === g ? '#3a4852' : '#fff'; t.fillRect(8, 40, 114, 204); t.fillRect(134, 40, 114, 204); } });
  layer('dormer', () => { R(0, 0, S, S, 0.9); glass(44, 40, 168, 190, 0, true); R(0, 0, S, 22, 1); });
  // roofs, one layer = 3 m
  layer('tiles', () => { for (let y = 0; y < 16; y++) for (let x = 0; x < 13; x++) { const v = 0.74 + 0.22 * rnd(); R(x * S / 13 + (y % 2) * 10 - 10, y * 16, 20.5, 16, v); R(x * S / 13 + (y % 2) * 10 - 10, y * 16 + 13, 20.5, 3, v * 0.62); R(x * S / 13 + (y % 2) * 10 - 10, y * 16, 1.5, 16, v * 0.7); } });
  layer('metal', () => { for (let i = 0; i < 4; i++) { R(i * 64, 0, 64, S, 0.86 + 0.06 * (i % 2)); R(i * 64, 0, 4, S, 1); R(i * 64 + 4, 0, 4, S, 0.55); } });
  layer('gravel', () => { for (let i = 0; i < 2500; i++) R(rnd() * S, rnd() * S, 3, 3, 0.72 + rnd() * 0.24); });
  const all = new Uint8Array(S * S * 4 * list.length); list.forEach((o, i) => all.set(o, i * S * S * 4));
  const t = new THREE.DataArrayTexture(all, S, S, list.length); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 8; t.needsUpdate = true;
  return t;
})();
const WIN_TIME = { value: 0 }, WIN_FLICKER = { value: 1 };
const BLD_MAT = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.82, metalness: 0 });
BLD_MAT.onBeforeCompile = sh => {
  Object.assign(sh.uniforms, { uFac: { value: FACADES }, uWinT: WIN_TIME, uFlicker: WIN_FLICKER });
  sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 aW; varying vec2 vB; flat varying vec2 vS;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvB = aW.xy; vS = aW.zw;');
  const L = LAYER, pick = `
      float h21(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
      float bayLayer(float sty, float nf, vec2 c, float sd) {      // sty: 0-39 a fixed layer, 40 + style = a facade
        if (sty < 39.5) return sty; float f = c.y, h = h21(vec2(c.x, sd * 37.0)); sty -= 40.0; bool top = f > nf - 1.5;
        if (sty < 1.5) { if (f < 0.5) return h < 0.42 ? ${L.gShop}.0 : h > 0.93 ? ${L.gPortal}.0 : ${L.gArch}.0; if (top) return ${L.gTop}.0; if (f < 1.5) return nf > 5.5 ? ${L.gMezz}.0 : sty < 0.5 ? ${L.gTri}.0 : ${L.gSeg}.0; if (f < 2.5) return sty < 0.5 ? ${L.gTri}.0 : ${L.gSeg}.0; return f < 3.5 ? ${L.gReg}.0 : ${L.gUp}.0; }
        if (sty < 2.5) { if (f < 0.5) return h < 0.4 ? ${L.gShop}.0 : h > 0.94 ? ${L.gPortal}.0 : ${L.sGround}.0; return f < 1.5 ? ${L.gReg}.0 : ${L.sUp}.0; }
        if (sty < 4.5) { if (f < 0.5) return h > 0.93 ? ${L.gPortal}.0 : ${L.jGround}.0; if (top) return ${L.jTop}.0; return sty < 3.5 ? ${L.jMid}.0 : (f < 1.5 || h21(vec2(f, sd)) < 0.4 ? ${L.jWave}.0 : ${L.jMid}.0); }
        if (sty < 5.5) return f < 0.5 ? ${L.jGround}.0 : top ? ${L.jTop}.0 : ${L.jMaj}.0;
        if (sty < 6.5) return f < 0.5 ? ${L.mGround}.0 : ${L.mGrid}.0; if (sty < 7.5) return f < 0.5 ? ${L.mGround}.0 : ${L.mBand}.0; return ${L.court}.0; }`;
  sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nprecision highp sampler2DArray; uniform sampler2DArray uFac; uniform float uWinT, uFlicker; varying vec2 vB; flat varying vec2 vS;' + pick)
    .replace('#include <map_fragment>', `float nfl = mod(vS.x, 64.0), sty = floor(vS.x / 64.0); vec2 cel = floor(vec2(vB.x, vB.y) + 1e-4);
      vec4 fac = texture(uFac, vec3(vB.x, 1.0 - vB.y, bayLayer(sty, nfl, cel, vS.y))); diffuseColor.rgb *= fac.rgb * 1.16;`)
    .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor = mix(roughnessFactor, 0.12, fac.a);')
    .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
      if (fac.a > 0.01) { float w1 = h21(cel + vS.y * 91.7), w2 = h21(cel.yx * 1.37 + vS.y * 17.3), per = mix(8.0, 90.0, w1), slot = uFlicker > 0.5 ? floor((uWinT + w2 * per) / per) : 0.0;      // a third of the windows is lit at any moment
        float on = step(h21(cel + vec2(slot * 7.13, vS.y * 53.1)), cel.y < 0.5 ? 0.6 : 0.33); totalEmissiveRadiance += mix(vec3(1.0, 0.68, 0.32), vec3(1.0, 0.86, 0.62), w2) * fac.a * on * uDark * 0.95;
        vec3 Nw = normalize(vCityN), Vw = normalize(vCityP - cameraPosition), Rw = reflect(Vw, Nw); float fr = 0.10 + 0.7 * pow(1.0 - abs(dot(Vw, Nw)), 4.0);
        totalEmissiveRadiance += fac.a * fr * skyColour(normalize(vec3(Rw.x, abs(Rw.y) + 0.03, Rw.z))) * mix(0.8, 0.3, uDark); }`);
};
cityShader(BLD_MAT, 'wall'); BLD_MAT.customProgramCacheKey = () => 'houses';

/* the ring moved inward by d with mitred corners; the same rule as inset_ok() in tools/build_data.py, which checks that it is possible */
function insetRing(r, d) {
  const n = r.length / 2, o = new Array(r.length);
  for (let i = 0; i < n; i++) { const a = (i + n - 1) % n, e = (i + 1) % n, x = r[i * 2], y = r[i * 2 + 1], ax = x - r[a * 2], ay = y - r[a * 2 + 1], ex = r[e * 2] - x, ey = r[e * 2 + 1] - y, l1 = Math.hypot(ax, ay) || 1, l2 = Math.hypot(ex, ey) || 1;
    const n1x = -ay / l1, n1y = ax / l1, n2x = -ey / l2, n2y = ex / l2, k = d / Math.max(0.35, 1 + n1x * n2x + n1y * n2y); o[i * 2] = x + (n1x + n2x) * k; o[i * 2 + 1] = y + (n1y + n2y) * k; }
  return o;
}
function houseBuilder() {
  const pos = [], nor = [], col = [], aw = [], idx = []; let n = 0; const e1 = new THREE.Vector3(), e2 = new THREE.Vector3();
  return { get count() { return n; }, tris: () => idx.length / 3,
    /* p: 3 or 4 corners [x, u, y], counter-clockwise from outside; uv: per corner; s: style code, sd: seed */
    face(p, uv, c, s, sd) {
      e1.set(p[1][0] - p[0][0], p[1][2] - p[0][2], p[0][1] - p[1][1]); const q = p[p.length - 1]; e2.set(q[0] - p[0][0], q[2] - p[0][2], p[0][1] - q[1]); e1.cross(e2).normalize();
      for (let i = 0; i < p.length; i++) { pos.push(p[i][0], p[i][2], -p[i][1]); nor.push(e1.x * 127, e1.y * 127, e1.z * 127); col.push(c.r * 255, c.g * 255, c.b * 255, 255); aw.push(uv[i][0], uv[i][1], s, sd); }
      idx.push(n, n + 1, n + 2); if (p.length > 3) idx.push(n, n + 2, n + 3); n += p.length;
    },
    flat(rings, y, c, s, sd, k = 33.3) {                                       // horizontal polygon with holes (rings: flat lists), texture in metres / 3
      const v = rings.map(r => { const o = []; for (let i = 0; i < r.length; i += 2) o.push(new THREE.Vector2(r[i], r[i + 1])); return o; }); let t; try { t = THREE.ShapeUtils.triangulateShape(v[0], v.slice(1)); } catch { return; }
      const b = n; for (const q of v.flat()) { pos.push(q.x, y, -q.y); nor.push(0, 127, 0); col.push(c.r * 255, c.g * 255, c.b * 255, 255); aw.push(q.x * k, q.y * k, s, sd); n++; } for (const f of t) idx.push(b + f[0], b + f[1], b + f[2]);
    },
    mesh(cell, maxDist) {
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(pos), 3)); g.setAttribute('normal', new THREE.BufferAttribute(new Int8Array(nor), 3, true));
      g.setAttribute('color', new THREE.BufferAttribute(Uint8Array.from(col, v => Math.max(0, Math.min(255, v))), 4, true)); g.setAttribute('aW', new THREE.BufferAttribute(new Float32Array(aw), 4)); g.setIndex(new THREE.BufferAttribute(new Uint32Array(idx), 1)); g.computeBoundingSphere();
      const m = new THREE.Mesh(g, BLD_MAT); m.castShadow = m.receiveShadow = true; content.add(m); tileMesh(m, cell, maxDist); return m; } };
}
const HOUSE_STATS = {}, FRESCO_WALLS = [];          // street walls near the Naschmarkt, for src/frescoes.js
{
  const PLAIN = new URLSearchParams(location.search).has('plainhouses');       // ?plainhouses: bare walls and flat roofs, only to measure what the facades cost
  const C = h => new THREE.Color(h), WALLS = [0xe3cf9c, 0xe9dfc6, 0xd9d6cc, 0xe8c878, 0xd8c3a0, 0xe5d9bd, 0xcfcabb, 0xdfb98a, 0xe9e3d3, 0xd5cfa8, 0xd9b9a0, 0xc9d0c0].map(C), JUG = [0xf1ede2, 0xe9efe4, 0xf2e8d2, 0xe4e9ea, 0xefe2d6].map(C), MOD = [0xc9cbc8, 0xb9bdbe, 0xd8d5cd, 0xa9a59b].map(C);
  const TILE = [0xa4573c, 0x96503a, 0xb0654a, 0x8a4a38].map(C), METAL = [0x7f8a86, 0x8aa394, 0x6d7276, 0x5d6468].map(C), WHITE = C(0xf3efe4), BRICK = C(0xb08a70), tmp = new THREE.Color(), tmp2 = new THREE.Color();
  const H = houseBuilder(), D = houseBuilder(), code = (s, nf = 1) => s * 64 + nf, BAY = 3.2, FL = 4.0;
  const L = LAYER, one = (a, b) => [[0, 0], [a, 0], [a, b], [0, b]];
  function house(b, real) {
    const [rs, hd, md, rt, ins, rhd, st, wl] = b, rings = rs.map(r => r.map(v => v * DM)), o = rings[0], h = hd / 10, m = md / 10; let y0 = 1e9;
    for (let i = 0; i < o.length; i += 2) y0 = Math.min(y0, terrainY(o[i], o[i + 1])); const base = y0, top = base + h / 100, low = base + m / 100; if (m) y0 = low; else y0 -= 0.002;
    if (real) COLL.add(rings, top + (rhd / 1000), m ? low : undefined);
    const j = Math.abs(Math.sin(o[0] * 127.1 + o[1] * 311.7) * 43758.5453) % 1, j2 = (j * 97.3) % 1, j3 = (j * 1013.7) % 1, wh = h - m;
    let sty, wall, orn = false;                                                // facade style 0-7, see bayLayer()
    if (st === 0 || wh < 3.2) { sty = -1; wall = tmp.copy(MOD[Math.floor(j * 4)]).multiplyScalar(0.95).clone(); }
    else if (st === 2) { sty = j < 0.6 ? 6 : 7; wall = MOD[Math.floor(j2 * MOD.length)].clone(); }
    else if (st === 4) { sty = 5; wall = C(0xffffff); orn = true; }
    else if (st === 5) { sty = 1; wall = C(0xe4dac2); orn = true; }
    else if (st === 3) { sty = j < 0.55 ? 3 : 4; wall = JUG[Math.floor(j2 * JUG.length)].clone(); orn = true; }
    else { sty = wh < 13 || j < 0.2 ? 2 : j < 0.62 ? 0 : 1; wall = WALLS[Math.floor(j2 * WALLS.length)].clone(); orn = wh > 7; }
    wall.offsetHSL(0, 0, (j3 - 0.5) * (st === 5 ? 0.015 : 0.06)); if (PLAIN) orn = false;
    const nf = Math.max(1, Math.round(wh / FL)), light = tmp2.copy(wall).lerp(WHITE, 0.35).clone(), fire = tmp.copy(wall).lerp(BRICK, 0.35).multiplyScalar(0.92).clone();
    rings.forEach((r, k) => { const n = r.length / 2, w = wl ? wl[k] : '';
      for (let i = 0; i < n; i++) { const c = w[i] || '0'; if (c === '9') continue; const e = (i + 1) % n, ax = r[i * 2], au = r[i * 2 + 1], bx = r[e * 2], bu = r[e * 2 + 1], len = Math.hypot(bx - ax, bu - au) * 100; if (len < 0.05) continue;
        const nb = Math.max(1, Math.round(len / BAY)), blank = sty < 0 || c === '1' || c === '2' || len < 1.5 || PLAIN, s = blank ? code(L.blank) : code(40 + (c === '3' && sty < 6 ? 8 : sty), nf);
        H.face([[ax, au, y0], [bx, bu, y0], [bx, bu, top], [ax, au, top]], blank ? one(len / 3, wh / 3) : one(nb, nf), c === '2' || c === '1' ? fire : wall, s, j);
        if (real && !b.added && k === 0 && c === '0' && !blank && sty !== 5 && len > 3 && ax > -6 && ax < 0 && au > 2 && au < 7) FRESCO_WALLS.push({ ax, au, bx, bu, y0, top, nb, nf, house: o });
        if (!orn || c !== '0' || len < 1.2) continue;
        // main cornice: underside, face, top
        const tx = (bx - ax) / len * 100, tu = (bu - au) / len * 100, nx = tu, nu = -tx, big = wh > 13 ? 1 : 0.6, p = 0.0075 * big, ch = 0.011 * big, g = q => { const v = (q + n) % n; return (w[v] || '0') === '0'; };
        const pr = (i + n - 1) % n, ne = (e + 1) % n, off = (x, u, px, pu, qx, qu, both) => { if (!both) return [x + nx * p, u + nu * p]; const ox = insetRing([px, pu, x, u, qx, qu], -p); return [ox[2], ox[3]]; };
        const A = off(ax, au, r[pr * 2], r[pr * 2 + 1], bx, bu, g(i - 1)), B = off(bx, bu, ax, au, r[ne * 2], r[ne * 2 + 1], g(e)); const f = one(len / 3, 0.3), z = code(L.blank);
        D.face([[ax, au, top - ch], [bx, bu, top - ch], [B[0], B[1], top - ch * 0.42], [A[0], A[1], top - ch * 0.42]], f, light, z, j); D.face([[A[0], A[1], top - ch * 0.42], [B[0], B[1], top - ch * 0.42], [B[0], B[1], top + 0.0008], [A[0], A[1], top + 0.0008]], f, light, z, j);
        D.face([[A[0], A[1], top + 0.0008], [B[0], B[1], top + 0.0008], [bx, bu, top + 0.0008], [ax, au, top + 0.0008]], f, light, z, j);
      } });
    // roofs
    const metal = st === 2 || j3 < (st === 3 ? 0.5 : 0.24), cop = st === 5 || rt === 3 || (rt >= 2 && rhd > 90), rc = cop ? C(0x7fae98) : (metal ? METAL : TILE)[Math.floor(j2 * 4)], rl = code(metal || cop ? L.metal : L.tiles), rh = rhd / 1000;
    if (rt === 1 && !PLAIN) { const d = ins / 1000, inner = rings.map(r => insetRing(r, d)), sl = Math.hypot(d, rh) * 33.3; let since = 5;
      rings.forEach((r, k) => { const q = inner[k], n = r.length / 2, w = wl ? wl[k] : '';
        for (let i = 0; i < n; i++) { const e = (i + 1) % n, ax = r[i * 2], au = r[i * 2 + 1], bx = r[e * 2], bu = r[e * 2 + 1], len = Math.hypot(bx - ax, bu - au); if (len < 1e-4) continue; const tx = (bx - ax) / len, tu = (bu - au) / len, al = (x, u) => ((x - ax) * tx + (u - au) * tu) * 33.3;
          H.face([[ax, au, top], [bx, bu, top], [q[e * 2], q[e * 2 + 1], top + rh], [q[i * 2], q[i * 2 + 1], top + rh]], [[0, 0], [len * 33.3, 0], [al(q[e * 2], q[e * 2 + 1]), sl], [al(q[i * 2], q[i * 2 + 1]), sl]], rc, rl, j);
          if (!real) continue;
          const ix = -tu, iu = tx;                                             // inward
          if (d > 0.024 && rh > 0.026 && (w[i] || '0') !== '1' && w[i] !== '2') for (let s = 0.04 + 0.02 * j; s < len - 0.035; s += (0.055 + 0.04 * j2)) {      // dormers
            const hw = 0.0065, t0 = 0.22, dy = Math.min(0.017, rh * 0.6), d1 = d * Math.min(0.95, t0 + dy / rh), P = (a, q2, y) => [ax + tx * (s + a) + ix * q2, au + tu * (s + a) + iu * q2, y], ya = top + rh * t0, yb = ya + dy, z = code(L.dormer), bl = code(L.metal);
            D.face([P(-hw, d * t0, ya), P(hw, d * t0, ya), P(hw, d * t0, yb), P(-hw, d * t0, yb)], one(1, 1), light, z, j); D.face([P(-hw * 1.2, d * t0 - 0.002, yb), P(hw * 1.2, d * t0 - 0.002, yb), P(hw * 1.2, d1, yb + 0.0006), P(-hw * 1.2, d1, yb + 0.0006)], one(0.4, 0.6), METAL[0], bl, j);
            D.face([P(hw, d * t0, ya), P(hw, d1, yb), P(hw, d * t0, yb)], [[0, 0], [1, 1], [0, 1]], light, code(L.blank), j); D.face([P(-hw, d * t0, ya), P(-hw, d * t0, yb), P(-hw, d1, yb)], [[0, 0], [0, 1], [1, 1]], light, code(L.blank), j); }
          since += len * 100; if (since > 14 && len > 0.05) { since = 0;         // chimneys along the edge of the flat part
            const cx = (q[i * 2] + q[e * 2]) / 2, cu = (q[i * 2 + 1] + q[e * 2 + 1]) / 2, a = 0.007 + 0.006 * j2, c = 0.0035, y1 = top + rh - 0.004, y2 = top + rh + 0.013 + 0.008 * j3, P = (s, t, y) => [cx + tx * s * a + ix * t * c, cu + tu * s * a + iu * t * c, y], bl = code(L.blank);
            for (const [s1, t1, s2, t2] of [[-1, -1, 1, -1], [1, -1, 1, 1], [1, 1, -1, 1], [-1, 1, -1, -1]]) D.face([P(s1, t1, y1), P(s2, t2, y1), P(s2, t2, y2), P(s1, t1, y2)], one(0.4, 0.7), BRICK, bl, j); D.face([P(-1, -1, y2), P(1, -1, y2), P(1, 1, y2), P(-1, 1, y2)], one(0.4, 0.2), METAL[3], bl, j); }
        } });
      H.flat(inner, top + rh, metal ? rc : tmp.copy(METAL[2]).lerp(rc, 0.25).clone(), code(L.metal), j);
    } else if (rt >= 2 && rh > 0 && !PLAIN) { const n = o.length / 2; let cx = 0, cu = 0; for (let i = 0; i < n; i++) { cx += o[i * 2] / n; cu += o[i * 2 + 1] / n; }
      const lift = (f0, f1, y1, y2) => { for (let i = 0; i < n; i++) { const e = (i + 1) % n, p = (k, f, y) => [cx + (o[k * 2] - cx) * f, cu + (o[k * 2 + 1] - cu) * f, y], len = Math.hypot(o[e * 2] - o[i * 2], o[e * 2 + 1] - o[i * 2 + 1]) * 33; H.face(f1 > 0 ? [p(i, f0, y1), p(e, f0, y1), p(e, f1, y2), p(i, f1, y2)] : [p(i, f0, y1), p(e, f0, y1), [cx, cu, y2]], one(len, 1), rc, rl, j); } };
      if (rt === 3) for (let k = 0; k < 6; k++) lift(Math.cos(k / 6 * Math.PI / 2), k === 5 ? 0 : Math.cos((k + 1) / 6 * Math.PI / 2), top + rh * Math.sin(k / 6 * Math.PI / 2), top + rh * Math.sin((k + 1) / 6 * Math.PI / 2));
      else if (n === 4 && rt >= 4 && rt < 6) { const l1 = Math.hypot(o[2] - o[0], o[3] - o[1]), l2 = Math.hypot(o[4] - o[2], o[5] - o[3]), s = l1 >= l2 ? 0 : 1, V = i => { i = (i + s) % 4; return [o[i * 2], o[i * 2 + 1], top]; }, hip = rt === 5 ? Math.min(0.45, Math.min(l1, l2) / 2 / Math.max(l1, l2)) : 0;
        const M = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, top + rh], R1 = M(V(3), V(0)), R2 = M(V(1), V(2)), mix = (a, b, f) => a.map((v, i) => v + (b[i] - v) * f), r1 = mix(R1, R2, hip), r2 = mix(R2, R1, hip), lu = Math.max(l1, l2) * 33, sv = Math.min(l1, l2) * 20;
        H.face([V(0), V(1), r2, r1], one(lu, sv), rc, rl, j); H.face([V(2), V(3), r1, r2], one(lu, sv), rc, rl, j); H.face([V(1), V(2), r2], one(sv, sv), hip ? rc : wall, hip ? rl : code(L.blank), j); H.face([V(3), V(0), r1], one(sv, sv), hip ? rc : wall, hip ? rl : code(L.blank), j); }
      else lift(1, 0, top, top + rh);
    } else H.flat(rings, top, st === 0 ? wall : tmp.copy(METAL[2]).lerp(WHITE, 0.25).clone(), code(L.gravel), j);
  }
  const SKIP_B = new Set([4884, 4886, 4890, 4891, 4892, 4903, 5020, 5021, 5022, 5023, 5066, 5069, 2391, 4861, 5067, 5068, 5220, 917, 4894, 4895, 4921, 4922, 4924, 4925, 4926, 4927, 4928, 4929, 4930, 4931, 1061, 5113, 9, 4917, 4918, 4919, 5026, 4654, 5057, 5058, 5136, 5137, 5138, 5140, 5141, 5142, 5143, 5144, 5145, 5146, 5147, 5131, 5132, 5133, 5134, 5135, 3212, 4877, 4878, 4879, 4880, 4881, 5032, 5033, 5034, 5035, 146, 5036]);       // replaced by custom Hofburg wings in sights_hofburg.js; 2391: platform roof of the Jonas-Reindl (reindl.js); 4861: Palmenhaus (sights_burggarten.js); 5067, 5068, 5220: Corps de Logis (sights_hofburg.js); 917, 4924-4930: Michaelerkirche, 4894, 4895, 4921, 4922, 4931: Minoritenkirche (sights_kirchen.js); 1061, 5113: Haas-Haus, 9, 4917-4919, 5026: Peterskirche, 4654, 5057, 5058: Ruprechtskirche, 5136-5147: Dominikanerkirche, 5131-5135: Jesuitenkirche, 146, 5036, 3212, 4877-4881, 5032-5035: Russian cathedral (sights_innen.js)
  { const b = DATA.b[787] = DATA.b[787].slice(), w = b[7][0]; b[1] = 200; b[7] = [w.slice(0, 2) + '9' + w.slice(3)]; }      // Stadttempel: the street wing (front and roof) is modelled in BUILD.synag
  { const b = DATA.b[4389] = DATA.b[4389].slice(), w = b[7][0]; b[7] = ['0' + w.slice(1), ...b[7].slice(1)]; }      // east of the Stadttempel: this house juts out beyond it, so its west wall is not a party wall
  for (const h of WZ.h) { h.added = true; DATA.b.push(h); }                                              // Wienzeile south of the city data (wienzeile_data.js)
  for (const h of KN.h) { h.added = true; DATA.b.push(h); }                                              // Kleine Neugasse (neugasse_data.js)
  for (const i of [227, 4168, 3666]) SKIP_B.add(i);                                      // Majolikahaus, Medaillonhaus: BUILD.wagnerh; Bundeskanzleramt: BUILD.kanzl
  DATA.b.forEach((b, i) => { let x = 0, u = 0; const r = b[0][0]; for (let k = 0; k < r.length; k += 2) { x += r[k] * 2 / r.length / 10; u += r[k + 1] * 2 / r.length / 10; } if (Math.hypot(x + 601, u - 255) < 13 || inTrench(x, u)) SKIP_B.add(i); });
  for (let i = 0; i < DATA.b.length; i++) if (!SKIP_B.has(i)) house(DATA.b[i], true);
  HOUSE_STATS.real = DATA.b.length;
  // beyond the edge of the data: schematic blocks (invented, only as a background)
  { let seed = 31; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647, rects = [[-10100, 1100, 16400, 28200], [5200, -6000, 13000, 2000], [-11100, -4300, -7750, -950], [-12500, -4600, -3500, 3500], KN.box, [8000, 14000, 33000, 35000], [16400, 8000, 70000, 35000]], wet = DATA.water.map(w => w.o), inside = (r, x, u) => { let c = false; for (let i = 0, j = r.length - 2; i < r.length; j = i, i += 2) if ((r[i + 1] > u) !== (r[j + 1] > u) && x < (r[j] - r[i]) * (u - r[i + 1]) / (r[j + 1] - r[i + 1]) + r[i]) c = !c; return c; };
    let n = 0; for (let x = -32000; x < 36000; x += 1150) for (let u = -22000; u < 48000; u += 1020) { const w = 700 + rnd() * 250, d = 600 + rnd() * 250, cx = x + rnd() * 100, cu = u + rnd() * 100, hh = 170 + rnd() * 60, r = rnd();
      if (Math.hypot(cx - 2000, cu - 13000) > 31000 || r < 0.08 || rects.some(q => cx + w > q[0] - 350 && cx < q[2] + 350 && cu + d > q[1] - 350 && cu < q[3] + 350)) continue; const pts = [[cx, cu], [cx + w, cu], [cx + w, cu + d], [cx, cu + d], [cx + w / 2, cu + d / 2]]; if (wet.some(q => pts.some(p => inside(q, p[0], p[1])))) continue;
      const t = 140; house([[[cx, cu, cx + w, cu, cx + w, cu + d, cx, cu + d], [cx + t, cu + t, cx + t, cu + d - t, cx + w - t, cu + d - t, cx + w - t, cu + t]], hh, 0, 1, 55, 50, 1, ['0000', '3333']], false); n++; }
    HOUSE_STATS.background = n; }
  H.mesh(5); if (D.count) D.mesh(3, 7); HOUSE_STATS.tris = H.tris(); HOUSE_STATS.detail = D.tris();
}
window.__houses = HOUSE_STATS;
