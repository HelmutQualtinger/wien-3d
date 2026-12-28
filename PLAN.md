# Wiener Innenstadt in 3D mit Ergometer-Rennen

Plan, Stand 28.12.2026, 12:49 Uhr

## Ziel

Ein three.js-Modell der Wiener Innenstadt bis zur Zweierlinie, mit einer Ergometer-Rennkonfiguration wie in Manhattan und Vegas. Grundlage sind OSM-Daten, die wichtigen Sehenswürdigkeiten werden eigens modelliert.

## Gebiet

- Innere Stadt mit Ring und Donaukanal
- Außengrenze: Universitätsstraße, Landesgerichtsstraße, Auerspergstraße, Museumstraße, Getreidemarkt
- Erweitert, damit Karlskirche, Votivkirche, Messepalast, Urania und Ringturm ganz enthalten sind

## Schritte

| Nr. | Schritt | Inhalt |
|---|---|---|
| 1 | Vorlage | Navigation, Fahrphysik, Widerstandsregel, Ergometer-Anbindung und Rennmodus aus Manhattan und Vegas übernehmen |
| 2 | OSM-Daten | Gebäude, Straßen, Parks, Wasser, Bäume und Straßenbahngleise einmal laden, lokal speichern und umwandeln |
| 3 | Sehenswürdigkeiten | Eigene Modelle am echten Grundriss, mit recherchierten Maßen |
| 4 | Rennstrecke | Rundkurs auf echten Straßen mit dem Ring als Rückgrat |
| 5 | Prüfung | Browsertest, Screenshots, simulierte Rennfahrt, Bildrate |
| 6 | Dokumentation | Kurze Projektbeschreibung und Startanleitung |

## Sehenswürdigkeiten mit eigenem Modell

| Bereich | Objekte |
|---|---|
| Ring | Staatsoper, Kunsthistorisches Museum, Naturhistorisches Museum, Parlament, Rathaus, Burgtheater, Universität, Börse |
| Hofburg | Hofburg mit Neuer Burg und Heldenplatz, Michaelertrakt mit Michaelertor |
| Altstadt | Stephansdom, Pestsäule am Graben, Maria am Gestade |
| Donaukanal | Ringturm, Urania |
| Außerhalb des Rings | Karlskirche, Votivkirche, Messepalast (MuseumsQuartier) |

## Datenbasis

| Kennzahl | Wert |
|---|---|
| Gebäude im abgefragten Rechteck | 6.026 |
| Zusätzliche Gebäudeteile | 892 |
| Gebäude mit Höhe oder Stockwerkszahl | 5.137 (rund 85 %) |
| Gebäude mit zu schätzender Höhe | 889 |

Das Rechteck reicht über die Zweierlinie hinaus. In der fertigen Szene können es weniger Gebäude sein.

## Prüfungen

- Strecke führt nicht durch Gebäude oder Modelle (Prüfung per Skript)
- Seite lädt ohne Konsolenfehler
- Screenshot jeder Sehenswürdigkeit, verglichen mit dem echten Aussehen
- Rennen startet und lässt sich simuliert fahren
- Ein echtes Ergometer steht für den Test nicht zur Verfügung

## Annahmen

- „pestsäulse michaelitor“ bezeichnet zwei Objekte: Pestsäule und Michaelertor
- „Museen“ sind das Kunsthistorische und das Naturhistorische Museum samt Maria-Theresien-Platz
- Vegas und Manhattan bleiben unverändert
- Rangliste und Besucherzähler bleiben von Vegas und Manhattan getrennt
- Es wird nichts committet oder veröffentlicht

## Stand und Zeitrahmen

- Erledigt: OSM-Daten und Geländekacheln geladen
- Offen: Umwandlung der Daten, Modelle, Rennstrecke, Seite, Prüfung
- Voraussichtlich fertig: 28.12.2026, etwa 13:15 bis 13:45 Uhr (Schätzung)
