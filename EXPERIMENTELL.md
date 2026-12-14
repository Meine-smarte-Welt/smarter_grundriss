# Experimentelle Funktionen – Smarter Grundriss

Stand: 2026-12-14 · Version: 0.2.0

Community-Rückmeldungen: noch keine („–“). 0.1.0 wurde nicht veröffentlicht; Thorsten hat nur gemeldet, dass ein Editor für Etagen und Räume fehlte (neu in 0.2.0).

Alle Funktionen sind **noch nicht bestätigt**. Sie wurden mit nachgebauten Testdaten im Browser (Chromium) und das Backend mit der Testumgebung von Home Assistant 2026.2 geprüft, nicht in einer echten Home-Assistant-Installation. Kein Schalter versteckt experimentelle Funktionen. Die Karte kennzeichnet sie mit „Experimentell“; beim Darüberfahren (am Handy beim Antippen) erscheinen ✓ (funktioniert) und ✕ (Fehler). ✕ öffnet https://feedback.meinesmartewelt.de/ in einem Fenster, gesendet wird erst beim Absenden. Nach einer gesendeten Rückmeldung verschwindet das Zeichen an der Bedienstelle (je Benutzer und Version), in den Einstellungen steht dann „Rückmeldung gegeben“.

## Offen (noch zu prüfen)

| Funktion | Schlüssel | Seit | Warum experimentell | Was zu prüfen ist | Community-Rückmeldungen | Status |
|---|---|---|---|---|---|---|
| Etagen als Reiter mit Raumkacheln | `geschoss_reiter` | 0.1.0 | Neu; liest `hass.floors`, `hass.areas`, `hass.entities` und `hass.devices` | 1. Jede Etage aus Home Assistant erscheint als Reiter, sortiert nach Ebene. 2. Bereiche ohne Etage stehen unter „Weitere Räume“. 3. Geräte, die nur über ihr Gerät einem Bereich zugeordnet sind, erscheinen im richtigen Raum | – | offen |
| Übersicht aller Etagen | `uebersicht` | 0.1.0 | Neu | 1. Oberste Etage steht oben. 2. Zahlen (Licht, offen, Temperatur, Warnungen) stimmen. 3. Tippen öffnet die Etage | – | offen |
| Raumbilder nach Raumname, Bild am Bereich oder eigenes Bild | `raumbilder` | 0.1.0 | Neu; Zuordnung über Wortteile im Namen | 1. „Wohnzimmer“, „Küche“, „Schlafzimmer“, „Büro“, „Technikraum“/„Keller“, „Dachterrasse“/„Balkon“ bekommen das passende Bild. 2. Ein Bild am Bereich (Home Assistant) wird genommen. 3. Eigenes Bild unter `/local/…` | – | offen |
| Lichtschein in Lampenfarbe, dunkle Räume bei Licht aus | `licht_live` | 0.1.0 | Neu; Farbe aus `rgb_color` bzw. `color_temp_kelvin` | 1. Licht an: Schein in der Lampenfarbe, Helligkeit folgt. 2. Alle Lichter eines Raums aus: Raum wird dunkel. 3. Leistung auf älteren Tablets | – | offen |
| Symbole im Raum: Tippen schaltet, Halten öffnet Details | `symbole_tippen` | 0.1.0 | Neu | 1. Tippen auf Licht/Schalter schaltet. 2. Halten (0,5 s) oder Rechtsklick öffnet den Home-Assistant-Dialog. 3. Andere Geräte öffnen beim Tippen den Dialog | – | offen |
| Etagen und Räume anlegen, umbenennen, verschieben, löschen; Raumbild aus Galerie oder hochladen | `etagen_raeume` | 0.2.0 | Neu; schreibt direkt in das Etagen- und Bereichsregister von Home Assistant, Hochladen über `image_upload` | 1. Einstellungen → „Etagen und Räume“ (auch im Karten-Editor). 2. Etage mit Ebene anlegen, umbenennen, löschen (zweimal klicken; Räume bleiben). 3. Raum anlegen, umbenennen, Etage wechseln, löschen. 4. Vorschaubild antippen → Bild aus der Galerie wählen oder hochladen; das hochgeladene Bild steht danach auch in Home Assistant am Bereich. 5. Nicht-Admin sieht den Bereich nicht | – | offen |
| Positionen der Symbole per Ziehen bearbeiten | `positionen_bearbeiten` | 0.1.0 | Neu; nur Administratoren | 1. Einstellungen → „Positionen bearbeiten“. 2. Symbol ziehen, loslassen: Position bleibt nach Neuladen und auf einem zweiten Gerät. 3. Nicht-Admin sieht den Knopf nicht | – | offen |
| Raum-Fenster mit allen Geräten des Bereichs | `raum_popup` | 0.1.0 | Neu | 1. Tippen auf einen Raum öffnet das Fenster. 2. Schalter, Rollläden (▲ ■ ▼), Thermostat (− / +), Szenen. 3. „Alle aus“ beim Licht. 4. Escape und Klick daneben schließen | – | offen |
| Raumbild, Außenbereich und Ausblenden je Raum | `raum_darstellung` | 0.1.0 | Neu; nur Administratoren | 1. Raum-Fenster → Darstellung → Bild wählen. 2. Eigene Adresse wird geprüft. 3. „Außenbereich“ zeigt Wetter. 4. „Raum ausblenden“ | – | offen |
| Wetter über Außenbereichen | `wetter` | 0.1.0 | Neu; erste `weather.*`-Entität oder `weather_entity` | 1. Regen, Schnee, Wolken, Sonne, Nebel, Gewitter erscheinen über Außenbereichen. 2. Ruhige Darstellung bei „Bewegung reduzieren“ | – | offen |
| Warnungen: Rauch, Wasser, Gas und Fenster offen bei Regen | `warnungen` | 0.1.0 | Neu | 1. Ausgelöster Rauch-/Wasser-/Gasmelder: rotes Banner, Raum pulsiert, Zahl am Reiter. 2. „Zeigen“ springt zum Raum. 3. Fenster offen und Regen: orangefarbenes Banner | – | offen |
| Status-Chips als Filter | `status_filter` | 0.1.0 | Neu | 1. Chip antippen zeigt nur passende Räume. 2. Nochmal antippen hebt den Filter auf | – | offen |

## Geprüft (Historie)

| Funktion | Geprüft am | In Version | Bestätigt von |
|---|---|---|---|
| – | – | – | – |
