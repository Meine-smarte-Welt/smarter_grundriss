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

Smarter Grundriss zeigt dein Zuhause als lebendigen Grundriss auf dem Dashboard. Jede Etage aus Home Assistant wird ein eigener Reiter, jeder Bereich eine Raumkachel mit isometrischem Raumbild. Lichter leuchten in ihrer Farbe, Räume ohne Licht werden dunkel, offene Fenster färben sich orange, Rauch- und Wassermelder lassen den Raum rot pulsieren und über Terrasse und Balkon zieht das aktuelle Wetter.

Du musst nichts zeichnen: Etagen, Bereiche und Geräte kommen direkt aus Home Assistant. Etagen und Räume legst du direkt in der Karte an (Einstellungen → „Etagen und Räume“ oder im Karten-Editor), dort wählst du auch das Raumbild oder lädst ein eigenes hoch.

<p>
  <a href="https://my.home-assistant.io/redirect/hacs_repository/?owner=Meine-smarte-Welt&amp;repository=smarter_grundriss&amp;category=integration"><img src="https://my.home-assistant.io/badges/hacs_repository.svg" alt="Repository in Home Assistant öffnen" height="32"></a>
</p>

![Version](https://img.shields.io/badge/Version-0.2.0-blue)
![HACS](https://img.shields.io/badge/HACS-Custom-orange)
![Status](https://img.shields.io/badge/Status-experimentell-ed8c2a)

> **Alles experimentell.** 0.2.0 wurde mit Testdaten im Browser und mit der Testumgebung von Home Assistant geprüft, noch nicht in einer echten Installation. Rückmeldungen helfen sehr: In der Karte auf „Experimentell“ fahren oder tippen, dann ✓ oder ✕.

---

## Inhalt

- [Funktionsumfang](#funktionsumfang)
- [Neu in 0.2.0](#neu-in-020)
- [Etagen und Räume anlegen](#etagen-und-räume-anlegen)
- [Bilder](#bilder)
- [Voraussetzungen](#voraussetzungen)
- [Installation](#installation)
- [Einrichtung](#einrichtung)
- [Die Karte](#die-karte)
- [Raumbilder](#raumbilder)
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
| 🗺️ **Übersicht** | Alle Etagen übereinander, die oberste oben, mit Raumbildern, eingeschalteten Lichtern, offenen Fenstern, Durchschnittstemperatur und Warnungen. Ein Tipp öffnet die Etage. |
| 🖼️ **Raumbilder** | Sechs isometrische Raumbilder (Wohnzimmer, Schlafzimmer, Küche, Büro, Technikraum, Dachterrasse) und ein leerer Raum. Das Bild wird nach dem Raumnamen gewählt; ein Bild am Bereich in Home Assistant oder ein eigenes Bild geht vor. |
| 💡 **Licht live** | Lichter leuchten in ihrer Farbe und Helligkeit auf dem Raumbild. Sind alle Lichter eines Raums aus, wird der Raum dunkel. |
| 👆 **Symbole im Raum** | Lichter, Schalter, Rollläden, Thermostate, Medien, Kameras, Schlösser, Saugroboter, Fenster/Türen, Bewegungs- und Rauchmelder als Symbole auf dem Bild. Tippen schaltet Licht und Schalter, Halten öffnet den Home-Assistant-Dialog. |
| ✋ **Positionen per Ziehen** | Administratoren ziehen die Symbole an ihren Platz. Gespeichert wird in Home Assistant, alle Geräte sehen dasselbe. |
| 🪟 **Raum-Fenster** | Tipp auf einen Raum: alle Geräte des Bereichs nach Gruppen, Schalter, Rollladen ▲ ■ ▼, Thermostat − / +, Szenen, „Alle aus“. |
| 🌦️ **Wetter** | Über Außenbereichen (Terrasse, Balkon, Garten, Dach …) ziehen Wolken, Regen, Schnee, Nebel, Gewitter oder Sonne, passend zur Wetter-Entität. |
| 🚨 **Warnungen** | Rauch, Wasser, Gas, Kohlenmonoxid: rotes Banner, der Raum pulsiert, Zahl am Etagen-Reiter, „Zeigen“ springt hin. Fenster offen bei Regen oder Schnee: orangefarbenes Banner. |
| 🔎 **Status auf einen Blick** | Chips für Lichter an, offen, Bewegung und Warnungen, zugleich Filter. Dazu Durchschnittstemperatur und Wetter. |
| 📱 **Handy und Tablet** | Ab 360 px ohne seitliches Scrollen, hell und dunkel, Zoom, Nur-ansehen-Modus für Wandtablets. |
| 🌍 **Sprachen** | Deutsch, Englisch, Niederländisch (Karte, Einrichtung, Optionen). |

Alles ist kostenlos und läuft lokal. Es gibt keine Bezahlfunktionen, kein Konto und keine Cloud.

## Neu in 0.2.0

- **Etagen und Räume anlegen** in der Karte (Reiter Einstellungen) und im visuellen Karten-Editor: Etagen mit Ebene anlegen, umbenennen und löschen, Räume anlegen, umbenennen, einer Etage zuordnen und löschen.
- **Raumbild per Galerie:** Vorschaubild antippen, eines der eingebauten Bilder wählen oder ein eigenes Bild hochladen.
- Hinweise ohne Etagen oder Räume führen direkt dorthin.

Alle Funktionen sind experimentell, siehe [EXPERIMENTELL.md](EXPERIMENTELL.md).

## Etagen und Räume anlegen

Einstellungen (Zahnrad) → „Etagen und Räume“, oder im Karten-Editor oben. Nur für Administratoren.

- **Neue Etage:** Name und Ebene eintragen (0 = Erdgeschoss, 1 = 1. OG, −1 = Keller) → „Etage anlegen“. Die Etage erscheint sofort als Reiter.
- **Neuer Raum:** In der Etage den Namen eintragen → „Raum anlegen“.
- **Umbenennen:** Stift. **Andere Etage:** Auswahlfeld neben dem Raum. **Löschen:** Papierkorb zweimal antippen. Löschst du eine Etage, bleiben ihre Räume erhalten und stehen unter „Ohne Etage“.
- **Raumbild:** Vorschaubild antippen. „Automatisch“ wählt nach dem Namen, darunter die eingebauten Bilder und „Bild hochladen“. Ein hochgeladenes Bild wird als Bild am Bereich in Home Assistant gespeichert. Dort auch „Außenbereich“ und „Raum ausblenden“.
- **Geräte** ordnest du wie gewohnt in Home Assistant dem Bereich zu (Gerät öffnen → Bereich). Sie erscheinen dann automatisch im Raum.

Alles hier sind die normalen Etagen und Bereiche von Home Assistant. Was du anlegst oder löschst, gilt überall in Home Assistant, auch für Automationen und Sprachassistenten.

![Etagen und Räume mit Galerie für das Raumbild](docs/images/etagen-raeume.webp)

## Bilder

Die Bilder zeigen 0.2.0 mit erfundenen Testdaten.

| Übersicht | Erdgeschoss mit Warnung |
|---|---|
| ![Übersicht aller Etagen mit Raumbildern und Zahlen](docs/images/uebersicht.webp) | ![Erdgeschoss: Küche pulsiert rot wegen Rauchmelder, Wohnzimmer mit violettem LED-Licht](docs/images/erdgeschoss-warnung.webp) |
| **Raum-Fenster** | **Einstellungen** |
| ![Raum-Fenster des Wohnzimmers mit Licht, Rollladen und Heizung](docs/images/raum-fenster.webp) | ![Einstellungen mit App-Version, Status und experimentellen Funktionen](docs/images/einstellungen.webp) |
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
| `tile_width` | `260` | Mindestbreite einer Raumkachel in px |
| `zoom` | `100` | Zoom der ganzen Karte in % |
| `read_only` | `false` | Nur ansehen: keine Schalter, kein Bearbeiten, Tippen öffnet nur Details |
| `language` | wie Home Assistant | `de`, `en` oder `nl` |
| `color_*` | Theme | Farben, siehe unten |

Weitere Beispiele: [examples/grundriss.yaml](examples/grundriss.yaml).

**Welche Geräte erscheinen?** Alle sichtbaren Entitäten, die direkt oder über ihr Gerät einem Bereich zugeordnet sind: Lichter, Schalter, Ventilatoren, Rollläden, Thermostate, Medienplayer, Kameras, Schlösser, Saug- und Mähroboter, Fenster-/Tür-, Bewegungs-, Rauch-, Gas- und Wassermelder, Temperatur- und Feuchtesensoren, Szenen. Ausgeblendete Entitäten und Diagnose-/Konfigurations-Entitäten bleiben weg.

**Bedienung:** Tippen auf ein Licht- oder Schaltersymbol schaltet um. Halten (0,5 s) oder Rechtsklick öffnet den Home-Assistant-Dialog. Tippen auf den Raum öffnet das Raum-Fenster.

**Positionen:** Neue Symbole verteilen sich automatisch auf dem Boden des Raums. Einstellungen → „Positionen bearbeiten“, dann die Symbole in den Etagen ziehen. Nur Administratoren.

## Raumbilder

Das Bild eines Raums wird so gewählt:

1. In der Galerie unter „Etagen und Räume“ oder im Raum-Fenster unter „Darstellung“ gewähltes Bild (nur Administratoren)
2. Ein Bild, das du am Bereich in Home Assistant hinterlegt hast
3. Nach dem Namen: *Wohn, Ess, Living* → Wohnzimmer · *Schlaf, Gäste, Kinder, Bed* → Schlafzimmer · *Küche, Kitchen* → Küche · *Büro, Arbeit, Office* → Büro · *Technik, Heiz, Keller, Hauswirtschaft, Wasch, Garage* → Technikraum · *Dach, Terrasse, Balkon, Garten* → Dachterrasse
4. Sonst ein leerer Raum

Eigene Bilder: in der Galerie „Bild hochladen“ (wird als Bild am Bereich gespeichert) oder die Datei nach `/config/www/` legen und im Raum-Fenster als `/local/datei.jpg` eintragen. Erlaubt sind Adressen unter `/local/`, `/media/local/`, `/api/image/serve/` und `https://`. Am besten passen isometrische Bilder im Format 4:3.

Räume mit *Dach, Terrasse, Balkon, Garten, Hof, Carport …* im Namen gelten als Außenbereich und zeigen das Wetter. Das lässt sich je Raum umschalten.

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
| `color_stage` | `#19202a` | Hintergrund der Raumbilder |
| `color_marker` | dunkel, halbtransparent | Symbolhintergrund |
| `color_live_banner` | `--state-icon-active-color` | Banner beim Bearbeiten |
| `color_icon_overview`, `color_icon_floor`, `color_icon_settings` | Textfarbe | Symbole der Reiter |

## Versionsanzeige und Update-Hinweis

Die Version steht an drei Stellen: in der Karte unter Einstellungen → „App-Version“, oben im Karten-Editor und im Optionen-Dialog der Integration („Konfigurieren“). Die Integration fragt beim Start und danach alle 12 Stunden GitHub nach der neuesten Version. Gibt es eine neuere, erscheint „↑“ am Zahnrad und in der Kopfzeile. Unterschiedliche Versionen von Karte und Integration (alter Browser-Zwischenspeicher) werden ebenfalls orange angezeigt. Die Prüfung lässt sich in den Optionen ausschalten.

## Einstellungen

Der letzte Reiter der Karte (Zahnrad):

1. **App-Version** mit „Jetzt prüfen“ und „Release ansehen“
2. **Status**: Verbindung zur Integration, Zahl der Etagen, Bereiche und Symbole
3. **Etagen und Räume** (nur Administratoren, siehe oben)
4. **Positionen bearbeiten** (nur Administratoren)
5. **Darstellung und Kategorien**: was sichtbar ist
6. **Meine smarte Welt**: „Rückmeldung geben“, „Wunsch vorschlagen“, Liste aller experimentellen Funktionen, Links zu YouTube, Facebook, Instagram, TikTok, GitHub, Blog, Ticketsystem und „Unterstützen“

Alle Funktionen bleiben ohne Abo, Folgen oder Spende nutzbar.

## Sicherheit und Datenschutz

- Positionen und Raumbilder ändern nur Administratoren (WebSocket-Befehl mit Administratorprüfung). Alle Eingaben werden im Backend geprüft: Bereichs- und Entitäts-IDs, Positionen 0–100 %, Bildadressen nur aus Home Assistant oder per https.
- Alle Texte in der Karte werden als Text eingefügt, nicht als HTML. Farben laufen durch eine Allowlist.
- Gespeichert wird in `.storage/smarter_grundriss.layout` in deinem Home Assistant. Nichts verlässt dein Zuhause, außer der Versionsabfrage bei `api.github.com` (abschaltbar).
- **Rückmeldung:** Das Fenster lädt die Seite `https://feedback.meinesmartewelt.de/` erst nach einem Klick auf ✕, „Rückmeldung geben“ oder „Wunsch vorschlagen“. Gesendet wird erst mit „Absenden“. Der grüne Haken zeigt vorher, was gesendet wird (Projekt, Version, Funktion, Home-Assistant-Version). Namen, Entitäts-IDs und Adressen werden nie mitgeschickt. Individuelle Hilfe: [meinesmartewelt.de/meine-tickets](https://meinesmartewelt.de/meine-tickets).
- Der Diagnose-Download enthält nur Zahlen, keine Namen.

## Bekannte Einschränkungen

- **Ungeprüft an echter Installation:** 0.2.0 lief nur gegen Testdaten (Browser) und die Home-Assistant-Testumgebung. Darstellung, Bedienung und Leistung auf echten Dashboards und älteren Wandtablets sind noch nicht bestätigt.
- Kein 3D und kein Grundriss-Zeichner: Räume sind Bilder in Kacheln, nicht maßstäblich nebeneinander.
- Nur sechs eingebaute Raumbilder plus leerer Raum. Bäder, Flure und Kinderzimmer bekommen ein ähnliches Bild oder den leeren Raum, bis du ein eigenes hinterlegst.
- Das Hochladen nutzt die Bild-Ablage von Home Assistant (`/api/image/upload`, höchstens 10 MB). Die Bilder werden dort auf 512 px verkleinert ausgeliefert.
- Geräte lassen sich in der Karte noch nicht einem Raum zuordnen; das geht in Home Assistant am Gerät.
- Symbolpositionen gelten je Raum, nicht je Bild. Wechselst du das Bild, passen die Positionen eventuell nicht mehr („Positionen zurücksetzen“).
- Ohne eingerichtete Integration läuft die Karte trotzdem, speichert Positionen dann aber nur im Browser.
- Niederländisch ist nicht von Muttersprachlern geprüft. Der Karten-Editor ist auf Deutsch (Home Assistant übersetzt Karten-Editoren nicht).

## Fehlerbehebung

- **Karte fehlt in der Auswahl:** Browser neu laden (Strg+F5). Im YAML-Modus die Ressource selbst eintragen.
- **Alles unter „Weitere Räume“:** Lege unter Einstellungen → „Etagen und Räume“ Etagen an und ordne die Räume zu.
- **Gerät fehlt im Raum:** Ist die Entität oder ihr Gerät dem Bereich zugeordnet und nicht ausgeblendet? Gehört der Typ zu den unterstützten (siehe oben)?
- **„Integration nicht verbunden“:** Integration einrichten, dann Browser neu laden.

## Versionshistorie

| Version | Änderungen |
|---|---|
| **0.2.0** | Etagen und Räume in der Karte und im Karten-Editor anlegen, umbenennen, verschieben und löschen; Raumbild per Galerie oder Hochladen. Experimentell. |
| **0.1.0** | Erste Version (nicht veröffentlicht): Etagen als Reiter, Übersicht, Raumbilder, Licht live, Symbole mit Tippen/Halten, Positionen per Ziehen, Raum-Fenster, Wetter, Warnungen, Status-Filter, Deutsch/Englisch/Niederländisch. Alles experimentell. |

## Datei-Integrität

Jede `.py`-, `.js`- und `.yaml`-Datei trägt in Zeile 1 die SHA256-Prüfsumme ihres Inhalts ab Zeile 2. Prüfen: `tail -n +2 datei.py | sha256sum`. Prüfsummen der JSON-Dateien (ganze Datei):

| Datei | SHA256 |
|---|---|
| `custom_components/smarter_grundriss/manifest.json` | `4964e6734705405f945e52522cb48a1c10d9b206be2da626df0179d34b89ad33` |
| `custom_components/smarter_grundriss/strings.json` | `8bb3369f84d713b9445d737c7f4af9909c0051aa278b6770a4dc0e802a39255a` |
| `custom_components/smarter_grundriss/translations/de.json` | `8bb3369f84d713b9445d737c7f4af9909c0051aa278b6770a4dc0e802a39255a` |
| `custom_components/smarter_grundriss/translations/en.json` | `b47f8efdaa96e7af3d4d6b6c8213b7113d280f4a99165e1d1f6d9e7974c82d2d` |
| `custom_components/smarter_grundriss/translations/nl.json` | `377c7879af4dabae19252fa7068ebb4cc442054b943de2da16a9b70d1aca6108` |

## Lizenz

MIT, siehe [LICENSE](LICENSE). Die Raumbilder stammen von „Meine smarte Welt“.
