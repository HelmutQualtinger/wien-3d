# CLAUDE.md

`wien.html` is generated: edit `src/` and run `python3 tools/build_page.py`. Conventions (navigation, sky, ride) come from `../vegas.html`; see `../CLAUDE.md`.

- Units: scene 1 = 100 m, no vertical exaggeration. Local frame x east, u north, origin 48.208 / 16.367; `wien_data.json` holds integer decimetres.
- Final route: key `route` in `wien_data.json` (embedded in `wien.html`). `route_raw.json` is only the input of `tools/build_data.py`, which shifts the lane.
- Sights: list in `src/sights_list.js`, models `BUILD.<key>(G, S, L)` in `src/sights_*.js`, in metres in their own frame (x right, z to the front, y up), helpers in `src/sights_kit.js`. Footprints under a sight are dropped in `tools/build_data.py` (`DROP`).
- Bronze figures (the three monuments): `src/figures.js` (`FIG`: lofted horses, riders, persons); the equestrian poses are pixel coordinates read off side-view photographs.
- Passages of the lane: Michaelertor, Äußeres Burgtor, Unteres Belvedere, one Hofburg wing. Run both route checks after changing a sight or the route.
- Ride physics and resistance rule must stay identical to `../vegas.html`, Manhattan and `~/roma/roma3d.html`.
- Texts: English in `src/page.html`, translations in `i18n.js`; the English key must match exactly.
- Keep Vienna separate: write nothing into the Vegas or Manhattan files or lists.
- Rivers: `tools/build_data.py` fills the terrain grid to bank height and cuts the exact channel out of the drawn ground (`cut`, `bank`); do not lower the grid there. Bridges are `decks`; `roadY` returns the deck height on them, `roadY(x, u, true)` the ground below. Drawn in `src/bridges.js`.
