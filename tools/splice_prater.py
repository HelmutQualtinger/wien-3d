#!/usr/bin/env python3
"""Puts the Prater loop into the raw route: from the Kai over the Schwedenbrücke and the Praterstraße to the Praterstern, round it to the Riesenrad, over the footpaths to the Praterturm, up the Hauptallee to the Tegetthoff column, and home over the Aspernbrücke.

Usage: python3 -I tools/splice_prater.py data_raw/osm_all.json route_raw.json
(the graph search is that of tools/build_route.py; a route that already has the loop is left alone)
"""
import json, math, os, sys

src, dst = sys.argv[1:3]
R = json.load(open(dst))['pts']
if max(x for x, u in R) > 1900:
    sys.exit('the route already goes to the Prater')
code = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'build_route.py'), encoding='utf-8').read()
code = code[:code.index('start = near(')].replace("src, dst = sys.argv[1:3]", '')
exec(code)
A = min(range(len(R)), key=lambda i: math.dist(R[i], (868, 1906)))        # the Kai at the Schwedenbrücke
B = min(range(len(R)), key=lambda i: math.dist(R[i], (1172, 1847)))       # south of the Aspernbrücke
assert A < B and math.dist(R[A], (868, 1906)) < 15 and math.dist(R[B], (1172, 1847)) < 15
# waypoints in the local frame (metres), and the street names preferred on the leg that ends there
def through(start, way):
    path = [start]
    for p, pref in way:
        k = near(p, pref)
        if k != path[-1]:
            path += leg(path[-1], k, pref, path[-2] if len(path) > 1 else None)
    return path


ALLEE, STERN = r'Hauptallee', r'Ausstellungsstraße|Praterstern|Riesenradplatz|Hauptallee'
kai = through(near(tuple(R[A]), None), [((897, 1985), r'Schwedenbrücke'), ((1200, 2165), r'Praterstraße'), ((1720, 2590), r'Praterstraße')])


def shortest(start, to):
    """any way will do, the shortest one"""
    ways = {k: list(v) for k, v in adj.items()}
    for k, v in ways.items():
        adj[k] = [(m, w, nm, 1) for m, w, nm, f in v]
    path = through(start, [(to, None)])
    for k, v in ways.items():
        adj[k] = v
    return path


# the Prater loop is put together from the column over the Hauptallee to the Riesenrad and back to the column, and then ridden the other way round
south = shortest(kai[-1], (1933, 2465))                                           # south of the station
allee = through(south[-1], [((2162, 2286), ALLEE), ((2420, 2085), ALLEE)])
# between the Hauptallee, the Praterturm and the Riesenrad the footpaths are the ones to take, not the streets
streets = {k: list(v) for k, v in adj.items()}
for k, v in streets.items():
    adj[k] = [(m, w, nm, 0.6 if f == 3.5 else 2 * f) for m, w, nm, f in v]
walk = through(allee[-1], [((2532, 2212), None), ((2152, 2519), None), ((2132, 2540), None)])
for k, v in streets.items():
    adj[k] = v
north = through(walk[-1], [((1720, 2590), STERN + r'|Praterstraße')])
home = through(kai[-1], [((1200, 2165), r'Praterstraße'), ((1188, 1940), r'Praterstraße|Aspernbrücke'), (tuple(R[B]), r'Aspernbrücke|Franz-Josefs-Kai|Uraniastraße')])
assert north[-1] == kai[-1]
loop = north[::-1] + walk[::-1][1:] + allee[::-1][1:] + south[::-1][1:]
new = [[round(pos[k][0], 2), round(pos[k][1], 2)] for k in kai + loop[1:] + home[1:]]
L = lambda q: sum(math.dist(a, b) for a, b in zip(q, q[1:]))
print('loop %.0f m instead of %.0f m' % (L(new), L(R[A:B + 1])))
json.dump({'pts': R[:A + 1] + new[1:-1] + R[B:]}, open(dst, 'w'))
