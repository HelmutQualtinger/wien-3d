#!/usr/bin/env python3
"""Joins the two Overpass extracts without duplicates. Usage: python3 -I tools/merge_osm.py data_raw/osm.json data_raw/osm_sued.json data_raw/osm_all.json"""
import json, sys
a, b = (json.load(open(p, encoding='utf-8')) for p in sys.argv[1:3])
seen = {(e['type'], e['id']) for e in a['elements']}
new = [e for e in b['elements'] if (e['type'], e['id']) not in seen]
a['elements'] += new
json.dump(a, open(sys.argv[3], 'w', encoding='utf-8'))
print(len(a['elements']), 'elements,', len(new), 'added')
