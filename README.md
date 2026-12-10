# Zug Simulator 0.2

Lokaler Browserprototyp ohne Cloudflare, Backend oder Live-Anbindung. In SPCK Repository klonen und index.html in der Vorschau öffnen.

## Umfang
Zwei schematische Modellkorridore Köln–Frankfurt (Schnellfahrstrecke und Rheinkorridor über Koblenz/Mainz), 21 Stationen und 257 fiktive Tagesfahrten inklusive Nachtzug-Demos. Keine Güterzüge. Simulationsuhr ab 06:00, Zugmonitor, Abfahrtstafeln, modellierte Betriebsstörungen, Verspätungen und vereinfachte Disposition. Zoom und Pan.

## Grenzen
Noch keine Originalfahrpläne. Keine echten Signal- oder Gleispläne, keine reale Betriebssteuerung, keine Live-Daten. Modellzeiten und Kapazitäten sind Annahmen. Fahrzeugumlauf und Personalplanung fehlen. Umleitungen und Prognosen sind vereinfacht.

## Tests
node test.js prüft Sperrung, Verspätung, Wiederfreigabe und Tageswechsel. iOS/SPCK noch nicht direkt getestet.

## Nächster Schritt
Öffentliche Sollfahrplandaten mit geprüften Nutzungsbedingungen und Verkehrstagen importieren. DELFI: https://www.opendata-oepnv.de/ht/de/organisation/delfi/startseite

## Version 0.2
Fahrzeuge werden innerhalb eines simulierten Betriebstags nach Linie und Gegenrichtung zu Modellumläufen verknüpft. Mindestwendezeit 10 Minuten als Annahme. Verspätungen aus vorheriger Fahrt, Soll-/Ist-Fahrplan, Fahrzeug-ID, Folgefahrt und vorzeitige Wenden an gemeinsamen Modellhalten. Keine echten Fahrzeugumlaufpläne oder betriebliche Freigaben.

## Lokaler Fahrplanimport 2026
DELFI GTFS (CC BY 4.0) vom Portal laden, ZIP entpacken. Auf einem Rechner mit Node.js: `node tools/gtfs-convert.js /pfad/zum/gtfs 2026-12-06 fahrplan-2026.json`. Dann JSON im Importdialog öffnen. Nur eindeutig zuordenbare Fahrten mit bekannten Modellhalten werden übernommen; andere werden ausgelassen. Zwischenzeiten ohne Halt werden interpoliert. Ein ausgewählter Betriebstag wird wiederholt, externe Streckenabschnitte fehlen. Echter Feed konnte in der Entwicklungsumgebung nicht heruntergeladen werden; Konverterkern und Import mit synthetischen Testdaten geprüft. Die Demo bleibt standardmäßig aktiv. Kein Cloudflare nötig.

## Fahrplanabdeckung
Die Originaldaten werden automatisch geladen; 5.–31.12.2026 waren beim letzten verifizierten Import enthalten. Der Import ist unvollständig. Köln Messe/Deutz und Köln Hbf sowie die Flughafenbahnhöfe werden im Modell jeweils zusammengefasst. ICE-Zuordnung bei fehlenden Zwischenhalten kann aus der Fahrzeit geschätzt werden und wird gekennzeichnet. Weitere Halte können nur als Sollzeit in den Details erscheinen. Keine exakten Fahrzeugumläufe oder reale Infrastruktursteuerung. Importprotokolle dokumentieren verworfene Kandidaten, darunter auch Fahrten anderer Korridore.

## Version 0.5 – Südwestnetz
130 Modellstationen einschließlich Moselstrecke Koblenz–Trier, Saarstrecke Trier–Saarbrücken, Pfalzstrecke Saarbrücken–Mannheim, Trier–Wasserbillig, Trierer Weststrecke sowie Mainz–Worms–Mannheim. Schematische Darstellung, keine exakten Gleispläne. Der Import erhält Start und Ziel der vollständigen Quellfahrt und modelliert den eindeutig zugeordneten Ausschnitt. Originalzeiten an modellierten Halten, interpolierte Durchfahrtzeiten; nicht jede Fahrtrasse eindeutig aus GTFS bestimmbar. RE 1/11 werden derzeit getrennt simuliert (keine echte Flügelung/Kupplung). Neue Originaldaten erst nach erfolgreichem GitHub-Import verfügbar. Lokale App, kein Cloudflare.

## Version 1.0.8 – Referenzwoche und Nachtbetrieb
Die vorhandenen Sollfahrpläne vom 5.–31.12.2026 bleiben erhalten. Im Setup kann die verkehrsreiche Woche 14.–20.12.2026 ab 00:00 geladen werden, oder ein beliebiger vorhandener Tag mit frei wählbarer Startzeit. Der Kalender wechselt automatisch zum nächsten verfügbaren Tag; die Woche ist ein Einstiegspunkt, kein künstlicher Fahrplanzyklus. In der Referenzwoche wurden 12.459 importierte Fahrplaneinträge gezählt (37 NJ/EN; 10.863 als teilweise abgebildet markiert). Die Zahlen sind keine Vollständigkeitsgarantie. Kein neuer GTFS-ZIP-Import in diesem Update: Download in der Entwicklungsumgebung fehlgeschlagen (DNS). Quellen: https://gtfs.de/de/feeds/ und DELFI e.V., CC BY 4.0. Nachtzugfilter und vier Wetterintensitäten einschließlich Extrem hinzugefügt. Wetterstörungen sind zufällig generierte Modellereignisse, keine realen Infrastrukturprognosen. Öffentliche Personenbahnsteigbezeichnungen für Koblenz und Trier aus DB InfraGO Stationsausstattung ergänzt; Belegung, Gleiszuweisung und Fahrwege bleiben abstrahiert. Der Konverter erkennt zusätzliche Nachtzug-Markennamen; das vorhandene Paket wurde dadurch nicht neu importiert. Neun Motor-Testgruppen sowie Validierung aller sieben importierten Tage erfolgreich; Browser/SPCK nicht direkt getestet.


## Version 1.0.10 – Verknüpfte Betriebsstörungen
Zugstörungen auf freier Modellstrecke erzeugen automatisch eine zugehörige Infrastrukturstörung: Notarzt-/Notfalleinsatz eine Vollsperrung, technische Störung reduzierte Kapazität mit abstraktem Ausweichen, sofern im Modell möglich. Am Bahnhof bleibt das Modellgleis belegt. Feuerwehr, Brand und Personen im Gleis erzwingen eine Vollsperrung; Reparaturen und Oberleitungsstörungen können eingeschränkt oder vollständig sperren. Verknüpfte Störungen werden zusammen beendet; unabhängige Störungen bleiben bestehen. Die Regeln gelten ausschließlich für das vereinfachte Spielmodell und bilden keine reale Fahrdienstleitung, Gleis- oder Schutzbereichsplanung ab.

### Rechte Rheinstrecke
Modellkorridore Köln–Troisdorf–Bonn-Beuel–Neuwied–Koblenz sowie Koblenz–Lahnstein–Rüdesheim–Wiesbaden–Frankfurt mit Rheinquerungen und Flughafenvariante. Die bisherige aggregierte linke Rheinverbindung Andernach–Koblenz bleibt kompatibel; eine gemeinsame physische Blockbelegung der Zufahrten ist noch nicht modelliert. Demo-Verkehr ist ausdrücklich fiktiv; reale RE8/RB27/RB10/RE19/RE9 werden erst über GTFS neu importiert. Karten-Fallbacks sind ungefähre Stationslagen, keine exakten Gleisgeometrien. Quellen: https://rheingaulinie.de/de/fahrplan-strecke und https://www.vrs.de/lis/linie/de%3Anrw%3Arb27%3A .

## Disposition und Fahrzeitreserven
Zugvereinigung wartet ausschließlich am Modellknoten Trier in Richtung Koblenz. Die Rückfahrt kuppelt nur bereits abfahrbereite Zugteile; bei einem fehlenden Zugteil fährt der verfügbare Teil allein. Keine pauschalen automatischen Ausfälle nach 60/120 Minuten; ausdrücklich disponierte Fahrtenden bleiben möglich. Einzelne fehlende Fahrzeuge können im Modell zu einem Fahrtentfall oder einer als Annahme gekennzeichneten Ersatzbereitstellung führen. Verspätete NJ/EN dürfen vorhandene Modellfahrzeitreserven nutzen; bei fehlenden Vergleichsfahrten wird nur bei deutlichem Spielzeitpuffer eine konservative Modellannahme angewandt. Keine verifizierten realen Fahrzeiten oder exakte Infrastrukturabbildung.

## Version 1.0.12 – Disposition und Fahrzeitreserven
Ersatzfahrten aus bestätigten Voll- oder Teilausfällen können ab einem verbleibenden Modellhalt mit frei wählbarer Abfahrt und Zugbezeichnung als eigene Modellfahrt angelegt werden. Das Ersatzfahrzeug ist eine Spielannahme, keine echte Umlauf- oder Personalplanung. Keine doppelten Ersatzfahrten für denselben Ausfall; eine vorgemerkte Vollausfall-Rücknahme ist erst nach Aufhebung der Ersatzfahrt möglich. Fahrzeitreserven für RB/RE sind nicht mehr pauschal je Abschnitt auf 1/2 Minuten begrenzt; weiterhin nur anhand vergleichbarer Fahrplanzeiten, keine echten Fahrzeug-Geschwindigkeitsprofile. Schneefall-Grundfaktoren: 96/90/84/76 Prozent; eigenständige Sperrungen und Kapazitätskonflikte können weiter längere Verspätungen auslösen. Medizinischer Störungsgrund: Notarzteinsatz auf der Strecke. Bei verspäteter Bereitstellung ist der Grund vorbelegt.
