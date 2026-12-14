| 🇩🇪<br>**Deutsch** | [🇬🇧<br>**English**](README.en.md) | [🇳🇱<br>**Nederlands**](README.nl.md) |
|:-:|:-:|:-:|

[![YouTube abonnieren](https://img.shields.io/badge/YouTube-Abonnieren-FF0000?logo=youtube&logoColor=white)](https://www.youtube.com/@meinesmartewelt?sub_confirmation=1)
[![Facebook](https://img.shields.io/badge/Facebook-Folgen-1877F2?logo=facebook&logoColor=white)](https://www.facebook.com/meinesmartewelt)
[![Instagram](https://img.shields.io/badge/Instagram-Folgen-E4405F?logo=instagram&logoColor=white)](https://www.instagram.com/meinesmartewelt)
[![TikTok](https://img.shields.io/badge/TikTok-Folgen-000000?logo=tiktok&logoColor=white)](https://www.tiktok.com/@meinesmartewelt)
[![Blog](https://img.shields.io/badge/Blog-Lesen-3b6642)](https://meinesmartewelt.de)
[![Unterstützen](https://img.shields.io/badge/Unterst%C3%BCtzen-Linktree-ed8c2a)](https://meinesmartewelt.de/linktree)

![Smarter Grundriss](docs/images/banner.png)

# Smarter Grundriss

📖 **Blogbeitrag und Video:** folgen auf [meinesmartewelt.de](https://meinesmartewelt.de).

Smarter Grundriss zeigt dein Zuhause als lebendigen Grundriss auf dem Dashboard. Jede Etage aus Home Assistant wird ein eigener Reiter, und die Karte zeichnet sie selbst als isometrische Ansicht: weiße Wände, Holzboden, Möbel, Türen und Fenster, vorne angeschnittene Wände. Lichter leuchten in ihrer Farbe, Räume ohne Licht werden dunkel, offene Fenster färben sich orange, Rauch- und Wassermelder lassen den Raum rot pulsieren und über Terrasse und Balkon zieht das aktuelle Wetter.

Du musst nichts zeichnen: Etagen, Bereiche und Geräte kommen direkt aus Home Assistant, und die Karte ordnet die Räume zuerst automatisch an und richtet sie passend zum Namen ein. Mit dem Grundriss-Editor schiebst du Räume an ihren Platz, änderst ihre Größe, setzt Türen, Fenster und Möbel und legst fest, wo die Geräte stehen.

<p>
  <a href="https://my.home-assistant.io/redirect/hacs_repository/?owner=Meine-smarte-Welt&amp;repository=smarter_grundriss&amp;category=integration"><img src="https://my.home-assistant.io/badges/hacs_repository.svg" alt="Repository in Home Assistant öffnen" height="32"></a>
</p>

![Version](https://img.shields.io/badge/Version-0.5.0-blue)
![HACS](https://img.shields.io/badge/HACS-Custom-orange)
![Status](https://img.shields.io/badge/Status-experimentell-ed8c2a)

> **Alles experimentell.** 0.5.0 wurde mit Testdaten im Browser und mit der Testumgebung von Home Assistant geprüft, noch nicht in einer echten Installation. Rückmeldungen helfen sehr: In der Karte auf „Experimentell“ fahren oder tippen, dann ✓ oder ✕.

---

## Inhalt

- [Funktionsumfang](#funktionsumfang)
- [Neu in 0.5.0](#neu-in-050)
- [Neu in 0.4.0](#neu-in-040)
- [Neu in 0.3.0](#neu-in-030)
- [Grundriss-Editor](#grundriss-editor)
- [Etagen und Räume anlegen](#etagen-und-räume-anlegen)
- [Bilder](#bilder)
- [Voraussetzungen](#voraussetzungen)
- [Installation](#installation)
- [Einrichtung](#einrichtung)
- [Die Karte](#die-karte)
- [So zeichnet die Karte](#so-zeichnet-die-karte)
- [Farben](#farben)
- [Versionsanzeige und Update-Hinweis](#versionsanzeige-und-update-hinweis)
- [Einstellungen](#einstellungen)
- [Sicherheit und Datenschutz](#sicherheit-und-datenschutz)
- [Bekannte Einschränkungen](#bekannte-einschränkungen)
- [Fehlerbehebung](#fehlerbehebung)
- [Versionshistorie](#versionshistorie)
- [Datei-Integrität](#datei-integrität)
- [Lizenz](#lizenz)

## Funktionsumfang

| | |
|---|---|
| 🏠 **Etagen als Reiter** | Jede Etage aus Home Assistant (Einstellungen → Bereiche, Etiketten & Zonen) wird ein Reiter, sortiert nach Ebene. Bereiche ohne Etage stehen unter „Weitere Räume“. Jeder Reiter lässt sich im Karten-Editor ausblenden. |
| 🏗️ **Etagen und Räume anlegen** | Etagen (mit Ebene) und Räume direkt in der Karte anlegen, umbenennen, einer Etage zuordnen und löschen. Gilt überall in Home Assistant. |
| 🗺️ **Übersicht** | Alle Etagen übereinander, die oberste oben, als kleine isometrische Zeichnung mit eingeschalteten Lichtern, offenen Fenstern, Durchschnittstemperatur und Warnungen. Ein Tipp öffnet die Etage. |
| 🧊 **Isometrische Etagen** | Die Karte zeichnet jede Etage selbst: Räume nebeneinander im Maßstab, hinten hohe Wände mit Fenstern, vorne niedrige angeschnittene Wände, Türen als Durchgänge, Böden aus Holz, Fliesen, Beton, Terrassendielen oder Teppich und 28 Möbelstücke vom Sofa bis zur Wärmepumpe. Außenbereiche bekommen ein Glasgeländer. Keine Fotos, keine Bilddateien. |
| ✏️ **Grundriss-Editor** | Räume ziehen (rasten an Nachbarräumen ein), Größe ändern, Boden wählen, Türen und Fenster setzen und mit Sensoren verbinden, Möbel hinzufügen, drehen und kopieren, Geräte platzieren. Daneben die isometrische Vorschau. Gespeichert wird in Home Assistant, alle Geräte sehen dasselbe. |
| 💡 **Licht live** | Lichter werfen einen Schein in ihrer Farbe und Helligkeit auf den Boden, LED-Streifen leuchten an der Wand. Sind alle Lichter eines Raums aus, wird der Raum dunkel. Offene Fenster färben sich orange. |
| 👆 **Symbole im Raum** | Lichter, Schalter, Rollläden, Thermostate, Medien, Kameras, Schlösser, Saugroboter, Fenster/Türen, Bewegungs- und Rauchmelder als Symbole an ihrem Platz. Tippen schaltet Licht und Schalter, Halten öffnet den Home-Assistant-Dialog. |
| 🪟 **Raum-Fenster** | Tipp auf einen Raum: alle Geräte des Bereichs nach Gruppen, Schalter, Rollladen ▲ ■ ▼, Thermostat − / +, Szenen, „Alle aus“. |
| 🌦️ **Wetter** | Über Außenbereichen (Terrasse, Balkon, Garten, Dach …) ziehen Wolken, Regen, Schnee, Nebel, Gewitter oder Sonne, passend zur Wetter-Entität. |
| 🚨 **Warnungen** | Rauch, Wasser, Gas, Kohlenmonoxid: rotes Banner, der Raum pulsiert, Zahl am Etagen-Reiter, „Zeigen“ springt hin. Fenster offen bei Regen oder Schnee: orangefarbenes Banner. |
| 🔎 **Status auf einen Blick** | Chips für Lichter an, offen, Bewegung und Warnungen, zugleich Filter. Dazu Durchschnittstemperatur und Wetter. |
| 📱 **Handy und Tablet** | Ab 360 px ohne seitliches Scrollen, hell und dunkel, Zoom, Nur-ansehen-Modus für Wandtablets. |
| 🌍 **Sprachen** | Deutsch, Englisch, Niederländisch (Karte, Einrichtung, Optionen). |

Alles ist kostenlos und läuft lokal. Es gibt keine Bezahlfunktionen, kein Konto und keine Cloud.

## Neu in 0.5.0

- **Räume frei zeichnen, auch mit schrägen Wänden:** Raum im Editor wählen → „Form frei zeichnen“ und die Ecken nacheinander in den Plan tippen. Zum Schließen auf den ersten Punkt tippen, den letzten doppelt tippen oder „Fertig“. Wände rasten waagerecht und senkrecht ein und an den Ecken der Nachbarräume, schräg weitergetippt entsteht eine schräge Wand. Bis zu 32 Ecken je Raum.
- **Ecken frei bearbeiten:** Ein vorhandenes Rechteck wird mit „Ecken frei bearbeiten“ zum Vieleck. Ecken ziehst du mit der Maus oder dem Finger, der Punkt in der Mitte einer Wand fügt eine Ecke hinzu, Entf oder „Ecke löschen“ entfernt die gewählte. Wandlängen stehen am gewählten Raum, die Fläche in m² im Raum. „Zurück zum Rechteck“ macht es rückgängig.
- **Die Karte zeichnet schräge Wände** mit Fenstern, Türen, LED-Streifen und Böden. Türen und Fenster wählst du bei freien Räumen per Wandnummer mit Himmelsrichtung und Länge.
- Behoben: Nach dem bloßen Ziehen eines Raums blieb „Speichern“ ausgegraut.

## Neu in 0.4.0

- **Maße eines Raums ändern, auch nachträglich:** Raum im Editor antippen, dann Breite, Tiefe und Position in Metern eintragen (auf 5 cm genau) oder an den Griffen ziehen: jede Kante einzeln, die Ecke unten rechts für beides. Die Maße stehen direkt im Raum. Möbel und Geräte bleiben im Raum.
- **Maße der ganzen Etage ändern:** Nichts auswählen (auf eine freie Stelle tippen). Rechts stehen dann „Maße der Etage“ mit Breite und Tiefe. Alle Räume wachsen oder schrumpfen im gleichen Verhältnis mit. Der Umriss der Etage ist gestrichelt mit Maßen eingezeichnet.
- **Mit den Bereichen von Home Assistant verknüpft:** Jeder Raum im Plan ist ein Bereich in Home Assistant. Im Editor kannst du den Bereich direkt umbenennen, einem Rechteck einen anderen Bereich zuordnen, ihn auf eine andere Etage verschieben, ihn in Home Assistant öffnen und einen vorhandenen Bereich von einer anderen Etage (oder ohne Etage) in den Plan holen.

## Neu in 0.3.0

- **Die Karte zeichnet die Etagen selbst** in isometrischer Ansicht. Die eingebauten Raumfotos, die Bildergalerie und das Hochladen von Raumbildern sind entfallen.
- **Grundriss-Editor** zum Anordnen der Räume, für Türen, Fenster, Möbel und die Plätze der Geräte.
- **Automatische Anordnung:** Ohne gespeicherten Grundriss stellt die Karte die Räume in Reihen nebeneinander, Außenbereiche nach vorne, und richtet sie passend zum Namen ein (Wohnzimmer, Küche, Schlafzimmer, Büro, Bad, Flur, Technikraum, Terrasse).
- Fenster mit Sensor färben sich offen orange, LED-Streifen leuchten an der Wand.

Alle Funktionen sind experimentell, siehe [EXPERIMENTELL.md](EXPERIMENTELL.md).

## Grundriss-Editor

Am Etagen-Reiter auf „Bearbeiten“, unter Einstellungen → „Grundriss bearbeiten“ oder im Karten-Editor. Nur für Administratoren.

- **Links:** die Räume der Etage, „Neuer Raum“ (legt den Bereich direkt in Home Assistant an), die Möbel und „Tür“ / „Fenster“ für den gewählten Raum.
- **Links unten:** „Vorhandenen Bereich hierher holen“ verschiebt einen Bereich von einer anderen Etage (oder ohne Etage) auf diese Etage.
- **Mitte:** der Grundriss von oben im Meterraster, mit den Maßen in jedem Raum und dem gestrichelten Umriss der Etage. Raum ziehen verschiebt ihn mitsamt Möbeln und Geräten und lässt ihn an den Kanten der Nachbarräume einrasten. Beim gewählten Raum ändern die Griffe an den Kanten die jeweilige Seite, die Ecke unten rechts Breite und Tiefe zugleich. Türen und Fenster ziehst du an der Wand entlang, Möbel und Geräte frei. Sich überschneidende Räume werden rot markiert.
- **Freie Form:** Beim gewählten Raum „Form frei zeichnen“ (Ecken nacheinander antippen) oder „Ecken frei bearbeiten“ (Ecken ziehen, Punkt in der Wandmitte fügt eine Ecke hinzu, Entf löscht die gewählte Ecke). Breite und Tiefe ändern freie Räume anteilig.
- **Rechts:** die Eigenschaften der Auswahl (Boden, Außenbereich, Breite, Tiefe, Position, Wand, Sensor, Drehen, Kopieren, Löschen) und die isometrische Vorschau. Bei einem Raum zusätzlich „Bereich in Home Assistant“: Name, verknüpfter Bereich, Etage des Bereichs und „Bereich öffnen“. Ist nichts gewählt: „Maße der Etage“.
- **Tasten:** Entf löscht, R dreht, Pfeile verschieben, Escape hebt die Auswahl auf.
- **Oben:** Etage wählen, „Automatisch anordnen“, „Verwerfen“, „Speichern“. Erst „Speichern“ übernimmt die Änderungen.

Die Himmelsrichtungen im Editor: oben ist hinten rechts in der Zeichnung (Nord), links ist hinten links (West). Hohe Wände stehen hinten, vorne sind sie angeschnitten, damit du in die Räume schauen kannst.

![Grundriss-Editor mit Raster, Möbeln und Vorschau](docs/images/editor.webp)

![Frei gezeichnetes Wohnzimmer mit schräger Wand, Ecken und Wandlängen im Editor](docs/images/freie-form.webp)

## Etagen und Räume anlegen

Einstellungen (Zahnrad) → „Etagen und Räume“, oder im Karten-Editor oben. Nur für Administratoren.

- **Neue Etage:** Name und Ebene eintragen (0 = Erdgeschoss, 1 = 1. OG, −1 = Keller) → „Etage anlegen“. Die Etage erscheint sofort als Reiter.
- **Neuer Raum:** In der Etage den Namen eintragen → „Raum anlegen“.
- **Umbenennen:** Stift. **Andere Etage:** Auswahlfeld neben dem Raum. **Löschen:** Papierkorb zweimal antippen. Löschst du eine Etage, bleiben ihre Räume erhalten und stehen unter „Ohne Etage“.
- **Optionen** (Regler-Symbol): „Außenbereich“ und „Raum ausblenden“.
- **Geräte** ordnest du wie gewohnt in Home Assistant dem Bereich zu (Gerät öffnen → Bereich). Sie erscheinen dann automatisch im Raum.

Alles hier sind die normalen Etagen und Bereiche von Home Assistant. Was du anlegst oder löschst, gilt überall in Home Assistant, auch für Automationen und Sprachassistenten.

![Etagen und Räume in den Einstellungen](docs/images/etagen-raeume.webp)

## Bilder

Die Bilder zeigen 0.3.0 und den Editor aus 0.4.0 und 0.5.0 mit erfundenen Testdaten.

| Übersicht | Erdgeschoss mit Warnung |
|---|---|
| ![Übersicht aller Etagen als kleine isometrische Zeichnungen mit Zahlen](docs/images/uebersicht.webp) | ![Erdgeschoss: Küche pulsiert rot wegen Rauchmelder, Wohnzimmer mit violettem LED-Licht](docs/images/erdgeschoss-warnung.webp) |
| **Raum-Fenster** | **Einstellungen** |
| ![Raum-Fenster des Wohnzimmers mit Zeichnung, Licht, Rollladen und Heizung](docs/images/raum-fenster.webp) | ![Einstellungen mit App-Version, Status und experimentellen Funktionen](docs/images/einstellungen.webp) |
| **Dachterrasse bei Regen** | **Handy, dunkles Design** |
| ![Dachterrasse mit Regen und Wolken](docs/images/dachterrasse-regen.webp) | ![Obergeschoss auf dem Handy im dunklen Design](docs/images/handy-obergeschoss.webp) |

## Voraussetzungen

- Home Assistant 2025.6 oder neuer
- Bereiche in Home Assistant, am besten mit Etagen (Einstellungen → Bereiche, Etiketten & Zonen)
- Optional: eine Wetter-Entität (`weather.*`) für das Wetter über Außenbereichen

## Installation

### Über HACS (empfohlen)

1. HACS → Integrationen → ⋮ → Benutzerdefinierte Repositories → `https://github.com/Meine-smarte-Welt/smarter_grundriss`, Kategorie „Integration“.
2. „Smarter Grundriss“ installieren und Home Assistant neu starten.

### Manuell

1. Den Ordner `custom_components/smarter_grundriss` nach `/config/custom_components/` kopieren.
2. Home Assistant neu starten.

## Einrichtung

Einstellungen → Geräte & Dienste → Integration hinzufügen → „Smarter Grundriss“ → Absenden. Es gibt nichts einzugeben.

Die Integration trägt die Karte selbst als Dashboard-Ressource ein (`/smarter_grundriss_files/smarter-grundriss-card.js`). Läuft dein Dashboard im YAML-Modus, trag sie selbst als Modul ein.

## Die Karte

Dashboard → Bearbeiten → Karte hinzufügen → „Smarter Grundriss“. Alle Einstellungen gehen im Karten-Editor ohne YAML.

```yaml
type: custom:smarter-grundriss-card
```

Aufbau von oben nach unten: Kopf mit Logo, Titel, Version und Update-Hinweis · Warnungen · Reiter (Übersicht, je Etage einer, Einstellungen) · Statuszeile · Inhalt.

| Schlüssel | Standard | Bedeutung |
|---|---|---|
| `title` | „Grundriss“ | Titel; leer = keine Kopfzeile |
| `show_title` | `true` | Kopfzeile anzeigen |
| `show_overview` | `true` | Kategorie „Übersicht“ |
| `show_floor_<etage>` | `true` | Kategorie je Etage, `<etage>` ist die Etagen-ID aus Home Assistant |
| `show_unassigned` | `true` | Kategorie „Weitere Räume“ (Bereiche ohne Etage) |
| `default_tab` | erste sichtbare | `overview`, eine Etagen-ID oder `settings` |
| `show_stats` | `true` | Statuszeile |
| `show_markers` | `true` | Gerätesymbole in den Räumen |
| `dim_dark_rooms` | `true` | Räume ohne Licht abdunkeln |
| `show_glow` | `true` | Lichtschein in Lampenfarbe |
| `show_weather` | `true` | Wetter über Außenbereichen |
| `weather_entity` | erste gefundene | Wetter-Entität |
| `tile_width` | `260` | Mindestbreite einer Raumkachel in der Filteransicht in px |
| `zoom` | `100` | Zoom der ganzen Karte in % |
| `read_only` | `false` | Nur ansehen: keine Schalter, kein Bearbeiten, Tippen öffnet nur Details |
| `language` | wie Home Assistant | `de`, `en` oder `nl` |
| `color_*` | Theme | Farben, siehe unten |

Weitere Beispiele: [examples/grundriss.yaml](examples/grundriss.yaml).

**Welche Geräte erscheinen?** Alle sichtbaren Entitäten, die direkt oder über ihr Gerät einem Bereich zugeordnet sind: Lichter, Schalter, Ventilatoren, Rollläden, Thermostate, Medienplayer, Kameras, Schlösser, Saug- und Mähroboter, Fenster-/Tür-, Bewegungs-, Rauch-, Gas- und Wassermelder, Temperatur- und Feuchtesensoren, Szenen. Ausgeblendete Entitäten und Diagnose-/Konfigurations-Entitäten bleiben weg.

**Bedienung:** Tippen auf ein Licht- oder Schaltersymbol schaltet um. Halten (0,5 s) oder Rechtsklick öffnet den Home-Assistant-Dialog. Tippen auf den Boden eines Raums oder auf sein Namensschild öffnet das Raum-Fenster.

**Positionen:** Neue Symbole verteilen sich automatisch im Raum. Im Grundriss-Editor ziehst du sie an ihren Platz.

## So zeichnet die Karte

- **Ohne gespeicherten Grundriss** stellt die Karte die Räume einer Etage in Reihen nebeneinander, etwa 12 m breit, Außenbereiche als vordere Reihe. Die Größe kommt aus dem Namen: *Wohn, Ess, Living* 6 × 4,5 m · *Küche* 4 × 3,5 m · *Schlaf, Gäste, Kinder* 4,5 × 4 m · *Büro, Arbeit* 3,5 × 3,5 m · *Bad, WC, Dusche* 3 × 2,5 m · *Flur, Diele* 2 × 4 m · *Technik, Heiz, Keller, Wasch, Garage* 3,5 × 3 m · *Terrasse, Balkon, Garten, Dach* 5 × 3,5 m · sonst 4 × 3,5 m. Passende Möbel kommen hinein, Fenster auf freie hintere Wände, Türen zwischen Nachbarräume. Fenstersensoren des Raums werden den Fenstern zugeordnet.
- **Mit gespeichertem Grundriss** gilt, was du im Editor festgelegt hast. Neue Räume einer Etage hängt die Karte automatisch unten an, bis du sie verschiebst.
- **LED-Streifen:** Lichter mit *LED, Strip, Streifen* oder *Band* im Namen leuchten als Linie an den hinteren Wänden statt als Schein auf dem Boden.
- **Außenbereiche:** Räume mit *Dach, Terrasse, Balkon, Garten, Hof, Carport …* im Namen bekommen Terrassendielen, ein Glasgeländer und das Wetter. Das lässt sich je Raum umschalten.
- Gezeichnet wird als SVG im Browser, es werden keine Bilder geladen.

## Farben

Alle Farben sind je Karte einstellbar (Editor → „Farben“ oder `color_*`). Leer = Theme. Erlaubt sind Hex, `rgb()`, `hsl()` und `var(--…)`.

| Schlüssel | Standard | Wofür |
|---|---|---|
| `color_tab_active` | `--primary-color` | aktiver Reiter, aktiver Filter |
| `color_success` | `--success-color` | Erfolg |
| `color_warning` | `--warning-color` / `#ed8c2a` | offen, Update-Hinweis |
| `color_error` | `--error-color` | Alarm |
| `color_info` | `--info-color` | Bewegung |
| `color_glow` | `#ffd39a` | Lichtschein ohne Lampenfarbe |
| `color_stage` | `#19202a` | Hintergrund hinter der Zeichnung |
| `color_marker` | dunkel, halbtransparent | Symbolhintergrund |
| `color_live_banner` | `--state-icon-active-color` | Hervorhebung (derzeit ungenutzt) |
| `color_icon_overview`, `color_icon_floor`, `color_icon_settings` | Textfarbe | Symbole der Reiter |

## Versionsanzeige und Update-Hinweis

Die Version steht an drei Stellen: in der Karte unter Einstellungen → „App-Version“, oben im Karten-Editor und im Optionen-Dialog der Integration („Konfigurieren“). Die Integration fragt beim Start und danach alle 12 Stunden GitHub nach der neuesten Version. Gibt es eine neuere, erscheint „↑“ am Zahnrad und in der Kopfzeile. Unterschiedliche Versionen von Karte und Integration (alter Browser-Zwischenspeicher) werden ebenfalls orange angezeigt. Die Prüfung lässt sich in den Optionen ausschalten.

## Einstellungen

Der letzte Reiter der Karte (Zahnrad):

1. **App-Version** mit „Jetzt prüfen“ und „Release ansehen“
2. **Status**: Verbindung zur Integration, Zahl der Etagen, Bereiche, Symbole und gespeicherten Grundrisse
3. **Etagen und Räume** (nur Administratoren, siehe oben)
4. **Grundriss bearbeiten** öffnet den Grundriss-Editor (nur Administratoren)
5. **Darstellung und Kategorien**: was sichtbar ist
6. **Meine smarte Welt**: „Rückmeldung geben“, „Wunsch vorschlagen“, Liste aller experimentellen Funktionen, Links zu YouTube, Facebook, Instagram, TikTok, GitHub, Blog, Ticketsystem und „Unterstützen“

Alle Funktionen bleiben ohne Abo, Folgen oder Spende nutzbar.

## Sicherheit und Datenschutz

- Grundrisse und Raumoptionen ändern nur Administratoren (WebSocket-Befehle mit Administratorprüfung). Alle Eingaben werden im Backend geprüft: Etagen-, Bereichs- und Entitäts-IDs, Maße und Positionen 0–60 m, nur bekannte Möbel- und Bodenarten, Drehung in 90°-Schritten, Obergrenzen für Räume, Möbel, Türen, Fenster und Geräte.
- Die Zeichnung entsteht nur aus Zahlen, Farben und geprüften IDs. Namen stehen als Text in HTML-Elementen, nie im SVG-Code.
- Alle Texte in der Karte werden als Text eingefügt, nicht als HTML. Farben laufen durch eine Allowlist.
- Gespeichert wird in `.storage/smarter_grundriss.layout` in deinem Home Assistant. Nichts verlässt dein Zuhause, außer der Versionsabfrage bei `api.github.com` (abschaltbar).
- **Rückmeldung:** Das Fenster lädt die Seite `https://feedback.meinesmartewelt.de/` erst nach einem Klick auf ✕, „Rückmeldung geben“ oder „Wunsch vorschlagen“. Gesendet wird erst mit „Absenden“. Der grüne Haken zeigt vorher, was gesendet wird (Projekt, Version, Funktion, Home-Assistant-Version). Namen, Entitäts-IDs und Adressen werden nie mitgeschickt. Individuelle Hilfe: [meinesmartewelt.de/meine-tickets](https://meinesmartewelt.de/meine-tickets).
- Der Diagnose-Download enthält nur Zahlen, keine Namen.

## Bekannte Einschränkungen

- **Ungeprüft an echter Installation:** 0.5.0 lief nur gegen Testdaten (Browser) und die Home-Assistant-Testumgebung. Darstellung, Bedienung und Leistung auf echten Dashboards und älteren Wandtablets sind noch nicht bestätigt.
- Ändern sich die Maße der Etage, wachsen alle Räume im gleichen Verhältnis; Möbel behalten ihre Größe und rücken nur mit.
- Umbenennen, Verschieben auf eine andere Etage und „Bereich hierher holen“ wirken sofort in Home Assistant, nicht erst mit „Speichern“.
- Bei frei gezeichneten Räumen richtet „Passend einrichten“ nach dem umschließenden Rechteck ein; Möbel an schrägen Wänden rückst du selbst zurecht. Wände, die genau in Blickrichtung verlaufen, erscheinen in der Zeichnung nur als schmaler Streifen, ihre Fenster sieht man dann kaum.
- Schräge Wände sind nur im Grundriss möglich, nicht in der Höhe: keine Dachschrägen, keine Treppenlöcher, eine feste Blickrichtung (kein Drehen der Ansicht).
- Überschneiden sich Räume, sehen die Wände dort unsauber aus; der Editor markiert das rot.
- Große Etagen mit vielen Möbeln brauchen mehr Rechenzeit beim Zeichnen. Auf älteren Wandtablets noch nicht gemessen.
- Geräte lassen sich in der Karte noch nicht einem Raum zuordnen; das geht in Home Assistant am Gerät.
- Der Grundriss aus 0.2.0 und älter (Prozent-Positionen auf den Fotos) wird nicht übernommen; die Symbole ordnen sich neu an.
- Ohne eingerichtete Integration läuft die Karte trotzdem, speichert den Grundriss dann aber nur im Browser.
- Niederländisch ist nicht von Muttersprachlern geprüft. Der Karten-Editor ist auf Deutsch (Home Assistant übersetzt Karten-Editoren nicht).

## Fehlerbehebung

- **Karte fehlt in der Auswahl:** Browser neu laden (Strg+F5). Im YAML-Modus die Ressource selbst eintragen.
- **Alles unter „Weitere Räume“:** Lege unter Einstellungen → „Etagen und Räume“ Etagen an und ordne die Räume zu.
- **Gerät fehlt im Raum:** Ist die Entität oder ihr Gerät dem Bereich zugeordnet und nicht ausgeblendet? Gehört der Typ zu den unterstützten (siehe oben)?
- **„Integration nicht verbunden“:** Integration einrichten, dann Browser neu laden.

## Versionshistorie

| Version | Änderungen |
|---|---|
| **0.5.0** | Räume frei zeichnen (Vielecke mit schrägen Wänden, bis 32 Ecken), Ecken ziehen, hinzufügen und löschen, Wandlängen und Fläche im Editor; die Karte zeichnet schräge Wände mit Fenstern und Türen. Behoben: „Speichern“ nach bloßem Ziehen. Experimentell. |
| **0.4.0** | Raummaße nachträglich ändern (Felder und Griffe an jeder Kante, Maße im Raum), Maße der ganzen Etage ändern, Räume im Editor mit den Bereichen von Home Assistant verknüpfen (umbenennen, zuordnen, Etage wechseln, öffnen, vorhandenen Bereich holen). Experimentell. |
| **0.3.0** | Die Karte zeichnet die Etagen selbst isometrisch (Wände, Böden, Möbel, Türen, Fenster, Glasgeländer); Grundriss-Editor; automatische Anordnung und Einrichtung; offene Fenster orange, LED-Streifen an der Wand. Raumfotos, Galerie und Bild-Upload entfernt. Experimentell. |
| **0.2.0** | Etagen und Räume in der Karte und im Karten-Editor anlegen, umbenennen, verschieben und löschen; Raumbild per Galerie oder Hochladen. Experimentell. |
| **0.1.0** | Erste Version (nicht veröffentlicht): Etagen als Reiter, Übersicht, Raumbilder, Licht live, Symbole mit Tippen/Halten, Positionen per Ziehen, Raum-Fenster, Wetter, Warnungen, Status-Filter, Deutsch/Englisch/Niederländisch. Alles experimentell. |

## Datei-Integrität

Jede `.py`-, `.js`- und `.yaml`-Datei trägt in Zeile 1 die SHA256-Prüfsumme ihres Inhalts ab Zeile 2. Prüfen: `tail -n +2 datei.py | sha256sum`. Prüfsummen der JSON-Dateien (ganze Datei):

| Datei | SHA256 |
|---|---|
| `custom_components/smarter_grundriss/manifest.json` | `d9991297044c86727dbb1f98809e30a153194fbfe76009f02621a62239c4f342` |
| `custom_components/smarter_grundriss/strings.json` | `8bb3369f84d713b9445d737c7f4af9909c0051aa278b6770a4dc0e802a39255a` |
| `custom_components/smarter_grundriss/translations/de.json` | `8bb3369f84d713b9445d737c7f4af9909c0051aa278b6770a4dc0e802a39255a` |
| `custom_components/smarter_grundriss/translations/en.json` | `b47f8efdaa96e7af3d4d6b6c8213b7113d280f4a99165e1d1f6d9e7974c82d2d` |
| `custom_components/smarter_grundriss/translations/nl.json` | `377c7879af4dabae19252fa7068ebb4cc442054b943de2da16a9b70d1aca6108` |

## Lizenz

MIT, siehe [LICENSE](LICENSE).
