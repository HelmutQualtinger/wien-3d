#!/usr/bin/env python3
"""Sketchfab download (GLB) of "WHITE STALLION" by arifxten3d -> horse_data.js. Run from the project folder:
python3 -I tools/build_horse_data.py data_raw/horse/white_stallion.glb
Only the clips the ride uses are kept; textures 1024 px WebP, geometry meshopt compressed, no triangle removed."""
import base64, json, os, struct, subprocess, sys, tempfile
KEEP = ['IDLE_BREATHING', 'IDLE_HEAD_NOD', 'PAW_GROUND', 'WALK_FORWARD', 'TROT_FORWARD', 'CANTER_FORWARD', 'GALLOP_FORWARD']
d = open(sys.argv[1], 'rb').read()
n = struct.unpack('<I', d[12:16])[0]
g, rest = json.loads(d[20:20 + n]), d[20 + n:]
g['animations'] = [a for a in g['animations'] if a['name'] in KEEP]
assert len(g['animations']) == len(KEEP)
j = json.dumps(g).encode()
j += b' ' * (-len(j) % 4)
with tempfile.TemporaryDirectory() as t:
    a, b = os.path.join(t, 'a.glb'), os.path.join(t, 'b.glb')
    open(a, 'wb').write(struct.pack('<4sII', b'glTF', 2, 20 + len(j) + len(rest)) + struct.pack('<I4s', len(j), b'JSON') + j + rest)
    subprocess.run(['npx', '-y', '@gltf-transform/cli', 'optimize', a, b, '--compress', 'meshopt', '--texture-compress', 'webp', '--texture-size', '1024',
                    '--simplify', 'false', '--flatten', 'false', '--join', 'false'], check=True, stdout=subprocess.DEVNULL, cwd=t)
    open('horse_data.js', 'w').write('window.HORSE_GLB="' + base64.b64encode(open(b, 'rb').read()).decode() + '";\n')
print('horse_data.js %.1f MB' % (os.path.getsize('horse_data.js') / 1e6))
