#!/usr/bin/env python3
"""Closed loop for the ergometer race over the OpenStreetMap street graph (one-way rules are ignored: the streets are closed for the race).

Usage: python3 -I tools/build_route.py data_raw/osm_all.json route_raw.json
"""
import collections, heapq, json, math, re, sys

src, dst = sys.argv[1:3]
LAT0, LON0, LAT_S = 48.208, 16.367, 48.1945
OU = (LAT_S - LAT0) * 111132.0
# waypoints (lat, lon), and the street names preferred on the leg that ends there
WAY = [((48.21020, 16.36105), None),                                     # Universitaetsring between Rathaus and Burgtheater
       ((48.21395, 16.36060), r'Universitätsring|Schottenring|Universitätsstraße'),
       ((48.21430, 16.35850), r'Universitätsstraße'),
       ((48.21490, 16.36060), r'Rooseveltplatz|Garnison|Frankgasse'),       # in front of the Votivkirche
       ((48.21640, 16.37000), r'Schottenring'),                          # Boerse, Ringturm
       ((48.21330, 16.37380), r'Franz-Josefs-Kai'),
       ((48.21260, 16.37050), r'Salztor|Salzgries|Gestade|Passauer|Tiefer Graben|Marienstiege|Concordia'),
       ((48.21130, 16.37080), r'Schwertgasse|Wipplinger'), ((48.21070, 16.37290), r'Wipplinger|Hoher Markt'), ((48.21180, 16.37620), r'Hoher Markt|Rotenturm|Lichtensteg'),
       ((48.21130, 16.38320), r'Franz-Josefs-Kai|Uraniastraße|Julius-Raab'),
       ((48.20800, 16.38150), r'Stubenring'), ((48.20450, 16.37800), r'Parkring'), ((48.20285, 16.37615), r'Parkring|Schubertring'),
       ((48.19735, 16.37960), r'Schwarzenbergplatz|Rennweg'),             # Unteres Belvedere
       ((48.19280, 16.38155), None),   # garden, east walk
       ((48.19110, 16.38090), None),    # south front of the Oberes Belvedere
       ((48.19250, 16.37830), r'Prinz-Eugen-Straße'),
       ((48.19740, 16.37590), r'Prinz-Eugen-Straße'),
       ((48.19885, 16.37330), r'Technikerstraße|Mattiellistraße'), ((48.19864, 16.37145), r'Brucknerstraße|Karlsplatz|Mattiellistraße|Technikerstraße'),
       ((48.19985, 16.36680), r'Karlsplatz|Resselgasse|Treitlstraße|Wiedner Hauptstraße|Operngasse'), ((48.19780, 16.36270), r'Rechte Wienzeile|Treitlstraße|Operngasse'),
       ((48.19690, 16.35960), r'Rechte Wienzeile|Kettenbrückengasse'), ((48.19800, 16.36160), r'Linke Wienzeile|Kettenbrückengasse'),
       ((48.20060, 16.36620), r'Friedrichstraße|Linke Wienzeile|Getreidemarkt'),   # Naschmarkt, Secession
       ((48.20230, 16.36990), r'Operngasse|Opernring|Kärntner Straße|Friedrichstraße'),
       ((48.20790, 16.37190), r'Kärntner Straße|Stock-im-Eisen'), ((48.20870, 16.36980), r'Graben|Stephansplatz|Stock-im-Eisen'),
       ((48.20820, 16.36720), r'Graben|Kohlmarkt'), ((48.20735, 16.36555), r'Michaeler|In der Burg|Burg'),
       ((48.20600, 16.36330), r'In der Burg|Heldenplatz|Burg'), ((48.20535, 16.36245), r'Heldenplatz|Burg'),
       ((48.20440, 16.36050), r'Maria-Theresien-Platz'), ((48.20380, 16.35960), r'Maria-Theresien-Platz|Museumsplatz'),
       ((48.20560, 16.35780), r'Museumsplatz|Museumstraße|Museumsstraße|Volksgartenstraße|Burggasse'),
       ((48.20620, 16.36010), r'Bellaria|Hansenstraße|Volksgarten'),
       ((48.20820, 16.36010), r'Dr\.-Karl-Renner-Ring|Burgring|Universitätsring'), ((48.21020, 16.36105), r'Dr\.-Karl-Renner-Ring|Universitätsring')]
OK = {'primary': .6, 'secondary': .6, 'tertiary': .8, 'unclassified': 1, 'residential': 1.2, 'living_street': 1.2, 'pedestrian': 1, 'primary_link': .8, 'secondary_link': .8, 'tertiary_link': .9, 'service': 2.5, 'footway': 3.5, 'path': 3.5, 'cycleway': 3.5, 'steps': 4}


def proj(lat, lon):
    return (lon - LON0) * 111320 * math.cos(math.radians(lat)), (lat - LAT0) * 111132 - OU


pos, adj = {}, collections.defaultdict(list)
for e in json.load(open(src))['elements']:
    t = e.get('tags') or {}
    hw = t.get('highway')
    if e.get('type') != 'way' or hw not in OK or t.get('area') == 'yes' or t.get('indoor') == 'yes' or t.get('tunnel') == 'yes' or str(t.get('layer', '0')).startswith('-'):
        continue
    ids, g = e.get('nodes', []), e.get('geometry', [])
    if hw == 'steps' and not (g and g[0]['lat'] < 48.1972 and 16.3775 < g[0]['lon'] < 16.3835):   # steps only as ramps in the Belvedere garden
        continue
    for (a, pa), (b, pb) in zip(zip(ids, g), zip(ids[1:], g[1:])):
        pos[a], pos[b] = proj(pa['lat'], pa['lon']), proj(pb['lat'], pb['lon'])
        w, nm = math.dist(pos[a], pos[b]), str(t.get('name', ''))
        adj[a].append((b, w, nm, OK[hw])); adj[b].append((a, w, nm, OK[hw]))
seen, big = set(), []
for k in pos:
    if k not in seen:
        seen.add(k); st, comp = [k], [k]
        while st:
            for m, *_ in adj[st.pop()]:
                if m not in seen:
                    seen.add(m); st.append(m); comp.append(m)
        big = max(big, comp, key=len)
big = set(big)


def near(p, pref):
    named = [k for k in big if (not pref or any(re.search(pref, n) for _, _, n, _ in adj[k]))]
    return min(named or big, key=lambda k: math.dist(pos[k], p) * (1 + min(f for *_, f in adj[k])))


def leg(a, b, pref, prev0):
    best, back, pq = {(a, prev0): 0}, {}, [(0, a, prev0 or 0)]
    best = {(a, prev0 or 0): 0}
    while pq:
        cost, k, p = heapq.heappop(pq)
        if cost > best.get((k, p), 1e18):
            continue
        if k == b:
            path, s = [], (k, p)
            while s != (a, prev0 or 0):
                path.append(s[0]); s = back[s]
            return path[::-1]
        for k2, w, nm, f in adj[k]:
            if k2 == p:
                continue
            pen = 0
            if p:
                v1 = (pos[k][0] - pos[p][0], pos[k][1] - pos[p][1]); v2 = (pos[k2][0] - pos[k][0], pos[k2][1] - pos[k][1])
                ang = abs(math.atan2(v1[0] * v2[1] - v1[1] * v2[0], v1[0] * v2[0] + v1[1] * v2[1]))
                pen = 2000 if ang > math.radians(140) else 60 if ang > math.radians(70) else 15 if ang > math.radians(35) else 0
            nc = cost + w * (1 if pref and re.search(pref, nm) else 2) * f + pen
            if nc < best.get((k2, k), 1e18):
                best[(k2, k)] = nc; back[(k2, k)] = (k, p); heapq.heappush(pq, (nc, k2, k))
    sys.exit('no route')


start = near(proj(*WAY[0][0]), WAY[1][1])
path = [start]
for i, (p, pref) in enumerate(WAY[1:], 1):
    b = start if i == len(WAY) - 1 else near(proj(*p), pref)
    if b != path[-1]:
        path += leg(path[-1], b, pref, path[-2] if len(path) > 1 else None)
pts = [pos[k] for k in path]
i = 0
while i < len(pts):                                   # cut out small detours (over a traffic island, round a junction)
    run, cut = 0, None
    for j in range(i + 1, len(pts)):
        run += math.dist(pts[j - 1], pts[j])
        if run > 170:
            break
        if j > i + 1 and run > 40 and math.dist(pts[i], pts[j]) < 0.3 * run:
            cut = j
    if cut:
        del pts[i + 1:cut]
    i += 1
L = sum(math.dist(a, b) for a, b in zip(pts, pts[1:]))
last, run = None, 0
for a, b in zip(path, path[1:]):
    nm = next((n for k, _, n, _ in adj[a] if k == b), '')
    if nm != last:
        if last is not None: print('  %5.0f m  %s' % (run, last or '(unnamed)'))
        last, run = nm, 0
    run += math.dist(pos[a], pos[b])
print('  %5.0f m  %s' % (run, last)); print('length %.0f m, %d points' % (L, len(pts)))
json.dump({'pts': [[round(x, 2), round(u, 2)] for x, u in pts]}, open(dst, 'w'))
