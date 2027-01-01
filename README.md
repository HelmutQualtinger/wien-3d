# Wien, Innere Stadt: 3D-Modell mit Ergometer-Rennen

Three.js-Modell der Wiener Innenstadt bis zur Zweierlinie, nach Süden erweitert bis zum Belvedere, nach Osten über den Donaukanal bis in den Prater. Aufbau, Bedienung und Rennmodus wie `../vegas.html`.

## Ansichten

| Sehenswürdigkeit | Tag | Nacht |
|---|---|---|
| Stephansdom mit Südturm | ![Stephansdom mit Südturm bei Tag](screenshots/stephansdom-tag.jpg) | ![Stephansdom mit Südturm bei Nacht](screenshots/stephansdom-nacht.jpg) |
| Oberes Belvedere | ![Oberes Belvedere bei Tag](screenshots/oberes-belvedere-tag.jpg) | ![Oberes Belvedere bei Nacht](screenshots/oberes-belvedere-nacht.jpg) |
| Unteres Belvedere | ![Unteres Belvedere bei Tag](screenshots/unteres-belvedere-tag.jpg) | ![Unteres Belvedere bei Nacht](screenshots/unteres-belvedere-nacht.jpg) |

## Start

```bash
cd ~/Vegas/WienInnenstadt
python3 -m http.server 8231 --bind 127.0.0.1
```

Danach `http://127.0.0.1:8231/wien.html` öffnen. three.js wird von unpkg geladen, eine Internetverbindung ist also nötig.

| Parameter | Wirkung |
|---|---|
| `?ride=sim` | Rennen als Simulation, auch wenn ein Ergometer erreichbar ist |
| `?circle=1` | Die Kamera umkreist den Fahrer (wie Taste R) |
| `?smart=1` | Smarte Kamera (wie Taste S während der Fahrt oder der Schalter im Fenster „Ansicht“): mindestens 25 m hinter dem Fahrer und rund 12 m hoch, Fahrer in der Bildmitte, der Zeppelin mit der Rangliste voraus im Bild; bei nachgebauten Sehenswürdigkeiten schwenkt sie zur Seite und verweilt |
| `?at=5350` | Die Fahrt beginnt bei diesem Streckenmeter (5350: vor der Tegetthoff-Säule) |
| `?night=1` | Nachtansicht |
| `?speed=3600` | Zeitraffer des Himmels in Sekunden pro Sekunde: 60, 600 oder 3600 (1 h/s); schaltet die Zeitsteuerung des Himmels ein |
| `?slogan=Servus//Wien` | Das Feuerwerk am Rathausplatz schreibt diesen Text in Schreibschrift in den Himmel, Zeile für Zeile von links nach rechts; `//` trennt die Zeilen, die erste steht oben (höchstens 6 Zeilen zu 60 Zeichen). Schrift: Great Vibes (SIL OFL). Derselbe Text steht dann in Gold auf Rot auf den vier FPÖ-Fahnen (Parlament, Stephansdom, Bundeskanzleramt, Präsidentschaftskanzlei) |
| `?lang=de` | Sprache (en, de, it, fr, ru) |
| `?plainhouses` | Häuser ohne Fassaden, nur zum Messen der Bildrate |

Beim Feuerwerk am Rathausplatz erklingt der Donauwalzer (An der schönen blauen Donau, Johann Strauss; Aufnahme der United States Marine Band, gemeinfrei, über Wikimedia Commons), sobald man einmal geklickt hat; das Radio schweigt solange. Abschalten mit dem Haken „Sound effects“.

## Als App

https://helmutqualtinger.github.io/wien-3d/app.html installiert die Seite auf Android, iPhone, iPad und Mac (`manifest.webmanifest`, `sw.js`). Nach dem ersten Start mit Netz läuft sie offline; Radio, Video und Wetter brauchen Netz. Web Bluetooth (Ergometer) gibt es auf iPhone und iPad nicht.

## Inhalt

- Kleine Neugasse (4. Bezirk) bis zum Mittersteig: Häuser mit Höhen, Stockwerken und Baujahr aus den Daten der Stadt Wien (data.wien.gv.at, CC BY 4.0); einzelne Fassaden nach Fotos, die übrigen zeittypisch.

- 7.167 Gebäude aus OpenStreetMap mit prozeduralen Fassaden (Gründerzeit, Jugendstil, modern), dazu Straßen, Straßenbahngleise, Bäume, Wasser und Gelände.
- 58 eigene Modelle der Sehenswürdigkeiten auf den OSM-Grundrissen.
- Donaukanal und offener Wienfluss mit Ufermauern, darüber 19 Brücken und Stege aus den OSM-Daten.
- Prater: Riesenrad, Praterturm, Wurstelprater mit 94 Fahrgeschäften (24 an den Plätzen aus OpenStreetMap, die Formen frei gestaltet), der Wald an der Hauptallee, Bahnhof Praterstern mit der Bahn nach Norden und die Tegetthoff-Säule.
- Rundkurs von 19,20 km auf gelber Spur, 159 bis 194 m Seehöhe, steilste 100 m 5,6 %. An der Wienzeile führt er bis zur Station Pilgramgasse (rechte Wienzeile hin, über die Pilgrambrücke, linke Wienzeile zurück). Über die Praterstraße geht es zum Praterstern, am Riesenrad und am Praterturm vorbei durch den Wurstelprater, die Hauptallee hinauf zur Tegetthoff-Säule und über die Aspernbrücke zurück.

## Rennen

Bereich "Ergometer" öffnen: per Bluetooth verbinden oder ohne Gerät als Simulation starten (Pfeiltasten auf/ab, mit Umschalttaste in 5-km/h-Schritten, Esc beendet).
Fahrphysik und Widerstandsregel sind unverändert aus `vegas.html` übernommen.

## Neu bauen

```bash
python3 -I tools/splice_prater.py data_raw/osm_all.json route_raw.json                                       # Praterschleife (nur auf einer Strecke ohne sie)
python3 -I tools/build_data.py data_raw/osm_all.json data_raw/terrain_tiles route_raw.json wien_data.json   # braucht numpy, Pillow, shapely
python3 tools/build_page.py                                                                               # erzeugt wien.html
python3 -I tools/check_route.py wien_data.json                                                            # Spur gegen die Daten
node tools/check_lane.cjs <Pfad zu puppeteer-core> http://127.0.0.1:8231/wien.html                         # Spur gegen die gezeichnete Szene
```

Quellen und Lizenzen: `ATTRIBUTION.md`.
