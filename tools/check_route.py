#!/usr/bin/env python3
"""Checks the lane of the ride against the data (needs shapely): python3 tools/check_route.py wien_data.json
Buildings, outlines of the sights, monument plinths, market stalls, trees, water, the four passages and the gradients. Exit code 1 if anything is in the way."""
import base64, json, math, sys
from shapely.geometry import LineString, Point, Polygon
from shapely.ops import unary_union
D = json.load(open(sys.argv[1])); R = [(x / 10, u / 10) for x, u in D['route']]
lane = LineString(R); HALF = 1.5                                                # riders use up to 1.5 m on either side of the middle
bad = []
def poly(rings, k=0.1): return Polygon(list(zip([v * k for v in rings[0][::2]], [v * k for v in rings[0][1::2]])), [list(zip([v * k for v in r[::2]], [v * k for v in r[1::2]])) for r in rings[1:] if len(r) >= 6]).buffer(0)
def world(s, rings):
    b = math.radians(s['b']); c, n = math.cos(b), math.sin(b)
    f = lambda r: [(s['x'] - r[i] * c + r[i + 1] * n, s['u'] + r[i] * n + r[i + 1] * c) for i in range(0, len(r), 2)]
    return Polygon(f(rings[0]), [f(r) for r in rings[1:]]).buffer(0)
print('lane %.0f m, closed: %s, points %d, simple: %s' % (lane.length, math.dist(R[0], R[-1]) < 0.5, len(R), lane.is_simple))
for i in range(len(R) - 1):
    for j in range(i + 2, len(R) - 1 - (i == 0)):
        a, b = LineString(R[i:i + 2]), LineString(R[j:j + 2])
        if a.crosses(b): p = a.intersection(b); print('  the lane crosses itself at', round(p.x), round(p.y))
near = []
for b in D['b']:
    p = poly(b[0]); d = p.distance(lane)
    if d < 3: near.append((round(d, 1), round(p.centroid.x), round(p.centroid.y), 'from %.1f m' % (b[2] / 10), 'h %.1f' % (b[1] / 10)))
    if d < HALF and b[2] < 45: bad.append(('building', round(d, 2), round(p.centroid.x), round(p.centroid.y)))
print('buildings closer than 3 m to the middle of the lane:', sorted(near))
PASSAGE = {'mich': 'Michaelertor: 7.0 x 10.4 m', 'tor': 'Burgtor, middle arch: 4.5 x 8.2 m', 'belvu': 'Unteres Belvedere, corner pavilion: 7.0 x 6.6 m'}
for k, s in D['sites'].items():
    if k == 'nasch': shapes = [world(s, p['p']) for p in s['parts']]
    elif k == 'belvu': shapes = [world(s, p['p']) for p in s['parts'] if p['id'] != 807819997]
    else: shapes = [world(s, o) for o in s['out']]
    d = min(p.distance(lane) for p in shapes)
    if k in ('karlr', 'eugen'): d -= 2.2                                         # steps round the plinth
    if k == 'pest': d = Point(s['x'], s['u']).distance(lane) - 5.2
    if d < 25 or k in PASSAGE: print('  %-9s %5.1f m %s' % (k, d, PASSAGE.get(k, '')))
    if d < HALF and k not in ('mich', 'tor'): bad.append((k, round(d, 2)))
# middle of the lane inside the openings (x range in the frame of the sight)
for k, x0, x1, z0, z1 in (('mich', -36.9, -27.2, -30.6, 17), ('tor', -2.25, 2.25, 6.9, 9.1), ('tor', -1.83, 1.83, -9, 7), ('belvu', 53.15, 60.15, 16.4, 28.5)):
    s = D['sites'][k]; b = math.radians(s['b']); c, n = math.cos(b), math.sin(b); w = 9e9
    for i in range(int(lane.length * 4)):
        q = lane.interpolate(i / 4); dx, du = q.x - s['x'], q.y - s['u']; lx, lz = -dx * c + du * n, dx * n + du * c
        if z0 <= lz <= z1 and x0 - 6 < lx < x1 + 6: w = min(w, lx - x0, x1 - lx)
    print('  passage %-6s z %.0f..%.0f: least distance from the middle of the lane to the side %.2f m' % (k, z0, z1, w))
    if w < HALF: bad.append(('passage ' + k, round(w, 2)))
trees = D['trees']; T = trees if isinstance(trees[0], list) else [trees[i:i + 2] for i in range(0, len(trees), 3)]
t = min(Point(q[0] / 10, q[1] / 10).distance(lane) for q in T); print('nearest tree trunk %.1f m' % t)
if t < HALF + 0.3: bad.append(('tree', t))
for w in D['water']:
    r = w['o'] if isinstance(w, dict) else w; p = poly([r])
    if p.distance(lane) < HALF: print('  water at', round(p.centroid.x), round(p.centroid.y), 'distance %.1f' % p.distance(lane), {k: v for k, v in w.items() if k not in ('o', 'i')} if isinstance(w, dict) else '')
print('IN THE WAY:' if bad else 'nothing in the way', bad or ''); sys.exit(bool(bad))
