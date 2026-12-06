# Zug Simulator 0.1

Lokaler Browserprototyp ohne Cloudflare, Backend oder Live-Anbindung. In SPCK Repository klonen und index.html in der Vorschau öffnen.

## Umfang
Zwei schematische Modellkorridore Köln–Frankfurt (Schnellfahrstrecke und Rheinkorridor über Koblenz/Mainz), 21 Stationen und 257 fiktive Tagesfahrten inklusive Nachtzug-Demos. Keine Güterzüge. Simulationsuhr ab 06:00, Zugmonitor, Abfahrtstafeln, modellierte Betriebsstörungen, Verspätungen und vereinfachte Disposition. Zoom und Pan.

## Grenzen
Noch keine Originalfahrpläne. Keine echten Signal- oder Gleispläne, keine reale Betriebssteuerung, keine Live-Daten. Modellzeiten und Kapazitäten sind Annahmen. Fahrzeugumlauf und Personalplanung fehlen. Umleitungen und Prognosen sind vereinfacht.

## Tests
node test.js prüft Sperrung, Verspätung, Wiederfreigabe und Tageswechsel. iOS/SPCK noch nicht direkt getestet.

## Nächster Schritt
Öffentliche Sollfahrplandaten mit geprüften Nutzungsbedingungen und Verkehrstagen importieren. DELFI: https://www.opendata-oepnv.de/ht/de/organisation/delfi/startseite
