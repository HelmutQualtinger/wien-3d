/* ---------------- The sights ----------------
 * Every sight is a procedural model on its OpenStreetMap outline (DATA.sites, made by tools/build_data.py): metres, x to the right and z towards the viewer when one stands in front of it, y up.
 * dist, h: distance and aiming height of the camera (units of 100 m) when flying there; turn: angle off the front; el: elevation of the camera; solid: height of the collision body (0 = none, there is a way through). */
const LANDMARKS = [
  { key: 'oper', name: 'Staatsoper', dist: 1.5, h: 0.14, turn: 0.5, solid: 24 },
  { key: 'secession', name: 'Secession', dist: 0.55, h: 0.08, turn: 0.4, el: 0.2, solid: 10 },
  { key: 'nasch', name: 'Naschmarkt', dist: 0.75, h: 0.02, turn: 0.3, el: 0.45, solid: 0, at: [-10, 190] },
  { key: 'karls', name: 'Karlskirche', dist: 1.55, h: 0.28, turn: 0.35, el: 0.15, solid: 30 },
  { key: 'russen', name: 'Russendenkmal (Hochstrahlbrunnen)', dist: 1.0, h: 0.1, turn: 0.35, el: 0.2, solid: 0 },
  { key: 'belvo', name: 'Oberes Belvedere', dist: 1.7, h: 0.1, turn: 0.35, el: 0.2, solid: 18 },
  { key: 'belvu', name: 'Unteres Belvedere', dist: 1.5, h: 0.05, turn: 0.4, el: 0.3, solid: 0 },
  { key: 'orang', name: 'Orangerie (Belvedere)', dist: 0.8, h: 0.04, turn: 0.4, el: 0.3, solid: 9 },
  { key: 'khm', name: 'Kunsthistorisches Museum', dist: 1.7, h: 0.22, turn: 0.45, el: 0.2, solid: 28 },
  { key: 'nhm', name: 'Naturhistorisches Museum', dist: 1.7, h: 0.22, turn: -0.45, el: 0.2, solid: 28 },
  { key: 'mq', name: 'Messepalast (MuseumsQuartier)', dist: 2.6, h: 0.05, turn: 0.4, el: 0.4, solid: 18 },
  { key: 'parl', name: 'Parlament', dist: 1.9, h: 0.12, turn: 0.45, el: 0.2, solid: 20 },
  { key: 'rath', name: 'Rathaus', dist: 2.2, h: 0.4, turn: 0.4, el: 0.12, solid: 36 },
  { key: 'burg', name: 'Burgtheater', dist: 1.6, h: 0.14, turn: 0.45, el: 0.25, solid: 24 },
  { key: 'uni', name: 'Universität', dist: 2.0, h: 0.15, turn: 0.45, el: 0.25, solid: 26 },
  { key: 'votiv', name: 'Votivkirche', dist: 1.9, h: 0.42, turn: 0.35, el: 0.08, solid: 30 },
  { key: 'boerse', name: 'Börse', dist: 1.4, h: 0.14, turn: 0.45, el: 0.25, solid: 22 },
  { key: 'ring', name: 'Ringturm', dist: 1.6, h: 0.4, turn: 0.5, el: 0.05, solid: 70 },
  { key: 'gest', name: 'Maria am Gestade', dist: 0.95, h: 0.28, turn: 0.5, el: 0.3, solid: 26 },
  { key: 'urania', name: 'Urania', dist: 1.1, h: 0.12, turn: -0.5, el: 0.2, solid: 20 },
  { key: 'steph', name: 'Stephansdom', dist: 2.0, h: 0.45, turn: 0.5, el: 0.3, solid: 34 },
  { key: 'pest', name: 'Pestsäule', dist: 0.4, h: 0.09, turn: 0, el: 0.12, solid: 0 },
  { key: 'mich', name: 'Michaelertor (Michaelerplatz)', dist: 0.72, h: 0.2, turn: 0.1, el: 0.1, solid: 0, at: [-32, 20] },
  { key: 'neueb', name: 'Neue Burg (Heldenplatz)', dist: 1.9, h: 0.1, turn: 0.35, el: 0.25, solid: 30 },
  { key: 'karlr', name: 'Erzherzog-Karl-Denkmal', dist: 0.42, h: 0.07, turn: 0.7, el: 0.1, solid: 5 },
  { key: 'eugen', name: 'Prinz-Eugen-Denkmal', dist: 0.42, h: 0.07, turn: 0.7, el: 0.1, solid: 5 },
  { key: 'tor', name: 'Äußeres Burgtor', dist: 0.5, h: 0.07, turn: 0.12, el: 0.1, solid: 0 },
  { key: 'schweiz', name: 'Hofburg: Schweizertrakt', dist: 1.0, h: 0.12, turn: 0.2, el: 0.5, solid: 0 },
  { key: 'amal', name: 'Hofburg: Amalienburg', dist: 1.0, h: 0.14, turn: 0.3, el: 0.4, solid: 26 },
  { key: 'leop', name: 'Hofburg: Leopoldinischer Trakt', dist: 1.5, h: 0.14, turn: 0.35, el: 0.22, solid: 25 },
  { key: 'fest', name: 'Hofburg: Festsaaltrakt', dist: 1.5, h: 0.14, turn: -0.3, el: 0.25, solid: 26 },
  { key: 'theseus', name: 'Theseustempel (Volksgarten)', dist: 0.55, h: 0.05, turn: 0.55, el: 0.14, solid: 0 },
  { key: 'volkst', name: 'Volkstheater', dist: 1.2, h: 0.13, turn: 0.4, el: 0.25, solid: 22 },
  { key: 'rossau', name: 'Rossauer Kaserne', dist: 3.0, h: 0.1, turn: 0.3, el: 0.4, solid: 22 },
  { key: 'reindl', name: 'Jonas-Reindl (Schottentor)', dist: 1.0, h: 0.02, turn: 0.25, el: 0.62, solid: 0 },
  { key: 'synag', name: 'Synagoge (Stadttempel)', dist: 0.22, h: 0.055, turn: 1.32, el: 0, solid: 0, at: [7, -2] }];
/* metres in the frame of a sight -> x, u in units */
const SITE_AT = (key, lx, lz) => { const s = DATA.sites[key], b = s.b * Math.PI / 180, c = Math.cos(b), n = Math.sin(b); return [(s.x - lx * c + lz * n) / 100, (s.u + lx * n + lz * c) / 100]; };
const SITE_LOC = (key, x, u) => { const s = DATA.sites[key], b = s.b * Math.PI / 180, c = Math.cos(b), n = Math.sin(b), dx = x * 100 - s.x, du = u * 100 - s.u; return [-dx * c + du * n, dx * n + du * c]; };
