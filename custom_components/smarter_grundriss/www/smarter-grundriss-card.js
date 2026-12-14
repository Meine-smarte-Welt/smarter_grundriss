// SHA256 (Inhalt ab Zeile 2, d.h. dieser Datei ohne diese erste Zeile): 2753424efba8572ba5e668fb44a1c9ab7f7fd3de41827abd70e2900530f34d1a
/* Smarter Grundriss – Grundriss-Karte für Home Assistant von „Meine smarte Welt“.
   Geschosse als Reiter, Räume als isometrische Bilder, live mit Licht, Fenstern, Wetter und Warnungen.
   Etagen, Bereiche und Entitäten kommen aus Home Assistant; Positionen und Raumbilder speichert die Integration. */

const CARD_VERSION = "0.2.0";
const DOMAIN = "smarter_grundriss";
const PROJEKT = "smarter_grundriss";
const BASE = "/smarter_grundriss_files";
const BRAND_ICON = "/smarter_grundriss_brand/icon.png";
const RELEASES_URL = "https://github.com/Meine-smarte-Welt/smarter_grundriss/releases";
const STAGE_BG = "#19202a";
const LOCAL_LAYOUT_KEY = "smarter_grundriss_layout";

/* ------------------------------------------------------------------ Sprachen */

const I18N = {
  de: {
    title: "Grundriss", overview: "Übersicht", settings: "Einstellungen", unassigned: "Weitere Räume",
    rooms: "{n} Räume", room1: "1 Raum", no_rooms: "Auf dieser Etage gibt es noch keine Räume. Lege sie unter Einstellungen → „Etagen und Räume“ an.",
    no_floors: "Es gibt noch keine Etagen. Lege sie hier unter Einstellungen → „Etagen und Räume“ an und ordne ihnen die Räume zu. Bis dahin stehen alle Räume unter „Weitere Räume“.",
    no_areas: "Es gibt noch keine Räume. Lege sie unter Einstellungen → „Etagen und Räume“ an.",
    lights_on: "Lichter an", open: "offen", motion: "Bewegung", alarms: "Warnungen", temp_avg: "Ø Temperatur",
    filter_none: "Keine Räume passen zum Filter „{f}“.", filter_hits: "Räume mit „{f}“",
    alarm_title: "{what} – {room}", show: "Zeigen", rain_open: "Fenster offen bei {w}: {rooms}",
    smoke: "Rauch", gas: "Gas", moisture: "Wasser", carbon_monoxide: "Kohlenmonoxid", safety: "Sicherheit", tamper: "Sabotage",
    alarm_on: "Ausgelöst", alarm_off: "Frei", no_motion: "Keine Bewegung",
    on: "An", off: "Aus", opened: "Offen", closed: "Geschlossen", unavailable: "Nicht verfügbar",
    all_off: "Alle aus", open_area: "Bereich öffnen", close: "Schließen",
    g_light: "Licht", g_switch: "Schalter", g_cover: "Rollläden und Markisen", g_climate: "Klima",
    g_opening: "Fenster und Türen", g_security: "Sicherheit", g_media: "Medien", g_sensor: "Sensoren", g_scene: "Szenen",
    g_look: "Darstellung", nothing: "In diesem Bereich gibt es keine passenden Geräte.",
    image: "Raumbild", image_auto: "Automatisch (nach Raumname)", image_own: "Eigenes Bild (Adresse)",
    image_hint: "Eigenes Bild: Datei nach /config/www legen und als /local/datei.jpg eintragen. Ein Bild am Bereich in Home Assistant wird automatisch genommen.",
    img_wohnzimmer: "Wohnzimmer", img_schlafzimmer: "Schlafzimmer", img_kueche: "Küche", img_buero: "Büro",
    img_technik: "Technikraum", img_dachterrasse: "Dachterrasse", img_leer: "Leerer Raum",
    outdoor: "Außenbereich (Wetter anzeigen)", hidden_room: "Raum ausblenden", reset_pos: "Positionen zurücksetzen",
    save: "Speichern", saved: "Gespeichert", save_failed: "Speichern fehlgeschlagen: {e}", invalid_url: "Diese Adresse ist nicht erlaubt.",
    edit: "Positionen bearbeiten", edit_on: "Bearbeiten: Ziehe die Symbole an ihren Platz. Gespeichert wird beim Loslassen.",
    done: "Fertig", edit_hint: "Nur für Administratoren. Ziehe in den Etagen die Symbole an ihren Platz.",
    edit_local: "Die Integration ist nicht eingerichtet. Positionen werden nur in diesem Browser gespeichert.",
    app_version: "App-Version", card: "Karte", integration: "Integration", latest: "Neueste Version", checked: "Zuletzt geprüft",
    check_now: "Jetzt prüfen", release: "Release ansehen", not_installed: "nicht eingerichtet",
    update_avail: "Neue Version {v} verfügbar. Aktualisiere über HACS und starte Home Assistant neu. Danach Browser neu laden (Strg+F5).",
    mismatch: "Karte und Integration haben unterschiedliche Versionen. Browser neu laden (Strg+F5).",
    check_failed: "Prüfung nicht möglich", check_off: "Prüfung in den Optionen ausgeschaltet", up_to_date: "Aktuell",
    status: "Status", connected: "Integration", yes: "verbunden", no: "nicht verbunden", floors: "Etagen", areas: "Bereiche", devices_placed: "Symbole",
    look: "Darstellung und Kategorien", look_hint: "Ändern über den Stift der Karte (Karten-Editor).", shown: "sichtbar", hidden: "ausgeblendet",
    action_failed: "Aktion fehlgeschlagen: {e}", exp_given: "Rückmeldung gegeben", exp_where: "Zu finden: {w}",
    w_overview: "Reiter Übersicht", w_floor: "Etagen-Reiter", w_tiles: "Raumkacheln", w_popup: "Raum-Fenster", w_settings: "Reiter Einstellungen", w_status: "Statuszeile",
    weather: "Wetter", feel: "{t}",
    cond_rainy: "Regen", cond_pouring: "Starkregen", cond_snowy: "Schnee", cond_snowy_rainy: "Schneeregen", cond_lightning_rainy: "Gewitter", cond_hail: "Hagel",
  },
  en: {
    title: "Floor plan", overview: "Overview", settings: "Settings", unassigned: "Other rooms",
    rooms: "{n} rooms", room1: "1 room", no_rooms: "There are no rooms on this floor yet. Add them under Settings → “Floors and rooms”.",
    no_floors: "There are no floors yet. Create them here under Settings → “Floors and rooms” and assign the rooms. Until then all rooms are listed under “Other rooms”.",
    no_areas: "There are no rooms yet. Create them under Settings → “Floors and rooms”.",
    lights_on: "Lights on", open: "open", motion: "Motion", alarms: "Alerts", temp_avg: "Avg. temperature",
    filter_none: "No rooms match the filter “{f}”.", filter_hits: "Rooms with “{f}”",
    alarm_title: "{what} – {room}", show: "Show", rain_open: "Window open during {w}: {rooms}",
    smoke: "Smoke", gas: "Gas", moisture: "Water", carbon_monoxide: "Carbon monoxide", safety: "Safety", tamper: "Tamper",
    alarm_on: "Triggered", alarm_off: "Clear", no_motion: "No motion",
    on: "On", off: "Off", opened: "Open", closed: "Closed", unavailable: "Unavailable",
    all_off: "All off", open_area: "Open area", close: "Close",
    g_light: "Lights", g_switch: "Switches", g_cover: "Blinds and awnings", g_climate: "Climate",
    g_opening: "Windows and doors", g_security: "Security", g_media: "Media", g_sensor: "Sensors", g_scene: "Scenes",
    g_look: "Appearance", nothing: "There are no matching devices in this area.",
    image: "Room picture", image_auto: "Automatic (by room name)", image_own: "Own picture (address)",
    image_hint: "Own picture: put the file into /config/www and enter /local/file.jpg. A picture set on the area in Home Assistant is used automatically.",
    img_wohnzimmer: "Living room", img_schlafzimmer: "Bedroom", img_kueche: "Kitchen", img_buero: "Office",
    img_technik: "Utility room", img_dachterrasse: "Roof terrace", img_leer: "Empty room",
    outdoor: "Outdoor area (show weather)", hidden_room: "Hide room", reset_pos: "Reset positions",
    save: "Save", saved: "Saved", save_failed: "Saving failed: {e}", invalid_url: "This address is not allowed.",
    edit: "Edit positions", edit_on: "Editing: drag the icons into place. They are saved when you let go.",
    done: "Done", edit_hint: "Administrators only. Drag the icons on the floors into place.",
    edit_local: "The integration is not set up. Positions are only stored in this browser.",
    app_version: "App version", card: "Card", integration: "Integration", latest: "Latest version", checked: "Last checked",
    check_now: "Check now", release: "View release", not_installed: "not set up",
    update_avail: "New version {v} available. Update through HACS and restart Home Assistant. Then reload the browser (Ctrl+F5).",
    mismatch: "Card and integration have different versions. Reload the browser (Ctrl+F5).",
    check_failed: "Check not possible", check_off: "Check switched off in the options", up_to_date: "Up to date",
    status: "Status", connected: "Integration", yes: "connected", no: "not connected", floors: "Floors", areas: "Areas", devices_placed: "Icons",
    look: "Appearance and categories", look_hint: "Change through the card's pencil (card editor).", shown: "shown", hidden: "hidden",
    action_failed: "Action failed: {e}", exp_given: "Feedback given", exp_where: "Found in: {w}",
    w_overview: "Overview tab", w_floor: "Floor tabs", w_tiles: "Room tiles", w_popup: "Room window", w_settings: "Settings tab", w_status: "Status row",
    weather: "Weather", feel: "{t}",
    cond_rainy: "rain", cond_pouring: "heavy rain", cond_snowy: "snow", cond_snowy_rainy: "sleet", cond_lightning_rainy: "thunderstorm", cond_hail: "hail",
  },
  nl: {
    title: "Plattegrond", overview: "Overzicht", settings: "Instellingen", unassigned: "Overige ruimtes",
    rooms: "{n} ruimtes", room1: "1 ruimte", no_rooms: "Op deze verdieping zijn nog geen ruimtes. Maak ze aan onder Instellingen → „Verdiepingen en ruimtes”.",
    no_floors: "Er zijn nog geen verdiepingen. Maak ze hier aan onder Instellingen → „Verdiepingen en ruimtes” en wijs de ruimtes toe. Tot dan staan alle ruimtes onder „Overige ruimtes”.",
    no_areas: "Er zijn nog geen ruimtes. Maak ze aan onder Instellingen → „Verdiepingen en ruimtes”.",
    lights_on: "Lampen aan", open: "open", motion: "Beweging", alarms: "Waarschuwingen", temp_avg: "Gem. temperatuur",
    filter_none: "Geen ruimtes passen bij het filter „{f}”.", filter_hits: "Ruimtes met „{f}”",
    alarm_title: "{what} – {room}", show: "Tonen", rain_open: "Raam open bij {w}: {rooms}",
    smoke: "Rook", gas: "Gas", moisture: "Water", carbon_monoxide: "Koolmonoxide", safety: "Veiligheid", tamper: "Sabotage",
    alarm_on: "Alarm", alarm_off: "Veilig", no_motion: "Geen beweging",
    on: "Aan", off: "Uit", opened: "Open", closed: "Dicht", unavailable: "Niet beschikbaar",
    all_off: "Alles uit", open_area: "Ruimte openen", close: "Sluiten",
    g_light: "Verlichting", g_switch: "Schakelaars", g_cover: "Rolluiken en zonneschermen", g_climate: "Klimaat",
    g_opening: "Ramen en deuren", g_security: "Beveiliging", g_media: "Media", g_sensor: "Sensoren", g_scene: "Scènes",
    g_look: "Weergave", nothing: "In deze ruimte zijn geen passende apparaten.",
    image: "Ruimtefoto", image_auto: "Automatisch (op naam)", image_own: "Eigen afbeelding (adres)",
    image_hint: "Eigen afbeelding: zet het bestand in /config/www en vul /local/bestand.jpg in. Een afbeelding bij de ruimte in Home Assistant wordt automatisch gebruikt.",
    img_wohnzimmer: "Woonkamer", img_schlafzimmer: "Slaapkamer", img_kueche: "Keuken", img_buero: "Kantoor",
    img_technik: "Technische ruimte", img_dachterrasse: "Dakterras", img_leer: "Lege ruimte",
    outdoor: "Buitenruimte (weer tonen)", hidden_room: "Ruimte verbergen", reset_pos: "Posities herstellen",
    save: "Opslaan", saved: "Opgeslagen", save_failed: "Opslaan mislukt: {e}", invalid_url: "Dit adres is niet toegestaan.",
    edit: "Posities bewerken", edit_on: "Bewerken: sleep de symbolen naar hun plek. Opslaan gebeurt bij loslaten.",
    done: "Klaar", edit_hint: "Alleen voor beheerders. Sleep de symbolen op de verdiepingen naar hun plek.",
    edit_local: "De integratie is niet ingesteld. Posities worden alleen in deze browser opgeslagen.",
    app_version: "App-versie", card: "Kaart", integration: "Integratie", latest: "Nieuwste versie", checked: "Laatst gecontroleerd",
    check_now: "Nu controleren", release: "Release bekijken", not_installed: "niet ingesteld",
    update_avail: "Nieuwe versie {v} beschikbaar. Werk bij via HACS en herstart Home Assistant. Laad daarna de browser opnieuw (Ctrl+F5).",
    mismatch: "Kaart en integratie hebben verschillende versies. Laad de browser opnieuw (Ctrl+F5).",
    check_failed: "Controle niet mogelijk", check_off: "Controle uitgeschakeld in de opties", up_to_date: "Actueel",
    status: "Status", connected: "Integratie", yes: "verbonden", no: "niet verbonden", floors: "Verdiepingen", areas: "Ruimtes", devices_placed: "Symbolen",
    look: "Weergave en categorieën", look_hint: "Wijzigen via het potlood van de kaart (kaarteditor).", shown: "zichtbaar", hidden: "verborgen",
    action_failed: "Actie mislukt: {e}", exp_given: "Feedback gegeven", exp_where: "Te vinden: {w}",
    w_overview: "Tabblad Overzicht", w_floor: "Verdiepingstabbladen", w_tiles: "Ruimtetegels", w_popup: "Ruimtevenster", w_settings: "Tabblad Instellingen", w_status: "Statusregel",
    weather: "Weer", feel: "{t}",
    cond_rainy: "regen", cond_pouring: "zware regen", cond_snowy: "sneeuw", cond_snowy_rainy: "natte sneeuw", cond_lightning_rainy: "onweer", cond_hail: "hagel",
  },
};

/** Sprach-Tag nie blind kürzen: erst der volle Tag, dann der Sprachteil, sonst Englisch. */
function resolveLang(config, hass) {
  const tag = String((config && config.language) || (hass && hass.language) || "en");
  if (I18N[tag]) return tag;
  const base = tag.split("-")[0].toLowerCase();
  return I18N[base] ? base : "en";
}

function translate(lang, key, params) {
  let s = (I18N[lang] && I18N[lang][key]) ?? I18N.en[key] ?? key;
  for (const [k, v] of Object.entries(params || {})) s = s.split(`{${k}}`).join(String(v));
  return s;
}

/* ------------------------------------------------------------------ Rückmeldeknöpfe (Vorlage 14, Stand 4.6.0)
   Übernommen aus msw-rueckmeldung.js; ergänzt: niederländische Texte, „Unterstützen“ (Regel 0.13),
   Abo-Link mit sub_confirmation und die Rückrufe onSent/onClosed für Regel 0.11 (wie FRITZ!Box Netzwerk). */

const MSW_ZIEL = 'https://feedback.meinesmartewelt.de/';
const MSW_TICKETS = 'https://meinesmartewelt.de/meine-tickets';
const MSW_UNTERSTUETZEN = 'https://meinesmartewelt.de/linktree';
// Symbole aus Home Assistant (Material Design Icons). Für TikTok gibt es dort keines, deshalb die Note.
const MSW_KANAELE = [
  ['YouTube', 'mdi:youtube', 'https://www.youtube.com/@meinesmartewelt?sub_confirmation=1'],
  ['Facebook', 'mdi:facebook', 'https://www.facebook.com/meinesmartewelt'],
  ['Instagram', 'mdi:instagram', 'https://www.instagram.com/meinesmartewelt'],
  ['TikTok', 'mdi:music-note', 'https://www.tiktok.com/@meinesmartewelt'],
  ['GitHub', 'mdi:github', 'https://github.com/meine-smarte-welt'],
  ['Blog', 'mdi:web', 'https://meinesmartewelt.de']];
const MSW_TEXTE = {
  de: {neu: 'Neu', experimentell: 'Experimentell', ok: 'Funktioniert bei mir', fehler: 'Fehler melden',
    okTitel: 'Funktion als getestet melden?', fehlerTitel: 'Fehler melden', wunschTitel: 'Dein Wunsch', meldungTitel: 'Deine Rückmeldung',
    gesendet: 'Das wird an meinesmartewelt.de gesendet:',
    senden: 'Senden', abbrechen: 'Abbrechen', schliessen: 'Schließen', danke: 'Danke, angekommen.',
    weg: 'Senden nicht möglich.', formular: 'Im Browser öffnen', rueck: 'Rückmeldung geben', wunsch: 'Wunsch vorschlagen',
    hilfe: 'Individuelle Hilfe: meine Tickets', folgen: 'Folgen unterstützt meine Arbeit.', unterstuetzen: 'Unterstützen',
    liste: 'Experimentelle Funktionen', bitte: 'Mit der Maus über „Experimentell“ fahren (am Handy antippen): ✓ funktioniert, ✕ Fehler.',
    keine: 'Aktuell gibt es keine experimentellen Funktionen.'},
  en: {neu: 'New', experimentell: 'Experimental', ok: 'Works for me', fehler: 'Report a problem',
    okTitel: 'Report this feature as tested?', fehlerTitel: 'What happened?', wunschTitel: 'Your wish', meldungTitel: 'Your feedback',
    gesendet: 'This will be sent to meinesmartewelt.de:',
    senden: 'Send', abbrechen: 'Cancel', schliessen: 'Close', danke: 'Thank you, received.',
    weg: 'Could not send.', formular: 'Open in browser', rueck: 'Give feedback', wunsch: 'Request a feature',
    hilfe: 'Individual help: my tickets', folgen: 'Following supports my work.', unterstuetzen: 'Support',
    liste: 'Experimental features', bitte: 'Hover over “Experimental” (tap on a phone): ✓ works, ✕ problem.',
    keine: 'There are no experimental features at the moment.'},
  nl: {neu: 'Nieuw', experimentell: 'Experimenteel', ok: 'Werkt bij mij', fehler: 'Probleem melden',
    okTitel: 'Functie als getest melden?', fehlerTitel: 'Probleem melden', wunschTitel: 'Jouw wens', meldungTitel: 'Jouw feedback',
    gesendet: 'Dit wordt naar meinesmartewelt.de gestuurd:',
    senden: 'Versturen', abbrechen: 'Annuleren', schliessen: 'Sluiten', danke: 'Bedankt, ontvangen.',
    weg: 'Versturen niet mogelijk.', formular: 'In browser openen', rueck: 'Feedback geven', wunsch: 'Wens voorstellen',
    hilfe: 'Persoonlijke hulp: mijn tickets', folgen: 'Volgen steunt mijn werk.', unterstuetzen: 'Steunen',
    liste: 'Experimentele functies', bitte: 'Ga met de muis over „Experimenteel” (op een telefoon tikken): ✓ werkt, ✕ probleem.',
    keine: 'Er zijn op dit moment geen experimentele functies.'}};
const mswSprache = hass => ['de', 'nl'].find(l => String(hass?.language || '').startsWith(l)) || 'en';
const mswText = hass => MSW_TEXTE[mswSprache(hass)];

const MSW_STIL = `
.msw-marke{display:inline-flex;position:relative;align-items:center;justify-content:center;min-width:96px;min-height:24px;white-space:nowrap}
.msw-badge{font-size:11px;font-weight:700;border-radius:99px;padding:1px 8px;background:#ed8c2a;color:#1a231c}
.msw-badge.neu{background:#3b6642;color:#fff}
.msw-knopf{width:24px;height:24px;border-radius:50%;border:1px solid currentColor;background:transparent;cursor:pointer;font-weight:700;line-height:1;padding:0}
.msw-knopf.ja{color:var(--success-color,#2e7d32);left:calc(50% - 28px)}.msw-knopf.nein{color:var(--error-color,#c62828);left:calc(50% + 4px)}
.msw-marke>.msw-badge{cursor:pointer}
.msw-marke>.msw-knopf{position:absolute;top:0;visibility:hidden}
.msw-marke.offen>.msw-knopf,.msw-marke:has(>:focus-visible)>.msw-knopf{visibility:visible}
.msw-marke.offen>.msw-badge,.msw-marke:has(>.msw-knopf:focus-visible)>.msw-badge{opacity:0}
@media (hover:hover) and (pointer:fine){.msw-marke:hover>.msw-knopf{visibility:visible}.msw-marke:hover>.msw-badge{opacity:0;pointer-events:none}}
.msw-liste{margin-top:12px;border:1px solid var(--divider-color,#ccc);border-radius:8px;padding:8px 12px;flex-basis:100%}
.msw-liste summary{cursor:pointer;font-weight:700}
.msw-liste h4{margin:12px 0 2px}
.msw-zeile{display:flex;align-items:center;gap:8px;padding:4px 0}
.msw-zeile>span:first-child{flex:1 1 0;min-width:0;overflow-wrap:anywhere}
.msw-zeile small{opacity:.6}
.msw-dialog{border:0;border-radius:12px;padding:20px;width:min(420px,92vw);background:var(--card-background-color,#fff);color:var(--primary-text-color,#212121);white-space:normal;font-weight:400}
.msw-dialog::backdrop{background:rgba(0,0,0,.5)}
.msw-fenster{box-sizing:border-box;width:min(660px,96vw);max-width:96vw;padding:12px}
.msw-fenster iframe{display:block;width:100%;height:min(72vh,820px);border:1px solid var(--divider-color,#ccc);border-radius:8px;background:#fff}
.msw-kopf{display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;font-weight:700}
.msw-welt{margin-top:12px;border:1px solid var(--divider-color,#ccc);border-radius:8px;padding:8px 12px;flex-basis:100%}
.msw-welt summary{cursor:pointer;font-weight:700}
.msw-welt p{margin:8px 0 0}
.msw-welt a{display:inline-flex;align-items:center;gap:6px}
.msw-welt ha-icon{--mdc-icon-size:20px}
.msw-dialog pre{white-space:pre-wrap;font-size:12px;opacity:.8}
.msw-reihe{display:flex;gap:8px;flex-wrap:wrap;margin-top:12px}
.msw-reihe>button,.msw-reihe>a,.msw-welt .msw-reihe>a{font:inherit;padding:8px 14px;border-radius:8px;border:1px solid var(--divider-color,#ccc);background:transparent;color:inherit;cursor:pointer;text-decoration:none}
.msw-reihe>button.haupt{background:#3b6642;border-color:#3b6642;color:#fff}`;

function mswEl(tag, attrs, ...kinder) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) k.startsWith('on') ? el.addEventListener(k.slice(2), v) : el.setAttribute(k, v);
  el.append(...kinder.filter(x => x !== null && x !== undefined && x !== false));
  return el;
}

const mswUmgebung = hass => hass?.config?.version ? 'Home Assistant ' + hass.config.version : '';
const mswLink = (ziel, ...inhalt) => mswEl('a', {href: ziel, target: '_blank', rel: 'noopener noreferrer'}, ...inhalt);
const mswSymbol = name => mswEl('ha-icon', {icon: name, 'aria-hidden': 'true'});

function mswZeigen(huelle, dialog) {
  dialog.addEventListener('cancel', () => setTimeout(() => dialog.remove()));
  // Klicks und Tasten bleiben im Fenster, damit Akkordeons darunter nicht umschalten.
  for (const name of ['click', 'keydown', 'pointerdown']) dialog.addEventListener(name, e => e.stopPropagation());
  huelle.append(dialog);
  dialog.showModal();
}

/* Adresse der Feedback-Seite mit vorausgefüllten Feldern. */
function mswAdresse(info, art) {
  return MSW_ZIEL + '?' + new URLSearchParams({popup: '1', lang: mswSprache(info.hass) === 'de' ? 'de' : 'en', art, projekt: info.projekt,
    version: info.version || '', funktion: info.funktion || '', umgebung: mswUmgebung(info.hass), quelle: 'karte'});
}

/* Rotes Kreuz, Rückmeldung und Wunsch: die Seite selbst in einem Fenster. */
function mswFenster(huelle, info, art) {
  const t = mswText(info.hass), adresse = mswAdresse(info, art);
  const dialog = mswEl('dialog', {class: 'msw-dialog msw-fenster', 'aria-label': t[art + 'Titel']});
  const zu = () => { dialog.close(); dialog.remove(); };
  // 0.11: Die Seite läuft ohne Skripte; erst das Absenden lädt den Rahmen ein zweites Mal.
  let ladungen = 0;
  dialog.addEventListener('close', () => info.onClosed?.());
  dialog.append(
    mswEl('div', {class: 'msw-kopf'}, mswEl('span', {}, t[art + 'Titel']),
      mswEl('div', {class: 'msw-reihe', style: 'margin:0'}, mswEl('button', {type: 'button', onclick: zu}, t.schliessen))),
    mswEl('iframe', {src: adresse, title: t[art + 'Titel'], referrerpolicy: 'no-referrer',
      sandbox: 'allow-forms allow-same-origin allow-popups allow-popups-to-escape-sandbox'}),
    mswEl('div', {class: 'msw-reihe'}, mswLink(adresse, t.formular), mswLink(MSW_TICKETS, t.hilfe)));
  dialog.querySelector('iframe').addEventListener('load', () => {
    if (art === 'fehler' && ++ladungen === 2) info.onSent?.(info.funktion);
  });
  mswZeigen(huelle, dialog);
}

/* Grüner Haken: kurze Rückfrage, was gesendet wird. */
function mswBestaetigen(huelle, info) {
  const t = mswText(info.hass);
  const daten = {art: 'ok', projekt: info.projekt, version: info.version || '', funktion: info.funktion || '',
    umgebung: mswUmgebung(info.hass), quelle: 'karte'};
  const meldung = mswEl('p', {role: 'status'});
  const dialog = mswEl('dialog', {class: 'msw-dialog'});
  const zu = () => { dialog.close(); dialog.remove(); };
  dialog.addEventListener('close', () => info.onClosed?.());
  const senden = mswEl('button', {type: 'button', class: 'haupt', onclick: async () => {
    senden.disabled = true;
    try {
      const r = await fetch(MSW_ZIEL, {method: 'POST', headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({...daten, text: ''}), credentials: 'omit', referrerPolicy: 'no-referrer'});
      if (!r.ok) throw new Error(String(r.status));
      info.onSent?.(info.funktion);
      meldung.textContent = t.danke; senden.remove(); setTimeout(zu, 1500);
    } catch (e) {
      senden.disabled = false;
      meldung.replaceChildren(t.weg + ' ', mswLink(mswAdresse(info, 'ok'), t.formular));
    }
  }}, t.senden);
  const angaben = [daten.projekt, daten.version, daten.funktion, daten.umgebung].filter(Boolean).join('\n');
  dialog.append(mswEl('h3', {}, t.okTitel), mswEl('p', {}, t.gesendet), mswEl('pre', {}, angaben), meldung,
    mswEl('div', {class: 'msw-reihe'}, senden, mswEl('button', {type: 'button', onclick: zu}, t.abbrechen)));
  mswZeigen(huelle, dialog);
}

function mswKnopf(huelle, info, art, klasse, zeichen, titel) {
  return mswEl('button', {type: 'button', class: klasse, title: titel, 'aria-label': titel,
    onclick: e => { e.stopPropagation(); e.preventDefault(); (art === 'ok' ? mswBestaetigen : mswFenster)(huelle, info, art); }}, zeichen);
}

function mswMarke(info) {
  const t = mswText(info.hass), art = info.art === 'neu' ? 'neu' : 'experimentell';
  const huelle = mswEl('span', {class: 'msw-marke'}, mswEl('style', {}, MSW_STIL), mswEl('span', {class: 'msw-badge ' + art}, t[art]));
  huelle.append(mswKnopf(huelle, info, 'ok', 'msw-knopf ja', '✓', t.ok), mswKnopf(huelle, info, 'fehler', 'msw-knopf nein', '✕', t.fehler));
  mswAufklappen(huelle);
  return huelle;
}

/* Antippen und Tastatur: Aus dem Badge werden Haken und Kreuz. */
function mswAufklappen(huelle) {
  const badge = huelle.querySelector('.msw-badge');
  badge.setAttribute('role', 'button');
  badge.setAttribute('tabindex', '0');
  const auf = e => {
    if (e.target.closest('.msw-knopf, dialog')) return;
    e.preventDefault();
    e.stopPropagation();
    huelle.getRootNode().querySelectorAll('.msw-marke.offen').forEach(x => x.classList.remove('offen'));
    huelle.classList.add('offen');
  };
  huelle.addEventListener('click', auf);
  huelle.addEventListener('pointerdown', e => e.stopPropagation());
  huelle.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') auf(e); });
  huelle.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') huelle.classList.remove('offen'); });
}

/* Alle experimentellen Funktionen, nach Gruppen, für den Einstellungsbereich. Aufgeklappt. */
function mswExperimentell(info) {
  const t = mswText(info.hass), sprache = mswSprache(info.hass);
  const wort = x => typeof x === 'string' ? x : x ? (x[sprache] || x.en || x.de) : '';
  const alle = info.funktionen || [];
  const bereich = mswEl('details', {class: 'msw-liste', open: ''},
    mswEl('summary', {}, t.liste + ' (' + alle.length + ')'), mswEl('p', {}, alle.length ? t.bitte : t.keine));
  const gruppen = new Map();
  for (const f of alle) gruppen.set(wort(f.gruppe), [...(gruppen.get(wort(f.gruppe)) || []), f]);
  for (const [name, liste] of gruppen) {
    if (name) bereich.append(mswEl('h4', {}, name));
    for (const f of liste) {
      const marke = mswMarke({...info, art: 'experimentell', funktion: f.key});
      marke.dataset.msw = f.key;
      bereich.append(mswEl('div', {class: 'msw-zeile'},
        mswEl('span', {class: 'msw-name'}, wort(f.label) || f.key, f.since ? mswEl('small', {}, ' ' + f.since) : null,
          f.where ? mswEl('br') : null, f.where ? mswEl('small', {}, wort(f.where)) : null), marke));
    }
  }
  bereich.addEventListener('click', e => e.stopPropagation());
  return bereich;
}

/* Bereich „Meine smarte Welt“ für den Einstellungsbereich. */
function mswKanal(info) {
  const t = mswText(info.hass);
  const bereich = mswEl('details', {class: 'msw-welt', open: ''}, mswEl('summary', {}, 'Meine smarte Welt'),
    mswEl('p', {}, t.folgen),
    mswEl('div', {class: 'msw-reihe'}, ...MSW_KANAELE.map(([name, symbol, ziel]) => mswLink(ziel, mswSymbol(symbol), name))),
    mswEl('div', {class: 'msw-reihe'}, mswLink(MSW_TICKETS, mswSymbol('mdi:lifebuoy'), t.hilfe),
      mswLink(MSW_UNTERSTUETZEN, mswSymbol('mdi:heart-outline'), t.unterstuetzen)));
  bereich.addEventListener('click', e => e.stopPropagation());
  return bereich;
}

function mswEinstellungen(info) {
  const t = mswText(info.hass);
  const huelle = mswEl('div', {class: 'msw-reihe'}, mswEl('style', {}, MSW_STIL));
  huelle.append(mswKnopf(huelle, info, 'meldung', '', t.rueck, t.rueck), mswKnopf(huelle, info, 'wunsch', '', t.wunsch, t.wunsch));
  if (info.funktionen) huelle.append(mswExperimentell(info));
  huelle.append(mswKanal(info));
  return huelle;
}

/** 0.11: Ablage in den Home-Assistant-Benutzerdaten (je Benutzer, auf allen Geräten). */
const MSW_GEGEBEN_KEY = "smarter_grundriss_feedback";

/** Registry der experimentellen Funktionen – Schlüssel wie ``EXPERIMENTAL_FEATURES`` in const.py. */
const G_ANSICHT = { de: "Ansicht", en: "View", nl: "Weergave" };
const G_BEDIENUNG = { de: "Bedienung", en: "Control", nl: "Bediening" };
const G_LIVE = { de: "Live-Anzeige", en: "Live view", nl: "Live-weergave" };
const EXPERIMENTAL = [
  { key: "geschoss_reiter", since: "0.1.0", gruppe: G_ANSICHT, w: "w_floor",
    label: { de: "Etagen als Reiter mit Raumkacheln", en: "Floors as tabs with room tiles", nl: "Verdiepingen als tabbladen met ruimtetegels" } },
  { key: "uebersicht", since: "0.1.0", gruppe: G_ANSICHT, w: "w_overview",
    label: { de: "Übersicht aller Etagen", en: "Overview of all floors", nl: "Overzicht van alle verdiepingen" } },
  { key: "raumbilder", since: "0.1.0", kurz: { de: "Raumbilder", en: "Room pictures", nl: "Ruimtefoto's" }, gruppe: G_ANSICHT, w: "w_tiles",
    label: { de: "Raumbilder nach Raumname, Bild am Bereich oder eigenes Bild", en: "Room pictures by name, area picture or own picture", nl: "Ruimtefoto's op naam, foto van de ruimte of eigen afbeelding" } },
  { key: "licht_live", since: "0.1.0", kurz: { de: "Licht live", en: "Live light", nl: "Licht live" }, gruppe: G_LIVE, w: "w_tiles",
    label: { de: "Lichtschein in Lampenfarbe, dunkle Räume bei Licht aus", en: "Light glow in the lamp colour, dark rooms when lights are off", nl: "Lichtschijn in lampkleur, donkere ruimtes bij licht uit" } },
  { key: "symbole_tippen", since: "0.1.0", kurz: { de: "Symbole tippen/halten", en: "Tap/hold icons", nl: "Symbolen tikken/vasthouden" }, gruppe: G_BEDIENUNG, w: "w_tiles",
    label: { de: "Symbole im Raum: Tippen schaltet, Halten öffnet Details", en: "Icons in the room: tap toggles, hold opens details", nl: "Symbolen in de ruimte: tikken schakelt, vasthouden opent details" } },
  { key: "etagen_raeume", since: "0.2.0", gruppe: G_BEDIENUNG, w: "w_settings",
    label: { de: "Etagen und Räume anlegen, umbenennen, verschieben und löschen; Raumbild aus Galerie oder hochladen", en: "Create, rename, move and delete floors and rooms; room picture from gallery or upload", nl: "Verdiepingen en ruimtes aanmaken, hernoemen, verplaatsen en verwijderen; ruimtefoto uit galerij of uploaden" } },
  { key: "positionen_bearbeiten", since: "0.1.0", gruppe: G_BEDIENUNG, w: "w_settings",
    label: { de: "Positionen der Symbole per Ziehen bearbeiten", en: "Edit icon positions by dragging", nl: "Posities van symbolen bewerken door slepen" } },
  { key: "raum_popup", since: "0.1.0", gruppe: G_BEDIENUNG, w: "w_popup",
    label: { de: "Raum-Fenster mit allen Geräten des Bereichs", en: "Room window with all devices of the area", nl: "Ruimtevenster met alle apparaten van de ruimte" } },
  { key: "raum_darstellung", since: "0.1.0", gruppe: G_BEDIENUNG, w: "w_popup",
    label: { de: "Raumbild, Außenbereich und Ausblenden je Raum", en: "Room picture, outdoor and hiding per room", nl: "Ruimtefoto, buitenruimte en verbergen per ruimte" } },
  { key: "wetter", since: "0.1.0", gruppe: G_LIVE, w: "w_status",
    label: { de: "Wetter über Außenbereichen (Regen, Schnee, Wolken, Sonne)", en: "Weather over outdoor areas (rain, snow, clouds, sun)", nl: "Weer boven buitenruimtes (regen, sneeuw, wolken, zon)" } },
  { key: "warnungen", since: "0.1.0", gruppe: G_LIVE, w: "w_status",
    label: { de: "Warnungen: Rauch, Wasser, Gas und Fenster offen bei Regen", en: "Alerts: smoke, water, gas and window open in the rain", nl: "Waarschuwingen: rook, water, gas en raam open bij regen" } },
  { key: "status_filter", since: "0.1.0", gruppe: G_BEDIENUNG, w: "w_status",
    label: { de: "Status-Chips als Filter (Licht, offen, Bewegung, Warnungen)", en: "Status chips as filters (lights, open, motion, alerts)", nl: "Statuschips als filter (licht, open, beweging, waarschuwingen)" } },
];

/* ------------------------------------------------------------------ Farben */

const COLOR_CONFIG_KEYS = {
  tab_active: { cssVar: "--sg-color-tab-active", fallback: "var(--primary-color, #3b6642)" },
  success: { cssVar: "--sg-color-success", fallback: "var(--success-color, #43a047)" },
  warning: { cssVar: "--sg-color-warning", fallback: "var(--warning-color, #ed8c2a)" },
  error: { cssVar: "--sg-color-error", fallback: "var(--error-color, #db4437)" },
  info: { cssVar: "--sg-color-info", fallback: "var(--info-color, #039be5)" },
  glow: { cssVar: "--sg-color-glow", fallback: "#ffd39a" },
  stage: { cssVar: "--sg-color-stage", fallback: STAGE_BG },
  marker: { cssVar: "--sg-color-marker", fallback: "rgba(18, 24, 32, 0.74)" },
  live_banner: { cssVar: "--sg-color-live-banner", fallback: "var(--state-icon-active-color, #3b6642)" },
  icon_overview: { cssVar: "--sg-color-icon-overview", fallback: "currentColor" },
  icon_floor: { cssVar: "--sg-color-icon-floor", fallback: "currentColor" },
  icon_settings: { cssVar: "--sg-color-icon-settings", fallback: "currentColor" },
};
const SAFE_COLOR_RE = /^[a-zA-Z0-9#(),.%\-\s]+$/;
function sanitizeColor(v) { const t = String(v || "").trim(); return t && SAFE_COLOR_RE.test(t) ? t : ""; }

/* ------------------------------------------------------------------ Räume und Geräte */

const BUILTIN_IMAGES = ["wohnzimmer", "schlafzimmer", "kueche", "buero", "technik", "dachterrasse", "leer"];
const ROOM_IMAGE_RULES = [
  ["technik", /techn|heiz|keller|hauswirt|\bhwr\b|wasch|utility|boiler|laundry|garage|werkst|abstell|kelder|berging|cellar|basement|vorrat|pantry/],
  ["dachterrasse", /dach|terrass|balkon|garten|loggia|roof|terrace|balcon|garden|patio|tuin|au(ss|ß)en|outdoor|carport|einfahrt|\bhof\b|veranda/],
  ["kueche", /küche|kueche|kitchen|keuken|\bkoch/],
  ["buero", /büro|buero|office|arbeit|kantoor|studio|werkkamer|study|bibliothek|library/],
  ["schlafzimmer", /schlaf|bed|slaap|eltern|gäste|gaeste|guest|kinder|\bkid|nursery|ankleide/],
  ["wohnzimmer", /wohn|living|lounge|woon|stube|\bess|dining|eetkamer|salon/],
];
const OUTDOOR_RE = /dach|terrass|balkon|garten|loggia|roof|terrace|balcon|garden|patio|tuin|au(ss|ß)en|outdoor|carport|einfahrt|\bhof\b|veranda/;
// Eigene Bilder nur aus Home Assistant oder per https (gleiche Regel wie layout.py).
const IMAGE_RE = /^(?:\/local\/|\/media\/local\/|\/api\/image\/serve\/|https:\/\/)[A-Za-z0-9._~/%:?=&+,@!$*-]{1,500}$/;

function autoImage(name) {
  const n = String(name || "").toLowerCase();
  for (const [img, re] of ROOM_IMAGE_RULES) if (re.test(n)) return img;
  return "leer";
}

const OPENING_DC = ["window", "door", "opening", "garage_door"];
const MOTION_DC = ["motion", "occupancy", "presence"];
const ALARM_DC = ["smoke", "gas", "moisture", "carbon_monoxide", "safety", "tamper"];
const RAIN_CONDITIONS = ["rainy", "pouring", "lightning-rainy", "snowy", "snowy-rainy", "hail"];

function kindOf(entityId, st) {
  const d = entityId.split(".")[0];
  const dc = st?.attributes?.device_class;
  if (d === "light") return "light";
  if (d === "switch" || d === "fan" || d === "input_boolean") return "switch";
  if (d === "cover") return "cover";
  if (d === "climate" || d === "water_heater") return "climate";
  if (d === "media_player") return "media";
  if (d === "camera") return "camera";
  if (d === "lock") return "lock";
  if (d === "vacuum" || d === "lawn_mower") return "vacuum";
  if (d === "scene") return "scene";
  if (d === "binary_sensor") {
    if (OPENING_DC.includes(dc)) return "opening";
    if (MOTION_DC.includes(dc)) return "motion";
    if (ALARM_DC.includes(dc)) return "alarm";
    return null;
  }
  if (d === "sensor") {
    if (dc === "temperature") return "temp";
    if (dc === "humidity") return "humidity";
    if (["carbon_dioxide", "pm25", "power", "illuminance", "volatile_organic_compounds"].includes(dc)) return "sensor";
  }
  return null;
}
const MARKER_KINDS = ["light", "switch", "cover", "climate", "media", "camera", "lock", "vacuum", "opening", "motion", "alarm"];
const TOGGLE_KINDS = ["light", "switch"];
const GROUPS = [
  ["light", ["light"]], ["switch", ["switch"]], ["cover", ["cover"]], ["climate", ["climate"]],
  ["opening", ["opening"]], ["security", ["alarm", "lock", "camera", "motion"]], ["media", ["media", "vacuum"]],
  ["sensor", ["temp", "humidity", "sensor"]], ["scene", ["scene"]],
];
const FALLBACK_ICONS = {
  light: ["mdi:lightbulb-outline", "mdi:lightbulb-on"], switch: ["mdi:power-plug-off-outline", "mdi:power-plug"],
  cover: ["mdi:window-shutter", "mdi:window-shutter-open"], climate: ["mdi:thermostat", "mdi:thermostat"],
  media: ["mdi:television", "mdi:television-play"], camera: ["mdi:cctv", "mdi:cctv"], lock: ["mdi:lock", "mdi:lock-open-variant"],
  vacuum: ["mdi:robot-vacuum", "mdi:robot-vacuum"], opening: ["mdi:window-closed-variant", "mdi:window-open-variant"],
  motion: ["mdi:motion-sensor-off", "mdi:motion-sensor"], alarm: ["mdi:shield-check-outline", "mdi:alert"],
  temp: ["mdi:thermometer", "mdi:thermometer"], humidity: ["mdi:water-percent", "mdi:water-percent"],
  sensor: ["mdi:gauge", "mdi:gauge"], scene: ["mdi:palette", "mdi:palette"],
};

const isUnavailable = st => !st || st.state === "unavailable" || st.state === "unknown";
function isActive(kind, st) {
  if (isUnavailable(st)) return false;
  const s = st.state;
  switch (kind) {
    case "cover": return s === "open" || s === "opening" || (s !== "closed" && Number(st.attributes?.current_position) > 0);
    case "climate": return s !== "off";
    case "media": return s === "playing" || s === "on";
    case "lock": return s === "unlocked" || s === "open";
    case "vacuum": return s === "cleaning" || s === "mowing";
    case "camera": return s === "recording" || s === "streaming";
    default: return s === "on";
  }
}

/** Farbe des Lichtscheins aus der Lampe (rgb_color, sonst Farbtemperatur, sonst Standard). */
function lightColor(st) {
  const a = st?.attributes || {};
  if (Array.isArray(a.rgb_color) && a.rgb_color.length === 3) {
    const [r, g, b] = a.rgb_color.map(n => Math.max(0, Math.min(255, Number(n) || 0)));
    return `rgb(${r}, ${g}, ${b})`;
  }
  const k = Number(a.color_temp_kelvin);
  if (k) return k < 3300 ? "#ffc879" : k < 4800 ? "#ffe8c4" : "#e6efff";
  return "";
}

/** Standardpositionen: gleichmäßig auf der Bodenraute der isometrischen Bilder verteilt. */
function defaultPositions(ids) {
  const n = ids.length, cols = Math.max(1, Math.ceil(Math.sqrt(n))), rows = Math.max(1, Math.ceil(n / cols));
  const out = {};
  ids.forEach((id, i) => {
    const u = ((i % cols) + 0.5) / cols, v = (Math.floor(i / cols) + 0.5) / rows;
    out[id] = [Math.round((50 + (u - v) * 46) * 10) / 10, Math.round((60 + (u + v - 1) * 26) * 10) / 10];
  });
  return out;
}

/* ------------------------------------------------------------------ DOM-Hilfen */

function h(tag, attrs, ...children) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v === undefined || v === null || v === false) continue;
    if (k === "class") el.className = v;
    else if (k === "style" && typeof v === "object") Object.assign(el.style, v);
    else if (k.startsWith("on") && typeof v === "function") el.addEventListener(k.slice(2), v);
    else if (k.startsWith(".")) el[k.slice(1)] = v;
    else el.setAttribute(k, v === true ? "" : v);
  }
  for (const c of children.flat()) if (c !== null && c !== undefined && c !== false) el.append(c);
  return el;
}
const icon = (name, cls) => h("ha-icon", { icon: name, class: cls });

/* ------------------------------------------------------------------ Stil */

const STYLE = `
:host{display:block}
ha-card{display:block;overflow:hidden;container-type:inline-size;container-name:sg;padding-bottom:8px}
.kopf{display:flex;align-items:center;gap:10px;padding:12px 16px 4px}
.kopf img{width:30px;height:30px}
.kopf .titel{font-size:20px;font-weight:500;flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.ver{font-size:12px;color:var(--secondary-text-color)}
.upd{font-size:12px;font-weight:700;color:var(--sg-color-warning);border:1px solid var(--sg-color-warning);border-radius:99px;padding:1px 8px;cursor:pointer;background:none}
.banner{display:flex;align-items:center;gap:10px;margin:8px 12px 0;padding:8px 12px;border-radius:8px;color:#fff;font-weight:500}
.banner.alarm{background:var(--sg-color-error);animation:sg-puls 1.6s ease-in-out infinite}
.banner.warn{background:var(--sg-color-warning);color:#1a231c}
.banner.live{background:var(--sg-color-live-banner)}
.banner .grow{flex:1;min-width:0}
.banner button{font:inherit;border:1px solid currentColor;background:transparent;color:inherit;border-radius:6px;padding:4px 10px;cursor:pointer}
.tabs{display:flex;gap:2px;padding:4px 8px 0;overflow-x:auto;scrollbar-width:none;border-bottom:1px solid var(--divider-color)}
.tab{display:flex;align-items:center;gap:6px;border:0;background:none;color:var(--secondary-text-color);font:inherit;font-size:14px;padding:10px 12px;cursor:pointer;border-bottom:2px solid transparent;white-space:nowrap;position:relative}
.tab ha-icon{--mdc-icon-size:20px}
.tab[aria-selected="true"]{color:var(--sg-color-tab-active);border-bottom-color:var(--sg-color-tab-active)}
.tab .zahl{font-size:11px;font-weight:700;border-radius:99px;padding:0 6px;background:var(--sg-color-error);color:#fff}
.tab .zahl.warn{background:var(--sg-color-warning);color:#1a231c}
.tab[data-k="overview"] ha-icon{color:var(--sg-color-icon-overview)}
.tab[data-k^="floor:"] ha-icon{color:var(--sg-color-icon-floor)}
.tab[data-k="settings"] ha-icon{color:var(--sg-color-icon-settings)}
@container sg (max-width:480px){.tab .lbl{display:none}.tab{padding:10px}}
@container sg (max-width:820px){.tabs.viele .tab .lbl{display:none}.tabs.viele .tab{padding:10px}}
.stats{display:flex;flex-wrap:wrap;gap:6px;padding:10px 12px 0;align-items:center}
.chip{display:inline-flex;align-items:center;gap:4px;font:inherit;font-size:13px;border:1px solid var(--divider-color);border-radius:99px;padding:3px 10px;background:none;color:var(--primary-text-color);cursor:pointer}
.chip ha-icon{--mdc-icon-size:16px}
.chip.on{border-color:var(--sg-color-tab-active);background:color-mix(in srgb,var(--sg-color-tab-active) 15%,transparent)}
.chip.alarm{border-color:var(--sg-color-error);color:var(--sg-color-error)}
.chip.warn{border-color:var(--sg-color-warning)}
span.chip{cursor:default}
.inhalt{padding:12px}
.kopfzeile{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin:0 0 10px}
.kopfzeile h3{margin:0;font-size:16px;font-weight:500;flex:1;min-width:0}
.kopfzeile small{color:var(--secondary-text-color)}
.hinweis{color:var(--secondary-text-color);padding:8px 2px;line-height:1.4}
.exp-zeile{display:flex;flex-wrap:wrap;gap:4px 14px;margin:-4px 0 10px}
.exp-item{display:inline-flex;align-items:center;gap:2px}
.exp-item[hidden]{display:none}
.exp-item small{color:var(--secondary-text-color)}
.raster{display:grid;align-items:start;grid-template-columns:repeat(auto-fill,minmax(min(100%,var(--sg-tile,260px)),1fr));gap:12px}
.kachel{border-radius:12px;overflow:hidden;background:var(--sg-color-stage);color:#eef2f6;position:relative;box-shadow:0 1px 3px rgba(0,0,0,.25);outline:2px solid transparent;transition:outline-color .3s}
.kachel.alarm{outline-color:var(--sg-color-error);animation:sg-rahmen 1.4s ease-in-out infinite}
.kachel.blitz{outline-color:var(--sg-color-warning)}
.kachel.versteckt{opacity:.45}
.buehne{position:relative;aspect-ratio:4/3;cursor:pointer;overflow:hidden;touch-action:manipulation}
.buehne.bearbeiten{cursor:default;touch-action:none}
.buehne img.bild{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transition:filter .8s ease;user-select:none;-webkit-user-drag:none}
.buehne.dunkel img.bild{filter:brightness(.42) saturate(.65)}
.schein{position:absolute;inset:0;pointer-events:none;mix-blend-mode:screen}
.glow{position:absolute;width:46%;aspect-ratio:1;border-radius:50%;transform:translate(-50%,-50%);background:radial-gradient(circle,var(--c) 0%,color-mix(in srgb,var(--c) 45%,transparent) 28%,transparent 68%);opacity:0;transition:opacity .8s ease,background .8s}
.alarmlage{position:absolute;inset:0;pointer-events:none;background:radial-gradient(circle at 50% 55%,rgba(219,68,55,.45),transparent 70%);opacity:0}
.kachel.alarm .alarmlage{animation:sg-puls 1.4s ease-in-out infinite}
.mk{position:absolute;transform:translate(-50%,-50%);width:32px;height:32px;border-radius:50%;border:2px solid rgba(255,255,255,.55);background:var(--sg-color-marker);color:#f4f6f8;display:flex;align-items:center;justify-content:center;padding:0;cursor:pointer;box-shadow:0 2px 6px rgba(0,0,0,.45);transition:background .3s,border-color .3s,transform .15s}
.mk ha-icon,.mk ha-state-icon{--mdc-icon-size:18px;pointer-events:none}
.mk:hover{transform:translate(-50%,-50%) scale(1.12)}
.mk.an{background:var(--c,var(--sg-color-glow));border-color:#fff;color:#1a231c}
.mk.offen{background:var(--sg-color-warning);border-color:#fff;color:#1a231c}
.mk.bewegung{background:var(--sg-color-info);border-color:#fff}
.mk.alarm{background:var(--sg-color-error);border-color:#fff;animation:sg-mk 1s ease-in-out infinite}
.mk.weg{opacity:.45;border-style:dashed}
.bearbeiten .mk{cursor:grab;outline:2px dashed var(--sg-color-warning);outline-offset:2px}
.bearbeiten .mk.ziehen{cursor:grabbing;transform:translate(-50%,-50%) scale(1.2);z-index:3}
.wetter{position:absolute;inset:0;pointer-events:none;overflow:hidden}
.wetter .wolke{position:absolute;width:34%;height:16%;border-radius:50%;background:radial-gradient(ellipse at 50% 60%,rgba(255,255,255,.85),rgba(255,255,255,.35) 55%,transparent 72%);filter:blur(2px);animation:sg-zieh 38s linear infinite}
.wetter .wolke.b{top:6%;left:-30%;animation-duration:52s;animation-delay:-20s;opacity:.8}
.wetter .wolke.a{top:14%;left:-30%}
.wetter.dunkel .wolke{background:radial-gradient(ellipse at 50% 60%,rgba(150,160,175,.9),rgba(120,130,145,.4) 55%,transparent 72%)}
.wetter .regen{position:absolute;inset:0;background-image:repeating-linear-gradient(105deg,transparent 0 9px,rgba(190,210,240,.38) 9px 10px,transparent 10px 22px);background-size:44px 44px;animation:sg-regen .5s linear infinite}
.wetter .schnee{position:absolute;inset:-20% 0 0;background-image:radial-gradient(circle at 20% 30%,rgba(255,255,255,.9) 1.5px,transparent 2.2px),radial-gradient(circle at 70% 60%,rgba(255,255,255,.75) 1.1px,transparent 1.8px),radial-gradient(circle at 45% 85%,rgba(255,255,255,.6) 1px,transparent 1.6px);background-size:53px 47px,37px 41px,29px 31px;background-position:0 0,11px 7px,5px 19px;opacity:.75;animation:sg-schnee 7s linear infinite}
.wetter .sonne{position:absolute;left:-12%;top:-22%;width:64%;aspect-ratio:1;border-radius:50%;background:radial-gradient(circle,rgba(255,214,120,.55),rgba(255,190,90,.18) 45%,transparent 70%)}
.wetter .nebel{position:absolute;inset:0;background:linear-gradient(180deg,rgba(220,226,235,.05),rgba(220,226,235,.42));animation:sg-nebel 8s ease-in-out infinite alternate}
.wetter .blitz{position:absolute;inset:0;background:rgba(255,255,255,.6);opacity:0;animation:sg-blitz 7s infinite}
.wetter .nacht{position:absolute;inset:0;background:linear-gradient(180deg,rgba(30,40,90,.35),transparent 60%)}
.etikett{display:flex;align-items:center;gap:6px;padding:8px 10px;flex-wrap:wrap;background:rgba(0,0,0,.18)}
.etikett .name{font-weight:600;flex:1 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.etikett ha-icon{--mdc-icon-size:18px;opacity:.85}
.wert{display:inline-flex;align-items:center;gap:2px;font-size:12px;border-radius:99px;padding:1px 7px;background:rgba(255,255,255,.1)}
.wert ha-icon{--mdc-icon-size:14px}
.wert.warn{background:var(--sg-color-warning);color:#1a231c}
.wert.licht{background:rgba(255,211,154,.22)}
.wert.punkt::before{content:"";width:7px;height:7px;border-radius:50%;background:var(--sg-color-info);margin-right:3px;animation:sg-mk 1.2s infinite}
.stock{display:flex;gap:14px;align-items:center;padding:10px;border-radius:12px;border:1px solid var(--divider-color);cursor:pointer;background:none;font:inherit;color:inherit;width:100%;text-align:left;margin-bottom:10px}
.stock:hover{border-color:var(--sg-color-tab-active)}
.stock.alarm{border-color:var(--sg-color-error)}
.stapel{position:relative;width:160px;height:84px;flex:none}
.stapel img{position:absolute;width:96px;aspect-ratio:4/3;object-fit:cover;border-radius:8px;box-shadow:0 2px 6px rgba(0,0,0,.35);background:var(--sg-color-stage)}
.stock .info{flex:1;min-width:0}
.stock .info b{display:block;font-size:15px;font-weight:600}
.stock .info small{color:var(--secondary-text-color)}
.stock .werte{display:flex;flex-wrap:wrap;gap:6px;margin-top:6px}
.stock .werte .wert{background:color-mix(in srgb,var(--primary-text-color) 8%,transparent)}
details.settings-accordion{border:1px solid var(--divider-color);border-radius:8px;margin-bottom:10px}
details.settings-accordion.update{border-color:var(--sg-color-warning)}
details.settings-accordion.danger{border-color:var(--sg-color-error)}
.settings-accordion-summary{display:flex;align-items:center;gap:10px;padding:10px 12px;cursor:pointer;list-style:none;font-weight:500}
.settings-accordion-summary::-webkit-details-marker{display:none}
.settings-accordion-summary::after{content:"";width:7px;height:7px;border-right:2px solid currentColor;border-bottom:2px solid currentColor;transform:rotate(45deg);transition:transform .2s;margin-left:4px;opacity:.6}
details[open]>.settings-accordion-summary::after{transform:rotate(-135deg)}
.settings-accordion-summary .grow{flex:1;min-width:0}
.settings-accordion-summary .meta{color:var(--secondary-text-color);font-size:13px;font-weight:400}
.settings-accordion-body{padding:0 12px 12px}
.settings-line{display:flex;justify-content:space-between;gap:12px;padding:5px 0;flex-wrap:wrap}
.settings-line>span:first-child{color:var(--secondary-text-color)}
.settings-line>span:last-child{font-weight:600;text-align:right}
.settings-line .warn{color:var(--sg-color-warning)}
.settings-line .err{color:var(--sg-color-error)}
.knopfreihe{display:flex;gap:8px;flex-wrap:wrap;margin-top:8px;align-items:center}
.btn{font:inherit;font-size:14px;border-radius:6px;border:1px solid var(--divider-color);background:none;color:var(--primary-text-color);padding:6px 12px;cursor:pointer;display:inline-flex;align-items:center;gap:6px;text-decoration:none}
.btn.primary{background:var(--sg-color-tab-active);border-color:var(--sg-color-tab-active);color:#fff}
.btn.danger{border-color:var(--sg-color-error);color:var(--sg-color-error)}
.btn.small{font-size:12px;padding:3px 8px}
.btn[disabled]{opacity:.5;cursor:default}
.toast{position:fixed;left:50%;bottom:24px;transform:translateX(-50%);background:#323232;color:#fff;padding:10px 16px;border-radius:8px;z-index:20;box-shadow:0 2px 8px rgba(0,0,0,.4);max-width:90vw}
.toast.err{background:var(--sg-color-error)}
@keyframes sg-puls{0%,100%{opacity:.55}50%{opacity:1}}
@keyframes sg-rahmen{0%,100%{outline-color:var(--sg-color-error)}50%{outline-color:transparent}}
@keyframes sg-mk{0%,100%{box-shadow:0 0 0 0 rgba(255,255,255,.5)}50%{box-shadow:0 0 0 7px rgba(255,255,255,0)}}
@keyframes sg-zieh{from{transform:translateX(0)}to{transform:translateX(420%)}}
@keyframes sg-regen{from{background-position:0 0}to{background-position:-12px 44px}}
@keyframes sg-schnee{from{transform:translateY(0)}to{transform:translateY(16%)}}
@keyframes sg-nebel{from{opacity:.55}to{opacity:1}}
@keyframes sg-blitz{0%,91%,95%,100%{opacity:0}92%,94%{opacity:.8}}
@media (prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
`;

const POPUP_STYLE = `
.hinter{position:fixed;inset:0;background:rgba(0,0,0,.5);z-index:9;display:flex;align-items:center;justify-content:center;padding:12px}
.fenster{background:var(--card-background-color,#fff);color:var(--primary-text-color,#212121);border-radius:14px;width:min(440px,100%);max-height:86vh;display:flex;flex-direction:column;box-shadow:0 8px 28px rgba(0,0,0,.45);font-family:var(--paper-font-body1_-_font-family,Roboto,sans-serif)}
.fkopf{display:flex;align-items:center;gap:10px;padding:12px 12px 8px 16px;flex-wrap:wrap}
.fkopf ha-icon{--mdc-icon-size:24px;color:var(--primary-color,#3b6642)}
.fkopf .grow{flex:1;min-width:0}
.fkopf b{display:block;font-size:17px}
.fkopf small{color:var(--secondary-text-color)}
.fbild{position:relative;aspect-ratio:4/3;max-height:30vh;width:100%;background:${STAGE_BG};overflow:hidden;flex:none}
.fbild img{width:100%;height:100%;object-fit:cover}
.fkoerper{overflow:auto;padding:10px 12px 14px}
.zeile{display:flex;align-items:center;gap:10px;padding:6px 0;border-bottom:1px solid var(--divider-color,#eee)}
.zeile:last-child{border-bottom:0}
.zeile ha-icon,.zeile ha-state-icon{--mdc-icon-size:22px;color:var(--secondary-text-color)}
.zeile.an ha-icon,.zeile.an ha-state-icon{color:var(--c,#ed8c2a)}
.zeile .nm{flex:1;min-width:0;background:none;border:0;padding:0;font:inherit;color:inherit;text-align:left;cursor:pointer}
.zeile .nm small{display:block;color:var(--secondary-text-color)}
.zeile .val{font-weight:600;white-space:nowrap}
.zeile .val.warn{color:var(--warning-color,#ed8c2a)}
.zeile .val.err{color:var(--error-color,#db4437)}
.schalter{position:relative;width:42px;height:24px;border-radius:99px;border:0;background:var(--disabled-color,#bdbdbd);cursor:pointer;flex:none;padding:0}
.schalter::after{content:"";position:absolute;top:3px;left:3px;width:18px;height:18px;border-radius:50%;background:#fff;transition:left .2s}
.schalter[aria-checked="true"]{background:#3b6642}
.schalter[aria-checked="true"]::after{left:21px}
label.feld{display:flex;flex-direction:column;gap:4px;margin:8px 0;font-size:13px;color:var(--secondary-text-color)}
label.feld select,label.feld input[type=text]{font:inherit;font-size:14px;padding:6px 8px;border-radius:6px;border:1px solid var(--divider-color,#ccc);background:var(--card-background-color,#fff);color:var(--primary-text-color,#212121)}
label.haken{display:flex;align-items:center;gap:8px;margin:8px 0;font-size:14px}
details.settings-accordion{border:1px solid var(--divider-color,#ddd);border-radius:8px;margin-bottom:10px}
.settings-accordion-summary{display:flex;align-items:center;gap:10px;padding:10px 12px;cursor:pointer;list-style:none;font-weight:500}
.settings-accordion-summary::-webkit-details-marker{display:none}
.settings-accordion-summary::after{content:"";width:7px;height:7px;border-right:2px solid currentColor;border-bottom:2px solid currentColor;transform:rotate(45deg);transition:transform .2s;margin-left:4px;opacity:.6}
details[open]>.settings-accordion-summary::after{transform:rotate(-135deg)}
.settings-accordion-summary .grow{flex:1;min-width:0}
.settings-accordion-summary .meta{color:var(--secondary-text-color);font-size:13px;font-weight:400}
.settings-accordion-summary ha-icon{--mdc-icon-size:20px}
.settings-accordion-body{padding:0 12px 10px}
.btn{font:inherit;font-size:14px;border-radius:6px;border:1px solid var(--divider-color,#ccc);background:none;color:var(--primary-text-color,#212121);padding:6px 12px;cursor:pointer;display:inline-flex;align-items:center;gap:6px;text-decoration:none}
.btn.primary{background:#3b6642;border-color:#3b6642;color:#fff}
.btn.small{font-size:12px;padding:3px 8px}
.btn.icon{padding:4px 8px}
.btn ha-icon{--mdc-icon-size:18px}
.knopfreihe{display:flex;gap:8px;flex-wrap:wrap;margin-top:8px;align-items:center}
.hinweis{color:var(--secondary-text-color);font-size:13px;line-height:1.4}
`;

/* ------------------------------------------------------------------ Etagen und Räume verwalten
   Legt Etagen und Bereiche direkt in Home Assistant an (Etagen- und Bereichsregister), ordnet Räume Etagen zu
   und wählt das Raumbild aus der Galerie oder lädt ein eigenes hoch (Bild am Bereich). Nur für Administratoren;
   die Befehle selbst prüft Home Assistant ebenfalls. Eingesetzt im Reiter „Einstellungen“ und im Karten-Editor. */

const VERWALTUNG_TEXTE = {
  de: {
    v_title: "Etagen und Räume", v_hint: "Das sind die Etagen und Bereiche von Home Assistant. Was du hier anlegst oder änderst, gilt überall in Home Assistant.",
    v_floor_new: "Neue Etage", v_floor_name: "Name der Etage", v_level: "Ebene", v_level_hint: "0 = Erdgeschoss, 1 = 1. OG, -1 = Keller",
    v_add_floor: "Etage anlegen", v_room_new: "Neuer Raum", v_add_room: "Raum anlegen", v_no_floor: "Ohne Etage",
    v_edit: "Bearbeiten", v_save: "Speichern", v_cancel: "Abbrechen", v_delete: "Löschen", v_sure: "Wirklich löschen?",
    v_floor_del_hint: "Die Räume dieser Etage bleiben erhalten und stehen danach unter „Ohne Etage“.",
    v_move: "Etage", v_picture: "Raumbild", v_auto: "Automatisch", v_upload: "Bild hochladen", v_uploading: "Wird hochgeladen …",
    v_area_pic: "Bild am Bereich", v_remove_pic: "Bild am Bereich entfernen", v_name_missing: "Bitte einen Namen eingeben.",
    v_done: "Gespeichert", v_failed: "Fehlgeschlagen: {e}", v_rooms_none: "Noch keine Räume auf dieser Etage.",
    v_devices: "Geräte ordnest du in Home Assistant dem Bereich zu (Gerät öffnen → Bereich). Sie erscheinen dann automatisch im Raum.",
    v_admin: "Nur Administratoren können Etagen und Räume ändern.", v_too_big: "Das Bild ist zu groß (höchstens 10 MB).",
    v_choose: "Bild wählen", v_close: "Fertig",
  },
  en: {
    v_title: "Floors and rooms", v_hint: "These are Home Assistant's floors and areas. Whatever you create or change here applies everywhere in Home Assistant.",
    v_floor_new: "New floor", v_floor_name: "Floor name", v_level: "Level", v_level_hint: "0 = ground floor, 1 = first floor, -1 = basement",
    v_add_floor: "Add floor", v_room_new: "New room", v_add_room: "Add room", v_no_floor: "No floor",
    v_edit: "Edit", v_save: "Save", v_cancel: "Cancel", v_delete: "Delete", v_sure: "Really delete?",
    v_floor_del_hint: "The rooms of this floor are kept and then appear under “No floor”.",
    v_move: "Floor", v_picture: "Room picture", v_auto: "Automatic", v_upload: "Upload picture", v_uploading: "Uploading …",
    v_area_pic: "Area picture", v_remove_pic: "Remove area picture", v_name_missing: "Please enter a name.",
    v_done: "Saved", v_failed: "Failed: {e}", v_rooms_none: "No rooms on this floor yet.",
    v_devices: "Assign devices to the area in Home Assistant (open the device → area). They then appear in the room automatically.",
    v_admin: "Only administrators can change floors and rooms.", v_too_big: "The picture is too large (10 MB at most).",
    v_choose: "Choose picture", v_close: "Done",
  },
  nl: {
    v_title: "Verdiepingen en ruimtes", v_hint: "Dit zijn de verdiepingen en ruimtes van Home Assistant. Wat je hier aanmaakt of wijzigt, geldt overal in Home Assistant.",
    v_floor_new: "Nieuwe verdieping", v_floor_name: "Naam van de verdieping", v_level: "Niveau", v_level_hint: "0 = begane grond, 1 = eerste verdieping, -1 = kelder",
    v_add_floor: "Verdieping aanmaken", v_room_new: "Nieuwe ruimte", v_add_room: "Ruimte aanmaken", v_no_floor: "Zonder verdieping",
    v_edit: "Bewerken", v_save: "Opslaan", v_cancel: "Annuleren", v_delete: "Verwijderen", v_sure: "Echt verwijderen?",
    v_floor_del_hint: "De ruimtes van deze verdieping blijven bestaan en staan daarna onder „Zonder verdieping”.",
    v_move: "Verdieping", v_picture: "Ruimtefoto", v_auto: "Automatisch", v_upload: "Afbeelding uploaden", v_uploading: "Bezig met uploaden …",
    v_area_pic: "Foto van de ruimte", v_remove_pic: "Foto van de ruimte verwijderen", v_name_missing: "Vul een naam in.",
    v_done: "Opgeslagen", v_failed: "Mislukt: {e}", v_rooms_none: "Nog geen ruimtes op deze verdieping.",
    v_devices: "Wijs apparaten in Home Assistant toe aan de ruimte (apparaat openen → ruimte). Ze verschijnen dan automatisch in de ruimte.",
    v_admin: "Alleen beheerders kunnen verdiepingen en ruimtes wijzigen.", v_too_big: "De afbeelding is te groot (maximaal 10 MB).",
    v_choose: "Afbeelding kiezen", v_close: "Klaar",
  },
};
for (const l of Object.keys(VERWALTUNG_TEXTE)) Object.assign(I18N[l], VERWALTUNG_TEXTE[l]);

const VERWALTUNG_STYLE = `
.vw{display:flex;flex-direction:column;gap:10px}
.vw .hinweis{color:var(--secondary-text-color);font-size:13px;line-height:1.4;padding:0}
.vw-etage{border:1px solid var(--divider-color,#ddd);border-radius:10px;padding:8px 10px}
.vw-kopf{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.vw-kopf ha-icon{--mdc-icon-size:20px}
.vw-kopf b{flex:1;min-width:0}
.vw-kopf small{color:var(--secondary-text-color)}
.vw-raum{display:flex;align-items:center;gap:8px;padding:6px 0;border-top:1px solid var(--divider-color,#eee);flex-wrap:wrap}
.vw-raum .daumen{width:64px;aspect-ratio:4/3;object-fit:cover;border-radius:6px;background:${STAGE_BG};cursor:pointer;border:2px solid transparent;padding:0}
.vw-raum .daumen:hover{border-color:var(--primary-color,#3b6642)}
.vw-raum .nm{flex:1 1 120px;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.vw select,.vw input[type=text],.vw input[type=number]{font:inherit;font-size:14px;padding:5px 8px;border-radius:6px;border:1px solid var(--divider-color,#ccc);background:var(--card-background-color,#fff);color:var(--primary-text-color,#212121);min-width:0}
.vw input[type=number]{width:70px}
.vw .neu{display:flex;gap:6px;flex-wrap:wrap;align-items:center;margin-top:6px}
.vw .neu input[type=text]{flex:1 1 140px}
.vw .btn{font:inherit;font-size:13px;border-radius:6px;border:1px solid var(--divider-color,#ccc);background:none;color:var(--primary-text-color,#212121);padding:5px 10px;cursor:pointer;display:inline-flex;align-items:center;gap:4px}
.vw .btn ha-icon{--mdc-icon-size:16px}
.vw .btn.primary{background:#3b6642;border-color:#3b6642;color:#fff}
.vw .btn.danger{border-color:var(--error-color,#db4437);color:var(--error-color,#db4437)}
.vw .btn.danger.sicher{background:var(--error-color,#db4437);color:#fff}
.vw .btn[disabled]{opacity:.5;cursor:default}
.vw-galerie{flex-basis:100%;display:grid;grid-template-columns:repeat(auto-fill,minmax(96px,1fr));gap:8px;padding:8px 0 4px}
.vw-galerie button{border:2px solid transparent;border-radius:8px;padding:0;background:none;cursor:pointer;color:inherit;font:inherit;font-size:12px;text-align:center}
.vw-galerie button img{display:block;width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:6px;background:${STAGE_BG}}
.vw-galerie button.gewaehlt{border-color:#ed8c2a}
.vw-galerie .leer{display:flex;align-items:center;justify-content:center;aspect-ratio:4/3;border:1px dashed var(--divider-color,#ccc);border-radius:6px}
.vw-galerie .leer ha-icon{--mdc-icon-size:28px}
.vw-optionen{flex-basis:100%;display:flex;gap:14px;flex-wrap:wrap;font-size:14px;align-items:center}
.vw-optionen label{display:inline-flex;gap:6px;align-items:center}
`;

class GrundrissVerwaltung {
  /** host: { hass(), lang(), layout(), saveRoom(areaId, room), toast(text, err), refresh() } */
  constructor(host) {
    this.host = host;
    this.edit = null;        // "floor:<id>" oder "room:<id>" beim Umbenennen
    this.gallery = null;     // area_id mit offener Galerie
    this.sure = null;        // Schlüssel, der gerade auf die zweite Bestätigung wartet
    this.drafts = {};        // Eingaben, die ein Neuzeichnen überstehen
    this.busy = false;
  }

  t(key, params) { return translate(this.host.lang(), key, params); }

  async ws(msg) {
    this.busy = true;
    try { return await this.host.hass().callWS(msg); }
    catch (e) { this.host.toast(this.t("v_failed", { e: e?.message || e?.code || e }), true); throw e; }
    finally { this.busy = false; }
  }

  input(key, attrs) {
    const el = h("input", { ...attrs, "data-fk": key, ".value": this.drafts[key] ?? attrs.value ?? "" });
    el.addEventListener("input", () => { this.drafts[key] = el.value; });
    el.addEventListener("keydown", e => { if (e.key === "Enter") el.closest(".neu, .vw-kopf, .vw-raum")?.querySelector(".primary")?.click(); });
    return el;
  }

  deleteButton(key, onConfirm) {
    const sure = this.sure === key;
    return h("button", { class: `btn danger ${sure ? "sicher" : ""}`, "data-fk": `del-${key}`, title: this.t("v_delete"), onclick: async () => {
      if (this.sure !== key) {
        this.sure = key;
        this.host.refresh();
        clearTimeout(this._sureTimer);
        this._sureTimer = setTimeout(() => { if (this.sure === key) { this.sure = null; this.host.refresh(); } }, 4000);
        return;
      }
      this.sure = null;
      try { await onConfirm(); } catch (e) { /* Meldung kam schon */ }
      this.host.refresh();
    } }, icon("mdi:delete-outline"), sure ? this.t("v_sure") : null);
  }

  imageOf(area) {
    const cfg = this.host.layout()?.rooms?.[area.area_id] || {};
    if (cfg.image && BUILTIN_IMAGES.includes(cfg.image)) return `${BASE}/raeume/${cfg.image}.webp?v=${CARD_VERSION}`;
    if (cfg.image && IMAGE_RE.test(cfg.image)) return cfg.image;
    if (area.picture && IMAGE_RE.test(area.picture)) return area.picture;
    return `${BASE}/raeume/${autoImage(area.name)}.webp?v=${CARD_VERSION}`;
  }

  render() {
    const hass = this.host.hass();
    const wrap = h("div", { class: "vw" }, h("style", {}, VERWALTUNG_STYLE));
    if (!hass?.user?.is_admin) { wrap.append(h("div", { class: "hinweis" }, this.t("v_admin"))); return wrap; }
    wrap.append(h("div", { class: "hinweis" }, this.t("v_hint")));
    const lang = this.host.lang();
    const floors = Object.values(hass.floors || {}).sort((a, b) => (b.level ?? -99) - (a.level ?? -99) || String(a.name).localeCompare(String(b.name), lang));
    const areas = Object.values(hass.areas || {}).sort((a, b) => String(a.name).localeCompare(String(b.name), lang));
    for (const f of floors) wrap.append(this.renderFloor(f, areas.filter(a => a.floor_id === f.floor_id), floors));
    const rest = areas.filter(a => !a.floor_id || !hass.floors?.[a.floor_id]);
    if (rest.length) wrap.append(this.renderFloor(null, rest, floors));
    // Neue Etage
    const name = this.input("new-floor", { type: "text", placeholder: this.t("v_floor_name"), "aria-label": this.t("v_floor_name") });
    const level = this.input("new-level", { type: "number", step: "1", placeholder: "0", "aria-label": this.t("v_level"), title: this.t("v_level_hint"),
      value: String(floors.length ? Math.max(...floors.map(f => f.level ?? 0)) + 1 : 0) });
    wrap.append(h("div", { class: "vw-etage" }, h("div", { class: "vw-kopf" }, icon("mdi:home-plus-outline"), h("b", {}, this.t("v_floor_new"))),
      h("div", { class: "neu" }, name, h("label", { class: "hinweis", title: this.t("v_level_hint") }, this.t("v_level")), level,
        h("button", { class: "btn primary", "data-fk": "add-floor", onclick: async () => {
          const n = (this.drafts["new-floor"] ?? "").trim();
          if (!n) return this.host.toast(this.t("v_name_missing"), true);
          const lv = parseInt(this.drafts["new-level"] ?? level.value, 10);
          await this.ws({ type: "config/floor_registry/create", name: n, ...(isNaN(lv) ? {} : { level: lv }) }).catch(() => null);
          delete this.drafts["new-floor"]; delete this.drafts["new-level"];
          this.host.toast(this.t("v_done"));
          this.host.refresh();
        } }, icon("mdi:plus"), this.t("v_add_floor"))),
      h("div", { class: "hinweis" }, this.t("v_level_hint"))));
    wrap.append(h("div", { class: "hinweis" }, this.t("v_devices")));
    return wrap;
  }

  renderFloor(floor, areas, floors) {
    const key = floor ? `floor:${floor.floor_id}` : "floor:_ohne";
    const box = h("div", { class: "vw-etage" });
    if (floor && this.edit === key) {
      const name = this.input(`fname-${floor.floor_id}`, { type: "text", value: floor.name, "aria-label": this.t("v_floor_name") });
      const level = this.input(`flevel-${floor.floor_id}`, { type: "number", step: "1", value: floor.level ?? "", "aria-label": this.t("v_level") });
      box.append(h("div", { class: "vw-kopf" }, name, level,
        h("button", { class: "btn primary", "data-fk": `fsave-${floor.floor_id}`, onclick: async () => {
          const n = (this.drafts[`fname-${floor.floor_id}`] ?? floor.name).trim();
          if (!n) return this.host.toast(this.t("v_name_missing"), true);
          const lv = parseInt(this.drafts[`flevel-${floor.floor_id}`] ?? floor.level, 10);
          await this.ws({ type: "config/floor_registry/update", floor_id: floor.floor_id, name: n, level: isNaN(lv) ? null : lv }).catch(() => null);
          this.edit = null; delete this.drafts[`fname-${floor.floor_id}`]; delete this.drafts[`flevel-${floor.floor_id}`];
          this.host.refresh();
        } }, this.t("v_save")),
        h("button", { class: "btn", onclick: () => { this.edit = null; this.host.refresh(); } }, this.t("v_cancel"))));
    } else {
      box.append(h("div", { class: "vw-kopf" }, icon(floor?.icon || (floor ? "mdi:layers" : "mdi:floor-plan")),
        h("b", {}, floor ? floor.name : this.t("v_no_floor")),
        floor && floor.level !== null && floor.level !== undefined ? h("small", {}, `${this.t("v_level")} ${floor.level}`) : null,
        floor ? h("button", { class: "btn", "data-fk": `fedit-${floor.floor_id}`, title: this.t("v_edit"), "aria-label": this.t("v_edit"), onclick: () => { this.edit = key; this.host.refresh(); } }, icon("mdi:pencil")) : null,
        floor ? this.deleteButton(key, () => this.ws({ type: "config/floor_registry/delete", floor_id: floor.floor_id })) : null));
      if (floor && this.sure === key) box.append(h("div", { class: "hinweis" }, this.t("v_floor_del_hint")));
    }
    if (!areas.length) box.append(h("div", { class: "hinweis", style: { padding: "6px 0" } }, this.t("v_rooms_none")));
    for (const a of areas) box.append(this.renderRoom(a, floors));
    // Neuer Raum auf dieser Etage
    const fk = `new-room-${floor ? floor.floor_id : "_ohne"}`;
    const name = this.input(fk, { type: "text", placeholder: this.t("v_room_new"), "aria-label": this.t("v_room_new") });
    box.append(h("div", { class: "neu" }, name, h("button", { class: "btn primary", "data-fk": `add-${fk}`, onclick: async () => {
      const n = (this.drafts[fk] ?? "").trim();
      if (!n) return this.host.toast(this.t("v_name_missing"), true);
      await this.ws({ type: "config/area_registry/create", name: n, ...(floor ? { floor_id: floor.floor_id } : {}) }).catch(() => null);
      delete this.drafts[fk];
      this.host.toast(this.t("v_done"));
      this.host.refresh();
    } }, icon("mdi:plus"), this.t("v_add_room"))));
    return box;
  }

  renderRoom(area, floors) {
    const key = `room:${area.area_id}`;
    const row = h("div", { class: "vw-raum" });
    row.append(h("button", { class: "daumen", "data-fk": `pic-${area.area_id}`, title: this.t("v_choose"), "aria-label": this.t("v_choose"),
      onclick: () => { this.gallery = this.gallery === area.area_id ? null : area.area_id; this.host.refresh(); } },
    h("img", { src: this.imageOf(area), alt: "", style: { width: "100%", height: "100%", objectFit: "cover", borderRadius: "4px", display: "block" } })));
    if (this.edit === key) {
      row.append(this.input(`rname-${area.area_id}`, { type: "text", value: area.name, "aria-label": this.t("v_room_new") }),
        h("button", { class: "btn primary", "data-fk": `rsave-${area.area_id}`, onclick: async () => {
          const n = (this.drafts[`rname-${area.area_id}`] ?? area.name).trim();
          if (!n) return this.host.toast(this.t("v_name_missing"), true);
          await this.ws({ type: "config/area_registry/update", area_id: area.area_id, name: n }).catch(() => null);
          this.edit = null; delete this.drafts[`rname-${area.area_id}`];
          this.host.refresh();
        } }, this.t("v_save")),
        h("button", { class: "btn", onclick: () => { this.edit = null; this.host.refresh(); } }, this.t("v_cancel")));
    } else {
      const sel = h("select", { "data-fk": `rfloor-${area.area_id}`, "aria-label": this.t("v_move"), title: this.t("v_move") },
        h("option", { value: "" }, this.t("v_no_floor")), ...floors.map(f => h("option", { value: f.floor_id }, f.name)));
      sel.value = area.floor_id && floors.some(f => f.floor_id === area.floor_id) ? area.floor_id : "";
      sel.addEventListener("change", async () => {
        await this.ws({ type: "config/area_registry/update", area_id: area.area_id, floor_id: sel.value || null }).catch(() => null);
        this.host.refresh();
      });
      row.append(h("span", { class: "nm", title: area.name }, area.name), sel,
        h("button", { class: "btn", "data-fk": `redit-${area.area_id}`, title: this.t("v_edit"), "aria-label": this.t("v_edit"), onclick: () => { this.edit = key; this.host.refresh(); } }, icon("mdi:pencil")),
        this.deleteButton(key, () => this.ws({ type: "config/area_registry/delete", area_id: area.area_id })));
    }
    if (this.gallery === area.area_id) row.append(...this.renderGallery(area));
    return row;
  }

  renderGallery(area) {
    const cfg = { ...(this.host.layout()?.rooms?.[area.area_id] || {}) };
    const current = cfg.image || "";
    const choose = async image => {
      const next = { ...cfg };
      if (image) next.image = image; else delete next.image;
      await this.host.saveRoom(area.area_id, next);
      this.host.refresh();
    };
    const tile = (value, label, src, extraClass = "") => h("button", { class: `${current === value ? "gewaehlt" : ""} ${extraClass}`, "data-fk": `g-${area.area_id}-${value || "auto"}`,
      onclick: () => choose(value) }, src ? h("img", { src, alt: "" }) : h("span", { class: "leer" }, icon("mdi:auto-fix")), label);
    const grid = h("div", { class: "vw-galerie" },
      tile("", this.t("v_auto"), area.picture && IMAGE_RE.test(area.picture) ? area.picture : `${BASE}/raeume/${autoImage(area.name)}.webp?v=${CARD_VERSION}`),
      ...BUILTIN_IMAGES.map(n => tile(n, this.t(`img_${n}`), `${BASE}/raeume/${n}.webp?v=${CARD_VERSION}`)));
    // Eigenes Bild hochladen: wird als Bild am Bereich in Home Assistant gespeichert
    const file = h("input", { type: "file", accept: "image/*", style: { display: "none" } });
    const up = h("button", { "data-fk": `g-${area.area_id}-upload`, onclick: () => file.click() }, h("span", { class: "leer" }, icon("mdi:upload")), this.t("v_upload"));
    file.addEventListener("change", async () => {
      const f = file.files?.[0];
      if (!f) return;
      if (f.size > 10 * 1024 * 1024) { this.host.toast(this.t("v_too_big"), true); return; }
      up.lastChild.textContent = this.t("v_uploading");
      try {
        const fd = new FormData();
        fd.append("file", f);
        const r = await this.host.hass().fetchWithAuth("/api/image/upload", { method: "POST", body: fd });
        if (!r.ok) throw new Error(String(r.status));
        const data = await r.json();
        const picture = `/api/image/serve/${encodeURIComponent(data.id)}/512x512`;
        await this.ws({ type: "config/area_registry/update", area_id: area.area_id, picture });
        const next = { ...cfg }; delete next.image;
        await this.host.saveRoom(area.area_id, next);
        this.host.toast(this.t("v_done"));
      } catch (e) {
        this.host.toast(this.t("v_failed", { e: e?.message || e }), true);
      }
      this.host.refresh();
    });
    grid.append(up, file);
    const opts = h("div", { class: "vw-optionen" });
    const check = (k, label, val) => {
      const box = h("input", { type: "checkbox", ".checked": !!val, "data-fk": `o-${area.area_id}-${k}` });
      box.addEventListener("change", async () => { await this.host.saveRoom(area.area_id, { ...cfg, [k]: box.checked }); this.host.refresh(); });
      return h("label", {}, box, label);
    };
    opts.append(check("outdoor", this.t("outdoor"), cfg.outdoor ?? OUTDOOR_RE.test(String(area.name).toLowerCase())),
      check("hidden", this.t("hidden_room"), cfg.hidden));
    if (area.picture) opts.append(h("button", { class: "btn", "data-fk": `rmpic-${area.area_id}`, onclick: async () => {
      await this.ws({ type: "config/area_registry/update", area_id: area.area_id, picture: null }).catch(() => null);
      this.host.refresh();
    } }, icon("mdi:image-remove"), this.t("v_remove_pic")));
    opts.append(h("button", { class: "btn primary", onclick: () => { this.gallery = null; this.host.refresh(); } }, this.t("v_close")));
    return [grid, opts];
  }
}

/* ------------------------------------------------------------------ Karte */

const DEFAULTS = {
  title: undefined, show_title: true, show_overview: true, show_unassigned: true, default_tab: "",
  show_stats: true, show_markers: true, dim_dark_rooms: true, show_glow: true, show_weather: true,
  weather_entity: "", zoom: 100, tile_width: 260, read_only: false, language: "",
};

class SmarterGrundrissCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._config = { ...DEFAULTS };
    this._hass = null;
    this._tab = null;
    this._filter = "";
    this._edit = false;
    this._layout = { rooms: {} };
    this._layoutRev = 0;
    this._integration = null; // null = unbekannt, true/false nach dem Abo
    this._version = null;
    this._acc = { app_version: true, status: true, rooms: true, edit: true, look: false, msw: true };
    this._signature = "";
    this._model = null;
    this._modelKey = null;
    this._refs = null;
    this._popupRoom = null;
    this._popupHost = null;
    this._popupSig = "";
    this._fbGiven = null;
    this._mswEl = null;
    this._vw = new GrundrissVerwaltung({
      hass: () => this._hass, lang: () => resolveLang(this._config, this._hass), layout: () => this._layout,
      saveRoom: (a, r) => this._saveRoom(a, r), toast: (t, e) => this._toast(t, e),
      refresh: () => { this._signature = ""; this._modelKey = null; this._update(); },
    });
  }

  static getConfigElement() { return document.createElement("smarter-grundriss-card-editor"); }
  static getStubConfig() { return {}; }

  setConfig(config) {
    if (config && typeof config !== "object") throw new Error("Ungültige Konfiguration");
    this._rawConfig = { ...(config || {}) };
    this._config = { ...DEFAULTS, ...(config || {}) };
    this._signature = "";
    this._mswEl = null;
    if (this._hass) this._update();
  }

  set hass(hass) {
    const first = !this._hass;
    this._hass = hass;
    if (first) { this._subscribe(); this._fbLoad(); }
    this._update();
  }
  get hass() { return this._hass; }

  connectedCallback() { if (this._hass && !this._unsub) this._subscribe(); }
  disconnectedCallback() {
    if (this._unsub) { Promise.resolve(this._unsub).then(u => typeof u === "function" && u()).catch(() => {}); this._unsub = null; }
    this._closePopup();
  }

  getCardSize() { return 8; }
  getGridOptions() { return { columns: 12, rows: "auto", min_columns: 6, min_rows: 4 }; }

  _t(key, params) { return translate(resolveLang(this._config, this._hass), key, params); }
  _isAdmin() { return !!this._hass?.user?.is_admin; }
  _canEdit() { return this._isAdmin() && !this._config.read_only; }

  /* -------------------------------------------------------------- Integration */

  _subscribe() {
    const conn = this._hass?.connection;
    if (!conn || this._unsub) return;
    try {
      this._unsub = conn.subscribeMessage(msg => {
        this._integration = true;
        this._version = msg.version || null;
        this._layout = msg.layout && msg.layout.rooms ? msg.layout : { rooms: {} };
        this._layoutRev++;
        this._signature = "";
        this._update();
      }, { type: `${DOMAIN}/subscribe` });
      Promise.resolve(this._unsub).catch(() => this._noIntegration());
    } catch (e) {
      this._noIntegration();
    }
  }

  _noIntegration() {
    this._unsub = null;
    this._integration = false;
    try { this._layout = JSON.parse(localStorage.getItem(LOCAL_LAYOUT_KEY) || "") || { rooms: {} }; } catch (e) { this._layout = { rooms: {} }; }
    if (!this._layout.rooms) this._layout = { rooms: {} };
    this._layoutRev++;
    this._signature = "";
    this._update();
  }

  async _saveRoom(areaId, room) {
    const clean = room && Object.keys(room).length ? room : null;
    try {
      if (this._integration) {
        await this._hass.callWS({ type: `${DOMAIN}/set_room`, area: areaId, room: clean });
      } else {
        const rooms = { ...this._layout.rooms };
        if (clean) rooms[areaId] = clean; else delete rooms[areaId];
        this._layout = { rooms };
        localStorage.setItem(LOCAL_LAYOUT_KEY, JSON.stringify(this._layout));
        this._layoutRev++;
        this._signature = "";
        this._update();
      }
      return true;
    } catch (e) {
      this._toast(this._t("save_failed", { e: e?.message || e }), true);
      return false;
    }
  }

  async _checkNow(btn) {
    if (btn) btn.disabled = true;
    try { this._version = await this._hass.callWS({ type: `${DOMAIN}/check_update` }); }
    catch (e) { this._toast(this._t("action_failed", { e: e?.message || e }), true); }
    this._signature = "";
    this._update();
  }

  /* -------------------------------------------------------------- Rückmeldung 0.11 */

  _fbRead() {
    if (!this._hass?.callWS) return Promise.resolve([]);
    return this._hass.callWS({ type: "frontend/get_user_data", key: MSW_GEGEBEN_KEY }).then(r => {
      const v = r && r.value;
      return v && v.version === CARD_VERSION && Array.isArray(v.keys) ? v.keys : [];
    });
  }

  _fbLoad() {
    if (this._fbGiven || !this._hass) return;
    this._fbGiven = new Set();
    this._fbRead().then(keys => { keys.forEach(k => this._fbGiven.add(k)); this._fbApply(); }).catch(() => {});
  }

  _fbSent(key) {
    if (!key) return;
    this._fbGiven = this._fbGiven || new Set();
    this._fbGiven.add(key);
    this._fbRead().catch(() => []).then(keys => {
      keys.forEach(k => this._fbGiven.add(k));
      return this._hass?.callWS?.({ type: "frontend/set_user_data", key: MSW_GEGEBEN_KEY, value: { version: CARD_VERSION, keys: [...this._fbGiven] } });
    }).catch(() => {});
  }

  /** An der Bedienstelle verschwindet das Zeichen, in der Liste kommt der Vermerk dazu. */
  _fbApply() {
    if (!this._fbGiven) return;
    const roots = [this.shadowRoot, this._popupHost?.shadowRoot].filter(Boolean);
    for (const root of roots) root.querySelectorAll("[data-msw]").forEach(el => {
      if (!this._fbGiven.has(el.dataset.msw) || el.querySelector("dialog[open]")) return;
      const row = el.closest(".msw-zeile");
      if (row) {
        if (row.querySelector(".msw-gegeben")) return;
        row.querySelector(".msw-name").append(" · ", h("small", { class: "msw-gegeben" }, this._t("exp_given")));
        return;
      }
      el.hidden = true;
      const item = el.closest(".exp-item");
      if (item) item.hidden = true;
    });
  }

  _marke(key) {
    const m = mswMarke({ art: "experimentell", projekt: PROJEKT, version: CARD_VERSION, funktion: key, hass: this._hass,
      onSent: k => this._fbSent(k), onClosed: () => this._fbApply() });
    m.dataset.msw = key;
    if (this._fbGiven?.has(key)) m.hidden = true;
    return m;
  }

  /* -------------------------------------------------------------- Modell */

  _buildModel() {
    const hass = this._hass;
    const floorsReg = hass.floors || {}, areasReg = hass.areas || {}, entReg = hass.entities || {}, devReg = hass.devices || {};
    const key = [floorsReg, areasReg, entReg, devReg, this._layoutRev, Object.keys(hass.states).length];
    if (this._model && this._modelKey && key.every((v, i) => v === this._modelKey[i])) return this._model;
    const lang = resolveLang(this._config, hass);
    const byArea = new Map();
    for (const ent of Object.values(entReg)) {
      if (!ent || ent.hidden || ent.entity_category) continue;
      const area = ent.area_id || (ent.device_id && devReg[ent.device_id]?.area_id);
      if (!area) continue;
      const st = hass.states[ent.entity_id];
      if (!st) continue;
      const kind = kindOf(ent.entity_id, st);
      if (!kind) continue;
      if (!byArea.has(area)) byArea.set(area, []);
      byArea.get(area).push({ id: ent.entity_id, kind });
    }
    const floors = Object.values(floorsReg).map(f => ({
      id: f.floor_id, name: f.name, level: typeof f.level === "number" ? f.level : null,
      icon: f.icon || (typeof f.level === "number" && f.level >= -1 && f.level <= 3 ? `mdi:home-floor-${f.level < 0 ? "negative-1" : f.level}` : "mdi:layers"),
      rooms: [],
    }));
    floors.sort((a, b) => (a.level ?? 99) - (b.level ?? 99) || String(a.name).localeCompare(String(b.name), lang));
    const floorById = new Map(floors.map(f => [f.id, f]));
    const rest = { id: "_ohne", name: this._t("unassigned"), level: null, icon: "mdi:floor-plan", rooms: [], rest: true };
    const rooms = new Map();
    for (const a of Object.values(areasReg)) {
      const cfg = this._layout.rooms?.[a.area_id] || {};
      const ents = (byArea.get(a.area_id) || []).sort((x, y) => x.id.localeCompare(y.id));
      const room = {
        id: a.area_id, name: a.name, icon: a.icon || "mdi:texture-box", floorId: a.floor_id || "_ohne", entities: ents,
        image: this._imageFor(a, cfg), outdoor: cfg.outdoor ?? OUTDOOR_RE.test(String(a.name).toLowerCase()),
        hidden: !!cfg.hidden, cfg,
      };
      const markerIds = ents.filter(e => MARKER_KINDS.includes(e.kind)).map(e => e.id);
      const auto = defaultPositions(markerIds.filter(id => !cfg.markers?.[id]));
      room.markers = markerIds.map(id => ({ id, kind: ents.find(e => e.id === id).kind, pos: cfg.markers?.[id] || auto[id] }));
      rooms.set(a.area_id, room);
      (floorById.get(a.floor_id) || rest).rooms.push(room);
    }
    for (const f of [...floors, rest]) f.rooms.sort((x, y) => String(x.name).localeCompare(String(y.name), lang));
    const allFloors = rest.rooms.length ? [...floors, rest] : floors;
    this._model = { floors: allFloors, realFloors: floors.length, rooms };
    this._modelKey = key;
    return this._model;
  }

  _imageFor(area, cfg) {
    const pick = cfg.image;
    if (pick && BUILTIN_IMAGES.includes(pick)) return `${BASE}/raeume/${pick}.webp?v=${CARD_VERSION}`;
    if (pick && IMAGE_RE.test(pick) && !pick.includes("..")) return pick;
    if (area.picture && IMAGE_RE.test(area.picture)) return area.picture;
    return `${BASE}/raeume/${autoImage(area.name)}.webp?v=${CARD_VERSION}`;
  }

  _visibleFloors(model) {
    return model.floors.filter(f => f.rest ? this._config.show_unassigned !== false : this._config[`show_floor_${f.id}`] !== false);
  }

  _tabs(model) {
    const tabs = [];
    if (this._config.show_overview !== false) tabs.push({ key: "overview", icon: "mdi:home-city-outline", label: this._t("overview") });
    for (const f of this._visibleFloors(model)) tabs.push({ key: `floor:${f.id}`, icon: f.icon, label: f.name, floor: f });
    if (!tabs.length) {
      const f = model.floors[0];
      tabs.push(f ? { key: `floor:${f.id}`, icon: f.icon, label: f.name, floor: f } : { key: "overview", icon: "mdi:home-city-outline", label: this._t("overview") });
    }
    tabs.push({ key: "settings", icon: "mdi:cog", label: this._t("settings") });
    return tabs;
  }

  /* -------------------------------------------------------------- Live-Werte */

  _st(id) { return this._hass.states[id]; }

  _roomLive(room) {
    let lights = 0, lightsOn = 0, open = 0, motion = false, alarm = [], temps = [], hums = [];
    for (const e of room.entities) {
      const st = this._st(e.id);
      if (e.kind === "light") { lights++; if (isActive("light", st)) lightsOn++; }
      else if (e.kind === "opening" && isActive("opening", st)) open++;
      else if (e.kind === "motion" && isActive("motion", st)) motion = true;
      else if (e.kind === "alarm" && isActive("alarm", st)) alarm.push(e.id);
      else if (e.kind === "temp" && !isUnavailable(st) && !isNaN(parseFloat(st.state))) temps.push(parseFloat(st.state));
      else if (e.kind === "humidity" && !isUnavailable(st) && !isNaN(parseFloat(st.state))) hums.push(parseFloat(st.state));
    }
    const avg = a => a.length ? a.reduce((x, y) => x + y, 0) / a.length : null;
    return { lights, lightsOn, open, motion, alarm, temp: avg(temps), hum: avg(hums) };
  }

  _matches(room, live) {
    switch (this._filter) {
      case "lights": return live.lightsOn > 0;
      case "open": return live.open > 0;
      case "motion": return live.motion;
      case "alarm": return live.alarm.length > 0;
      default: return true;
    }
  }

  _weather() {
    if (this._config.show_weather === false) return null;
    const id = this._config.weather_entity || Object.keys(this._hass.states).find(k => k.startsWith("weather."));
    const st = id && this._st(id);
    return st && !isUnavailable(st) ? st : null;
  }

  _fmt(n, digits = 1) {
    return Number(n).toLocaleString(resolveLang(this._config, this._hass), { maximumFractionDigits: digits, minimumFractionDigits: digits });
  }

  _tempUnit() { return this._hass.config?.unit_system?.temperature || "°C"; }

  /* -------------------------------------------------------------- Zeichnen */

  _update() {
    if (!this._hass) return;
    const model = this._buildModel();
    const tabs = this._tabs(model);
    if (!this._tab || !tabs.some(t => t.key === this._tab)) {
      const want = this._config.default_tab;
      const wantKey = want === "overview" || want === "settings" ? want : want ? `floor:${want}` : "";
      this._tab = tabs.some(t => t.key === wantKey) ? wantKey : tabs[0].key;
    }
    const liveRooms = new Map([...model.rooms.values()].map(r => [r.id, this._roomLive(r)]));
    const shown = this._filter ? [...model.rooms.values()].filter(r => !r.hidden && this._matches(r, liveRooms.get(r.id))).map(r => r.id) : [];
    const alarms = this._alarmList(model, liveRooms);
    const sig = JSON.stringify([this._tab, this._filter, shown, this._edit, this._layoutRev, this._rawConfig, model.floors.map(f => [f.id, f.name, f.level, f.rooms.map(r => [r.id, r.name, r.markers.length, r.image])]),
      alarms.map(a => a.key), this._integration, this._version, resolveLang(this._config, this._hass), this._tab === "settings" ? this._hass.user?.is_admin : 0]);
    if (sig !== this._signature) {
      this._signature = sig;
      this._render(model, tabs, liveRooms, alarms);
    }
    this._updateLive(model, liveRooms);
    this._refreshPopup();
  }

  _alarmList(model, liveRooms) {
    const out = [];
    for (const r of model.rooms.values()) {
      for (const id of liveRooms.get(r.id).alarm) {
        const dc = this._st(id)?.attributes?.device_class;
        out.push({ key: id, room: r, kind: "alarm", text: this._t("alarm_title", { what: this._t(dc) !== dc ? this._t(dc) : (this._st(id)?.attributes?.friendly_name || id), room: r.name }) });
      }
    }
    const w = this._weather();
    if (w && RAIN_CONDITIONS.includes(w.state)) {
      const rooms = [...model.rooms.values()].filter(r => r.entities.some(e => e.kind === "opening" && this._st(e.id)?.attributes?.device_class === "window" && isActive("opening", this._st(e.id))));
      if (rooms.length) {
        const cond = this._t(`cond_${w.state.replace("-", "_")}`);
        out.push({ key: "regen:" + rooms.map(r => r.id).join(","), room: rooms[0], kind: "warn", text: this._t("rain_open", { w: cond, rooms: rooms.map(r => r.name).join(", ") }) });
      }
    }
    return out;
  }

  _applyColors(card) {
    const style = card.style;
    for (const [k, def] of Object.entries(COLOR_CONFIG_KEYS)) {
      style.setProperty(def.cssVar, sanitizeColor(this._config[`color_${k}`]) || def.fallback);
    }
    const tile = Math.max(160, Math.min(800, Number(this._config.tile_width) || 260));
    style.setProperty("--sg-tile", `${tile}px`);
    const zoom = Math.max(50, Math.min(200, Number(this._config.zoom) || 100));
    style.zoom = zoom === 100 ? "" : String(zoom / 100);
  }

  _render(model, tabs, liveRooms, alarms) {
    const root = this.shadowRoot;
    const prevScroll = root.querySelector(".tabs")?.scrollLeft || 0;
    const card = h("ha-card");
    this._applyColors(card);
    this._refs = { tiles: new Map(), stats: null, floorTiles: new Map() };

    // Kopf: Logo, Name, Version, Update-Hinweis
    const title = this._config.title === undefined ? this._t("title") : String(this._config.title || "");
    const info = this._version || {};
    const upd = info.update_available && info.latest;
    if (this._config.show_title !== false && title) {
      card.append(h("div", { class: "kopf" },
        h("img", { src: BRAND_ICON, alt: "", onerror: e => { e.target.style.display = "none"; } }),
        h("div", { class: "titel" }, title),
        h("span", { class: "ver" }, `v${CARD_VERSION}`),
        upd ? h("button", { class: "upd", title: this._t("update_avail", { v: info.latest }), onclick: () => this._setTab("settings") }, `↑ ${info.latest}`) : null));
    }

    // Warnungen
    for (const a of alarms) {
      const b = h("div", { class: `banner ${a.kind}` }, icon(a.kind === "alarm" ? "mdi:alert" : "mdi:weather-pouring"), h("span", { class: "grow" }, a.text),
        h("button", { onclick: () => this._jumpTo(a.room) }, this._t("show")));
      if (a === alarms[0]) b.append(this._marke("warnungen"));
      card.append(b);
    }
    if (this._edit) {
      card.append(h("div", { class: "banner live" }, icon("mdi:cursor-move"), h("span", { class: "grow" }, this._t("edit_on")),
        this._marke("positionen_bearbeiten"), h("button", { onclick: () => { this._edit = false; this._update(); } }, this._t("done"))));
    }

    // Reiter
    if (tabs.length > 1) {
      const bar = h("div", { class: `tabs ${tabs.length > 5 ? "viele" : ""}`, role: "tablist" });
      for (const t of tabs) {
        let zahl = null;
        if (t.floor) {
          const n = t.floor.rooms.filter(r => liveRooms.get(r.id).alarm.length).length;
          if (n) zahl = h("span", { class: "zahl" }, String(n));
        } else if (t.key === "settings" && (upd || this._mismatch())) zahl = h("span", { class: "zahl warn" }, "↑");
        bar.append(h("button", { class: "tab", role: "tab", "data-k": t.key, "aria-selected": String(t.key === this._tab), title: t.label,
          onclick: () => this._setTab(t.key) }, icon(t.icon), h("span", { class: "lbl" }, t.label), zahl));
      }
      card.append(bar);
      requestAnimationFrame(() => { bar.scrollLeft = prevScroll; });
    }

    // Status auf einen Blick
    if (this._config.show_stats !== false && this._tab !== "settings") card.append(this._renderStats(model, liveRooms));

    const body = h("div", { class: "inhalt" });
    if (this._tab === "settings") body.append(this._renderSettings(model));
    else if (this._filter) body.append(this._renderFiltered(model, liveRooms));
    else if (this._tab === "overview") body.append(this._renderOverview(model, liveRooms));
    else body.append(this._renderFloor(model.floors.find(f => `floor:${f.id}` === this._tab), liveRooms));
    card.append(body);

    const focusKey = root.activeElement?.dataset?.fk;
    root.replaceChildren(h("style", {}, STYLE), card);
    if (focusKey) root.querySelector(`[data-fk="${CSS.escape(focusKey)}"]`)?.focus();
    this._fbApply();
  }

  _mismatch() { return !!(this._version?.installed && this._version.installed !== CARD_VERSION); }

  _setTab(key) { this._tab = key; this._filter = ""; this._update(); }

  _jumpTo(room) {
    const tabKey = `floor:${room.floorId}`;
    this._filter = "";
    this._tab = this._tabs(this._buildModel()).some(t => t.key === tabKey) ? tabKey : this._tab;
    this._update();
    const ref = this._refs?.tiles.get(room.id);
    if (ref) {
      ref.tile.scrollIntoView({ behavior: "smooth", block: "center" });
      ref.tile.classList.add("blitz");
      setTimeout(() => ref.tile.classList.remove("blitz"), 2500);
    }
  }

  _renderStats(model, liveRooms) {
    let lightsOn = 0, open = 0, motion = 0, alarm = 0; const temps = [];
    const rooms = this._tab.startsWith("floor:") ? (model.floors.find(f => `floor:${f.id}` === this._tab)?.rooms || []) : [...model.rooms.values()];
    for (const r of rooms) {
      const l = liveRooms.get(r.id);
      lightsOn += l.lightsOn; open += l.open; motion += l.motion ? 1 : 0; alarm += l.alarm.length;
      if (l.temp !== null) temps.push(l.temp);
    }
    const chip = (key, ic, label, n, extra = "") => h("button", { class: `chip ${this._filter === key ? "on" : ""} ${extra}`, "aria-pressed": String(this._filter === key),
      onclick: () => { this._filter = this._filter === key ? "" : key; this._update(); } }, icon(ic), `${n} ${label}`);
    const row = h("div", { class: "stats" },
      chip("lights", "mdi:lightbulb-group", this._t("lights_on"), lightsOn),
      chip("open", "mdi:window-open-variant", this._t("open"), open, open ? "warn" : ""),
      chip("motion", "mdi:motion-sensor", this._t("motion"), motion),
      chip("alarm", "mdi:alert-outline", this._t("alarms"), alarm, alarm ? "alarm" : ""),
      this._marke("status_filter"));
    if (temps.length) row.append(h("span", { class: "chip", title: this._t("temp_avg") }, icon("mdi:thermometer"), `${this._fmt(temps.reduce((a, b) => a + b, 0) / temps.length)} ${this._tempUnit()}`));
    const w = this._weather();
    if (w) {
      const t = w.attributes?.temperature;
      row.append(h("span", { class: "chip", title: this._t("weather") }, h("ha-state-icon", { ".hass": this._hass, ".stateObj": w }),
        t !== undefined ? `${this._fmt(t)} ${w.attributes?.temperature_unit || this._tempUnit()}` : w.state), this._marke("wetter"));
    }
    return row;
  }

  _renderOverview(model, liveRooms) {
    const wrap = h("div");
    wrap.append(h("div", { class: "kopfzeile" }, h("h3", {}, this._t("overview")), this._marke("uebersicht")));
    const anlegen = () => this._canEdit() ? h("div", { class: "knopfreihe" }, h("button", { class: "btn primary", onclick: () => { this._acc.rooms = true; this._setTab("settings"); } }, icon("mdi:home-plus-outline"), this._t("v_title"))) : null;
    if (!model.rooms.size) { wrap.append(h("div", { class: "hinweis" }, this._t("no_areas")), anlegen()); return wrap; }
    if (!model.realFloors) wrap.append(h("div", { class: "hinweis" }, this._t("no_floors")), anlegen());
    // Oberstes Geschoss oben, wie ein Haus
    const floors = [...this._visibleFloors(model)].sort((a, b) => (b.level ?? -99) - (a.level ?? -99));
    for (const f of floors) {
      const rooms = f.rooms.filter(r => !r.hidden);
      let lightsOn = 0, open = 0, alarm = 0; const temps = [];
      for (const r of rooms) { const l = liveRooms.get(r.id); lightsOn += l.lightsOn; open += l.open; alarm += l.alarm.length; if (l.temp !== null) temps.push(l.temp); }
      const stapel = h("div", { class: "stapel" });
      // Räume mit eigenem Bild nach vorn, der leere Raum nach hinten
      const pics = [...rooms].sort((a, b) => Number(a.image.includes("/leer.webp")) - Number(b.image.includes("/leer.webp"))).slice(0, 3);
      pics.forEach((r, i) => stapel.append(h("img", { src: r.image, alt: "", loading: "lazy", style: { left: `${i * 30}px`, top: `${i * 4}px`, zIndex: String(3 - i), opacity: String(1 - i * 0.12) } })));
      const werte = h("div", { class: "werte" },
        h("span", { class: "wert licht" }, icon("mdi:lightbulb-on-outline"), String(lightsOn)),
        open ? h("span", { class: "wert warn" }, icon("mdi:window-open-variant"), `${open} ${this._t("open")}`) : null,
        temps.length ? h("span", { class: "wert" }, icon("mdi:thermometer"), `${this._fmt(temps.reduce((a, b) => a + b, 0) / temps.length)} ${this._tempUnit()}`) : null,
        alarm ? h("span", { class: "wert warn" }, icon("mdi:alert"), String(alarm)) : null);
      wrap.append(h("button", { class: `stock ${alarm ? "alarm" : ""}`, onclick: () => this._setTab(`floor:${f.id}`) }, stapel,
        h("div", { class: "info" }, h("b", {}, f.name), h("small", {}, rooms.length === 1 ? this._t("room1") : this._t("rooms", { n: rooms.length })), werte),
        icon("mdi:chevron-right")));
    }
    return wrap;
  }

  _renderFloor(floor, liveRooms) {
    const wrap = h("div");
    if (!floor) return wrap;
    const rooms = floor.rooms.filter(r => this._edit || !r.hidden);
    wrap.append(h("div", { class: "kopfzeile" }, icon(floor.icon), h("h3", {}, floor.name),
      h("small", {}, rooms.length === 1 ? this._t("room1") : this._t("rooms", { n: rooms.length })), this._marke("geschoss_reiter")));
    if (!rooms.length) { wrap.append(h("div", { class: "hinweis" }, this._t("no_rooms"))); return wrap; }
    // Funktionen ohne eigenen Knopf: Badge mit kurzer Beschriftung über den Kacheln (Regel 0.10)
    const lang = resolveLang(this._config, this._hass);
    wrap.append(h("div", { class: "exp-zeile" }, ...["raumbilder", "licht_live", "symbole_tippen"].map(k => {
      const f = EXPERIMENTAL.find(x => x.key === k);
      return h("span", { class: "exp-item" }, h("small", {}, f.kurz[lang] || f.kurz.en), this._marke(k));
    })));
    const grid = h("div", { class: "raster" });
    for (const r of rooms) grid.append(this._renderTile(r));
    wrap.append(grid);
    return wrap;
  }

  _renderFiltered(model, liveRooms) {
    const labels = { lights: "lights_on", open: "open", motion: "motion", alarm: "alarms" };
    const f = this._t(labels[this._filter]);
    let rooms = [...model.rooms.values()].filter(r => !r.hidden && this._matches(r, liveRooms.get(r.id)));
    if (this._tab.startsWith("floor:")) rooms = rooms.filter(r => `floor:${r.floorId}` === this._tab);
    const wrap = h("div", {}, h("div", { class: "kopfzeile" }, h("h3", {}, this._t("filter_hits", { f }))));
    if (!rooms.length) { wrap.append(h("div", { class: "hinweis" }, this._t("filter_none", { f }))); return wrap; }
    const grid = h("div", { class: "raster" });
    for (const r of rooms) grid.append(this._renderTile(r, true));
    wrap.append(grid);
    return wrap;
  }

  _renderTile(room, withFloor) {
    const img = h("img", { class: "bild", src: room.image, alt: "", loading: "lazy", draggable: "false" });
    const schein = h("div", { class: "schein" });
    const stage = h("div", { class: `buehne ${this._edit ? "bearbeiten" : ""}`, role: "button", tabindex: "0", "aria-label": room.name,
      onclick: e => { if (!this._edit && !e.target.closest(".mk")) this._openPopup(room.id); },
      onkeydown: e => { if ((e.key === "Enter" || e.key === " ") && e.target === stage) { e.preventDefault(); this._openPopup(room.id); } } },
      img, schein);
    const wetter = h("div", { class: "wetter" });
    if (room.outdoor) stage.append(wetter);
    stage.append(h("div", { class: "alarmlage" }));
    const markers = new Map(), glows = new Map();
    if (this._config.show_markers !== false) {
      for (const m of room.markers) {
        const btn = h("button", { class: "mk", style: { left: `${m.pos[0]}%`, top: `${m.pos[1]}%` } });
        const ic = customElements.get("ha-state-icon") ? h("ha-state-icon") : h("ha-icon");
        btn.append(ic);
        this._bindMarker(btn, room, m);
        stage.append(btn);
        markers.set(m.id, { btn, ic, kind: m.kind, pos: m.pos });
        if (m.kind === "light") {
          const g = h("div", { class: "glow", style: { left: `${m.pos[0]}%`, top: `${m.pos[1]}%` } });
          schein.append(g);
          glows.set(m.id, g);
        }
      }
    }
    const floorName = withFloor ? this._buildModel().floors.find(f => f.id === room.floorId)?.name : "";
    const werte = h("span", { class: "werte-reihe", style: { display: "contents" } });
    const tile = h("div", { class: `kachel ${room.hidden ? "versteckt" : ""}` }, stage,
      h("div", { class: "etikett" }, icon(room.icon), h("span", { class: "name", title: room.name }, room.name + (floorName ? ` · ${floorName}` : "")), werte));
    this._refs.tiles.set(room.id, { tile, stage, img, markers, glows, werte, wetter, room });
    return tile;
  }

  _bindMarker(btn, room, m) {
    let timer = null, held = false, drag = null;
    const moreInfo = () => this._moreInfo(m.id);
    btn.addEventListener("contextmenu", e => { e.preventDefault(); if (!this._edit) moreInfo(); });
    btn.addEventListener("pointerdown", e => {
      e.stopPropagation();
      if (this._edit) {
        if (!this._canEdit()) return;
        drag = { id: e.pointerId, moved: false };
        btn.setPointerCapture(e.pointerId);
        btn.classList.add("ziehen");
        return;
      }
      held = false;
      timer = setTimeout(() => { held = true; moreInfo(); }, 550);
    });
    btn.addEventListener("pointermove", e => {
      if (!drag || drag.id !== e.pointerId) return;
      const rect = btn.parentElement.getBoundingClientRect();
      const x = Math.max(2, Math.min(98, ((e.clientX - rect.left) / rect.width) * 100));
      const y = Math.max(3, Math.min(97, ((e.clientY - rect.top) / rect.height) * 100));
      drag.moved = true; drag.pos = [Math.round(x * 10) / 10, Math.round(y * 10) / 10];
      btn.style.left = `${drag.pos[0]}%`; btn.style.top = `${drag.pos[1]}%`;
      const g = this._refs?.tiles.get(room.id)?.glows.get(m.id);
      if (g) { g.style.left = btn.style.left; g.style.top = btn.style.top; }
    });
    const end = e => {
      if (drag && drag.id === e.pointerId) {
        btn.classList.remove("ziehen");
        const d = drag; drag = null;
        if (d.moved) {
          const cfg = { ...(this._layout.rooms?.[room.id] || {}) };
          cfg.markers = { ...(cfg.markers || {}), [m.id]: d.pos };
          this._saveRoom(room.id, cfg);
        }
        return;
      }
      if (timer) { clearTimeout(timer); timer = null; }
    };
    btn.addEventListener("pointerup", end);
    btn.addEventListener("pointercancel", e => { if (drag) { drag = null; btn.classList.remove("ziehen"); } if (timer) { clearTimeout(timer); timer = null; } held = true; });
    btn.addEventListener("click", e => {
      e.stopPropagation();
      if (this._edit) return;
      if (held) { held = false; return; }
      this._tapMarker(m);
    });
  }

  _tapMarker(m) {
    if (this._config.read_only || !TOGGLE_KINDS.includes(m.kind)) return this._moreInfo(m.id);
    const st = this._st(m.id);
    if (isUnavailable(st)) return this._moreInfo(m.id);
    this._call("homeassistant", "toggle", { entity_id: m.id });
  }

  async _call(domain, service, data) {
    try { await this._hass.callService(domain, service, data); }
    catch (e) { this._toast(this._t("action_failed", { e: e?.message || e }), true); }
  }

  _moreInfo(entityId) {
    this.dispatchEvent(new CustomEvent("hass-more-info", { detail: { entityId }, bubbles: true, composed: true }));
  }

  _updateLive(model, liveRooms) {
    if (!this._refs) return;
    const w = this._weather();
    const wcls = this._weatherParts(w);
    for (const ref of this._refs.tiles.values()) {
      const room = ref.room;
      const live = liveRooms.get(room.id);
      if (!live) continue;
      const dark = this._config.dim_dark_rooms !== false && live.lights > 0 && live.lightsOn === 0;
      ref.stage.classList.toggle("dunkel", dark);
      ref.tile.classList.toggle("alarm", live.alarm.length > 0);
      for (const [id, mk] of ref.markers) {
        const st = this._st(id);
        const on = isActive(mk.kind, st);
        const cls = mk.btn.classList;
        cls.toggle("weg", isUnavailable(st));
        cls.toggle("an", on && !["opening", "motion", "alarm"].includes(mk.kind));
        cls.toggle("offen", on && mk.kind === "opening");
        cls.toggle("bewegung", on && mk.kind === "motion");
        cls.toggle("alarm", on && mk.kind === "alarm");
        if (mk.kind === "light") mk.btn.style.setProperty("--c", (on && lightColor(st)) || "var(--sg-color-glow)");
        const name = this._entityName(id, room);
        mk.btn.title = `${name}: ${this._stateText(mk.kind, st)}`;
        mk.btn.setAttribute("aria-label", mk.btn.title);
        if (mk.ic.localName === "ha-state-icon") { mk.ic.hass = this._hass; mk.ic.stateObj = st; }
        else mk.ic.setAttribute("icon", st?.attributes?.icon || FALLBACK_ICONS[mk.kind][on ? 1 : 0]);
        const g = ref.glows.get(id);
        if (g) {
          const bri = Number(st?.attributes?.brightness);
          g.style.setProperty("--c", lightColor(st) || "var(--sg-color-glow)");
          g.style.opacity = on && this._config.show_glow !== false ? String(0.45 + 0.55 * (isNaN(bri) ? 1 : bri / 255)) : "0";
        }
      }
      // Werte im Etikett
      const parts = [];
      if (live.temp !== null) parts.push(h("span", { class: "wert" }, icon("mdi:thermometer"), `${this._fmt(live.temp)}°`));
      if (live.hum !== null) parts.push(h("span", { class: "wert" }, icon("mdi:water-percent"), `${this._fmt(live.hum, 0)} %`));
      if (live.lights) parts.push(h("span", { class: "wert licht" }, icon(live.lightsOn ? "mdi:lightbulb-on" : "mdi:lightbulb-outline"), `${live.lightsOn}/${live.lights}`));
      if (live.open) parts.push(h("span", { class: "wert warn" }, icon("mdi:window-open-variant"), String(live.open)));
      if (live.motion) parts.push(h("span", { class: "wert punkt" }, this._t("motion")));
      const key = parts.map(p => p.textContent + p.className).join("|");
      if (ref.werte.dataset.k !== key) { ref.werte.dataset.k = key; ref.werte.replaceChildren(...parts); }
      // Wetter über Außenbereichen
      if (room.outdoor) {
        const wkey = wcls.join(" ");
        if (ref.wetter.dataset.k !== wkey) {
          ref.wetter.dataset.k = wkey;
          ref.wetter.className = `wetter ${wcls.includes("dunkel") ? "dunkel" : ""}`;
          ref.wetter.replaceChildren(...wcls.filter(c => c !== "dunkel").map(c => h("div", { class: c })));
        }
      }
    }
  }

  _weatherParts(w) {
    if (!w) return [];
    switch (w.state) {
      case "sunny": return ["sonne"];
      case "clear-night": return ["nacht"];
      case "partlycloudy": return ["sonne", "wolke a"];
      case "cloudy": case "windy": case "windy-variant": return ["wolke a", "wolke b"];
      case "fog": return ["nebel", "wolke a"];
      case "rainy": return ["wolke a", "wolke b", "regen", "dunkel"];
      case "pouring": case "hail": return ["wolke a", "wolke b", "regen", "dunkel"];
      case "lightning": return ["wolke a", "wolke b", "blitz", "dunkel"];
      case "lightning-rainy": return ["wolke a", "wolke b", "regen", "blitz", "dunkel"];
      case "snowy": case "snowy-rainy": return ["wolke a", "schnee"];
      default: return [];
    }
  }

  _entityName(id, room) {
    const ent = this._hass.entities?.[id];
    const st = this._st(id);
    let name = ent?.name || st?.attributes?.friendly_name || id;
    if (room && name.toLowerCase().startsWith(room.name.toLowerCase() + " ")) name = name.slice(room.name.length + 1);
    return name;
  }

  _stateText(kind, st) {
    if (isUnavailable(st)) return this._t("unavailable");
    const a = st.attributes || {};
    if (kind === "light") return st.state === "on" ? (a.brightness ? `${Math.round((a.brightness / 255) * 100)} %` : this._t("on")) : this._t("off");
    if (kind === "opening") return st.state === "on" ? this._t("opened") : this._t("closed");
    if (kind === "alarm") return st.state === "on" ? this._t("alarm_on") : this._t("alarm_off");
    if (kind === "motion") return st.state === "on" ? this._t("motion") : this._t("no_motion");
    if (kind === "cover" && a.current_position !== undefined) return `${a.current_position} %`;
    if (kind === "climate") return a.current_temperature !== undefined ? `${this._fmt(a.current_temperature)} ${this._tempUnit()}` : st.state;
    if (["temp", "humidity", "sensor"].includes(kind)) {
      const n = parseFloat(st.state);
      return isNaN(n) ? st.state : `${this._fmt(n, kind === "temp" ? 1 : 0)} ${a.unit_of_measurement || ""}`.trim();
    }
    if (this._hass.formatEntityState) { try { return this._hass.formatEntityState(st); } catch (e) { /* älteres HA */ } }
    return st.state === "on" ? this._t("on") : st.state === "off" ? this._t("off") : st.state;
  }

  /* -------------------------------------------------------------- Einstellungen */

  _acco(key, ic, title, meta, body, cls = "") {
    const d = h("details", { class: `settings-accordion ${cls}`, "data-k": key, open: this._acc[key] ? true : undefined },
      h("summary", { class: "settings-accordion-summary" }, icon(ic), h("span", { class: "grow" }, title), meta ? h("span", { class: "meta" }, meta) : null),
      h("div", { class: "settings-accordion-body" }, body));
    d.addEventListener("toggle", () => { this._acc[key] = d.open; });
    return d;
  }

  _line(label, value, cls) { return h("div", { class: "settings-line" }, h("span", {}, label), h("span", { class: cls || "" }, value)); }

  _renderSettings(model) {
    const wrap = h("div");
    const v = this._version || {};
    const upd = !!(v.update_available && v.latest), mismatch = this._mismatch();
    const ver = h("div", {},
      this._line(this._t("card"), `v${CARD_VERSION}`),
      this._line(this._t("integration"), this._integration ? `v${v.installed || "?"}` : this._integration === false ? this._t("not_installed") : "…", this._integration === false ? "warn" : ""),
      this._integration ? this._line(this._t("latest"), v.check_enabled === false ? this._t("check_off") : v.check_failed ? this._t("check_failed") : v.latest ? `v${v.latest}` : this._t("up_to_date"),
        upd ? "warn" : v.check_failed ? "err" : "") : null,
      this._integration && v.checked ? this._line(this._t("checked"), new Date(v.checked).toLocaleString(resolveLang(this._config, this._hass))) : null,
      upd ? h("div", { class: "hinweis", style: { color: "var(--sg-color-warning)" } }, this._t("update_avail", { v: v.latest })) : null,
      mismatch ? h("div", { class: "hinweis", style: { color: "var(--sg-color-warning)" } }, this._t("mismatch")) : null,
      h("div", { class: "knopfreihe" },
        this._integration && this._isAdmin() ? h("button", { class: "btn small", onclick: e => this._checkNow(e.currentTarget) }, icon("mdi:refresh"), this._t("check_now")) : null,
        h("a", { class: "btn small", href: v.release_url && String(v.release_url).startsWith("https://github.com/") ? v.release_url : RELEASES_URL, target: "_blank", rel: "noopener noreferrer" }, icon("mdi:open-in-new"), this._t("release"))));
    wrap.append(this._acco("app_version", "mdi:tag-outline", this._t("app_version"), `v${CARD_VERSION}`, ver, upd || mismatch ? "update" : ""));

    const markers = [...model.rooms.values()].reduce((n, r) => n + r.markers.length, 0);
    wrap.append(this._acco("status", "mdi:floor-plan", this._t("status"), "", h("div", {},
      this._line(this._t("connected"), this._integration ? this._t("yes") : this._t("no"), this._integration ? "" : "warn"),
      this._line(this._t("floors"), String(model.realFloors)),
      this._line(this._t("areas"), String(model.rooms.size)),
      this._line(this._t("devices_placed"), String(markers)),
      !model.realFloors ? h("div", { class: "hinweis" }, this._t("no_floors")) : null)));

    if (this._canEdit()) {
      const area = h("div", {}, h("div", { class: "knopfreihe", style: { marginTop: "0", marginBottom: "8px" } }, this._marke("etagen_raeume")), this._vw.render());
      wrap.append(this._acco("rooms", "mdi:home-edit-outline", this._t("v_title"), `${model.realFloors} · ${model.rooms.size}`, area));
    }
    if (this._canEdit()) {
      wrap.append(this._acco("edit", "mdi:cursor-move", this._t("edit"), "", h("div", {},
        h("div", { class: "hinweis" }, this._t("edit_hint")),
        this._integration === false ? h("div", { class: "hinweis", style: { color: "var(--sg-color-warning)" } }, this._t("edit_local")) : null,
        h("div", { class: "knopfreihe" }, h("button", { class: `btn ${this._edit ? "" : "primary"}`, onclick: () => {
          this._edit = !this._edit;
          if (this._edit) { const f = this._visibleFloors(model)[0]; this._tab = f ? `floor:${f.id}` : this._tab; }
          this._update();
        } }, icon("mdi:cursor-move"), this._edit ? this._t("done") : this._t("edit")), this._marke("positionen_bearbeiten")))));
    }

    const cats = h("div", {}, h("div", { class: "hinweis" }, this._t("look_hint")),
      this._line(this._t("overview"), this._config.show_overview !== false ? this._t("shown") : this._t("hidden")),
      ...model.floors.map(f => this._line(f.name, (f.rest ? this._config.show_unassigned !== false : this._config[`show_floor_${f.id}`] !== false) ? this._t("shown") : this._t("hidden"))));
    wrap.append(this._acco("look", "mdi:palette-outline", this._t("look"), "", cats));

    if (!this._mswEl) {
      const lang = resolveLang(this._config, this._hass);
      this._mswEl = mswEinstellungen({ projekt: PROJEKT, version: CARD_VERSION, hass: this._hass,
        funktionen: EXPERIMENTAL.map(f => ({ ...f, where: { [lang]: this._t("exp_where", { w: this._t(f.w) }), en: translate("en", "exp_where", { w: translate("en", f.w) }) } })),
        onSent: k => this._fbSent(k), onClosed: () => this._fbApply() });
      // Marken in der Liste: Rückmeldung merken (0.11)
      this._mswEl.querySelectorAll(".msw-marke").forEach(m => {
        const key = m.dataset.msw;
        if (!key) return;
        const neu = this._marke(key);
        neu.hidden = false;
        m.replaceWith(neu);
      });
    }
    wrap.append(this._acco("msw", "mdi:message-reply-text-outline", "Meine smarte Welt", "", this._mswEl));
    return wrap;
  }

  /* -------------------------------------------------------------- Raum-Fenster */

  _openPopup(roomId) {
    this._closePopup();
    this._popupRoom = roomId;
    this._popupAcc = this._popupAcc || {};
    const host = document.createElement("div");
    host.attachShadow({ mode: "open" });
    document.body.append(host);
    this._popupHost = host;
    this._onKey = e => { if (e.key === "Escape") this._closePopup(); };
    window.addEventListener("keydown", this._onKey);
    this._popupSig = "";
    this._refreshPopup();
  }

  _closePopup() {
    if (this._popupHost) this._popupHost.remove();
    this._popupHost = null;
    this._popupRoom = null;
    if (this._onKey) window.removeEventListener("keydown", this._onKey);
    this._onKey = null;
  }

  _refreshPopup() {
    if (!this._popupHost || !this._popupRoom) return;
    const room = this._buildModel().rooms.get(this._popupRoom);
    if (!room) { this._closePopup(); return; }
    const sig = JSON.stringify([room.entities.map(e => { const s = this._st(e.id); return [e.id, s?.state, s?.attributes?.brightness, s?.attributes?.current_position, s?.attributes?.temperature, s?.attributes?.current_temperature]; }),
      this._layoutRev, room.image, resolveLang(this._config, this._hass)]);
    if (sig === this._popupSig) return;
    this._popupSig = sig;
    const root = this._popupHost.shadowRoot;
    const oldBody = root.querySelector(".fkoerper");
    const scroll = oldBody ? oldBody.scrollTop : 0;
    const focusKey = root.activeElement?.dataset?.fk;
    const card = this.shadowRoot.querySelector("ha-card");
    const colors = card ? card.getAttribute("style") || "" : "";
    const floor = this._buildModel().floors.find(f => f.id === room.floorId);
    const fenster = h("div", { class: "fenster", role: "dialog", "aria-modal": "true", "aria-label": room.name, style: colors });
    fenster.addEventListener("click", e => e.stopPropagation());
    fenster.append(h("div", { class: "fkopf" }, icon(room.icon), h("div", { class: "grow" }, h("b", {}, room.name), h("small", {}, floor?.name || "")),
      this._marke("raum_popup"),
      h("button", { class: "btn icon", title: this._t("close"), "aria-label": this._t("close"), "data-fk": "close", onclick: () => this._closePopup() }, icon("mdi:close"))));
    fenster.append(h("div", { class: "fbild" }, h("img", { src: room.image, alt: "" })));
    const body = h("div", { class: "fkoerper" });
    let any = false;
    for (const [g, kinds] of GROUPS) {
      const ents = room.entities.filter(e => kinds.includes(e.kind));
      if (!ents.length) continue;
      any = true;
      const rows = ents.map(e => this._popupRow(e, room));
      const onCount = ents.filter(e => isActive(e.kind, this._st(e.id))).length;
      const extra = g === "light" && onCount && !this._config.read_only
        ? h("div", { class: "knopfreihe" }, h("button", { class: "btn small", "data-fk": "alloff", onclick: () => this._call("light", "turn_off", { entity_id: ents.map(e => e.id) }) }, icon("mdi:lightbulb-off-outline"), this._t("all_off")))
        : null;
      body.append(this._popupAcco(g, this._t(`g_${g}`), ["light", "switch", "opening"].includes(g) ? `${onCount}/${ents.length}` : String(ents.length), [...rows, extra], g !== "scene" && g !== "sensor"));
    }
    if (!any) body.append(h("div", { class: "hinweis" }, this._t("nothing")));
    if (this._canEdit()) body.append(this._popupLook(room));
    body.append(h("div", { class: "knopfreihe" }, h("a", { class: "btn small", href: `/config/areas/area/${encodeURIComponent(room.id)}`, "data-fk": "area",
      onclick: e => { e.preventDefault(); this._closePopup(); history.pushState(null, "", `/config/areas/area/${encodeURIComponent(room.id)}`); window.dispatchEvent(new CustomEvent("location-changed")); } },
    icon("mdi:open-in-new"), this._t("open_area"))));
    fenster.append(body);
    const hinter = h("div", { class: "hinter", onclick: () => this._closePopup() }, fenster);
    root.replaceChildren(h("style", {}, POPUP_STYLE), hinter);
    body.scrollTop = scroll;
    if (focusKey) root.querySelector(`[data-fk="${focusKey}"]`)?.focus();
    this._fbApply();
  }

  _popupAcco(key, title, meta, children, defOpen) {
    const open = this._popupAcc[key] ?? defOpen;
    const d = h("details", { class: "settings-accordion", "data-k": key, open: open ? true : undefined },
      h("summary", { class: "settings-accordion-summary" }, h("span", { class: "grow" }, title), meta ? h("span", { class: "meta" }, meta) : null),
      h("div", { class: "settings-accordion-body" }, children));
    d.addEventListener("toggle", () => { this._popupAcc[key] = d.open; });
    return d;
  }

  _popupRow(e, room) {
    const st = this._st(e.id);
    const on = isActive(e.kind, st);
    const ic = customElements.get("ha-state-icon") ? h("ha-state-icon", { ".hass": this._hass, ".stateObj": st }) : icon(st?.attributes?.icon || FALLBACK_ICONS[e.kind][on ? 1 : 0]);
    const row = h("div", { class: `zeile ${on ? "an" : ""}` }, ic,
      h("button", { class: "nm", "data-fk": `nm-${e.id}`, onclick: () => this._moreInfo(e.id) }, this._entityName(e.id, room)));
    if (e.kind === "light") row.style.setProperty("--c", lightColor(st) || "#ed8c2a");
    const ro = this._config.read_only || isUnavailable(st);
    if (TOGGLE_KINDS.includes(e.kind)) {
      if (e.kind === "light" && on && st.attributes?.brightness) row.append(h("span", { class: "val" }, `${Math.round(st.attributes.brightness / 2.55)} %`));
      if (!ro) row.append(h("button", { class: "schalter", role: "switch", "aria-checked": String(on), "aria-label": this._entityName(e.id, room), "data-fk": `sw-${e.id}`,
        onclick: () => this._call("homeassistant", "toggle", { entity_id: e.id }) }));
      else row.append(h("span", { class: "val" }, this._stateText(e.kind, st)));
    } else if (e.kind === "cover" && !ro) {
      row.append(h("span", { class: "val" }, this._stateText("cover", st)),
        ...[["open_cover", "mdi:arrow-up"], ["stop_cover", "mdi:stop"], ["close_cover", "mdi:arrow-down"]].map(([s, i]) =>
          h("button", { class: "btn icon small", "data-fk": `${s}-${e.id}`, "aria-label": s, onclick: () => this._call("cover", s, { entity_id: e.id }) }, icon(i))));
    } else if (e.kind === "climate" && !ro && st.attributes?.temperature !== undefined) {
      const target = Number(st.attributes.temperature), step = Number(st.attributes.target_temp_step) || 0.5;
      row.append(h("span", { class: "val" }, this._stateText("climate", st)),
        h("button", { class: "btn icon small", "data-fk": `minus-${e.id}`, "aria-label": "-", onclick: () => this._call("climate", "set_temperature", { entity_id: e.id, temperature: target - step }) }, icon("mdi:minus")),
        h("span", { class: "val" }, `${this._fmt(target)}°`),
        h("button", { class: "btn icon small", "data-fk": `plus-${e.id}`, "aria-label": "+", onclick: () => this._call("climate", "set_temperature", { entity_id: e.id, temperature: target + step }) }, icon("mdi:plus")));
    } else if (e.kind === "scene" && !ro) {
      row.append(h("button", { class: "btn small", "data-fk": `sc-${e.id}`, onclick: () => this._call("scene", "turn_on", { entity_id: e.id }) }, icon("mdi:play")));
    } else {
      const cls = e.kind === "alarm" && on ? "val err" : e.kind === "opening" && on ? "val warn" : "val";
      row.append(h("span", { class: cls }, this._stateText(e.kind, st)));
    }
    return row;
  }

  _popupLook(room) {
    const cfg = { ...(this._layout.rooms?.[room.id] || {}) };
    const current = cfg.image || "";
    const isOwn = current && !BUILTIN_IMAGES.includes(current);
    const select = h("select", { "data-fk": "img" },
      h("option", { value: "" }, this._t("image_auto")),
      ...BUILTIN_IMAGES.map(n => h("option", { value: n }, this._t(`img_${n}`))),
      h("option", { value: "__own" }, this._t("image_own")));
    select.value = isOwn ? "__own" : current;
    const url = h("input", { type: "text", "data-fk": "url", value: isOwn ? current : "", placeholder: "/local/raum.jpg" });
    const urlWrap = h("label", { class: "feld", style: { display: isOwn ? "" : "none" } }, this._t("image_own"), url);
    select.addEventListener("change", () => {
      if (select.value === "__own") { urlWrap.style.display = ""; url.focus(); return; }
      urlWrap.style.display = "none";
      const next = { ...cfg }; if (select.value) next.image = select.value; else delete next.image;
      this._saveRoom(room.id, next);
    });
    const saveUrl = h("button", { class: "btn small primary", "data-fk": "saveurl", onclick: () => {
      const v = url.value.trim();
      if (!IMAGE_RE.test(v) || v.includes("..")) { this._toast(this._t("invalid_url"), true); return; }
      this._saveRoom(room.id, { ...cfg, image: v }).then(ok => ok && this._toast(this._t("saved")));
    } }, this._t("save"));
    urlWrap.append(h("div", { class: "knopfreihe" }, saveUrl));
    const check = (key, label, val) => {
      const box = h("input", { type: "checkbox", "data-fk": key, ".checked": !!val });
      box.addEventListener("change", () => this._saveRoom(room.id, { ...cfg, [key]: box.checked }));
      return h("label", { class: "haken" }, box, label);
    };
    const reset = cfg.markers ? h("button", { class: "btn small", "data-fk": "reset", onclick: () => { const n = { ...cfg }; delete n.markers; this._saveRoom(room.id, n); } }, icon("mdi:restore"), this._t("reset_pos")) : null;
    const head = h("div", { class: "knopfreihe", style: { marginTop: "0" } }, this._marke("raum_darstellung"));
    return this._popupAcco("look", this._t("g_look"), "", [head, h("label", { class: "feld" }, this._t("image"), select), urlWrap,
      h("div", { class: "hinweis" }, this._t("image_hint")), check("outdoor", this._t("outdoor"), room.outdoor), check("hidden", this._t("hidden_room"), room.hidden),
      reset ? h("div", { class: "knopfreihe" }, reset) : null], false);
  }

  _toast(text, err) {
    const root = this.shadowRoot;
    root.querySelector(".toast")?.remove();
    const t = h("div", { class: `toast ${err ? "err" : ""}`, role: "status" }, text);
    root.append(t);
    setTimeout(() => t.remove(), 5000);
  }
}

/* ------------------------------------------------------------------ Karten-Editor */

const EDITOR_LABELS = {
  title: "Titel (leer = keine Überschrift)", show_title: "Kopfzeile mit Titel anzeigen", show_overview: "Kategorie „Übersicht“ anzeigen",
  show_unassigned: "Kategorie „Weitere Räume“ anzeigen", default_tab: "Start-Kategorie", show_stats: "Statuszeile anzeigen",
  show_markers: "Gerätesymbole in den Räumen anzeigen", dim_dark_rooms: "Räume ohne Licht abdunkeln", show_glow: "Lichtschein in Lampenfarbe",
  show_weather: "Wetter über Außenbereichen", weather_entity: "Wetter-Entität (leer = erste gefundene)", zoom: "Zoom (%)",
  tile_width: "Mindestbreite einer Raumkachel (px)", read_only: "Nur ansehen (keine Bedienung, kein Bearbeiten)", language: "Sprache der Karte",
};
const COLOR_LABELS = {
  tab_active: "Aktiver Reiter", success: "Erfolg", warning: "Warnung / offen", error: "Fehler / Alarm", info: "Info / Bewegung",
  glow: "Lichtschein (ohne Lampenfarbe)", stage: "Hintergrund der Räume", marker: "Symbolhintergrund", live_banner: "Banner beim Bearbeiten",
  icon_overview: "Symbol Übersicht", icon_floor: "Symbol Etagen", icon_settings: "Symbol Einstellungen",
};

class SmarterGrundrissCardEditor extends HTMLElement {
  constructor() {
    super();
    this._config = {};
    this._colorsOpen = false;
    this._roomsOpen = true;
    this._layout = { rooms: {} };
    this._vw = new GrundrissVerwaltung({
      hass: () => this._hass, lang: () => resolveLang(this._config, this._hass), layout: () => this._layout,
      saveRoom: (a, r) => this._saveRoom(a, r), toast: (t, e) => this._toast(t, e), refresh: () => this._renderRooms(),
    });
  }

  async _saveRoom(areaId, room) {
    const clean = room && Object.keys(room).length ? room : null;
    try {
      if (this._version === false) {
        const rooms = { ...(this._layout.rooms || {}) };
        if (clean) rooms[areaId] = clean; else delete rooms[areaId];
        this._layout = { rooms };
        localStorage.setItem(LOCAL_LAYOUT_KEY, JSON.stringify(this._layout));
      } else {
        await this._hass.callWS({ type: `${DOMAIN}/set_room`, area: areaId, room: clean });
      }
      return true;
    } catch (e) {
      this._toast(translate(resolveLang(this._config, this._hass), "save_failed", { e: e?.message || e }), true);
      return false;
    }
  }

  _toast(text, err) {
    if (!this.shadowRoot) return;
    this.shadowRoot.querySelector(".toast")?.remove();
    const t = h("div", { class: `toast ${err ? "err" : ""}`, role: "status" }, text);
    this.shadowRoot.append(t);
    setTimeout(() => t.remove(), 5000);
  }

  _renderRooms() {
    if (!this._rooms || !this._hass) return;
    const focusKey = this.shadowRoot.activeElement?.dataset?.fk;
    this._rooms.open = this._roomsOpen;
    this._rooms.replaceChildren(h("summary", {}, translate(resolveLang(this._config, this._hass), "v_title")), this._vw.render());
    if (focusKey) this.shadowRoot.querySelector(`[data-fk="${CSS.escape(focusKey)}"]`)?.focus();
  }

  setConfig(config) { this._config = { ...(config || {}) }; this._render(); }

  set hass(hass) {
    const first = !this._hass;
    this._hass = hass;
    if (first) {
      hass.connection?.subscribeMessage?.(msg => { this._version = msg.version; this._layout = msg.layout || { rooms: {} }; this._render(); }, { type: `${DOMAIN}/subscribe` })
        .then?.(unsub => { this._unsub = unsub; }).catch?.(() => {
          this._version = false;
          try { this._layout = JSON.parse(localStorage.getItem(LOCAL_LAYOUT_KEY) || "") || { rooms: {} }; } catch (e) { this._layout = { rooms: {} }; }
          this._render();
        });
    }
    if (this._form) {
      this._form.hass = hass;
      // Etagen und Räume neu zeichnen, wenn Home Assistant die Register ändert
      if (hass.floors !== this._lastFloors || hass.areas !== this._lastAreas) { this._lastFloors = hass.floors; this._lastAreas = hass.areas; this._form.schema = this._schema(); this._renderRooms(); }
    } else this._render();
  }

  disconnectedCallback() { if (this._unsub) { this._unsub(); this._unsub = null; } }

  _schema() {
    const floors = Object.values(this._hass?.floors || {}).sort((a, b) => (a.level ?? 99) - (b.level ?? 99));
    const tabOptions = [{ value: "", label: "Erste sichtbare" }, { value: "overview", label: "Übersicht" },
      ...floors.map(f => ({ value: f.floor_id, label: f.name })), { value: "settings", label: "Einstellungen" }];
    return [
      { name: "title", selector: { text: {} } },
      { type: "expandable", name: "", title: "Kategorien", flatten: true, expanded: true, schema: [
        { name: "show_overview", selector: { boolean: {} } },
        ...floors.map(f => ({ name: `show_floor_${f.floor_id}`, selector: { boolean: {} } })),
        { name: "show_unassigned", selector: { boolean: {} } },
        { name: "default_tab", selector: { select: { mode: "dropdown", options: tabOptions } } },
      ] },
      { type: "expandable", name: "", title: "Darstellung", flatten: true, schema: [
        { name: "show_title", selector: { boolean: {} } },
        { name: "show_stats", selector: { boolean: {} } },
        { name: "show_markers", selector: { boolean: {} } },
        { name: "dim_dark_rooms", selector: { boolean: {} } },
        { name: "show_glow", selector: { boolean: {} } },
        { name: "show_weather", selector: { boolean: {} } },
        { name: "weather_entity", selector: { entity: { domain: "weather" } } },
        { name: "tile_width", selector: { number: { min: 160, max: 800, step: 10, mode: "box" } } },
        { name: "zoom", selector: { number: { min: 50, max: 200, step: 5, mode: "slider" } } },
        { name: "language", selector: { select: { mode: "dropdown", options: [{ value: "", label: "Wie Home Assistant" }, { value: "de", label: "Deutsch" }, { value: "en", label: "English" }, { value: "nl", label: "Nederlands" }] } } },
      ] },
      { type: "expandable", name: "", title: "Bearbeiten", flatten: true, schema: [{ name: "read_only", selector: { boolean: {} } }] },
    ];
  }

  _data() {
    const d = { ...DEFAULTS, ...this._config };
    if (d.title === undefined) d.title = translate("de", "title");
    for (const f of Object.values(this._hass?.floors || {})) if (d[`show_floor_${f.floor_id}`] === undefined) d[`show_floor_${f.floor_id}`] = true;
    return d;
  }

  _label(s) {
    if (s.name?.startsWith("show_floor_")) {
      const f = this._hass?.floors?.[s.name.slice(11)];
      return `Kategorie „${f ? f.name : s.name.slice(11)}“ anzeigen`;
    }
    return EDITOR_LABELS[s.name] || s.title || s.name;
  }

  _changed(cfg) {
    this._config = cfg;
    this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: cfg }, bubbles: true, composed: true }));
  }

  _render() {
    if (!this._hass) return;
    if (!this.shadowRoot) this.attachShadow({ mode: "open" });
    const root = this.shadowRoot;
    const v = this._version;
    const verText = `Karte ${CARD_VERSION} · Integration ${v ? v.installed : v === false ? "nicht eingerichtet" : "…"}`;
    let state = "";
    if (v && v.update_available) state = `Neue Version ${v.latest} verfügbar. Aktualisiere über HACS und starte Home Assistant neu. Danach Browser neu laden (Strg+F5).`;
    else if (v && v.installed !== CARD_VERSION) state = "Karte und Integration haben unterschiedliche Versionen. Browser neu laden (Strg+F5).";
    else if (v === false) state = "Ohne Integration speichert die Karte Positionen und Raumbilder nur im Browser.";
    const warn = !!state && v !== undefined;
    if (!this._form) {
      this._info = h("div", { class: "info" });
      this._form = h("ha-form");
      this._form.addEventListener("value-changed", e => {
        const val = { ...e.detail.value };
        const out = { ...this._config };
        for (const [k, x] of Object.entries(val)) {
          if (k === "title") { out.title = x ?? ""; continue; }
          if (x === "" || x === undefined || x === null) delete out[k];
          else if (DEFAULTS[k] === x || (k.startsWith("show_floor_") && x === true)) delete out[k];
          else out[k] = x;
        }
        this._changed(out);
      });
      this._rooms = h("details", { class: "farben raeume" });
      this._rooms.addEventListener("toggle", () => { this._roomsOpen = this._rooms.open; });
      this._colors = h("details", { class: "farben" });
      this._colors.addEventListener("toggle", () => { this._colorsOpen = this._colors.open; });
      root.replaceChildren(h("style", {}, `
        .info{border:1px solid var(--divider-color);border-radius:8px;padding:8px 12px;margin-bottom:12px;font-size:14px}
        .info.warn{border-color:#ed8c2a}
        .info small{display:block;color:var(--secondary-text-color);margin-top:4px}
        .farben{border:1px solid var(--divider-color);border-radius:8px;margin-top:12px;padding:0 12px}
        .farben summary{cursor:pointer;padding:12px 0;font-weight:500}
        .farbe{display:flex;align-items:center;gap:8px;margin:6px 0}
        .farbe span{flex:1;font-size:14px}
        .farbe input[type=text]{width:150px;font:inherit;padding:4px 6px;border:1px solid var(--divider-color);border-radius:6px;background:var(--card-background-color);color:var(--primary-text-color)}
        .farbe input[type=color]{width:36px;height:28px;border:0;background:none;padding:0}
        .raeume{padding-bottom:12px}
        .toast{position:fixed;left:50%;bottom:24px;transform:translateX(-50%);background:#323232;color:#fff;padding:10px 16px;border-radius:8px;z-index:20}
        .toast.err{background:var(--error-color,#db4437)}
        .farben>button{font:inherit;margin:8px 0 12px;padding:6px 12px;border-radius:6px;border:1px solid var(--divider-color);background:none;color:var(--primary-text-color);cursor:pointer}`),
      this._info, this._rooms, this._form, this._colors);
    }
    this._info.className = `info ${warn ? "warn" : ""}`;
    this._info.replaceChildren(...[h("b", {}, verText), state ? h("small", {}, state) : null].filter(Boolean));
    this._form.hass = this._hass;
    this._form.schema = this._schema();
    this._form.data = this._data();
    this._form.computeLabel = s => this._label(s);
    // Farben
    const focusKey = this.shadowRoot.activeElement?.dataset?.fk;
    this._colors.open = this._colorsOpen;
    this._colors.replaceChildren(h("summary", {}, "Farben"), ...Object.keys(COLOR_CONFIG_KEYS).map(k => {
      const key = `color_${k}`;
      const val = sanitizeColor(this._config[key]);
      const text = h("input", { type: "text", value: val, placeholder: "Theme", "data-fk": key });
      const pick = h("input", { type: "color", value: /^#[0-9a-fA-F]{6}$/.test(val) ? val : "#3b6642" });
      const set = x => { const c = sanitizeColor(x); const out = { ...this._config }; if (c) out[key] = c; else delete out[key]; this._changed(out); };
      text.addEventListener("change", () => set(text.value));
      pick.addEventListener("change", () => set(pick.value));
      return h("div", { class: "farbe" }, h("span", {}, COLOR_LABELS[k]), pick, text);
    }), h("button", { onclick: () => { const out = { ...this._config }; Object.keys(out).filter(k => k.startsWith("color_")).forEach(k => delete out[k]); this._changed(out); this._render(); } }, "Alle Farben zurücksetzen"));
    this._renderRooms();
    if (focusKey) this.shadowRoot.querySelector(`[data-fk="${focusKey}"]`)?.focus();
  }
}

if (!customElements.get("smarter-grundriss-card")) customElements.define("smarter-grundriss-card", SmarterGrundrissCard);
if (!customElements.get("smarter-grundriss-card-editor")) customElements.define("smarter-grundriss-card-editor", SmarterGrundrissCardEditor);
window.customCards = window.customCards || [];
if (!window.customCards.some(c => c.type === "smarter-grundriss-card")) {
  window.customCards.push({ type: "smarter-grundriss-card", name: "Smarter Grundriss", description: "Etagen als Reiter, Räume als Bilder, live mit Licht, Fenstern, Wetter und Warnungen.", preview: false, documentationURL: "https://github.com/Meine-smarte-Welt/smarter_grundriss" });
}
console.info(`%c SMARTER GRUNDRISS %c v${CARD_VERSION} `, "color:#fff;background:#3b6642;font-weight:700", "color:#3b6642;background:#eef5ef;font-weight:700");
