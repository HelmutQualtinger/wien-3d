#!/usr/bin/env python3
"""OpenStreetMap (Overpass JSON, tools/overpass.ql) + terrain tiles + route -> wien_data.json.

Usage: python -I tools/build_data.py data_raw/osm_all.json data_raw/terrain_tiles route_raw.json wien_data.json      (needs numpy, Pillow, shapely)
Local frame: x east, u north, integer decimetres; the sights are written in metres in their own frame (x right, z to the front, seen from the front).
The downloads are untrusted: only numbers and short strings are read.
"""
import base64, json, math, os, re, ssl, sys, urllib.request
import numpy as np
from PIL import Image
from shapely import affinity
from shapely.geometry import LineString, MultiPolygon, Point, Polygon, box
from shapely.ops import unary_union
from shapely.prepared import prep
from shapely.strtree import STRtree
from shapely.validation import make_valid

LAT0, LON0, LAT_S, LAT_N = 48.208, 16.367, 48.1945, 48.2220
OU = (LAT_S - LAT0) * 111132.0
LEN = (LAT_N - LAT_S) * 111132.0
X0, X1, U0, U1, STEP = -1500, 3200, -800, 3400, 10              # terrain grid in metres

# the sights: OSM outlines, compass direction the front faces (snapped to the walls)
SITES = {
    'oper': ([8097595], 197), 'karls': ([8097149], 333), 'khm': ([20165], 314), 'nhm': ([11187], 134), 'parl': ([54286], 100),
    'mq': ([1937535], 44), 'mich': ([3898176, 3898178], 48), 'schweiz': ([293340846], 48), 'amal': ([3898173], 138), 'neueb': ([3898177], 318),
    'tor': ([26587369], 228), 'rath': ([11101, 1075908162], 100), 'uni': ([1441683], 100), 'votiv': ([9858714], 120), 'ring': ([160760218], 330), 'boerse': ([29871], 325),
    'burg': ([8083399], 280), 'steph': ([212496461], 306), 'gest': ([79614060], 255), 'urania': ([9703218], 270), 'pest': ([107803504], 135),
    'karlr': ([309323012], 140), 'eugen': ([309374238], 317),            # the two equestrian statues on Heldenplatz
    'secession': ([25371168], 137), 'nasch': ([29320733], 45), 'russen': ([187078721], 337), 'belvo': ([5887599], 171), 'belvu': ([31313338], 171), 'orang': ([31313348], 171),
    'theseus': ([9245795], 170), 'volkst': ([25344363], 90), 'rossau': ([11154], 145)}
DROP = {3898175, 334628051, 191137332, 202630890, 217278849, 217278852, 326275681, 349521562, 368901707, 1022701012, *range(1108356879, 1108356883), 1108356895, 1108356896, 1108356899, 1108356900, 1108356905, 1108356906}                                                         # outline of the whole Hofburg; its wings are mapped one by one
CANAL = 65901                                                   # relation of the Donaukanal; the other rivers are parts of the Wien
BADESCHIFF = 361672179                                          # mapped as a building; drawn as a ship (src/ships.js)
JUGENDSTIL = re.compile(r'art_nouveau|jugendstil|secession', re.I)
WIDTH = {'primary': 11, 'secondary': 10, 'tertiary': 8.5, 'unclassified': 7, 'residential': 7, 'living_street': 6, 'primary_link': 6, 'secondary_link': 6, 'tertiary_link': 6,
         'service': 4.5, 'pedestrian': 7, 'busway': 6, 'footway': 2.4, 'path': 2, 'cycleway': 2.4}
STREET = ('primary', 'secondary', 'tertiary', 'unclassified', 'residential', 'living_street', 'primary_link', 'secondary_link', 'tertiary_link', 'busway')


PRATER = box(1940, 2080, 2800, 2800)                            # the Wurstelprater
# the wood right of the Hauptallee (seen from the Praterstern)
FOREST = Polygon([(1950, 2425), (2162, 2262), (2440, 2045), (3110, 1515), (2900, 1270), (2560, 1520), (2250, 1760), (1900, 2200), (1890, 2400)])


def wurstelprater(rides, solids, streets, paths, lane, area):
    """More rides in the gaps between the mapped ones, loose trees among them and the wood across the Hauptallee. solids: houses in metres"""
    out = []
    for kind, p in rides:
        c = p.centroid; r = min(max(math.sqrt(p.area / math.pi) * 1.15, 6), lane.distance(c) - 3)
        q = list(p.minimum_rotated_rectangle.exterior.coords); a, b = max(zip(q, q[1:]), key=lambda s: math.dist(*s))
        if r > 3.5 and kind != 'swing_carousel':
            out.append([kind, round(c.x, 1), round(c.y, 1), round(r, 1), round(math.atan2(b[1] - a[1], b[0] - a[0]), 2)])
    taken = [Point(x, u).buffer(r) for _, x, u, r, _ in out] + [Point(2143.5, 2461).buffer(34).intersection(box(2128, 2420, 2160, 2500)), Point(2552, 2224).buffer(13), Point(1750, 2609).buffer(8)]
    S = unary_union(solids + taken)
    allee = LineString([(1933, 2465), (2162, 2286), (2440, 2069), (3120, 1535)])
    north = lambda x, u: u > allee.interpolate(allee.project(Point(x, u))).y                      # the fair lies left of the avenue
    ground = Polygon([(1960, 2480), (2150, 2585), (2420, 2560), (2700, 2400), (2700, 2120), (2440, 2085), (2162, 2300)])
    kinds = ['coaster', 'ferris', 'tent', 'ship', 'octopus', 'swings', 'carousel', 'tent', 'drop', 'coaster', 'slide', 'octopus', 'carousel', 'booths']
    R = np.random.RandomState(7); C = []
    x0, u0, x1, u1 = ground.bounds
    for x in np.arange(x0, x1, 7):
        for u in np.arange(u0, u1, 7):
            q = Point(x, u)
            if ground.contains(q) and north(x, u):
                r = min(S.distance(q), lane.distance(q) - 3.5, allee.distance(q) - 12, 17)
                if r >= 5: C.append((r, float(x), float(u)))
    C.sort(reverse=True); more = []
    for r, x, u in C:
        if len(more) < 70 and all(math.hypot(x - a, u - b) > r + s + 1.5 for _, a, b, s, _ in more):
            k = kinds[len(more) % len(kinds)] if r >= 9 else ['carousel', 'booths', 'booths', 'octopus'][len(more) % 4]
            more.append([k, round(x, 1), round(u, 1), round(min(r, 14), 1), round(float(R.uniform(0, 6.28)), 2)])
    out += more
    # ways keep free of trees
    W = unary_union([LineString([(s[i] / 10, s[i + 1] / 10) for i in range(0, len(s), 2)]).buffer(6) for s in streets if FOREST.distance(Point(s[0] / 10, s[1] / 10)) < 400]
                    + [LineString([(p[i] / 10, p[i + 1] / 10) for i in range(2, len(p), 2)]).buffer(2.5) for p in paths if len(p) > 5 and FOREST.distance(Point(p[2] / 10, p[3] / 10)) < 400])
    free, houses, rid = prep(W), STRtree(solids), prep(unary_union([Point(x, u).buffer(r + 1) for _, x, u, r, _ in out]))
    trees = []

    def plant(region, step, share):
        inside = prep(region); x0, u0, x1, u1 = region.bounds
        for x in np.arange(x0, x1, step):
            for u in np.arange(u0, u1, step):
                q = Point(x + R.uniform(-0.4, 0.4) * step, u + R.uniform(-0.4, 0.4) * step); h = R.uniform(12, 21)
                if R.uniform() > share or not inside.contains(q) or not area.contains(q) or free.intersects(q) or rid.intersects(q) or lane.distance(q) < 5:
                    continue
                if any(solids[k].distance(q) < 5 for k in houses.query(q.buffer(5))):
                    continue
                trees.extend([round(q.x * 10), round(q.y * 10), round(h * 10)])
    plant(FOREST, 10.5, 0.95)
    plant(ground, 13, 0.45)
    return out, trees


# the railway north of the Praterstern to the edge of the model: x, u of its middle and its width (metres, from the OpenStreetMap tracks)
RAIL = [(1854, 2804, 58), (1840, 2900, 60), (1830, 3000, 54), (1821, 3100, 46), (1811, 3200, 38), (1797, 3300, 28), (1778, 3392, 26)]
# and south from the station: the viaduct over the Donaukanal towards Wien Mitte (OpenStreetMap, the Verbindungsbahn being rebuilt)
RAIL_S = [(1877, 2584, 58), (1872, 2520, 34), (1871, 2460, 14), (1877, 2326, 12), (1901, 2200, 12), (1903, 2110, 12), (1893, 2055, 12), (1875, 1987, 12), (1866, 1959, 12), (1833, 1905, 12),
          (1768, 1833, 12), (1686, 1747, 12), (1588, 1641, 12), (1510, 1560, 12), (1455, 1497, 12)]


def num(v):
    m = re.match(r'\s*(-?\d+(\.\d+)?)', str(v)) if v is not None else None
    return float(m.group(1)) if m else None


def proj(lon, lat):
    return (lon - LON0) * 111320.0 * math.cos(math.radians(lat)), (lat - LAT0) * 111132.0 - OU


def geom(g):
    return [proj(p['lon'], p['lat']) for p in g or [] if isinstance(p, dict) and isinstance(p.get('lat'), (int, float)) and isinstance(p.get('lon'), (int, float)) and 48 < p['lat'] < 48.4 and 16 < p['lon'] < 16.8]


def rings(e):
    if e.get('type') == 'way':
        g = geom(e.get('geometry'))
        return ([g[:-1]] if len(g) > 3 and math.dist(g[0], g[-1]) < 0.1 else []), []
    res = {'outer': [], 'inner': []}
    for role in res:
        parts = [geom(m.get('geometry')) for m in e.get('members', []) if m.get('role') == role]
        parts = [p for p in parts if len(p) > 1]
        while parts:
            cur, grown = parts.pop(), True
            while grown and math.dist(cur[0], cur[-1]) > 0.1:
                grown = False
                for i, p in enumerate(parts):
                    for q in (p, p[::-1]):
                        if math.dist(cur[-1], q[0]) < 0.1:
                            cur = cur + q[1:]; parts.pop(i); grown = True
                            break
                    if grown:
                        break
            if len(cur) > 3 and math.dist(cur[0], cur[-1]) < 0.1:
                res[role].append(cur[:-1])
    return res['outer'], res['inner']


def polys(e):
    """valid shapely polygons (with holes) of a way or multipolygon"""
    out, inn = rings(e)
    r = []
    for o in out:
        p = Polygon(o)
        holes = [h for h in inn if len(h) > 2 and p.is_valid and p.contains(Polygon(h).representative_point())]
        p = Polygon(o, holes)
        if not p.is_valid:
            p = make_valid(p)
        r += [q for q in getattr(p, 'geoms', [p]) if isinstance(q, Polygon) and q.area > 0.3]
    return r


def ccw(c, want=True):
    c = [tuple(p[:2]) for p in c]
    if c[0] == c[-1]:
        c = c[:-1]
    a = sum(c[i - 1][0] * c[i][1] - c[i][0] * c[i - 1][1] for i in range(len(c)))
    return c if (a > 0) == want else c[::-1]


def clean(p, tol=0.25):
    q = p.simplify(tol)
    return q if isinstance(q, Polygon) and q.is_valid and q.area > 0 else p


def dm(c):
    return [v for x, u in c for v in (round(x * 10), round(u * 10))]


def inset_ok(p, d):
    """can every wall line move inward by d (mitred corners) without the ring turning over? Same rule as insetRing() in wien.html"""
    q = []
    for c, w in [(p.exterior.coords, True)] + [(h.coords, False) for h in p.interiors]:
        c = ccw(c, w); n = len(c); o = []
        for i in range(n):
            a, b, e = c[i - 1], c[i], c[(i + 1) % n]
            l1, l2 = math.dist(a, b) or 1, math.dist(b, e) or 1
            n1, n2 = (-(b[1] - a[1]) / l1, (b[0] - a[0]) / l1), (-(e[1] - b[1]) / l2, (e[0] - b[0]) / l2)
            k = d / max(0.35, 1 + n1[0] * n2[0] + n1[1] * n2[1])
            o.append((b[0] + (n1[0] + n2[0]) * k, b[1] + (n1[1] + n2[1]) * k))
        for i in range(n):
            a, b, e, f = c[i], c[(i + 1) % n], o[i], o[(i + 1) % n]
            if (b[0] - a[0]) * (f[0] - e[0]) + (b[1] - a[1]) * (f[1] - e[1]) < 0:
                return False
        q.append(o)
    r = Polygon(q[0], q[1:])
    return r.is_valid and r.area > 0 and p.buffer(0.05).contains(r)


PASS = {293340853, 293340846, 3898178, 1104602729,                         # wings of the Hofburg with a real passage
        291304421, 291304424}                                                  # the gate to the Riesenradplatz: the road goes under it


def clear_lane(R, blds, sites, gap=3.6):
    """evens out the lane (a point every 4 m, rounded corners) and pushes it off house corners"""
    L = LineString(R); n = int(L.length / 4); P = np.array([L.interpolate(i * L.length / n).coords[0] for i in range(n)])
    G = blds + sites; tree = STRtree(G); worst = 0
    for it in range(60):
        P = P * 0.6 + (np.roll(P, 1, 0) + np.roll(P, -1, 0)) * 0.2 if it < 40 and it % 4 == 0 else P
        # where the way out and the way back share a street they keep 9 m apart, each on its left, so that they do not cross
        if it % 2 == 0 and it < 50:
            d1 = np.roll(P, -1, 0) - np.roll(P, 1, 0); d1 /= np.hypot(d1[:, 0], d1[:, 1])[:, None] + 1e-9; left = np.stack([-d1[:, 1], d1[:, 0]], 1); mv = np.zeros_like(P)
            for i in range(n):
                v = P[i] - P; k = np.where((np.hypot(v[:, 0], v[:, 1]) < 10) & (np.minimum(abs(np.arange(n) - i), n - abs(np.arange(n) - i)) > 20) & (d1 @ d1[i] < -0.5))[0]
                if len(k):
                    m = k[np.argmin(np.hypot(v[k, 0], v[k, 1]))]; sep = v[m] @ left[i]
                    if sep < 9: mv[i] = left[i] * (9 - sep) * 0.3
            P = P + mv
        for i in range(n):
            q = Point(P[i])
            for k in tree.query(q.buffer(gap)):
                d = G[k].distance(q)
                if d < gap:
                    c = G[k].exterior.interpolate(G[k].exterior.project(q)) if isinstance(G[k], Polygon) else G[k].boundary.interpolate(G[k].boundary.project(q))
                    v = np.array([q.x - c.x, q.y - c.y]) * (1 if d > 0 else -1); l = np.hypot(*v)
                    if l > 1e-6:
                        P[i] += v / l * ((gap - d) if d > 0 else gap + l) * 0.5; q = Point(P[i])
    P = P.tolist() + [P[0].tolist()]; Q = LineString(P)
    near = sorted({(round(Q.distance(G[k]), 1), round(G[k].centroid.x), round(G[k].centroid.y)) for k in tree.query(Q.buffer(gap)) if Q.distance(G[k]) < gap - 0.6})
    print('lane %.0f m, closer than %.1f m to a wall: %s' % (Q.length, gap - 0.6, near))
    return [tuple(p) for p in Q.simplify(0.15).coords]


def bridges(spans, bed, height, el, streets, sw, lane):
    """One deck for all lines of a bridge that crosses the canal (c = 1) or the Wien (c = 0). Its height runs straight from bank to bank."""
    W = unary_union(list(bed.values())); U = unary_union([l.buffer(w / 2 + 0.6, cap_style=2) for l, w, _ in spans if l.buffer(1).intersects(W) or l.distance(W) < 25]).buffer(2.2, join_style=2).buffer(-2.2, join_style=2)
    decks = []
    for g in getattr(U, 'geoms', [U]):
        if g.intersection(W).area < 12:
            continue
        g = clean(Polygon(g.exterior), 0.3)
        mine = [(l, w, n) for l, w, n in spans if g.buffer(0.5).contains(l.centroid) or l.intersection(g).length > 0.6 * l.length]
        l = max((m[0] for m in mine), key=lambda l: l.intersection(W).length); c = l.coords
        dx, du = c[-1][0] - c[0][0], c[-1][1] - c[0][1]; k = math.hypot(dx, du); dx, du = dx / k, du / k
        ts = [(p[0] - c[0][0]) * dx + (p[1] - c[0][1]) * du for m in mine for p in m[0].coords]; ns = [-(p[0] - c[0][0]) * du + (p[1] - c[0][1]) * dx for p in g.exterior.coords]
        t0, L = min(ts), max(ts) - min(ts); mid = sum((min(ns), max(ns))) / 2; ax, au = c[0][0] + dx * t0 - du * mid, c[0][1] + du * t0 + dx * mid; hw = (max(ns) - min(ns)) / 2
        end = lambda t, s: float(np.median([height(ax + dx * (t + s * q) - du * o, au + du * (t + s * q) + dx * o) for q in (4, 8, 12, 16, 22) for o in (-hw * 0.6, 0, hw * 0.6)]))
        canal = g.intersection(bed[True]).area > g.intersection(bed[False]).area
        ya, yb = end(0, -1), end(L, 1)
        if canal: ya, yb = max(ya, yb - 2.5), max(yb, ya - 2.5)
        n = max(((m[2], m[0].length) for m in mine if m[2]), key=lambda q: q[1], default=('', 0))[0]
        decks.append({'n': n, 'P': g, 'Q': g, 'a': (ax, au), 'd': (dx, du), 'L': L, 'ya': ya, 'yb': yb, 'c': int(canal), 'w': 2 * hw})
        # the ground behind both ends meets the deck
        for j in range(int((au + min(0, du * L) - 60 - U0) / STEP), int((au + max(0, du * L) + 60 - U0) / STEP) + 1):
            for i in range(int((ax + min(0, dx * L) - 60 - X0) / STEP), int((ax + max(0, dx * L) + 60 - X0) / STEP) + 1):
                if 0 <= i < el.shape[1] and 0 <= j < el.shape[0]:
                    x, u = X0 + i * STEP - ax, U0 + j * STEP - au; t, o = x * dx + u * du, abs(-x * du + u * dx); q = -t if t < L / 2 else t - L
                    if q > -4 and lane.distance(Point(x + ax, u + au)) > 14:
                        f = max(0, 1 - max(0, q - 14) / 24) * max(0, 1 - max(0, o - hw - 8) / 14); el[j, i] += ((ya if t < L / 2 else yb) - el[j, i]) * f
    under = []
    for k, s in enumerate(streets):
        l = LineString([(s[i] / 10, s[i + 1] / 10) for i in range(0, len(s), 2)])
        for d in decks:
            if l.intersects(d['P']):
                a, b = l.intersection(d['P'].buffer(-1)), l.length
                if a.length > 3 and not any(d['P'].buffer(1).contains(m[0].centroid) and l.hausdorff_distance(m[0]) < 3 for m in spans):
                    x = [((p[0] - d['a'][0]) * d['d'][0] + (p[1] - d['a'][1]) * d['d'][1]) for g in getattr(a, 'geoms', [a]) if g.geom_type == 'LineString' for p in g.coords]
                    if x and min(x) > 5 and max(x) < d['L'] - 5: under.append(k); break
    return decks, under


def berth(e):
    """Middle, direction (degrees) and size of the ship from its outline."""
    p = polys(e)[0]; c = list(p.minimum_rotated_rectangle.exterior.coords); a, b = max(zip(c, c[1:]), key=lambda q: math.dist(*q)); m = p.minimum_rotated_rectangle.centroid
    d = sorted((math.dist(c[0], c[1]), math.dist(c[1], c[2])))
    return [round(m.x, 2), round(m.y, 2), round(math.degrees(math.atan2(b[1] - a[1], b[0] - a[0])), 1), round(d[1], 1), round(d[0], 1)]


def fairway(W):
    """Middle line of the Donaukanal: [x, u, free half width] every 12 m, downstream."""
    x0, u0, x1, u1 = W.bounds; line = lambda p, a, d: LineString([p, (p[0] + math.cos(a) * d, p[1] + math.sin(a) * d)])
    top = W.intersection(box(x0, u1 - 6, x1, u1 - 4)).centroid; p, a, out = (top.x, top.y), -math.pi / 2, []; old = None
    for _ in range(600):
        side = []
        for k in (1, -1):
            g = line(p, a + k * math.pi / 2, 90).intersection(W); g = min(getattr(g, 'geoms', [g]), key=lambda q: q.distance(Point(p)))
            side.append(g.length if g.length else 0)
        if old and max(side) > 1.4 * old: side = [min(v, old) for v in side]                    # mouth of the Wien
        h = sum(side) / 2; m = (side[0] - side[1]) / 2; old = h if old is None else 0.8 * old + 0.2 * h
        c = (p[0] - math.sin(a) * m, p[1] + math.cos(a) * m); out.append((*c, h))
        if len(out) > 3: a = math.atan2(c[1] - out[-4][1], c[0] - out[-4][0])
        p = (c[0] + math.cos(a) * 12, c[1] + math.sin(a) * 12)
        if not W.contains(Point(p)): break
    q = np.array(out); k = 4; n = len(q)
    return [[round(float(q[max(0, i - k):i + k + 1, j].mean()), 2) if j < 2 else round(float(q[max(0, i - k):i + k + 1, 2].min()), 1) for j in range(3)] for i in range(n)]


def channel(bed, nx, nu, trench):
    """Cells of the ground grid touched by a river, their dry pieces (triangle by triangle, so that they lie on the ground) and the outlines of the channel."""
    W = unary_union([b.simplify(0.3) for b in bed.values()]); cells, pieces = [], []; x0, u0, x1, u1 = W.bounds
    G = unary_union([W, trench]); x0, u0, x1, u1 = G.bounds                   # the ground is open over the rivers and the railway cutting
    P = prep(G)
    for j in range(max(0, int((u0 - U0) / STEP) - 1), min(nu - 1, int((u1 - U0) / STEP) + 1)):
        for i in range(max(0, int((x0 - X0) / STEP) - 1), min(nx - 1, int((x1 - X0) / STEP) + 1)):
            x, u = X0 + i * STEP, U0 + j * STEP
            if not P.intersects(box(x, u, x + STEP, u + STEP)): continue
            cells.append(j * nx + i)
            for tri in ([(x, u), (x + STEP, u), (x, u + STEP)], [(x + STEP, u), (x + STEP, u + STEP), (x, u + STEP)]):
                d = Polygon(tri).difference(G)
                for g in getattr(d, 'geoms', [d]):
                    if g.geom_type == 'Polygon' and g.area > 0.02:
                        pieces.append([[round(v * 100) for p in ccw(r.coords) for v in p] for r in (g.exterior, *g.interiors)])
    return [cells, pieces], [dm(r.segmentize(5).coords) for g in getattr(W, 'geoms', [W]) for r in (g.exterior, *g.interiors)]


def main(src, tiles, route, dst):
    els = json.load(open(src, encoding='utf-8'))['elements']
    R = [tuple(p) for p in json.load(open(route))['pts']]
    byid = {(e['type'][0], e['id']): e for e in els}
    area = box(-1010, 110, 1640, 2820).union(Polygon([(520, 200), (1290, 200), (1300, -600), (800, -600), (690, -100), (520, 111)]))   # city + corridor Schwarzenbergplatz-Belvedere
    area = area.union(Polygon([(850, 1950), (1300, 1850), (1700, 1500), (2400, 1150), (3120, 1150), (3120, 3330), (850, 3330)]))      # Leopoldstadt beyond the canal, Praterstern, Prater

    # ---- sights: frames ----
    sites, owned = {}, {}
    for key, (ids, hint) in SITES.items():
        outs = [p for i in ids for t in 'wr' if (t, i) in byid for p in polys(byid[t, i])]
        U = unary_union(outs)
        best = None
        if key in ('pest', 'russen', 'karlr', 'eugen'):
            brg = hint
        else:                                              # the wall direction with the most length, nearest to the hint
            H = {}
            for p in outs:
                c = list(p.exterior.coords)
                for a, b in zip(c, c[1:]):
                    l = math.dist(a, b); an = math.degrees(math.atan2(b[1] - a[1], b[0] - a[0])) % 90
                    H[round(an)] = H.get(round(an), 0) + l
                    best = max(H, key=lambda k: sum(H.get((k + d) % 90, 0) for d in (-1, 0, 1)))
            cand = [(-best + k * 90) % 360 for k in range(4)]
            brg = min(cand, key=lambda b: abs((b - hint + 180) % 360 - 180))
        c = U.minimum_rotated_rectangle.centroid
        sites[key] = {'x': c.x, 'u': c.y, 'b': brg, 'U': U, 'out': outs, 'parts': []}
    sb = lambda s, p: ((-(p[0] - s['x']) * math.cos(math.radians(s['b'])) + (p[1] - s['u']) * math.sin(math.radians(s['b']))), ((p[0] - s['x']) * math.sin(math.radians(s['b'])) + (p[1] - s['u']) * math.cos(math.radians(s['b']))))
    loc = lambda s, c: [round(v, 2) for p in c for v in sb(s, p)]
    locp = lambda s, p: [loc(s, ccw(p.exterior.coords, True))] + [loc(s, ccw(h.coords, False)) for h in p.interiors]

    # ---- buildings ----
    blds, parts, rides = [], [], []
    outline_ids = {i for ids, _ in SITES.values() for i in ids}
    for e in els:
        t = e.get('tags') or {}
        if e['type'] == 'node' or not ('building' in t or 'building:part' in t):
            continue
        if 'building:part' in t and (num(t.get('min_height')) or 0) > 5 and any(box(2120, 2415, 2170, 2505).contains(p.centroid) for p in polys(e)):
            continue                                       # OSM's pieces of the Riesenrad: they would hang in the air beside the model
        if e['id'] in DROP or e['id'] == BADESCHIFF or t.get('building') in ('construction', 'no') or t.get('location') == 'underground' or t.get('building:part') == 'no' or (num(t.get('layer')) or 0) < 0:
            continue
        ispart = 'building:part' in t and 'building' not in t
        if t.get('attraction') and t.get('attraction') != 'big_wheel':      # a ride of the Wurstelprater: modelled as one (src/sights_prater.js)
            found = [p for p in polys(e) if PRATER.contains(p.centroid)]
            if found:
                rides.append((t['attraction'], max(found, key=lambda p: p.area))); continue
        for p in polys(e):
            rec = {'p': p, 't': t, 'id': e['id'], 'part': ispart}
            q = p.representative_point(); own = None
            for key, s in sites.items():
                if s['U'].contains(q) or (key == 'mich' and s['U'].buffer(3).contains(q) and p.area < 60):
                    own = key
            if e['id'] in (8097556, 8097576, 20411606, 277816743):                # museums in the yard of the MuseumsQuartier
                own = 'mq'
            if own and not (own == 'mq' and not (e['id'] in (8097556, 8097576, 20411606, 277816743, 1044740453, 1044740454, 1080832641, 1279708118))):
                if e['id'] not in outline_ids:
                    s = sites[own]; h = num(t.get('height'))
                    s['parts'].append({'id': e['id'], 'h': h, 'l': num(t.get('building:levels')), 'm': num(t.get('min_height')) or 0, 'r': str(t.get('roof:shape', ''))[:20], 'rh': num(t.get('roof:height')) or 0,
                                       'o': str(t.get('roof:orientation', ''))[:8], 'p': locp(s, p)})
            elif e['id'] not in outline_ids:
                (parts if ispart else blds).append(rec)
    BU = sites['belvu']['U'].difference(polys(byid['w', 807819997])[0].buffer(1.2))     # the way through the corner pavilion of the Lower Belvedere stays open
    R = clear_lane(R, [b['p'] for b in blds + parts if b['p'].area > 6 and (num(b['t'].get('min_height')) or 0) < 5 and not str(b['t'].get('name', '')).startswith('Hofburg') and b['id'] not in PASS], [s['U'] for k, s in sites.items() if k not in ('mich', 'tor', 'nasch', 'belvu')] + [g for g in getattr(BU, 'geoms', [BU])])
    lane = LineString(R)
    corridor = lane.buffer(3.0, cap_style=2)
    # outlines that are filled with parts are not drawn themselves
    tree = STRtree([b['p'] for b in blds])
    cover = [[] for _ in blds]
    for q in parts:
        for i in tree.query(q['p'].representative_point()):
            if blds[i]['p'].contains(q['p'].representative_point()):
                cover[i].append(q['p']); break
    hofburg = unary_union([p for k in 'wr' if (k, 3898175) in byid for p in polys(byid[k, 3898175])]).buffer(3)
    out = []
    PITCH = {'gabled', 'hipped', 'mansard', 'gambrel', 'double_saltbox', 'quadruple_saltbox', 'many', 'half-hipped', 'round', 'side_hipped'}
    passages = []
    for i, b in enumerate(blds + parts):
        p, t = b['p'], b['t']
        if not p.intersects(area) or p.area < 6:
            continue
        cov = unary_union(cover[i]).area / p.area if i < len(blds) and cover[i] else 0
        if cov > 0.75:
            continue
        h, lv, rl = num(t.get('height')), num(t.get('building:levels')), num(t.get('roof:levels')) or 0
        j = (b['id'] * 2654435761 % 997) / 997
        old = t.get('building') not in ('commercial', 'office', 'retail') and lv and lv <= 7
        shape = str(t.get('roof:shape', ''))
        if not h:
            if lv:
                h = lv * (4.0 if old else 3.5) + 1 + (4 if shape != 'flat' and lv > 2 else 0)
            elif t.get('building') in ('kiosk', 'roof', 'garage', 'shed', 'service', 'hut', 'toilets', 'guardhouse', 'train_station') or p.area < 60:
                h = 3.5
            elif p.centroid.x > 1980 and p.centroid.y < 2620:
                h = 4 + 2 * j                              # the Wurstelprater: booths and halls, no town houses
            else:
                h = 21 + 5 * j if p.area > 180 else 16
        if cov > 0.3:
            h = min(h, 8)
        m = num(t.get('min_height')) or 0
        if b['id'] == 178858832:
            h = 5                                          # the Flucc at the Praterstern is a low club
        if t.get('building') == 'roof' and not m:
            m = max(0, h - 0.6)
        q = clean(p)
        rh = num(t.get('roof:height')) or 0
        if h > 11 and p.area > 90 and shape in PITCH | {''} and not m and (shape or (lv or 0) < 9) and i < len(blds):   # Viennese town house: steep hipped roof with a flat top along the wings
            want = rh if 2 < rh < 9 else 4.5 + 1.5 * j
            for d in (5.5, 4.5, 3.5, 2.5, 1.6):
                if inset_ok(q, d):
                    roof = [1, d, min(want, d * 1.1)]; break
            else:
                roof = [0, 0, 0]
        elif shape in ('pyramidal', 'dome', 'onion', 'gabled', 'hipped', 'round', 'skillion', 'mansard') and (rh or h > 4) and len(q.interiors) == 0:
            roof = [{'pyramidal': 2, 'hipped': 5, 'mansard': 5, 'dome': 3, 'onion': 3, 'gabled': 4, 'round': 4, 'skillion': 6}[shape], 0, rh or min(4, h / 3)]
        else:
            roof = [0, 0, 0]
        low = 0
        if q.intersects(corridor) and m < 5:              # the route goes through: a passage, never through a wall
            cut = q.intersection(corridor)
            if cut.area > 20:
                passages.append((b['id'], t.get('name', ''), round(cut.area / 6, 1), h)); low = 6
        rec = [[dm(ccw(q.exterior.coords, True))] + [dm(ccw(c.coords, False)) for c in q.interiors], round(h * 10), round(m * 10), roof[0], round(roof[1] * 10), round(roof[2] * 10), 0]
        old_town = q.centroid.distance(Point(250, 1500)) < 750
        yr = num(str(t.get('start_date', ''))[-10:].split('-')[0].lstrip('~C')) or 0
        st = str(t.get('building:architecture', '')) + str(t.get('architect', ''))
        rec[6] = 0 if t.get('building') in ('kiosk', 'roof') or p.area < 60 and h < 6 else 2 if yr > 1925 or (not yr and ((lv or 0) >= 8 or t.get('building') in ('office', 'commercial', 'hotel') and j < 0.5)) else \
            3 if JUGENDSTIL.search(st) or 'Otto Wagner' in st or 1896 < yr < 1916 or (not yr and h > 14 and j > 0.86) else 1
        if t.get('addr:street') == 'Linke Wienzeile' and str(t.get('addr:housenumber')) in ('38', '40'):
            rec[6] = 4                                     # the two Otto Wagner houses
        if b['id'] == 185849934:
            rec[6] = 2                                     # Wien City boat terminal at Schwedenplatz, built 2010
        if hofburg.contains(q.centroid) and p.area > 150 and h > 12:
            rec[6] = 5                                     # the other wings of the Hofburg: one common stone colour
        if low and h > low + 1:
            for piece in getattr(q.difference(lane.buffer(3.6, cap_style=2)), 'geoms', [q.difference(lane.buffer(3.6, cap_style=2))]):
                if isinstance(piece, Polygon) and piece.area > 2:
                    out.append([[dm(ccw(piece.exterior.coords, True))] + [dm(ccw(c.coords, False)) for c in piece.interiors], low * 10, 0, 0, 0, 0, rec[6]])
            rec[2] = low * 10
        elif low:
            continue                                       # a kiosk or a low roof on the lane is left out
        out.append(rec)
    # no house floats: a part that starts high above everything under it (a tower over a low podium) is drawn down to the roof below; canopies and the roofs over the lane stay
    foot = [Polygon(list(zip(b[0][0][::2], b[0][0][1::2]))).buffer(0) for b in out]; near_foot = STRtree(foot); clear = lane.buffer(3.8); lowered = []
    for i, b in sorted(enumerate(out), key=lambda q: q[1][2]):
        if b[2] <= 40 or b[1] - b[2] < 15 or clear.intersects(affinity.scale(foot[i], 0.1, 0.1, origin=(0, 0))):
            continue
        below = max([out[j][1] for j in near_foot.query(foot[i]) if j != i and out[j][2] < b[2] and foot[j].intersection(foot[i]).area > 0.3 * foot[i].area], default=0)
        if below and b[2] - below > 30:                      # nothing at all below: an arch or a bridge between houses, left as it is
            lowered.append((round(foot[i].centroid.x / 10), round(foot[i].centroid.y / 10), b[2] / 10, below / 10)); b[2] = below
    print('lowered', len(lowered), lowered[:12])
    print('buildings', len(out), 'passages', passages)

    # every wall: 0 free, 1 hidden behind a neighbour that is at least as high (not drawn), 2 fire wall over a lower neighbour (no windows), 3 courtyard, 4 too short for a window
    shapes = [Polygon(list(zip(b[0][0][::2], b[0][0][1::2])), [list(zip(q[::2], q[1::2])) for q in b[0][1:]]).buffer(0) for b in out]
    tops = [b[1] for b in out] + [180] * len(sites); lows = [b[2] for b in out] + [0] * len(sites)
    wt = STRtree(shapes + [affinity.scale(s['U'], 10, 10, origin=(0, 0)) for s in sites.values()])
    for i, b in enumerate(out):
        code = []
        for k, c in enumerate(b[0]):
            q, n = list(zip(c[::2], c[1::2])), len(c) // 2; w = ''
            for j in range(n):
                (ax, ay), (bx, by) = q[j], q[(j + 1) % n]; l = math.dist((ax, ay), (bx, by)) or 1; nb = []
                for f in (0.25, 0.75):
                    pt = Point(ax + (bx - ax) * f + (by - ay) / l * 5, ay + (by - ay) * f - (bx - ax) / l * 5)
                    nb.append(max([tops[m] for m in wt.query(pt, predicate='within') if m != i and lows[m] <= b[2] + 5], default=0))
                w += '1' if min(nb) >= b[1] - 10 else '2' if min(nb) > 30 else '4' if l < 14 else '3' if k else '0'
            code.append(w);
        b.append(code)
    print('walls', {c: sum(w.count(c) for b in out for w in b[7]) for c in '01234'})
    print('styles', {k: sum(1 for b in out if b[6] == k) for k in range(6)})
    # ---- streets, squares, parks, water, trams, trees ----
    streets, sw, paths, squares, parks, water, trams, trees, hedges = [], [], [], [], [], [], [], [], []
    onspan, spans = [], []                                             # bridges: (line, width, name, narrow)
    near = area.buffer(70)
    for e in els:
        t = e.get('tags') or {}
        hw = t.get('highway')
        if hw in WIDTH and e['type'] == 'way':
            if t.get('tunnel') == 'yes' or t.get('indoor') == 'yes' or (num(t.get('layer')) or 0) < 0 or t.get('level', '0').startswith('-'):
                continue
            g = geom(e.get('geometry'))
            if t.get('area') == 'yes':
                squares += [dm(ccw(clean(p, 0.5).exterior.coords)) for p in polys(e)]; continue
            g = list(LineString(g).simplify(0.4).coords) if len(g) > 1 else []
            if len(g) < 2 or not near.intersects(LineString(g)):
                continue
            if not near.contains(LineString(g)):
                g = max(getattr(LineString(g).intersection(near), 'geoms', [LineString(g).intersection(near)]), key=lambda l: l.length).coords
            lanes = num(t.get('lanes'))
            w = num(t.get('width')) or (lanes * 3.2 + 1 if lanes else 0) or WIDTH[hw] * (0.72 if t.get('oneway') == 'yes' and hw != 'pedestrian' else 1)
            if t.get('bridge') not in (None, 'no'):
                spans.append((LineString(g), max(3.2, min(w, 18)) if hw in STREET or hw == 'service' else max(3.0, min(w, 8)), str(t.get('name', ''))[:40]))
                if hw not in STREET and hw != 'service':
                    onspan.append(len(paths))
            if hw in STREET or (hw == 'service' and t.get('service') not in ('parking_aisle', 'driveway') and t.get('access') not in ('private', 'no')):
                streets.append(dm(g)); sw.append(round(max(3.2, min(w, 18)) * 10))
            elif hw != 'service':
                paths.append([round(min(w, 9) * 10), 1 if hw == 'pedestrian' else 0] + dm(g))
        elif t.get('railway') == 'tram' and e['type'] == 'way' and t.get('tunnel') != 'yes' and (num(t.get('layer')) or 0) >= 0:
            g = geom(e.get('geometry'))
            if len(g) > 1 and near.contains(LineString(g)):
                trams.append(dm(g))
                if t.get('bridge') not in (None, 'no'):
                    spans.append((LineString(g), 3.4, ''))
        elif t.get('barrier') == 'hedge' and e['type'] == 'way':
            g = geom(e.get('geometry'))
            if len(g) > 1 and area.intersects(LineString(g)):
                hedges.append([round((num(t.get('height')) or 1.2) * 10)] + dm(LineString(g).simplify(0.3).coords))
        elif t.get('natural') == 'water' or t.get('amenity') == 'fountain':
            for p in polys(e) if e['type'] != 'node' else []:
                river = 0 if t.get('water') != 'river' else 1 if e['id'] == CANAL else 3 if t.get('intermittent') == 'yes' else 2
                p = p.intersection(box(X0, U0, X1, U1) if river else box(X0 + 30, U0 + 30, X1 - 30, U1 - 30))
                for q in getattr(p, 'geoms', [p]):
                    if isinstance(q, Polygon) and q.area > 12:
                        q = clean(q, 0.6)
                        water.append({'o': dm(ccw(q.exterior.coords)), 'h': [dm(ccw(h.coords)) for h in q.interiors], 'f': 1 if t.get('amenity') == 'fountain' else 0, 'P': q, **({'r': river} if river else {})})
        elif t.get('leisure') in ('park', 'garden', 'playground') or t.get('landuse') in ('grass', 'flowerbed') or t.get('natural') == 'wood':
            if t.get('access') == 'private' and t.get('leisure') == 'garden':
                continue
            for p in polys(e) if e['type'] != 'node' else []:
                q = clean(p, 0.6)
                parks.append([{'park': 0, 'garden': 0, 'playground': 0}.get(t.get('leisure'), 1), dm(ccw(q.exterior.coords))] + [dm(ccw(h.coords)) for h in q.interiors])
        elif t.get('natural') == 'tree' and e['type'] == 'node':
            trees.append((proj(e['lon'], e['lat']), num(t.get('height')), num(t.get('diameter_crown'))))
    solid = STRtree([Polygon(list(zip(b[0][0][::2], b[0][0][1::2]))).buffer(0) for b in out])
    solids = list(solid.geometries); SU = unary_union([s['U'] for s in sites.values() if s is not sites['mq'] and s is not sites['nasch']]).buffer(1.5)
    T = []
    for (x, u), h, c in trees:
        if lane.distance(Point(x, u)) < 4.2 or not area.contains(Point(x, u)) or SU.contains(Point(x, u)) or any(solids[k].contains(Point(x * 10, u * 10)) for k in solid.query(Point(x * 10, u * 10))):
            continue
        T += [round(x * 10), round(u * 10), round(min(max(h or 11, 3), 25) * 10)]

    fair, wood = wurstelprater(rides, [Polygon(list(zip(np.array(b[0][0][::2]) / 10, np.array(b[0][0][1::2]) / 10))).buffer(0) for b in out], streets, paths, lane, area)
    T += wood; parks.append([1, dm(ccw(FOREST.exterior.coords))])
    print('Wurstelprater: %d rides (%d mapped), %d trees planted' % (len(fair), len(rides), len(wood) // 3))

    bank_line = LineString([(x, u) for x, u, _ in RAIL])
    south_line = LineString([(x, u) for x, u, _ in RAIL_S])
    T = [v for i in range(0, len(T), 3) if bank_line.distance(Point(T[i] / 10, T[i + 1] / 10)) > 34 and south_line.distance(Point(T[i] / 10, T[i + 1] / 10)) > 10 for v in T[i:i + 3]]

    # ---- terrain (AWS Terrain Tiles, here from the Austrian 10 m model) ----
    os.makedirs(tiles, exist_ok=True)
    ctx = ssl.create_default_context(cafile='/etc/ssl/cert.pem')
    nx, nu = int((X1 - X0) / STEP) + 1, int((U1 - U0) / STEP) + 1
    xx, uu = np.meshgrid(X0 + np.arange(nx) * STEP, U0 + np.arange(nu) * STEP)
    lat = LAT0 + (uu + OU) / 111132.0; lon = LON0 + xx / (111320.0 * np.cos(np.radians(lat)))
    N = 2 ** 14 * 256
    px = (lon + 180) / 360 * N; py = (1 - np.log(np.tan(np.radians(lat)) + 1 / np.cos(np.radians(lat))) / math.pi) / 2 * N
    tx0, tx1, ty0, ty1 = int(px.min() // 256), int(px.max() // 256), int(py.min() // 256), int(py.max() // 256)
    big = np.zeros(((ty1 - ty0 + 1) * 256, (tx1 - tx0 + 1) * 256))
    for ty in range(ty0, ty1 + 1):
        for tx in range(tx0, tx1 + 1):
            path = os.path.join(tiles, '14_%d_%d.png' % (tx, ty))
            if not os.path.exists(path):
                req = urllib.request.Request('https://s3.amazonaws.com/elevation-tiles-prod/terrarium/14/%d/%d.png' % (tx, ty), headers={'User-Agent': 'osm-3d-viewer/1.0'})
                open(path, 'wb').write(urllib.request.urlopen(req, timeout=60, context=ctx).read())
            a = np.asarray(Image.open(path).convert('RGB'), dtype=float)
            big[(ty - ty0) * 256:(ty - ty0 + 1) * 256, (tx - tx0) * 256:(tx - tx0 + 1) * 256] = a[..., 0] * 256 + a[..., 1] + a[..., 2] / 256 - 32768
    fx, fy = px - tx0 * 256 - 0.5, py - ty0 * 256 - 0.5
    ix, iy = np.floor(fx).astype(int), np.floor(fy).astype(int); ax, ay = fx - ix, fy - iy
    g = lambda y, x: big[np.clip(y, 0, big.shape[0] - 1), np.clip(x, 0, big.shape[1] - 1)]
    el = g(iy, ix) * (1 - ax) * (1 - ay) + g(iy, ix + 1) * ax * (1 - ay) + g(iy + 1, ix) * (1 - ax) * ay + g(iy + 1, ix + 1) * ax * ay

    def height(x, u):
        a, b = (x - X0) / STEP, (u - U0) / STEP; i, j = max(0, min(nx - 2, int(a))), max(0, min(nu - 2, int(b))); a -= i; b -= j
        return (el[j, i] * (1 - a) + el[j, i + 1] * a) * (1 - b) + (el[j + 1, i] * (1 - a) + el[j + 1, i + 1] * a) * b
    # rivers: the ground is filled to the height of the banks (the grid is too coarse for a channel); the exact channel is cut out of the drawn ground
    bed = {k: unary_union([w['P'].buffer(0.6, join_style=2) for w in water if w.get('r') and (w['r'] == 1) == k]).buffer(-0.6, join_style=2) for k in (True, False)}
    lvlC = float(np.percentile([height(*p) for w in water if w.get('r') == 1 for p in w['P'].exterior.coords], 12)); raw = el.copy()
    for canal, W in bed.items():
        inner, outer = (3, 30) if canal else (14, 45); Z, V, other = W.buffer(inner), W.buffer(outer), bed[not canal].buffer(6); x0, u0, x1, u1 = V.bounds; todo, src = [], []; Zp, Vp, Op = prep(Z), prep(V), prep(other)
        for j in range(max(0, int((u0 - U0) / STEP)), min(nu, int((u1 - U0) / STEP) + 2)):
            for i in range(max(0, int((x0 - X0) / STEP)), min(nx, int((x1 - X0) / STEP) + 2)):
                q = Point(X0 + i * STEP, U0 + j * STEP)
                if Zp.contains(q): todo.append((i, j))
                elif Vp.contains(q) and not Op.contains(q): src.append((i, j, raw[j, i]))
        A = np.array(src)
        for i, j in todo:
            d2 = ((A[:, 0] - i) ** 2 + (A[:, 1] - j) ** 2) ** (2 if canal else 1.5); v = float((A[:, 2] / d2).sum() / (1 / d2).sum())
            el[j, i] = max(v, lvlC + 1.6) if canal else v
    # the lane: heights along it smoothed (120 m), the ground levelled to them within 12 m
    n = int(lane.length / 5); S = [lane.interpolate(i * 5) for i in range(n)]
    hs = np.array([height(p.x, p.y) for p in S]); k = 12
    med = np.array([np.median(np.take(hs, range(i - k, i + k + 1), mode='wrap')) for i in range(n)]); prof = np.array([np.mean(np.take(med, range(i - k, i + k + 1), mode='wrap')) for i in range(n)])
    print('lane: steepest 100 m %.1f %%, steepest 20 m %.1f %%' % (max(abs(prof[(i + 20) % n] - prof[i]) for i in range(n)), 5 * max(abs(prof[(i + 4) % n] - prof[i]) for i in range(n)))); print('lane: heights %.1f..%.1f m, levelled by at most %.1f m' % (prof.min(), prof.max(), abs(prof - hs).max()))
    best = {}
    for p, h in zip(S, prof):
        for j in range(int((p.y - 30 - U0) / STEP), int((p.y + 30 - U0) / STEP) + 2):
            for i in range(int((p.x - 30 - X0) / STEP), int((p.x + 30 - X0) / STEP) + 2):
                d = math.dist((X0 + i * STEP, U0 + j * STEP), (p.x, p.y))
                if d < 30 and (i, j) not in best or d < best.get((i, j), (0,))[0]:
                    best[i, j] = (d, h)
    # every sight stands level, at the height of the ground before its front
    for key, s in sites.items():
        a = math.radians(s['b']); x0, u0, x1, u1 = s['U'].bounds
        if key in ('pest', 'nasch', 'karlr', 'eugen'):
            s['y'] = height(s['x'], s['u']); continue
        zf = max(sb(s, p)[1] for q in s['out'] for p in q.exterior.coords)
        s['y'] = float(np.mean([height(s['x'] + math.sin(a) * (zf + 4) - math.cos(a) * r, s['u'] + math.cos(a) * (zf + 4) + math.sin(a) * r) for r in (-12, 0, 12)]))
    s = sites['mich']; hy = s['y']; print({k: round(s['y'], 1) for k, s in sites.items()})
    for j in range(nu):
        for i in range(nx):
            p = Point(X0 + i * STEP, U0 + j * STEP)
            for key, s in sites.items():
                if key in ('mq', 'mich', 'schweiz', 'amal', 'tor', 'pest', 'neueb', 'nasch', 'karlr', 'eugen'):
                    continue
                d = s['U'].distance(p)
                if d < 22:
                    el[j, i] += (s['y'] - el[j, i]) * min(1, (22 - d) / 12)
    st = (slice(int((2740 - U0) / STEP), int((2890 - U0) / STEP) + 1), slice(int((1780 - X0) / STEP), int((1920 - X0) / STEP) + 1))
    el[st] = np.minimum(el[st], height(1868, 2700) + 0.2)      # Praterstern: the railway bank of the height model would stick out under the modelled bridge
    flat = height(1868, 2700) + 0.2                        # no bank of the height model under the modelled one
    for j in range(int((2890 - U0) / STEP), nu):
        for i in range(int((1700 - X0) / STEP), int((1920 - X0) / STEP) + 1):
            d = bank_line.distance(Point(X0 + i * STEP, U0 + j * STEP))
            if d < 55:
                el[j, i] += (min(el[j, i], flat) - el[j, i]) * min(1, (55 - d) / 15)
    for (i, j), (d, h) in best.items():
        el[j, i] += (h - el[j, i]) * min(1, (30 - d) / 15)
    river = {}
    for w in water:                                        # level of the Wien: falls evenly towards the canal
        if w.get('r', 0) > 1:
            river.setdefault(w['P'].centroid.y > 500, []).append(w)
    for north, ws in river.items():
        us = [p[1] for w in ws for p in w['P'].exterior.coords]; a, b = min(us), max(us)
        bank = lambda u: float(np.median([height(*p) for w in ws for p in w['P'].exterior.coords if abs(p[1] - u) < 60]))
        ya = bank(a) - 5.5; yb = lvlC if north else min(ya, bank(b) - 5.5)
        ya = max(ya, yb); print('Wien', 'north' if north else 'south', 'water %.1f..%.1f m, banks %.1f..%.1f m' % (ya, yb, bank(a), bank(b)))
        for w in ws:
            w['s'] = [a, b, ya, yb]
    decks, under = bridges(spans, bed, height, el, streets, sw, lane)
    mid = lambda p: LineString([(p[i] / 10, p[i + 1] / 10) for i in range(2, len(p), 2)]).interpolate(0.5, normalized=True)
    off = {k for k in onspan if any(d['P'].contains(mid(paths[k])) for d in decks)}; paths = [p for k, p in enumerate(paths) if k not in off]      # they lie on the deck, not on the ground
    # the line south goes down from the viaduct (from 793 m on) into a cutting and under the houses of Wien Mitte
    south = LineString([(x, u) for x, u, _ in RAIL_S]); s0, L = 793.0, south.length; top = height(1868, 2673) + 7.6
    end = height(*RAIL_S[-1][:2]) - 6.5; rail = lambda s: top - (top - end) * (s - s0) / (L - s0)
    sT = next(s for s in np.arange(s0, L, 4.0) if rail(s) < height(*south.interpolate(s).coords[0]) + 0.3)
    trench = LineString([south.interpolate(s).coords[0] for s in np.append(np.arange(sT, L, 6.0), L)]).buffer(7, cap_style=2, join_style=2)
    ramp = [s0, round(float(sT), 1), round(L, 1), round(float(end - height(1868, 2673)), 2)]; print('railway cutting: ramp', ramp)
    cut, bank = channel(bed, nx, nu, trench)
    print('bridges', [(d['n'], round(d['ya'], 1), round(d['yb'], 1), round(d['L'])) for d in decks], 'streets below', len(under), 'cut cells', len(cut[0]), 'pieces', len(cut[1]))
    for w in water:                                        # water lies level, its bed below it
        q = w.pop('P'); c = list(q.exterior.coords); x0, u0, x1, u1 = q.bounds
        lvl = lvlC if w.get('r') == 1 else float(np.percentile([height(*p) for p in c], 12 if not w['f'] else 60)); w['y'] = lvl
        if q.area > 900 and not w.get('r'):
            for j in range(int((u0 - U0) / STEP), int((u1 - U0) / STEP) + 2):
                for i in range(int((x0 - X0) / STEP), int((x1 - X0) / STEP) + 2):
                    if 0 <= i < nx and 0 <= j < nu and q.contains(Point(X0 + i * STEP, U0 + j * STEP)):
                        el[j, i] = min(el[j, i], lvl - 1.5)
    base = min(151, math.floor(min(el.min(), lvlC)) - 3)      # 151: the zero of the scene (GROUND_Y), kept when the banks change
    for w in water:
        w['y'] = round((w['y'] - base) * 10)
        if 's' in w:
            w['s'] = [round(w['s'][0] * 10), round(w['s'][1] * 10), round((w['s'][2] - base) * 10), round((w['s'][3] - base) * 10)]
    D2 = [{'n': d['n'], 'o': dm(ccw(d['Q'].exterior.coords)), 'a': [round(v * 100) for v in (*d['a'], *d['d'])], 'L': round(d['L'], 1), 'y': [round(d['ya'] - base, 2), round(d['yb'] - base, 2)], 'c': d['c'], 'w': round(d['w'], 1)} for d in decks]
    z = np.round((el - base) * 10).astype('<i2')
    print('ground %.1f..%.1f m, base %d' % (el.min(), el.max(), base))
    meta = {'source': '(c) OpenStreetMap contributors (ODbL)', 'gridDeg': 0, 'lat0': LAT0, 'lon0': LON0, 'ox': 0.0, 'ou': OU, 'islandLen': LEN, 'unit': 'decimetres', 'buildings': len(out), 'elev0': base}
    # roof outlines of the sights: the ground plan without small projections and recesses, so that a sloping roof can be drawn in
    def roofs(s, p, d=4.0):
        q = p.buffer(1.5, join_style=2).buffer(-1.5, join_style=2).buffer(-d, join_style=2, mitre_limit=2.5).buffer(d, join_style=2, mitre_limit=2.5).simplify(0.8).intersection(p.buffer(0.6, join_style=2)).simplify(0.6)
        return [locp(s, g) for g in getattr(q, 'geoms', [q]) if g.geom_type == 'Polygon' and g.area > 60]
    for k in ('rath', 'burg', 'uni', 'boerse', 'khm', 'nhm', 'parl', 'mich', 'schweiz', 'amal', 'neueb', 'mq'):
        s = sites[k]; s['roof'] = [r for p in s['out'] for r in roofs(s, p)]
        for q in s['parts']:
            if len(q['p'][0]) > 24:
                r = q['p'][0]; h = roofs({'x': 0, 'u': 0, 'b': 0}, Polygon([(-r[i], r[i + 1]) for i in range(0, len(r), 2)]).buffer(0), 2.5)
                q['rf'] = h
    S2 = {k: {**({'roof': s['roof']} if 'roof' in s else {}), 'x': round(s['x'], 2), 'u': round(s['u'], 2), 'b': s['b'], 'y': round(s['y'] - base, 2), 'out': [locp(s, p) for p in s['out']], 'parts': s['parts']} for k, s in sites.items()}
    # src/houses.js, src/place.js and src/sights_innen.js name some houses by their number: keep each of them at that number (tools/anchors.json: middle, corners, height)
    anchors = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'anchors.json')))
    def sig(b):
        o = b[0][0]; n = len(o) // 2
        return round(sum(o[::2]) / n), round(sum(o[1::2]) / n), n, b[1]
    S_ = [sig(b) for b in out]; fixed, lost = {}, []
    for k, (cx, cu, n, h) in sorted(anchors.items(), key=lambda q: int(q[0])):
        cand = [(math.hypot(s[0] - cx, s[1] - cu) + 5 * abs(s[2] - n) + abs(s[3] - h) / 10, i) for i, s in enumerate(S_) if abs(s[0] - cx) < 40 and abs(s[1] - cu) < 40 and i not in fixed.values()]
        if cand and min(cand)[0] < 40:
            fixed[int(k)] = min(cand)[1]
        else:
            lost.append(k)
    rest = iter(b for i, b in enumerate(out) if i not in set(fixed.values()))
    out = [out[fixed[i]] if i in fixed else next(rest) for i in range(len(out))]
    print('anchored', len(fixed), 'lost', lost)
    json.dump({'meta': meta, 'land': [dm([(X0, U0), (X1, U0), (X1, U1), (X0, U1)])], 'park': parks, 'streets': streets, 'sw': sw, 'paths': paths, 'squares': squares, 'water': water, 'trams': trams, 'trees': T, 'hedges': hedges, 'decks': D2, 'under': under, 'prater': fair, 'rail': RAIL, 'railS': RAIL_S, 'ramp': ramp, 'fairway': fairway(max(getattr(bed[True], 'geoms', [bed[True]]), key=lambda g: g.area)), 'badeschiff': berth(byid['w', BADESCHIFF]), 'cut': cut, 'bank': bank,
               'terrain': {'x0': X0 * 10, 'u0': U0 * 10, 'step': STEP * 10, 'nx': nx, 'nu': nu, 'z': base64.b64encode(z.tobytes()).decode()}, 'b': out, 'sites': S2, 'route': [[round(x * 10), round(u * 10)] for x, u in R]},
              open(dst, 'w', encoding='utf-8'), separators=(',', ':'))
    print('streets', len(streets), 'paths', len(paths), 'squares', len(squares), 'parks', len(parks), 'water', len(water), 'trams', len(trams), 'trees', len(T) // 3)


main(*sys.argv[1:5])
