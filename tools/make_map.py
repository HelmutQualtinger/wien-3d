#!/usr/bin/env python3
"""KARTE.pdf and KARTE.html: the whole modelled area with the numbered sights and the race route.

Usage: <venv>/bin/python -I tools/make_map.py wien_data.json data_raw/osm_all.json tools/map_sights.json KARTE.pdf KARTE.html

map_sights.json: [[key, name, x, u], ...] from __wien.LANDMARKS of the German page (metres in the local frame).
"""
import base64, io, json, math, sys, time

import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
from matplotlib.collections import LineCollection, PolyCollection
from matplotlib.lines import Line2D
from matplotlib.patches import Patch, PathPatch
from matplotlib.path import Path

data, osm, sights, pdf, html = sys.argv[1:6]
D, S = json.load(open(data)), json.load(open(sights))
E = json.load(open(osm))['elements']
LAT0, LON0, OU = 48.208, 16.367, (48.1945 - 48.208) * 111132.0
proj = lambda p: ((p['lon'] - LON0) * 111320 * math.cos(math.radians(p['lat'])), (p['lat'] - LAT0) * 111132 - OU)
pts = lambda f: [(a / 10, b / 10) for a, b in zip(f[::2], f[1::2])]

X0, X1, U0, U1 = -1150, 3200, -620, 3420
W, H = 11.69, 16.54
MW = .94
MH = MW * W * (U1 - U0) / (X1 - X0) / H
fig = plt.figure(figsize=(W, H))
ax = fig.add_axes([.03, .945 - MH, MW, MH])
ax.set_xlim(X0, X1); ax.set_ylim(U0, U1); ax.set_xticks([]); ax.set_yticks([]); ax.set_facecolor('#f6f4ef')


def area_patch(outer, holes, **kw):
    v, c = [], []
    for k, r in enumerate([outer] + holes):
        a = sum(p[0] * q[1] - q[0] * p[1] for p, q in zip(r, r[1:] + r[:1]))
        if (a < 0) == (k == 0):
            r = r[::-1]
        v += r + [r[0]]; c += [Path.MOVETO] + [Path.LINETO] * (len(r) - 1) + [Path.CLOSEPOLY]
    ax.add_patch(PathPatch(Path(v, c), **kw))


for p in D['park']:
    area_patch(pts(p[1]), [pts(h) for h in p[2:]], fc='#cfe3bd', ec='none', zorder=1)
T = D['trees']
ax.scatter([v / 10 for v in T[0::3]], [v / 10 for v in T[1::3]], s=.35, c='#9cbf87', linewidths=0, zorder=2)
for w in D['water']:
    holes = w.get('h') or []
    area_patch(pts(w['o']), [pts(h) for h in holes if isinstance(h, list)], fc='#a9cfe6', ec='none', zorder=3)

RING = {'Stubenring', 'Parkring', 'Schubertring', 'Kärntner Ring', 'Opernring', 'Burgring', 'Dr.-Karl-Renner-Ring', 'Universitätsring', 'Schottenring'}
ZWEI = {'Universitätsstraße', 'Landesgerichtsstraße', 'Auerspergstraße', 'Museumstraße', 'Museumsplatz', 'Getreidemarkt', 'Friedrich-Schmidt-Platz'}
CAR = ('primary', 'secondary', 'tertiary', 'residential', 'living_street', 'unclassified', 'trunk', 'primary_link', 'secondary_link', 'tertiary_link')
R = {'maj': [], 'min': [], 'foot': [], 'ring': [], 'zwei': []}
names = {}
for x in E:
    t = x.get('tags') or {}
    h = t.get('highway')
    if x['type'] != 'way' or not h or t.get('tunnel') == 'yes' or 'geometry' not in x:
        continue
    g, n, car = [proj(p) for p in x['geometry']], t.get('name'), h in CAR
    k = 'ring' if n in RING and car else 'zwei' if n in ZWEI and car else 'maj' if h.split('_')[0] in ('primary', 'secondary', 'trunk') else 'min' if car or h == 'pedestrian' else 'foot'
    R[k].append(g)
    if k in ('ring', 'zwei') or n in ('Praterstraße', 'Hauptallee', 'Franz-Josefs-Kai') and k != 'foot' or n == 'Hauptallee':
        names.setdefault((n, k), []).extend(g)
for k, c, lw, z in (('foot', '#d9d4c9', .25, 4), ('min', '#ffffff', .8, 4.1), ('maj', '#ffffff', 1.5, 4.2), ('zwei', '#2f6fb0', 2.2, 4.5), ('ring', '#d9822b', 2.6, 4.6)):
    ax.add_collection(LineCollection(R[k], colors=c, linewidths=lw, zorder=z, capstyle='round'))
ax.add_collection(PolyCollection([pts(r) for b in D['b'] for r in b[0][:1]], facecolors='#cbc4b8', edgecolors='none', zorder=5))
ax.add_collection(LineCollection([pts(t) for t in D['trams']], colors='#8a8a8a', linewidths=.5, zorder=6))
for line in (D['rail'], D['railS']):
    x, u = [q[0] for q in line], [q[1] for q in line]
    ax.plot(x, u, color='#3d3d3d', lw=2.6, zorder=7, solid_capstyle='butt')
    ax.plot(x, u, color='white', lw=1.3, ls=(0, (3, 3)), zorder=7.1)


# footprints of the sights that are own models: the OSM buildings they replace
def rings(x):
    ws = [x] if x['type'] == 'way' else [m for m in x.get('members', []) if m['type'] == 'way' and m.get('role') != 'inner']
    ws = [[proj(p) for p in w['geometry'] if p] for w in ws if w.get('geometry')]
    key, out = lambda p: (round(p[0]), round(p[1])), []
    while ws:
        c = ws.pop(0)
        while key(c[0]) != key(c[-1]):
            for i, w in enumerate(ws):
                if key(w[0]) == key(c[-1]):
                    c = c + w[1:]; break
                if key(w[-1]) == key(c[-1]):
                    c = c + w[::-1][1:]; break
            else:
                break
            ws.pop(i)
        if len(c) > 2:
            out.append(c)
    return out


IDS = [8097595, 8097149, 20165, 11187, 54286, 1937535, 3898175, 3898176, 11101, 1441683, 9858714, 160760218, 29871, 8083399, 212496461, 107803504, 79614060, 9703218, 25371168, 29320733, 187078721, 31313338, 31313348, 5887599]
area = lambda r: abs(sum(p[0] * q[1] - q[0] * p[1] for p, q in zip(r, r[1:] + r[:1]))) / 2


def inside(p, r):
    c = False
    for (ax_, ay), (bx, by) in zip(r, r[1:] + r[:1]):
        if (ay > p[1]) != (by > p[1]) and p[0] < ax_ + (p[1] - ay) * (bx - ax_) / (by - ay):
            c = not c
    return c


B = []
for x in E:
    t = x.get('tags') or {}
    if x['type'] != 'node' and t.get('building', 'no') != 'no' or x.get('id') in IDS and x['type'] != 'node':
        B += [(x['id'], r, area(r)) for r in rings(x)]
own = [r for i, r, _ in B if i in IDS]
# one house under the marker; areas (fair, market, streets of houses), statues and monuments keep the marker only
for key, name, x, u in S:
    if key in ('assange', 'pest', 'wurstel', 'kngasse', 'wagnerh', 'karlr', 'eugen', 'tegett', 'mozart', 'pturm', 'riesen'):
        continue
    hit = [(a, r) for _, r, a in B if inside((x, u), r)]
    if hit:
        own.append(min(hit)[1])
ax.add_collection(PolyCollection(own, facecolors='#b3262e', edgecolors='#6d1218', linewidths=.4, zorder=8))

rt = [(a / 10, b / 10) for a, b in D['route']]
rt.append(rt[0])
km = sum(math.dist(a, b) for a, b in zip(rt, rt[1:])) / 1000
ax.plot(*zip(*rt), color='black', lw=1.3, ls=(0, (4, 2)), zorder=10)

for (n, k), g in names.items():
    g = [p for p in g if X0 + 120 < p[0] < X1 - 120 and U0 + 40 < p[1] < U1 - 40]
    if not g:
        continue
    m = (sum(p[0] for p in g) / len(g), sum(p[1] for p in g) / len(g))
    q = min(g, key=lambda p: math.dist(p, m))
    near = [p for p in g if 40 < math.dist(p, q) < 110]
    a = math.degrees(math.atan2(near[0][1] - q[1], near[0][0] - q[0])) if near else 0
    a = (a + 90) % 180 - 90
    ax.text(q[0], q[1], n, rotation=a, ha='center', va='center', fontsize=6, zorder=11, color={'ring': '#8a4f10', 'zwei': '#1d4a7a'}.get(k, '#444444'),
            bbox=dict(boxstyle='square,pad=.08', fc='#f6f4ef', ec='none', alpha=.75))

# numbered markers; pushed apart where the sights stand close together
P = [[x, u] for _, _, x, u in S]
M = [p[:] for p in P]
GAP = 74
for _ in range(300):
    for i in range(len(M)):
        for j in range(i + 1, len(M)):
            dx, du = M[j][0] - M[i][0], M[j][1] - M[i][1]
            d = math.hypot(dx, du) or 1
            if d < GAP:
                s = (GAP - d) / 2 / d
                M[i][0] -= dx * s; M[i][1] -= du * s; M[j][0] += dx * s; M[j][1] += du * s
for i, (p, m) in enumerate(zip(P, M), 1):
    if math.dist(p, m) > 30:
        ax.plot([p[0], m[0]], [p[1], m[1]], color='#6d1218', lw=.6, zorder=11.5)
        ax.plot(*p, 'o', ms=2, color='#6d1218', zorder=11.6)
    ax.annotate(str(i), m, ha='center', va='center', fontsize=5.8, weight='bold', zorder=12, bbox=dict(boxstyle='circle,pad=.18', fc='white', ec='#6d1218', lw=.8))

bx, bu = X0 + 120, U0 + 120
ax.plot([bx, bx + 500], [bu, bu], color='black', lw=2.5, zorder=13)
ax.text(bx + 250, bu + 30, '500 m', ha='center', fontsize=9, zorder=13)
ax.annotate('N', (X0 + 180, U1 - 100), (X0 + 180, U1 - 340), arrowprops=dict(arrowstyle='-|>', color='black'), ha='center', fontsize=13, weight='bold', zorder=13)

fig.text(.03, .963, 'Wiener Innenstadt bis zum Prater', fontsize=19, weight='bold')
top = .945 - MH - .022
fig.text(.03, top, 'Eigene Modelle (%d)' % len(S), fontsize=13, weight='bold')
rows = math.ceil(len(S) / 4)
step = (top - .072) / rows
for i, (_, name, _, _) in enumerate(S):
    c, q = divmod(i, rows)
    X, Y = .03 + c * .245, top - .008 - (q + 1) * step
    short = name.replace('Wienzeilenhäuser: ', '').replace('Stadtbahnstation', 'Station').replace('Corps de Logis (Weltmuseum, Musikinstrumente)', 'Corps de Logis (Weltmuseum)')
    short = short.replace(' (Otto Wagner)', '') if len(short) > 36 else short
    fig.text(X + .018, Y, str(i + 1), fontsize=7.5, weight='bold', color='#b3262e', ha='right')
    fig.text(X + .023, Y, short, fontsize=7.5)
handles = [Line2D([], [], color='black', lw=1.3, ls=(0, (4, 2)), label='Rennstrecke (%s km)' % ('%.2f' % km).replace('.', ',')),
           Line2D([], [], color='#d9822b', lw=3, label='Ringstraße'), Line2D([], [], color='#2f6fb0', lw=3, label='Zweierlinie'),
           Line2D([], [], color='#8a8a8a', lw=1, label='Straßenbahn'), Line2D([], [], color='#3d3d3d', lw=3, label='Eisenbahn'),
           Patch(color='#b3262e', label='Eigene Modelle'), Patch(color='#cbc4b8', label='Gebäude aus OSM'),
           Patch(color='#cfe3bd', label='Park, Wald, Grünfläche'), Patch(color='#a9cfe6', label='Wasser')]
fig.legend(handles=handles, loc='lower left', bbox_to_anchor=(.02, .022), ncol=5, frameon=False, fontsize=9)
fig.text(.03, .012, 'Kartendaten © OpenStreetMap-Mitwirkende (ODbL). Stand %s Uhr' % time.strftime('%d.%m.%Y, %H:%M'), fontsize=9)

fig.savefig(pdf)
png = io.BytesIO()
fig.savefig(png, format='png', dpi=230)
src = 'data:image/png;base64,' + base64.b64encode(png.getvalue()).decode()
open(html, 'w').write('<!DOCTYPE html><html lang="de"><head><meta charset="utf-8"><title>Karte Wiener Innenstadt</title><style>body{margin:0;background:#e9e6df;text-align:center}img{height:100vh;cursor:zoom-in;background:#fff}img.z{height:auto;width:max(100vw,2600px);cursor:zoom-out}</style></head><body><img alt="Karte der Wiener Innenstadt mit Sehenswürdigkeiten und Rennstrecke" src="' + src + '''" onclick="const r=this.getBoundingClientRect(),x=(event.clientX-r.left)/r.width,y=(event.clientY-r.top)/r.height;this.classList.toggle('z');const q=this.getBoundingClientRect();scrollTo(x*q.width-innerWidth/2,y*q.height-innerHeight/2)"></body></html>''')
print('route %.2f km, %d sights' % (km, len(S)))
