# Experimentelle Funktionen – Smarter Grundriss

Stand: 2026-12-14 · Version: 0.5.0

Community-Rückmeldungen: noch keine („–“). 0.1.0 und 0.2.0 wurden nicht veröffentlicht. Thorsten hat gemeldet, dass ein Editor für Etagen und Räume fehlte (neu in 0.2.0) und dass die Karte die Etagen selbst zeichnen soll, mit einer Oberfläche zum Erstellen, statt seine Fotos zu verwenden (neu in 0.3.0). Außerdem wollte er Raum- und Etagenmaße nachträglich ändern und die Räume mit den Bereichen von Home Assistant verknüpfen (neu in 0.4.0). Danach wünschte er, Räume frei zu zeichnen, auch mit Schrägen (neu in 0.5.0: Vielecke mit schrägen Wänden).

Alle Funktionen sind **noch nicht bestätigt**. Sie wurden mit nachgebauten Testdaten im Browser (Chromium) und das Backend mit der Testumgebung von Home Assistant 2026.2 geprüft, nicht in einer echten Home-Assistant-Installation. Kein Schalter versteckt experimentelle Funktionen. Die Karte kennzeichnet sie mit „Experimentell“; beim Darüberfahren (am Handy beim Antippen) erscheinen ✓ (funktioniert) und ✕ (Fehler). ✕ öffnet https://feedback.meinesmartewelt.de/ in einem Fenster, gesendet wird erst beim Absenden. Nach einer gesendeten Rückmeldung verschwindet das Zeichen an der Bedienstelle (je Benutzer und Version), in den Einstellungen steht dann „Rückmeldung gegeben“.

## Offen (noch zu prüfen)

| Funktion | Schlüssel | Seit | Warum experimentell | Was zu prüfen ist | Community-Rückmeldungen | Status |
|---|---|---|---|---|---|---|
| Etagen als Reiter mit eigener Etagenansicht | `geschoss_reiter` | 0.1.0 | Neu; liest `hass.floors`, `hass.areas`, `hass.entities` und `hass.devices` | 1. Jede Etage aus Home Assistant erscheint als Reiter, sortiert nach Ebene. 2. Bereiche ohne Etage stehen unter „Weitere Räume“. 3. Geräte, die nur über ihr Gerät einem Bereich zugeordnet sind, erscheinen im richtigen Raum | – | offen |
| Übersicht aller Etagen | `uebersicht` | 0.1.0 | Neu | 1. Oberste Etage steht oben. 2. Zahlen (Licht, offen, Temperatur, Warnungen) stimmen. 3. Tippen öffnet die Etage | – | offen |
| Etagen selbst isometrisch gezeichnet | `iso_ansicht` | 0.3.0 | Neu; SVG-Zeichnung mit eigener Tiefensortierung, seit 0.5.0 auch schräge Wände frei gezeichneter Räume, automatische Anordnung und Einrichtung nach Raumname | 1. Ohne gespeicherten Grundriss: Räume stehen nebeneinander, Außenbereiche vorne, Möbel passen zum Namen (Wohnzimmer, Küche, Schlafzimmer, Büro, Bad, Flur, Technikraum, Terrasse). 2. Wände, Möbel und Fenster werden in der richtigen Reihenfolge gezeichnet (nichts „schwebt“ vor etwas, das davor stehen müsste). 3. Tippen auf Boden oder Namensschild öffnet das Raum-Fenster. 4. Übersicht und Raum-Fenster zeigen kleine Zeichnungen. 5. Leistung mit vielen Räumen auf älteren Tablets. 6. Schräge Wände mit Fenstern und Türen sehen sauber aus, Möbel davor werden richtig verdeckt | – | offen |
| Lichtschein in Lampenfarbe, LED-Streifen, dunkle Räume, offene Fenster | `licht_live` | 0.1.0 | Neu; Farbe aus `rgb_color` bzw. `color_temp_kelvin`; seit 0.3.0 auf dem gezeichneten Boden | 1. Licht an: Schein in der Lampenfarbe am Platz der Lampe, Helligkeit folgt. 2. Licht mit „LED“/„Streifen“ im Namen leuchtet als Linie an der Wand. 3. Alle Lichter eines Raums aus: Raum wird dunkel. 4. Fenster mit Sensor wird offen orange | – | offen |
| Symbole im Raum: Tippen schaltet, Halten öffnet Details | `symbole_tippen` | 0.1.0 | Neu | 1. Tippen auf Licht/Schalter schaltet. 2. Halten (0,5 s) oder Rechtsklick öffnet den Home-Assistant-Dialog. 3. Andere Geräte öffnen beim Tippen den Dialog | – | offen |
| Etagen und Räume anlegen, umbenennen, verschieben, löschen | `etagen_raeume` | 0.2.0 | Neu; schreibt direkt in das Etagen- und Bereichsregister von Home Assistant | 1. Einstellungen → „Etagen und Räume“ (auch im Karten-Editor). 2. Etage mit Ebene anlegen, umbenennen, löschen (zweimal klicken; Räume bleiben). 3. Raum anlegen, umbenennen, Etage wechseln, löschen. 4. Regler-Symbol: Außenbereich, Ausblenden. 5. Nicht-Admin sieht den Bereich nicht | – | offen |
| Grundriss-Editor | `grundriss_editor` | 0.3.0 | Seit 0.5.0: Räume frei zeichnen und Ecken bearbeiten (Vielecke, bis 32 Ecken). Seit 0.4.0: Raummaße per Feld und Kantengriffen, Etagenmaße, Verknüpfung mit Home-Assistant-Bereichen; nur Administratoren, WebSocket `smarter_grundriss/set_plan` mit Prüfung im Backend | 1. Öffnen über „Bearbeiten“ am Etagen-Reiter, Einstellungen oder Karten-Editor. 2. Raum ziehen (rastet an Nachbarn ein), Ecke unten rechts ändert die Größe, Möbel und Geräte wandern mit. 3. Möbel hinzufügen, drehen (R), kopieren, löschen (Entf). 4. Tür/Fenster setzen, an der Wand entlangziehen, Sensor zuordnen. 5. „Neuer Raum“ legt den Bereich an und hängt ihn an. 6. Speichern: bleibt nach Neuladen und auf einem zweiten Gerät; Verwerfen und Schließen mit Rückfrage. 7. Bedienung am Handy (Touch). 8. Breite, Tiefe, Position eines Raums per Feld und Kantengriff ändern; Möbel bleiben im Raum. 9. Ohne Auswahl „Maße der Etage“ ändern: alle Räume skalieren mit. 10. Bereich umbenennen, anderen Bereich zuordnen, Etage wechseln, „Bereich öffnen“, vorhandenen Bereich hierher holen: wirkt sofort in Home Assistant. 11. „Form frei zeichnen“: Ecken antippen, schließen per erstem Punkt, Doppeltippen oder „Fertig“; Einrasten an Nachbarecken und gerade Wände. 12. „Ecken frei bearbeiten“: Ecke ziehen, Punkt in Wandmitte fügt Ecke hinzu, Entf löscht; Türen und Fenster bleiben an ihrer Stelle. 13. „Zurück zum Rechteck“ | – | offen |
| Raum-Fenster mit allen Geräten des Bereichs | `raum_popup` | 0.1.0 | Neu | 1. Tippen auf einen Raum öffnet das Fenster. 2. Schalter, Rollläden (▲ ■ ▼), Thermostat (− / +), Szenen. 3. „Alle aus“ beim Licht. 4. Escape und Klick daneben schließen | – | offen |
| Außenbereich und Ausblenden je Raum | `raum_darstellung` | 0.1.0 | Neu; nur Administratoren | 1. Raum-Fenster → Darstellung. 2. „Außenbereich“ zeigt Wetter und Geländer. 3. „Raum ausblenden“ nimmt den Raum aus der Zeichnung | – | offen |
| Wetter über Außenbereichen | `wetter` | 0.1.0 | Neu; erste `weather.*`-Entität oder `weather_entity` | 1. Regen, Schnee, Wolken, Sonne, Nebel, Gewitter erscheinen über Außenbereichen. 2. Ruhige Darstellung bei „Bewegung reduzieren“ | – | offen |
| Warnungen: Rauch, Wasser, Gas und Fenster offen bei Regen | `warnungen` | 0.1.0 | Neu | 1. Ausgelöster Rauch-/Wasser-/Gasmelder: rotes Banner, Raum pulsiert, Zahl am Reiter. 2. „Zeigen“ springt zum Raum. 3. Fenster offen und Regen: orangefarbenes Banner | – | offen |
| Status-Chips als Filter | `status_filter` | 0.1.0 | Neu | 1. Chip antippen zeigt nur passende Räume. 2. Nochmal antippen hebt den Filter auf | – | offen |

## Geprüft (Historie)

| Funktion | Geprüft am | In Version | Bestätigt von |
|---|---|---|---|
| – | – | – | – |

## Entfernt

| Funktion | Schlüssel | Entfernt in | Grund |
|---|---|---|---|
| Raumbilder (Fotos, Galerie, Hochladen) | `raumbilder` | 0.3.0 | Auf Thorstens Wunsch: Die Karte zeichnet die Etagen selbst, die Fotos sind nur noch Stilvorlage. |
| Positionen der Symbole per Ziehen auf dem Foto | `positionen_bearbeiten` | 0.3.0 | Ersetzt durch den Grundriss-Editor (`grundriss_editor`). |
