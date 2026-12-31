#!/usr/bin/env python3
"""src/page.html + src/*.js + wien_data.json -> wien.html (one page, opens from file:// too). Usage: python3 tools/build_page.py"""
import json, math, os
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
rd = lambda p: open(os.path.join(root, p), encoding='utf-8').read()
page, data = rd('src/page.html'), rd('wien_data.json')
r = json.loads(data)['route']
km = sum(math.dist(a, b) for a, b in zip(r, r[1:])) / 10000
sights = ''.join(rd('src/' + f) for f in ('sights_kit.js', 'figures.js', 'tack.js', 'sights_ring.js', 'sights_church.js', 'sights_hofburg.js', 'sights_belvedere.js', 'sights_more.js', 'sights_burggarten.js', 'sights_kirchen.js', 'sights_innen.js', 'reindl.js', 'pilgram.js', 'wienzeile.js', 'neugasse.js', 'statue.js', 'sights_prater.js') if os.path.exists(os.path.join(root, 'src', f)))
for mark, text in {'GROUND': rd('src/wienzeile_data.js') + rd('src/neugasse_data.js') + rd('src/ground.js'), 'LANDMARKS': rd('src/sights_list.js'), 'HOUSES': rd('src/houses.js') + rd('src/frescoes.js'), 'NATURE': rd('src/nature.js'), 'BRIDGES': rd('src/bridges.js'), 'SHIPS': rd('src/ships.js'), 'SIGHTS': sights, 'PLACE': rd('src/place.js'),
                   'LIGHT': rd('src/light.js'), 'LABELS': rd('src/labels.js'), 'FX': rd('src/slogan_font.js') + rd('src/fx.js') + rd('src/assange_photo.js') + rd('src/hover.js') + rd('src/video.js'), 'TRAMS': rd('src/trams.js'), 'DATA': data.replace('<', '\\u003c')}.items():
    assert page.count('/*@@%s@@*/' % mark) == 1, mark
    page = page.replace('/*@@%s@@*/' % mark, text.rstrip('\n'))
page = page.replace('@@KM@@', '%.1f' % km)
open(os.path.join(root, 'wien.html'), 'w', encoding='utf-8').write(page)
print('wien.html %.2f MB, lap %.2f km' % (len(page.encode()) / 1e6, km))
