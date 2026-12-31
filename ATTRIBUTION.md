# Attribution

## Map and terrain

- Buildings, streets, tram tracks, trees, water, footprints of the sights: © OpenStreetMap contributors, ODbL (https://www.openstreetmap.org/copyright). `wien_data.json` is derived from this data and stays under the ODbL.
- Heights: AWS Open Data "Terrain Tiles" (https://registry.opendata.aws/terrain-tiles/); source for Austria: digital elevation model of data.gv.at, CC BY 4.0.

## Sights and houses

All sights are procedural models written for this project. No third-party building models are used. The facades of the other houses are patterns, not the real facades.

## Photograph in the card of the Assange statue

- "Julian Assange at 2025 Cannes The Six Billion Dollar Man Photocall 3 (cropped)" by Kacy Bao, https://commons.wikimedia.org/wiki/File:Julian_Assange_at_2025_Cannes_The_Six_Billion_Dollar_Man_Photocall_3_(cropped).jpg, CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/). Changed: reduced to 250 px (`src/assange_photo.js`).

## Rider (taken over from `../vegas.html`) and horses

- "Cyclist - racing position - free 3d printable" by Andy woodhead, https://sketchfab.com/3d-models/cyclist-racing-position-free-3d-printable-f97acacd76be484dbf0243d82f6a1c44, CC BY 4.0. Changed: base, chain and lower legs removed, meshes decimated, recoloured.
- "WHITE STALLION Ultra- Realistic Animated Horse" by arifxten3d, https://sketchfab.com/3d-models/4a9d0e5a64b84ce69771b7e6f820baba, CC BY 4.0 (the two Lipizzaner; `horse_data.js`, built by `tools/build_horse_data.py`). Changed: 7 of 140 animations kept, textures 1024 px WebP, mesh compressed.

CC BY 4.0: https://creativecommons.org/licenses/by/4.0/

## Sky

- Messier photographs: NASA, ESA, STScI and others; the credit is shown in the photo window, full list in `../ATTRIBUTION.md`. Photos of the Sternwarte Huchenfeld are only linked, not copied.
- Milky Way: "Deep Star Maps 2020", NASA/Goddard Space Flight Center Scientific Visualization Studio, Gaia DR2: ESA/Gaia/DPAC, Ernie Wright.
- Stars: d3-celestial by Olaf Frohn (BSD-3-Clause).

## Software and live data

- three.js (MIT), loaded from unpkg.
- Temperature: Open-Meteo (CC BY 4.0).
- Radio: streams of the ORF, played from the broadcaster's server, and the user station "falco-efgu" of laut.fm ("Falco Radio"), played from laut.fm.
