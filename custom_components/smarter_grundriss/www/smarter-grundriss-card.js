// SHA256 (Inhalt ab Zeile 2, d.h. dieser Datei ohne diese erste Zeile): 97d97d41f026e266d53e9acd2e8d1ad17c1eb8d646a949be988f3ad6e7f6d3b4
/* Smarter Grundriss – Grundriss-Karte für Home Assistant von „Meine smarte Welt“.
   Geschosse als Reiter, Räume als isometrische Bilder, live mit Licht, Fenstern, Wetter und Warnungen.
   Etagen, Bereiche und Entitäten kommen aus Home Assistant; Positionen und Raumbilder speichert die Integration. */

const CARD_VERSION = "0.5.0";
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
    outdoor: "Außenbereich (Geländer, Wetter)", hidden_room: "Raum ausblenden", save: "Speichern", saved: "Gespeichert", save_failed: "Speichern fehlgeschlagen: {e}", done: "Fertig", app_version: "App-Version", card: "Karte", integration: "Integration", latest: "Neueste Version", checked: "Zuletzt geprüft",
    check_now: "Jetzt prüfen", release: "Release ansehen", not_installed: "nicht eingerichtet",
    update_avail: "Neue Version {v} verfügbar. Aktualisiere über HACS und starte Home Assistant neu. Danach Browser neu laden (Strg+F5).",
    mismatch: "Karte und Integration haben unterschiedliche Versionen. Browser neu laden (Strg+F5).",
    check_failed: "Prüfung nicht möglich", check_off: "Prüfung in den Optionen ausgeschaltet", up_to_date: "Aktuell",
    status: "Status", connected: "Integration", yes: "verbunden", no: "nicht verbunden", floors: "Etagen", areas: "Bereiche", devices_placed: "Symbole",
    look: "Darstellung und Kategorien", look_hint: "Ändern über den Stift der Karte (Karten-Editor).", shown: "sichtbar", hidden: "ausgeblendet",
    action_failed: "Aktion fehlgeschlagen: {e}", exp_given: "Rückmeldung gegeben", exp_where: "Zu finden: {w}",
    w_overview: "Reiter Übersicht", w_floor: "Etagen-Reiter", w_tiles: "Etagenansicht", w_popup: "Raum-Fenster", w_settings: "Reiter Einstellungen", w_status: "Statuszeile",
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
    outdoor: "Outdoor area (railing, weather)", hidden_room: "Hide room", save: "Save", saved: "Saved", save_failed: "Saving failed: {e}", done: "Done", app_version: "App version", card: "Card", integration: "Integration", latest: "Latest version", checked: "Last checked",
    check_now: "Check now", release: "View release", not_installed: "not set up",
    update_avail: "New version {v} available. Update through HACS and restart Home Assistant. Then reload the browser (Ctrl+F5).",
    mismatch: "Card and integration have different versions. Reload the browser (Ctrl+F5).",
    check_failed: "Check not possible", check_off: "Check switched off in the options", up_to_date: "Up to date",
    status: "Status", connected: "Integration", yes: "connected", no: "not connected", floors: "Floors", areas: "Areas", devices_placed: "Icons",
    look: "Appearance and categories", look_hint: "Change through the card's pencil (card editor).", shown: "shown", hidden: "hidden",
    action_failed: "Action failed: {e}", exp_given: "Feedback given", exp_where: "Found in: {w}",
    w_overview: "Overview tab", w_floor: "Floor tabs", w_tiles: "Floor view", w_popup: "Room window", w_settings: "Settings tab", w_status: "Status row",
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
    outdoor: "Buitenruimte (reling, weer)", hidden_room: "Ruimte verbergen", save: "Opslaan", saved: "Opgeslagen", save_failed: "Opslaan mislukt: {e}", done: "Klaar", app_version: "App-versie", card: "Kaart", integration: "Integratie", latest: "Nieuwste versie", checked: "Laatst gecontroleerd",
    check_now: "Nu controleren", release: "Release bekijken", not_installed: "niet ingesteld",
    update_avail: "Nieuwe versie {v} beschikbaar. Werk bij via HACS en herstart Home Assistant. Laad daarna de browser opnieuw (Ctrl+F5).",
    mismatch: "Kaart en integratie hebben verschillende versies. Laad de browser opnieuw (Ctrl+F5).",
    check_failed: "Controle niet mogelijk", check_off: "Controle uitgeschakeld in de opties", up_to_date: "Actueel",
    status: "Status", connected: "Integratie", yes: "verbonden", no: "niet verbonden", floors: "Verdiepingen", areas: "Ruimtes", devices_placed: "Symbolen",
    look: "Weergave en categorieën", look_hint: "Wijzigen via het potlood van de kaart (kaarteditor).", shown: "zichtbaar", hidden: "verborgen",
    action_failed: "Actie mislukt: {e}", exp_given: "Feedback gegeven", exp_where: "Te vinden: {w}",
    w_overview: "Tabblad Overzicht", w_floor: "Verdiepingstabbladen", w_tiles: "Verdiepingsweergave", w_popup: "Ruimtevenster", w_settings: "Tabblad Instellingen", w_status: "Statusregel",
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
    label: { de: "Etagen als Reiter mit eigener Etagenansicht", en: "Floors as tabs with their own floor view", nl: "Verdiepingen als tabbladen met eigen verdiepingsweergave" } },
  { key: "uebersicht", since: "0.1.0", gruppe: G_ANSICHT, w: "w_overview",
    label: { de: "Übersicht aller Etagen", en: "Overview of all floors", nl: "Overzicht van alle verdiepingen" } },
  { key: "iso_ansicht", since: "0.3.0", kurz: { de: "Iso-Ansicht", en: "Iso view", nl: "Iso-weergave" }, gruppe: G_ANSICHT, w: "w_tiles",
    label: { de: "Etagen selbst isometrisch gezeichnet: Wände, Böden, Möbel, Türen und Fenster", en: "Floors drawn isometrically by the card: walls, floors, furniture, doors and windows", nl: "Verdiepingen zelf isometrisch getekend: wanden, vloeren, meubels, deuren en ramen" } },
  { key: "licht_live", since: "0.1.0", kurz: { de: "Licht live", en: "Live light", nl: "Licht live" }, gruppe: G_LIVE, w: "w_tiles",
    label: { de: "Lichtschein in Lampenfarbe auf dem Boden, LED-Streifen an der Wand, dunkle Räume bei Licht aus, offene Fenster orange", en: "Light glow in the lamp colour on the floor, LED strips on the wall, dark rooms when lights are off, open windows in orange", nl: "Lichtschijn in lampkleur op de vloer, ledstrips aan de wand, donkere ruimtes bij licht uit, open ramen oranje" } },
  { key: "symbole_tippen", since: "0.1.0", kurz: { de: "Symbole tippen/halten", en: "Tap/hold icons", nl: "Symbolen tikken/vasthouden" }, gruppe: G_BEDIENUNG, w: "w_tiles",
    label: { de: "Symbole im Raum: Tippen schaltet, Halten öffnet Details", en: "Icons in the room: tap toggles, hold opens details", nl: "Symbolen in de ruimte: tikken schakelt, vasthouden opent details" } },
  { key: "etagen_raeume", since: "0.2.0", gruppe: G_BEDIENUNG, w: "w_settings",
    label: { de: "Etagen und Räume anlegen, umbenennen, verschieben und löschen", en: "Create, rename, move and delete floors and rooms", nl: "Verdiepingen en ruimtes aanmaken, hernoemen, verplaatsen en verwijderen" } },
  { key: "grundriss_editor", since: "0.3.0", gruppe: G_BEDIENUNG, w: "w_settings",
    label: { de: "Grundriss-Editor: Räume verschieben und in der Größe ändern, Möbel, Türen, Fenster und Geräte setzen", en: "Floor plan editor: move and resize rooms, place furniture, doors, windows and devices", nl: "Plattegrond-editor: ruimtes verplaatsen en vergroten, meubels, deuren, ramen en apparaten plaatsen" } },
  { key: "raum_popup", since: "0.1.0", gruppe: G_BEDIENUNG, w: "w_popup",
    label: { de: "Raum-Fenster mit allen Geräten des Bereichs", en: "Room window with all devices of the area", nl: "Ruimtevenster met alle apparaten van de ruimte" } },
  { key: "raum_darstellung", since: "0.1.0", gruppe: G_BEDIENUNG, w: "w_popup",
    label: { de: "Außenbereich und Ausblenden je Raum", en: "Outdoor and hiding per room", nl: "Buitenruimte en verbergen per ruimte" } },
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

/* ------------------------------------------------------------------ Grundriss: Modell und isometrische Zeichnung
   Die Karte zeichnet jede Etage selbst als isometrische Ansicht (SVG): weiße Wände, Holzboden, dunkler Hintergrund,
   warmes Licht und vorne niedrige, angeschnittene Wände. Alle Maße in Metern. Ohne gespeicherten Grundriss ordnet die
   Karte die Räume automatisch an und stellt passende Möbel hinein. */

const ISO_S = 40, ISO_C = Math.cos(Math.PI / 6);
const WALL_H = 2.6, WALL_LOW = 0.42, WALL_T = 0.14, RAIL_H = 1.0, SLAB = 0.2;
const PLAN_FLOORS = ["holz", "fliese", "beton", "terrasse", "teppich"];
const FLOOR_LOOK = {
  holz: { c: "#b78a5e", line: "#8f6440", step: 0.2, dir: "x" },
  fliese: { c: "#d8d5cf", line: "#b3aea6", step: 0.6, dir: "xy" },
  beton: { c: "#a3a39f", line: "#8e8e8a", step: 1.2, dir: "xy" },
  terrasse: { c: "#8e7a62", line: "#6c5b47", step: 0.15, dir: "y" },
  teppich: { c: "#b8ab98", line: "#a89b88", step: 0, dir: "" },
};
const FC = {
  stoff: "#8b8f95", stoffh: "#a7abb1", holz: "#a77a4d", holzh: "#c49c70", weiss: "#ebe7e0", dunkel: "#3c3f45", schwarz: "#24262a",
  metall: "#c2c6cb", bett: "#ece8e0", decke: "#7f99b4", gruen: "#4d7c46", topf: "#cbc2b5", teppich: "#c9b89f", glas: "#a9d8ff",
  arbeit: "#393939", buch1: "#a6533f", buch2: "#3f6a8a", buch3: "#c9a24b",
};
// Möbel: Teile als [u0, v0, u1, v1, z0, z1, Farbe, Deckkraft]; v = 0 ist die Rückseite (bei Drehung 0 im Norden).
const legs = (h, c = FC.dunkel, i = 0.04) => [[0, 0, i, i, 0, h, c], [1 - i, 0, 1, i, 0, h, c], [0, 1 - i, i, 1, 0, h, c], [1 - i, 1 - i, 1, 1, 0, h, c]];
const FURNITURE = {
  sofa: { w: 2.2, d: 0.95, p: [[0, 0, 1, 1, 0.08, 0.42, FC.stoff], [0, 0, 1, 0.26, 0.42, 0.86, FC.stoff], [0, 0.26, 0.09, 1, 0.42, 0.62, FC.stoff], [0.91, 0.26, 1, 1, 0.42, 0.62, FC.stoff], [0.09, 0.26, 0.91, 0.96, 0.42, 0.5, FC.stoffh]] },
  sessel: { w: 0.85, d: 0.85, p: [[0, 0, 1, 1, 0.08, 0.42, FC.stoffh], [0, 0, 1, 0.24, 0.42, 0.9, FC.stoffh], [0, 0.24, 0.14, 1, 0.42, 0.62, FC.stoffh], [0.86, 0.24, 1, 1, 0.42, 0.62, FC.stoffh]] },
  bett: { w: 1.8, d: 2.1, p: [[0, 0, 1, 1, 0, 0.3, FC.holz], [0, 0, 1, 0.06, 0.3, 1.0, FC.holz], [0.03, 0.06, 0.97, 0.98, 0.3, 0.52, FC.bett], [0.08, 0.09, 0.46, 0.22, 0.52, 0.64, "#f7f5f1"], [0.54, 0.09, 0.92, 0.22, 0.52, 0.64, "#f7f5f1"], [0.02, 0.42, 0.98, 0.99, 0.52, 0.57, FC.decke]] },
  nachttisch: { w: 0.45, d: 0.4, p: [[0, 0, 1, 1, 0, 0.5, FC.holzh]] },
  schrank: { w: 1.6, d: 0.6, p: [[0, 0, 1, 1, 0, 2.1, FC.weiss], [0.495, 0.98, 0.505, 1, 0.1, 2.0, "#c9c4bc"]] },
  regal: { w: 1.0, d: 0.35, p: [[0, 0, 0.05, 1, 0, 1.8, FC.holz], [0.95, 0, 1, 1, 0, 1.8, FC.holz], ...[0, 0.45, 0.9, 1.35, 1.76].map(z => [0.05, 0, 0.95, 1, z, z + 0.04, FC.holz]),
    [0.1, 0.1, 0.3, 0.9, 0.49, 0.8, FC.buch1], [0.32, 0.15, 0.5, 0.9, 0.49, 0.75, FC.buch2], [0.6, 0.1, 0.85, 0.9, 0.94, 1.22, FC.buch3], [0.15, 0.1, 0.4, 0.9, 1.39, 1.62, FC.buch2]] },
  tisch: { w: 1.6, d: 0.9, p: [[0, 0, 1, 1, 0.72, 0.76, FC.holz], ...legs(0.72)] },
  couchtisch: { w: 1.0, d: 0.6, p: [[0, 0, 1, 1, 0.36, 0.4, FC.holzh], [0.12, 0.15, 0.88, 0.85, 0, 0.36, FC.dunkel]] },
  teppich: { w: 2.4, d: 1.7, p: [[0, 0, 1, 1, 0, 0.015, FC.teppich]] },
  tvboard: { w: 1.8, d: 0.4, p: [[0, 0, 1, 1, 0.05, 0.45, FC.weiss], [0.14, 0.3, 0.86, 0.4, 0.5, 1.12, FC.schwarz], [0.46, 0.2, 0.54, 0.4, 0.45, 0.5, FC.dunkel]] },
  zeile: { w: 3.0, d: 0.6, p: [[0, 0, 1, 1, 0, 0.88, FC.weiss], [0, 0, 1, 1, 0.88, 0.92, FC.arbeit], [0.4, 0.3, 0.6, 0.8, 0.92, 0.94, FC.metall], [0.08, 0.05, 0.2, 0.35, 0.92, 1.25, FC.metall]] },
  insel: { w: 1.8, d: 0.9, p: [[0.03, 0.03, 0.97, 0.97, 0, 0.88, FC.weiss], [0, 0, 1, 1, 0.88, 0.93, FC.arbeit]] },
  kuehlschrank: { w: 0.65, d: 0.65, p: [[0, 0, 1, 1, 0, 2.0, FC.metall], [0.85, 0.98, 0.9, 1, 1.0, 1.6, FC.dunkel]] },
  schreibtisch: { w: 1.4, d: 0.7, p: [[0, 0, 1, 1, 0.72, 0.75, FC.holzh], [0, 0, 0.04, 1, 0, 0.72, FC.dunkel], [0.96, 0, 1, 1, 0, 0.72, FC.dunkel], [0.28, 0.12, 0.72, 0.17, 0.82, 1.16, FC.schwarz], [0.47, 0.12, 0.53, 0.3, 0.75, 0.82, FC.dunkel]] },
  stuhl: { w: 0.5, d: 0.5, p: [[0, 0, 1, 1, 0.44, 0.49, FC.dunkel], [0, 0, 1, 0.12, 0.49, 0.92, FC.dunkel], [0.44, 0.44, 0.56, 0.56, 0, 0.44, FC.metall]] },
  pflanze: { w: 0.5, d: 0.5, p: [[0.22, 0.22, 0.78, 0.78, 0, 0.42, FC.topf]], blob: [0.5, 0.5, 0.42, 1.15, 0.34] },
  waermepumpe: { w: 0.7, d: 0.7, p: [[0, 0, 1, 1, 0, 1.8, FC.weiss], [0.3, 0.98, 0.7, 1, 1.3, 1.48, FC.schwarz], [0.2, 0, 0.35, 0.2, 1.8, 2.4, FC.metall], [0.65, 0, 0.8, 0.2, 1.8, 2.4, FC.metall]] },
  speicher: { w: 0.7, d: 0.7, p: [[0.05, 0.05, 0.95, 0.95, 0, 1.9, "#dadde2"], [0.4, 0.4, 0.6, 0.6, 1.9, 2.4, FC.metall]] },
  waschmaschine: { w: 0.6, d: 0.6, p: [[0, 0, 1, 1, 0, 0.85, FC.weiss], [0, 0, 1, 1, 0.85, 0.88, "#d6d2cb"], [0.25, 0.98, 0.75, 1, 0.25, 0.65, "#7d8896"]] },
  schaltschrank: { w: 0.8, d: 0.25, p: [[0, 0, 1, 1, 0.6, 1.8, "#d2d4d7"], [0.08, 0.97, 0.92, 1, 0.7, 1.7, "#bfc2c6"]] },
  wanne: { w: 1.7, d: 0.75, p: [[0, 0, 1, 1, 0, 0.56, FC.weiss], [0.06, 0.1, 0.94, 0.9, 0.56, 0.57, "#cfe6f2"]] },
  dusche: { w: 0.9, d: 0.9, p: [[0, 0, 1, 1, 0, 0.06, FC.weiss], [0, 0.97, 1, 1, 0.06, 2.0, FC.glas, 0.35], [0.97, 0, 1, 0.97, 0.06, 2.0, FC.glas, 0.35], [0.4, 0, 0.6, 0.06, 1.8, 2.0, FC.metall]] },
  wc: { w: 0.4, d: 0.62, p: [[0.08, 0, 0.92, 0.26, 0.3, 0.82, FC.weiss], [0.1, 0.22, 0.9, 0.98, 0, 0.42, FC.weiss]] },
  waschbecken: { w: 0.7, d: 0.48, p: [[0, 0, 1, 1, 0.45, 0.86, FC.weiss], [0.12, 0, 0.88, 0.05, 1.1, 1.85, FC.glas, 0.7]] },
  gartenstuhl: { w: 0.6, d: 0.6, p: [[0, 0, 1, 1, 0.4, 0.45, FC.holzh], [0, 0, 1, 0.12, 0.45, 0.9, FC.holzh], ...legs(0.4, FC.dunkel, 0.06)] },
  gartentisch: { w: 1.2, d: 0.8, p: [[0, 0, 1, 1, 0.72, 0.76, FC.holzh], ...legs(0.72, FC.dunkel, 0.05)] },
  liege: { w: 0.7, d: 1.9, p: [[0, 0.3, 1, 1, 0.22, 0.34, "#efede8"], [0, 0, 1, 0.3, 0.3, 0.62, "#efede8"], ...legs(0.22, FC.dunkel, 0.06)] },
  treppe: { w: 1.0, d: 2.8, p: Array.from({ length: 10 }, (_, i) => [0, i / 10, 1, (i + 1) / 10, 0, (10 - i) * 0.27, i % 2 ? FC.holz : FC.holzh]) },
};
const FURNITURE_ICONS = {
  sofa: "mdi:sofa-outline", sessel: "mdi:seat-outline", bett: "mdi:bed-outline", nachttisch: "mdi:table-furniture", schrank: "mdi:wardrobe-outline",
  regal: "mdi:bookshelf", tisch: "mdi:table-chair", couchtisch: "mdi:table-furniture", teppich: "mdi:rug", tvboard: "mdi:television",
  zeile: "mdi:countertop-outline", insel: "mdi:countertop", kuehlschrank: "mdi:fridge-outline", schreibtisch: "mdi:desk", stuhl: "mdi:chair-rolling",
  pflanze: "mdi:sprout-outline", waermepumpe: "mdi:heat-pump-outline", speicher: "mdi:water-boiler", waschmaschine: "mdi:washing-machine",
  schaltschrank: "mdi:server", wanne: "mdi:bathtub-outline", dusche: "mdi:shower", wc: "mdi:toilet", waschbecken: "mdi:mirror",
  gartenstuhl: "mdi:chair-school", gartentisch: "mdi:table-picnic", liege: "mdi:lounger", treppe: "mdi:stairs",
};

const ROOM_TYPE_RULES = [
  ["bad", /\bbad|bath|dusch|toilet|\bwc\b|badkamer|sanitär/],
  ["flur", /flur|diele|\bgang|hall|eingang|treppe|corridor|entree|stairs/],
  ["technik", /techn|heiz|keller|hauswirt|\bhwr\b|wasch|utility|boiler|laundry|garage|werkst|abstell|kelder|berging|cellar|basement|vorrat|pantry/],
  ["aussen", /dach|terrass|balkon|garten|loggia|roof|terrace|balcon|garden|patio|tuin|au(ss|ß)en|outdoor|carport|einfahrt|\bhof\b|veranda/],
  ["kueche", /küche|kueche|kitchen|keuken|\bkoch/],
  ["buero", /büro|buero|office|arbeit|kantoor|studio|werkkamer|study|bibliothek|library/],
  ["schlaf", /schlaf|bed|slaap|eltern|gäste|gaeste|guest|kinder|\bkid|nursery|ankleide/],
  ["wohn", /wohn|living|lounge|woon|stube|\bess|dining|eetkamer|salon/],
];
const OUTDOOR_RE = ROOM_TYPE_RULES[3][1];
const ROOM_SIZES = { wohn: [6, 4.5], kueche: [4, 3.5], schlaf: [4.5, 4], buero: [3.5, 3.5], technik: [3.5, 3], bad: [3, 2.5], flur: [2, 4], aussen: [5, 3.5], leer: [4, 3.5] };
const ROOM_FLOOR = { bad: "fliese", technik: "beton", aussen: "terrasse" };
const LED_RE = /led|strip|streifen|stripe|band/;

function roomType(name) {
  const n = String(name || "").toLowerCase();
  for (const [t, re] of ROOM_TYPE_RULES) if (re.test(n)) return t;
  return "leer";
}

const rnd = n => Math.round(n * 100) / 100;

/** Möbel passend zum Raumtyp, in Raumkoordinaten; was nicht passt, fällt weg. */
function furniturePreset(type, r) {
  const W = r.w, D = r.d, m = 0.15, out = [];
  const add = (t, x, y, rot = 0, w, d) => {
    const f = FURNITURE[t];
    let fw = w ?? f.w, fd = d ?? f.d;
    if (rot % 180) [fw, fd] = [d ?? f.d, w ?? f.w];
    if (x < m - 0.01 || y < m - 0.01 || x + fw > W - m + 0.01 || y + fd > D - m + 0.01) return;
    out.push({ t, x: rnd(r.x + x), y: rnd(r.y + y), w: rnd(fw), d: rnd(fd), r: rot });
  };
  const cx = W / 2;
  switch (type) {
    case "wohn": {
      const rw = Math.min(2.4, W - 1.2), rd = Math.min(1.7, D - 2.2);
      if (rd > 0.8) add("teppich", cx - rw / 2, D * 0.52 - rd / 2, 0, rw, rd);
      add("tvboard", cx - 0.9, m, 0);
      add("sofa", cx - 1.1, D - m - 0.95, 180);
      add("couchtisch", cx - 0.5, D * 0.52 - 0.3, 0);
      add("sessel", m + 0.1, D * 0.52 - 0.42, 270);
      add("pflanze", W - m - 0.5, m, 0);
      add("pflanze", m, m, 0);
      break;
    }
    case "kueche": {
      const zw = Math.min(3.6, W - 2 * m - 0.7);
      if (zw >= 1.2) add("zeile", m, m, 0, zw);
      add("kuehlschrank", W - m - 0.65, m, 0);
      if (D >= 3.2 && W >= 2.6) {
        const iw = Math.min(1.8, W - 1.6);
        add("insel", cx - iw / 2, D * 0.55 - 0.45, 0, iw);
        add("stuhl", cx - 0.6, D * 0.55 + 0.55, 180);
        add("stuhl", cx + 0.1, D * 0.55 + 0.55, 180);
      }
      break;
    }
    case "schlaf":
      add("bett", cx - 0.9, m, 0);
      add("nachttisch", cx - 1.45, m, 0);
      add("nachttisch", cx + 1.0, m, 0);
      add("schrank", m, m, 270);
      add("teppich", cx - 0.8, 2.35, 0, 1.6, 0.8);
      break;
    case "buero":
      add("schreibtisch", cx - 0.7, m, 0);
      add("stuhl", cx - 0.25, m + 0.8, 180);
      add("regal", m, D / 2 - 0.2, 270);
      add("pflanze", W - m - 0.5, m, 0);
      add("teppich", cx - 0.9, D - m - 1.3, 0, 1.8, 1.2);
      break;
    case "technik":
      add("waermepumpe", m, m, 0);
      add("speicher", m + 0.85, m, 0);
      add("schaltschrank", W - m - 0.25, m + 0.2, 90);
      add("waschmaschine", W - m - 0.6, D - m - 0.6, 180);
      break;
    case "bad":
      add("wanne", m, m, 0);
      add("waschbecken", W - m - 0.7, m, 0);
      add("wc", W - m - 0.62, D - m - 0.4 - 0.3, 90);
      add("dusche", m, D - m - 0.9, 0);
      break;
    case "flur":
      add("schrank", m, m + 0.3, 270, Math.min(1.6, D - 1.2));
      add("pflanze", W - m - 0.5, D - m - 0.5, 0);
      break;
    case "aussen":
      add("gartentisch", cx - 0.6, D / 2 - 0.4, 0);
      add("gartenstuhl", cx - 0.3, D / 2 - 1.05, 180);
      add("gartenstuhl", cx - 0.3, D / 2 + 0.45, 0);
      add("liege", W - m - 0.75, m + 0.1, 0);
      add("pflanze", m, m, 0);
      add("pflanze", m, D - m - 0.5, 0);
      break;
    default:
  }
  return out;
}

/** Räume in Reihen anordnen (Außenbereiche als letzte Reihe vorne), Reihen auf gleiche Tiefe und Breite bringen. */
function packRooms(list, originY = 0, maxW = 12) {
  const rows = [];
  let row = null;
  const indoor = list.filter(r => !r.aussen), outdoor = list.filter(r => r.aussen);
  for (const group of [indoor, outdoor]) {
    row = null;
    for (const r of group) {
      if (!row || (row.w + r.w > maxW && row.items.length)) { row = { items: [], w: 0, d: 0 }; rows.push(row); }
      row.items.push(r); row.w += r.w; row.d = Math.max(row.d, r.d);
    }
  }
  const width = Math.max(0, ...rows.map(r => r.w));
  let y = originY;
  for (const rw of rows) {
    let x = 0;
    rw.items.forEach((r, i) => {
      r.x = x; r.y = y; r.d = rw.d;
      if (i === rw.items.length - 1) r.w = rnd(Math.max(r.w, width - x));
      x += r.w;
    });
    y += rw.d;
  }
  return list;
}

function edgeOf(r, side) {
  // Liefert Linie: ori 'h' (entlang x) oder 'v' (entlang y), Lage c, Bereich a..b
  switch (side) {
    case "n": return { ori: "h", c: r.y, a: r.x, b: r.x + r.w };
    case "s": return { ori: "h", c: r.y + r.d, a: r.x, b: r.x + r.w };
    case "w": return { ori: "v", c: r.x, a: r.y, b: r.y + r.d };
    default: return { ori: "v", c: r.x + r.w, a: r.y, b: r.y + r.d };
  }
}
const OPPOSITE = { n: "s", s: "n", e: "w", w: "e" };

/** Geteilte Abschnitte einer Raumkante mit Nachbarräumen. */
function sharedParts(r, side, rooms) {
  const e = edgeOf(r, side), parts = [];
  for (const o of rooms) {
    if (o === r) continue;
    const f = edgeOf(o, OPPOSITE[side]);
    if (Math.abs(f.c - e.c) > 0.02) continue;
    const a = Math.max(e.a, f.a), b = Math.min(e.b, f.b);
    if (b - a > 0.02) parts.push({ a, b, other: o });
  }
  return parts.sort((p, q) => p.a - q.a);
}

/** Bereich a..b ohne die Abschnitte cuts (sortiert). */
function subtract(a, b, cuts) {
  const out = [];
  let cur = a;
  for (const c of cuts) {
    if (c.b <= cur || c.a >= b) continue;
    if (c.a > cur + 0.005) out.push([cur, Math.min(c.a, b)]);
    cur = Math.max(cur, c.b);
  }
  if (b - cur > 0.005) out.push([cur, b]);
  return out;
}

/** Automatischer Grundriss für eine Etage. */
function autoPlan(rooms, originY = 0) {
  const list = rooms.map(rm => {
    const type = roomType(rm.name), aussen = !!rm.outdoor;
    const [w, d] = ROOM_SIZES[aussen && type !== "aussen" ? "aussen" : type];
    return { area: rm.id, w, d, boden: ROOM_FLOOR[aussen ? "aussen" : type] || "holz", aussen, _type: aussen ? "aussen" : type, _room: rm };
  });
  packRooms(list, originY);
  const items = [], openings = [];
  for (const r of list) {
    items.push(...furniturePreset(r._type, r));
    if (r.aussen) continue;
    const winEnts = r._room.entities.filter(e => e.kind === "opening" && e.dc === "window").map(e => e.id);
    const doorEnts = r._room.entities.filter(e => e.kind === "opening" && e.dc !== "window").map(e => e.id);
    const roomsIn = list;
    for (const side of ["n", "w"]) {
      if (sharedParts(r, side, roomsIn).length) continue;
      const len = side === "n" ? r.w : r.d;
      if (len < 1.6) continue;
      const o = { t: "window", area: r.area, side, pos: 0.5, w: rnd(Math.min(1.8, len * 0.45)) };
      const ent = winEnts.shift();
      if (ent) o.entity = ent;
      openings.push(o);
    }
    // Türen zu Nachbarn rechts und vorne
    for (const side of ["e", "s"]) {
      for (const p of sharedParts(r, side, roomsIn)) {
        if (p.b - p.a < 1.1 || p.other.aussen) continue;
        const e = edgeOf(r, side), len = e.b - e.a;
        const o = { t: "door", area: r.area, side, pos: rnd(((p.a + p.b) / 2 - e.a) / len), w: 0.9 };
        const ent = doorEnts.shift();
        if (ent) o.entity = ent;
        openings.push(o);
        break;
      }
    }
    // Zur Terrasse eine breite Glastür
    for (const p of sharedParts(r, "s", roomsIn)) {
      if (!p.other.aussen || p.b - p.a < 1.6) continue;
      const e = edgeOf(r, "s");
      openings.push({ t: "door", area: r.area, side: "s", pos: rnd(((p.a + p.b) / 2 - e.a) / (e.b - e.a)), w: 1.6 });
      break;
    }
  }
  return { rooms: list.map(({ _type, _room, ...r }) => ({ ...r, x: rnd(r.x), y: rnd(r.y), w: rnd(r.w), d: rnd(r.d) })), items, openings, devices: {} };
}

function autoDevicePositions(r, ids) {
  const out = {}, n = ids.length;
  if (!n) return out;
  const cols = Math.max(1, Math.ceil(Math.sqrt(n * r.w / Math.max(0.5, r.d)))), rows = Math.ceil(n / cols);
  ids.forEach((id, i) => {
    const c = i % cols, rw = Math.floor(i / cols);
    let p = [r.x + r.w * (c + 0.5) / cols, r.y + r.d * (rw + 0.5) / rows];
    if (r.pts && !inRoom(r, ...p)) {
      const m = roomCenter(r);
      for (let k = 1; k <= 10 && !inRoom(r, ...p); k++) p = [p[0] + (m[0] - p[0]) * k / 10, p[1] + (m[1] - p[1]) * k / 10];
    }
    out[id] = [rnd(p[0]), rnd(p[1])];
  });
  return out;
}

const inRect = (r, x, y) => x >= r.x - 0.01 && x <= r.x + r.w + 0.01 && y >= r.y - 0.01 && y <= r.y + r.d + 0.01;

/* ---------- Frei gezeichnete Räume (Vieleck). Rechtecke haben die Ecken NW, NO, SO, SW = Wände 0 n, 1 e, 2 s, 3 w. */
const SIDE_IDX = { n: 0, e: 1, s: 2, w: 3 };
const IDX_SIDE = ["n", "e", "s", "w"];
const MAX_ROOM_POINTS = 32;
function signedArea(p) {
  let a = 0;
  for (let i = 0; i < p.length; i++) { const [x0, y0] = p[i], [x1, y1] = p[(i + 1) % p.length]; a += x0 * y1 - x1 * y0; }
  return a / 2;
}
function roomPts(r) {
  if (Array.isArray(r.pts) && r.pts.length >= 3) return signedArea(r.pts) < 0 ? [...r.pts].reverse() : r.pts;
  return [[r.x, r.y], [r.x + r.w, r.y], [r.x + r.w, r.y + r.d], [r.x, r.y + r.d]];
}
/** Umschließendes Rechteck eines frei gezeichneten Raums nachführen. */
function syncBox(r) {
  if (!r.pts) return r;
  const xs = r.pts.map(p => p[0]), ys = r.pts.map(p => p[1]);
  r.x = rnd(Math.min(...xs)); r.y = rnd(Math.min(...ys));
  r.w = rnd(Math.max(...xs) - r.x); r.d = rnd(Math.max(...ys) - r.y);
  return r;
}
/** Wände eines Raums: Anfang a, Ende b, Länge, Richtung u, Außennormale n. */
function roomEdges(r) {
  const p = roomPts(r);
  return p.map((a, i) => {
    const b = p[(i + 1) % p.length], dx = b[0] - a[0], dy = b[1] - a[1], len = Math.hypot(dx, dy) || 1e-9;
    const ux = dx / len, uy = dy / len;
    return { i, a, b, len, ux, uy, nx: uy, ny: -ux, ax: Math.abs(ux) < 1e-6 || Math.abs(uy) < 1e-6 };
  });
}
function inPoly(p, x, y) {
  let c = false;
  for (let i = 0, j = p.length - 1; i < p.length; j = i++) {
    const [xi, yi] = p[i], [xj, yj] = p[j];
    if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) c = !c;
  }
  return c;
}
/** Abstand eines Punkts zur Strecke a–b und Lage t (0..1) darauf. */
function distSeg(x, y, a, b) {
  const dx = b[0] - a[0], dy = b[1] - a[1], l2 = dx * dx + dy * dy || 1e-9;
  const t = Math.max(0, Math.min(1, ((x - a[0]) * dx + (y - a[1]) * dy) / l2));
  return [Math.hypot(x - a[0] - t * dx, y - a[1] - t * dy), t];
}
function inRoom(r, x, y) {
  if (!r.pts) return inRect(r, x, y);
  const p = roomPts(r);
  return inPoly(p, x, y) || p.some((a, i) => distSeg(x, y, a, p[(i + 1) % p.length])[0] < 0.011);
}
const roomArea = r => Math.abs(signedArea(roomPts(r)));
/** Ein Punkt sicher im Raum (Schwerpunkt, bei L-Formen die Mitte des breitesten Abschnitts). */
function roomCenter(r) {
  if (!r.pts) return [r.x + r.w / 2, r.y + r.d / 2];
  const p = roomPts(r);
  let A = 0, cx = 0, cy = 0;
  for (let i = 0; i < p.length; i++) {
    const [x0, y0] = p[i], [x1, y1] = p[(i + 1) % p.length], f = x0 * y1 - x1 * y0;
    A += f; cx += (x0 + x1) * f; cy += (y0 + y1) * f;
  }
  if (Math.abs(A) > 1e-6) { cx /= 3 * A; cy /= 3 * A; if (inPoly(p, cx, cy)) return [cx, cy]; }
  let best = null;
  for (const fy of [0.5, 0.35, 0.65, 0.2, 0.8]) {
    const y = r.y + r.d * fy, xs = [];
    for (let i = 0; i < p.length; i++) {
      const [x0, y0] = p[i], [x1, y1] = p[(i + 1) % p.length];
      if ((y0 > y) !== (y1 > y)) xs.push(x0 + (y - y0) * (x1 - x0) / (y1 - y0));
    }
    xs.sort((a, b) => a - b);
    for (let i = 0; i + 1 < xs.length; i += 2) if (!best || xs[i + 1] - xs[i] > best[0]) best = [xs[i + 1] - xs[i], (xs[i] + xs[i + 1]) / 2, y];
  }
  return best ? [best[1], best[2]] : [r.x + r.w / 2, r.y + r.d / 2];
}
/** Wand einer Tür oder eines Fensters (Nummer). */
function openingEdge(o, r) {
  const n = roomPts(r).length;
  const i = Number.isInteger(o.edge) ? o.edge : SIDE_IDX[o.side] ?? 0;
  return Math.max(0, Math.min(n - 1, i));
}
/** Lage einer Tür oder eines Fensters: Wand, Abschnitt t0..t1, Endpunkte p, q. Bei Rechtecken zählt pos auf Süd- und Westwand wie früher von links bzw. hinten. */
function openingSeg(o, r) {
  const e = roomEdges(r)[openingEdge(o, r)];
  const flip = !Number.isInteger(o.edge) && (o.side === "s" || o.side === "w");
  const w = Math.min(o.w, e.len), c = (flip ? 1 - o.pos : o.pos) * e.len;
  const t0 = Math.max(0, c - w / 2), t1 = Math.min(e.len, c + w / 2);
  return { e, t0, t1, p: [e.a[0] + e.ux * t0, e.a[1] + e.uy * t0], q: [e.a[0] + e.ux * t1, e.a[1] + e.uy * t1] };
}

/** Gespeicherten Grundriss mit dem aktuellen Stand der Bereiche zusammenführen. */
function effectivePlan(floor, saved) {
  const rooms = floor.rooms;
  const byId = new Map(rooms.map(r => [r.id, r]));
  let plan;
  if (!saved || !Array.isArray(saved.rooms)) plan = { ...autoPlan(rooms), auto: true };
  else {
    const kept = saved.rooms.filter(r => byId.has(r.area)).map(r => ({ ...r }));
    const missing = rooms.filter(r => !kept.some(k => k.area === r.id));
    const keptIds = new Set(kept.map(r => r.area));
    plan = {
      rooms: kept, items: (saved.items || []).map(i => ({ ...i })),
      openings: (saved.openings || []).filter(o => keptIds.has(o.area)).map(o => ({ ...o })),
      devices: { ...(saved.devices || {}) },
    };
    if (missing.length) {
      const maxY = Math.max(0, ...kept.map(r => r.y + r.d));
      const extra = autoPlan(missing, kept.length ? maxY + 0.6 : 0);
      plan.rooms.push(...extra.rooms); plan.items.push(...extra.items); plan.openings.push(...extra.openings);
    }
  }
  // Geräte: gespeicherte Position nur, wenn sie im eigenen Raum liegt
  const devices = {};
  for (const pr of plan.rooms) {
    const room = byId.get(pr.area);
    const ids = room.entities.filter(e => MARKER_KINDS.includes(e.kind)).map(e => e.id);
    const free = ids.filter(id => !(plan.devices[id] && inRoom(pr, ...plan.devices[id])));
    const auto = autoDevicePositions(pr, free);
    for (const id of ids) devices[id] = auto[id] || plan.devices[id];
  }
  plan.devices = devices;
  return plan;
}

/* ---------- Zeichnen */

function shade(hex, f) {
  const n = parseInt(hex.slice(1), 16);
  const ch = s => Math.max(0, Math.min(255, Math.round(((n >> s) & 255) * (1 + f))));
  return `#${((1 << 24) | (ch(16) << 16) | (ch(8) << 8) | ch(0)).toString(16).slice(1)}`;
}
const P = (x, y, z) => [(x - y) * ISO_C * ISO_S, (x + y) * 0.5 * ISO_S - z * ISO_S];
const pts = list => list.map(([x, y, z]) => P(x, y, z).map(n => n.toFixed(1)).join(",")).join(" ");

/** Möbelteile in Weltkoordinaten (Drehung r: Rückseite 0 = Nord, 90 = Ost, 180 = Süd, 270 = West). */
function itemBoxes(it) {
  const f = FURNITURE[it.t];
  if (!f) return [];
  const map = (u, v) => {
    switch (it.r) {
      case 90: return [1 - v, u];
      case 180: return [1 - u, 1 - v];
      case 270: return [v, 1 - u];
      default: return [u, v];
    }
  };
  const boxes = f.p.map(([u0, v0, u1, v1, z0, z1, c, o]) => {
    const [a, b] = map(u0, v0), [cc, d] = map(u1, v1);
    return { x0: it.x + Math.min(a, cc) * it.w, x1: it.x + Math.max(a, cc) * it.w, y0: it.y + Math.min(b, d) * it.d, y1: it.y + Math.max(b, d) * it.d, z0, z1, c, o };
  });
  if (f.blob) {
    const [u, v, z0, z1, rad] = f.blob;
    const [a, b] = map(u, v), cx = it.x + a * it.w, cy = it.y + b * it.d, rr = rad * Math.min(it.w, it.d) / 0.5;
    boxes.push({ x0: cx - rr, x1: cx + rr, y0: cy - rr, y1: cy + rr, z0, z1, blob: true, c: FC.gruen });
  }
  return boxes;
}

/** Senkrechtes Prisma über einer beliebigen Grundfläche q (Wandstück schräg, Bodenplatte frei gezeichnet). */
function prismSvg(b, cls) {
  const q = signedArea(b.q) < 0 ? [...b.q].reverse() : b.q;
  const o = b.o ? ` fill-opacity="${b.o}"` : "";
  const k = cls ? ` class="${cls}"` : "";
  const s = b.o ? "" : ` stroke-width="0.6" stroke-linejoin="round"`;
  const face = (p, c) => `<polygon points="${pts(p)}" fill="${c}"${b.o ? "" : ` stroke="${c}"`}${s}${o}/>`;
  const sides = [];
  q.forEach((a, i) => {
    const c = q[(i + 1) % q.length], dx = c[0] - a[0], dy = c[1] - a[1], len = Math.hypot(dx, dy) || 1;
    const nx = dy / len, ny = -dx / len;
    if (nx + ny <= 0.001) return;
    sides.push({ d: a[0] + c[0] + a[1] + c[1], p: [[a[0], a[1], b.z0], [c[0], c[1], b.z0], [c[0], c[1], b.z1], [a[0], a[1], b.z1]],
      f: -0.13 * Math.max(0, ny) ** 2 - 0.26 * Math.max(0, nx) ** 2 });
  });
  sides.sort((u, v) => u.d - v.d);
  return `<g${k}>` + sides.map(sd => face(sd.p, shade(b.c, sd.f))).join("") + face(q.map(([x, y]) => [x, y, b.z1]), b.top || b.c) + "</g>";
}

function boxSvg(b, cls) {
  if (b.q) return prismSvg(b, cls);
  const { x0, y0, x1, y1, z0, z1 } = b;
  const o = b.o ? ` fill-opacity="${b.o}"` : "";
  const k = cls ? ` class="${cls}"` : "";
  if (b.blob) {
    const [cx, cy] = P((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
    const rx = (x1 - x0) / 2 * ISO_S * 1.05, ry = (z1 - z0) / 2 * ISO_S;
    return `<g${k}><ellipse cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" rx="${rx.toFixed(1)}" ry="${ry.toFixed(1)}" fill="${b.c}"/>`
      + `<ellipse cx="${(cx - rx * 0.25).toFixed(1)}" cy="${(cy - ry * 0.3).toFixed(1)}" rx="${(rx * 0.55).toFixed(1)}" ry="${(ry * 0.5).toFixed(1)}" fill="${shade(b.c, 0.25)}"/></g>`;
  }
  const s = b.o ? "" : ` stroke-width="0.6" stroke-linejoin="round"`;
  const face = (p, c) => `<polygon points="${pts(p)}" fill="${c}"${b.o ? "" : ` stroke="${c}"`}${s}${o}/>`;
  return `<g${k}>`
    + face([[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]], shade(b.c, -0.13))
    + face([[x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1]], shade(b.c, -0.26))
    + face([[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], b.top || b.c)
    + "</g>";
}

/** Reihenfolge zum Zeichnen (hinten zuerst): Trennung entlang x, dann y, dann z; Überlappung nach Lage. */
function before(a, b) {
  const E = 0.001;
  if (a.x1 <= b.x0 + E) return true;
  if (b.x1 <= a.x0 + E) return false;
  if (a.y1 <= b.y0 + E) return true;
  if (b.y1 <= a.y0 + E) return false;
  if (a.z1 <= b.z0 + E) return true;
  if (b.z1 <= a.z0 + E) return false;
  if (Math.min(a.z1 - a.z0, b.z1 - b.z0) < 0.05) return a.z1 < b.z1;
  const px = Math.min(a.x1, b.x1) - Math.max(a.x0, b.x0), py = Math.min(a.y1, b.y1) - Math.max(a.y0, b.y0);
  return px > py ? (a.y0 + a.y1) < (b.y0 + b.y1) : (a.x0 + a.x1) < (b.x0 + b.x1);
}

function screenBox(b) {
  const xs = [], ys = [];
  for (const x of [b.x0, b.x1]) for (const y of [b.y0, b.y1]) for (const z of [b.z0, b.z1]) { const [u, v] = P(x, y, z); xs.push(u); ys.push(v); }
  return [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)];
}

function depthSort(list) {
  const n = list.length;
  const sb = list.map(screenBox);
  const after = Array.from({ length: n }, () => []), deg = new Array(n).fill(0);
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      const A = sb[i], B = sb[j];
      if (A[2] <= B[0] || B[2] <= A[0] || A[3] <= B[1] || B[3] <= A[1]) continue;
      if (before(list[i], list[j])) { after[i].push(j); deg[j]++; } else { after[j].push(i); deg[i]++; }
    }
  }
  const key = i => list[i].x0 + list[i].y0 + list[i].x1 + list[i].y1 + list[i].z0 * 0.1;
  const done = new Array(n).fill(false), out = [];
  let ready = [];
  for (let i = 0; i < n; i++) if (!deg[i]) ready.push(i);
  while (out.length < n) {
    if (!ready.length) {
      // Zyklus: den vordersten offenen Kandidaten mit kleinster Tiefe nehmen
      let best = -1;
      for (let i = 0; i < n; i++) if (!done[i] && (best < 0 || key(i) < key(best))) best = i;
      ready.push(best);
    }
    ready.sort((p, q) => key(p) - key(q));
    const i = ready.shift();
    if (done[i]) continue;
    done[i] = true; out.push(list[i]);
    for (const j of after[i]) if (--deg[j] === 0 && !done[j]) ready.push(j);
  }
  return out;
}

let ISO_UID = 0;

/**
 * Zeichnet einen Grundriss isometrisch.
 * opts: { info: Map(area → {name, outdoor}), lights: [{id, area, x, y, led}], hit: bool, uid }
 * Rückgabe: { svg (Text), vb: [x, y, w, h] }
 */
function isoSvg(plan, opts = {}) {
  const uid = `i${++ISO_UID}`;
  const rooms = plan.rooms.map(r => ({ ...r, aussen: !!r.aussen }));
  const prisms = [], slabs = [];
  // Öffnungen in Weltkoordinaten
  const opens = [];
  for (const o of plan.openings || []) {
    const r = rooms.find(x => x.area === o.area);
    if (!r) continue;
    const sg = openingSeg(o, r);
    opens.push({ ...o, p: sg.p, q: sg.q });
  }
  const T = WALL_T / 2;
  const onLine = (e, pt) => Math.abs((pt[0] - e.a[0]) * e.uy - (pt[1] - e.a[1]) * e.ux) < 0.02;
  const proj = (e, pt) => (pt[0] - e.a[0]) * e.ux + (pt[1] - e.a[1]) * e.uy;
  // Wandstück auf Kante e von a bis b (Meter ab Kantenanfang). Gerade Kanten als Quader, schräge in kurzen Stücken.
  const wall = (e, a, b, z0, z1, cls, col = "#f1eee8", extra = {}) => {
    if (b - a < 0.005) return;
    const at = t => [e.a[0] + e.ux * t, e.a[1] + e.uy * t];
    if (e.ax) {
      const [x0, y0] = at(a), [x1, y1] = at(b);
      const box = Math.abs(e.uy) < 1e-6 ? { x0: Math.min(x0, x1), x1: Math.max(x0, x1), y0: y0 - T, y1: y0 + T } : { x0: x0 - T, x1: x0 + T, y0: Math.min(y0, y1), y1: Math.max(y0, y1) };
      prisms.push({ ...box, z0, z1, c: col, cls, ...extra });
      return;
    }
    const n = Math.max(1, Math.ceil((b - a) / 0.3));
    for (let k = 0; k < n; k++) {
      const [px, py] = at(a + (b - a) * k / n), [qx, qy] = at(a + (b - a) * (k + 1) / n);
      const q = [[px + e.nx * T, py + e.ny * T], [qx + e.nx * T, qy + e.ny * T], [qx - e.nx * T, qy - e.ny * T], [px - e.nx * T, py - e.ny * T]];
      const xs = q.map(v => v[0]), ys = q.map(v => v[1]);
      prisms.push({ q, x0: Math.min(...xs), x1: Math.max(...xs), y0: Math.min(...ys), y1: Math.max(...ys), z0, z1, c: col, cls, ...extra });
    }
  };
  const edgesOf = new Map(rooms.map(r => [r, roomEdges(r)]));
  // Hohe Außenwand, wenn die Wand vom Betrachter weg zeigt (hinten); gemeinsame Wände zeichnet der Raum, für den sie hinten liegt.
  const tallSide = e => e.nx + e.ny < 0.05;
  const owns = e => e.nx + e.ny < -1e-6 || (Math.abs(e.nx + e.ny) <= 1e-6 && e.nx < 0);
  for (const r of rooms) {
    const cls = `ri r-${r.area}`;
    for (const e of edgesOf.get(r)) {
      const shared = [];
      for (const o of rooms) {
        if (o === r) continue;
        for (const f of edgesOf.get(o)) {
          if (f.ux * e.ux + f.uy * e.uy > -0.999 || !onLine(e, f.a) || !onLine(e, f.b)) continue;
          const ta = proj(e, f.a), tb = proj(e, f.b), a = Math.max(0, Math.min(ta, tb)), b = Math.min(e.len, Math.max(ta, tb));
          if (b - a > 0.02) shared.push({ a, b, other: o });
        }
      }
      shared.sort((p, q) => p.a - q.a);
      const pieces = subtract(0, e.len, shared).map(([a, b]) => ({ a, b, outer: true }));
      if (owns(e)) for (const p of shared) if (!(r.aussen && p.other.aussen)) pieces.push({ a: p.a, b: p.b, outer: false });
      for (const pc of pieces) {
        let kind = "low";
        if (pc.outer) kind = r.aussen ? "rail" : tallSide(e) ? "tall" : "low";
        const H = kind === "tall" ? WALL_H : kind === "rail" ? RAIL_H : WALL_LOW;
        const a = pc.a - (pc.a < 0.01 ? T : 0), b = pc.b + (pc.b > e.len - 0.01 ? T : 0);
        const cuts = opens.filter(o => onLine(e, o.p) && onLine(e, o.q))
          .map(o => { const ta = proj(e, o.p), tb = proj(e, o.q); return { ...o, a: Math.min(ta, tb), b: Math.max(ta, tb) }; })
          .filter(o => o.b > a && o.a < b).sort((p, q) => p.a - q.a);
        for (const [s0, s1] of subtract(a, b, cuts)) {
          if (kind === "rail") wall(e, s0, s1, 0, H, cls, FC.glas, { o: 0.28, rail: true });
          else wall(e, s0, s1, 0, H, cls);
        }
        if (kind === "rail") continue;
        for (const o of cuts) {
          const s0 = Math.max(a, o.a), s1 = Math.min(b, o.b);
          if (o.t === "window") {
            if (kind === "tall") {
              wall(e, s0, s1, 0, 0.9, cls);
              wall(e, s0, s1, 2.2, H, cls);
              wall(e, s0, s1, 0.9, 2.2, `${cls} gl`, FC.glas, { o: 0.45, ent: o.entity });
            } else {
              wall(e, s0, s1, 0, H, cls);
              wall(e, s0, s1, H, H + 0.05, `${cls} gl`, FC.glas, { o: 0.8, ent: o.entity });
            }
          } else if (kind === "tall") wall(e, s0, s1, 2.1, H, cls);
          else if (o.entity) wall(e, s0, s1, 0, 0.02, `${cls} gl`, "#8e8a84", { ent: o.entity });
        }
      }
    }
    // Bodenplatte mit Belag
    const look = FLOOR_LOOK[r.boden] || FLOOR_LOOK.holz;
    slabs.push({ x0: r.x, y0: r.y, x1: r.x + r.w, y1: r.y + r.d, z0: -SLAB, z1: 0, c: "#d9d4cb", top: look.c, cls, room: r, look, ...(r.pts ? { q: roomPts(r) } : {}) });
  }
  // Möbel: Zugehörigkeit nach Mittelpunkt
  for (const it of plan.items || []) {
    const cx = it.x + it.w / 2, cy = it.y + it.d / 2;
    const r = rooms.find(x => inRoom(x, cx, cy));
    if (opts.only && !r) continue;
    for (const b of itemBoxes(it)) prisms.push({ ...b, cls: r ? `ri r-${r.area}` : "" });
  }
  // Ansichtsbereich
  let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
  for (const b of [...slabs, ...prisms]) {
    const s = screenBox(b);
    minX = Math.min(minX, s[0]); minY = Math.min(minY, s[1]); maxX = Math.max(maxX, s[2]); maxY = Math.max(maxY, s[3]);
  }
  if (!isFinite(minX)) { minX = 0; minY = 0; maxX = 100; maxY = 60; }
  const pad = 14, vb = [minX - pad, minY - pad, maxX - minX + 2 * pad, maxY - minY + 2 * pad];

  const out = [];
  out.push(`<defs><filter id="${uid}b" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="5"/></filter>`);
  for (const r of rooms) out.push(`<clipPath id="${uid}c${r.area}"><polygon points="${pts(roomPts(r).map(([x, y]) => [x, y, 0]))}"/></clipPath>`);
  const lights = opts.lights || [];
  lights.forEach((l, i) => out.push(`<radialGradient id="${uid}g${i}"><stop offset="0" class="gs" stop-opacity=".95"/><stop offset=".45" class="gs" stop-opacity=".38"/><stop offset="1" class="gs" stop-opacity="0"/></radialGradient>`));
  out.push(`</defs>`);
  // Dunkle Räume: eine Regel je Raum, eingeschaltet über eine Klasse am SVG
  out.push(`<style>${rooms.map(r => `.dk-${r.area} .r-${r.area}`).join(",") || ".x"}{filter:brightness(.42) saturate(.7)}</style>`);
  // Bodenplatten
  for (const s of depthSort(slabs)) {
    out.push(boxSvg(s, s.cls));
    const { room: r, look } = s;
    if (look.step) {
      const ln = [];
      if (look.dir.includes("x")) for (let y = r.y + look.step; y < r.y + r.d - 0.01; y += look.step) ln.push([[r.x, y, 0], [r.x + r.w, y, 0]]);
      if (look.dir.includes("y") || look.dir === "xy") for (let x = r.x + look.step; x < r.x + r.w - 0.01; x += look.step) ln.push([[x, r.y, 0], [x, r.y + r.d, 0]]);
      if (look.dir === "x") {
        // versetzte Stöße der Dielen
        let k = 0;
        for (let y = r.y; y < r.y + r.d - 0.01; y += look.step, k++) for (let x = r.x + 0.4 + (k % 3) * 0.45; x < r.x + r.w - 0.05; x += 1.35) ln.push([[x, y, 0], [x, Math.min(y + look.step, r.y + r.d), 0]]);
      }
      out.push(`<path class="${s.cls}" d="${ln.map(([p, q]) => { const [a, b] = P(...p), [c, d] = P(...q); return `M${a.toFixed(1)} ${b.toFixed(1)}L${c.toFixed(1)} ${d.toFixed(1)}`; }).join("")}" stroke="${look.line}" stroke-width=".6" stroke-opacity=".55" fill="none"${r.pts ? ` clip-path="url(#${uid}c${r.area})"` : ""}/>`);
    }
  }
  // Lichtschein auf dem Boden
  lights.forEach((l, i) => {
    const r = rooms.find(x => x.area === l.area);
    if (!r) return;
    if (l.led && !r.aussen) {
      const z = 0.04, m = 0.12;
      if (r.pts) {
        // LED-Streifen an den hinteren Wänden, leicht nach innen versetzt
        const [cx, cy] = roomCenter(r), rp = roomPts(r);
        const inner = rp.map(([x, y]) => { const dx = cx - x, dy = cy - y, L = Math.hypot(dx, dy) || 1; return [x + dx / L * m, y + dy / L * m]; });
        const d = roomEdges(r).filter(e => e.nx + e.ny < 0.05).map(e => {
          const [a, b] = P(...inner[e.i], z), [c, dd] = P(...inner[(e.i + 1) % inner.length], z);
          return `M${a.toFixed(1)} ${b.toFixed(1)}L${c.toFixed(1)} ${dd.toFixed(1)}`;
        }).join("");
        if (d) out.push(`<path class="gl-l" data-l="${i}" d="${d}" fill="none" stroke-width="7" stroke-linecap="round" filter="url(#${uid}b)" opacity="0" clip-path="url(#${uid}c${r.area})"/>`);
        return;
      }
      const line = pts([[r.x + m, r.y + r.d - m, z], [r.x + m, r.y + m, z], [r.x + r.w - m, r.y + m, z]]);
      out.push(`<polyline class="gl-l" data-l="${i}" points="${line}" fill="none" stroke-width="7" stroke-linecap="round" filter="url(#${uid}b)" opacity="0" clip-path="url(#${uid}c${r.area})"/>`);
      return;
    }
    const R = Math.min(2.6, Math.max(1.2, Math.min(r.w, r.d) * 0.6));
    const [cx, cy] = P(l.x, l.y, 0);
    out.push(`<ellipse class="gl-l" data-l="${i}" cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" rx="${(Math.SQRT2 * ISO_C * R * ISO_S).toFixed(1)}" ry="${(Math.SQRT2 * 0.5 * R * ISO_S).toFixed(1)}" fill="url(#${uid}g${i})" opacity="0" clip-path="url(#${uid}c${r.area})" style="mix-blend-mode:screen"/>`);
  });
  // Warnung je Raum
  for (const r of rooms) out.push(`<polygon class="al" fill="transparent" data-room="${r.area}" points="${pts(roomPts(r).map(([x, y]) => [x, y, 0]))}"/>`);
  // Wände, Fenster, Möbel
  for (const b of depthSort(prisms)) {
    let cls = b.cls || "";
    out.push(b.ent ? boxSvg(b, cls).replace("<g ", `<g data-e="${b.ent}" `) : boxSvg(b, cls));
  }
  // Klickflächen
  if (opts.hit) for (const r of rooms) out.push(`<polygon class="hit" fill="transparent" data-room="${r.area}" points="${pts(roomPts(r).map(([x, y]) => [x, y, 0]))}"/>`);
  return { svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb.map(n => n.toFixed(1)).join(" ")}" preserveAspectRatio="xMidYMid meet">${out.join("")}</svg>`, vb };
}

/** Prozentlage eines Punkts im Ansichtsbereich (für Symbole und Beschriftungen über der Zeichnung). */
function isoPct(vb, x, y, z) {
  const [u, v] = P(x, y, z);
  return [((u - vb[0]) / vb[2]) * 100, ((v - vb[1]) / vb[3]) * 100];
}

/** Teil-Grundriss für einen einzelnen Raum (Raum-Fenster, Filteransicht). */
function roomSubPlan(plan, area) {
  const r = plan.rooms.find(x => x.area === area);
  if (!r) return null;
  return {
    rooms: [r], openings: plan.openings.filter(o => o.area === area),
    items: plan.items.filter(it => inRoom(r, it.x + it.w / 2, it.y + it.d / 2)),
    devices: Object.fromEntries(Object.entries(plan.devices).filter(([, p]) => inRoom(r, ...p))),
  };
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

/** Gemeinsame Regeln der isometrischen Zeichnung (Karte und Raum-Fenster). */
const ISO_STYLE = `
.iso{position:relative;background:radial-gradient(ellipse at 50% 35%,color-mix(in srgb,var(--sg-color-stage,${STAGE_BG}) 86%,#ffffff),var(--sg-color-stage,${STAGE_BG}) 72%);border-radius:12px;overflow:hidden;color:#eef2f6}
.iso .flaeche{position:relative;margin:0 auto}
.iso svg{display:block;width:100%;height:auto}
.iso .ri{transition:filter .8s ease}
.iso .gl-l{transition:opacity .8s ease}
.iso .al{fill:var(--sg-color-error,#db4437);opacity:0;pointer-events:none}
.iso .al.an{animation:sg-al 1.4s ease-in-out infinite}
.iso .hit{fill:transparent;cursor:pointer}
.iso g.auf polygon{fill:#ed8c2a;fill-opacity:.9}
.iso svg g.auf{filter:none}
.iso .lage{position:absolute;inset:0;pointer-events:none}
.iso .lage>*{pointer-events:auto}
.iso .lage .wetter{position:absolute;inset:auto;pointer-events:none}
.rl{position:absolute;transform:translate(-50%,-50%);display:flex;align-items:center;gap:4px;padding:2px 8px 2px 6px;border-radius:99px;background:rgba(18,24,32,.74);color:#eef2f6;border:1px solid rgba(255,255,255,.2);font:inherit;font-size:12px;cursor:pointer;white-space:nowrap;max-width:44%;box-shadow:0 2px 6px rgba(0,0,0,.35)}
.rl ha-icon{--mdc-icon-size:14px;opacity:.85}
.rl .n{font-weight:600;overflow:hidden;text-overflow:ellipsis;min-width:0}
.rl .wert{font-size:11px;padding:0 5px}
.rl.alarm{background:var(--sg-color-error,#db4437)}
.rl.blitz{outline:2px solid var(--sg-color-warning,#ed8c2a);outline-offset:2px}
@container sg (max-width:560px){.rl .wert{display:none}.rl{font-size:11px;padding:1px 6px}}
@keyframes sg-al{0%,100%{opacity:.1}50%{opacity:.5}}
`;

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
.kopfzeile h3{margin:0;font-size:16px;font-weight:500;flex:1 1 110px;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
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
${ISO_STYLE}
.iso.etage{padding:6px 4px}
.kachel .iso{border-radius:0}
.mk{position:absolute;transform:translate(-50%,-50%);width:clamp(24px,3.8cqw,34px);height:clamp(24px,3.8cqw,34px);border-radius:50%;border:2px solid rgba(255,255,255,.55);background:var(--sg-color-marker);color:#f4f6f8;display:flex;align-items:center;justify-content:center;padding:0;cursor:pointer;box-shadow:0 2px 6px rgba(0,0,0,.45);transition:background .3s,border-color .3s,transform .15s}
.mk ha-icon,.mk ha-state-icon{--mdc-icon-size:clamp(14px,2.2cqw,18px);pointer-events:none}
.mk:hover{transform:translate(-50%,-50%) scale(1.12)}
.mk.an{background:var(--c,var(--sg-color-glow));border-color:#fff;color:#1a231c}
.mk.offen{background:var(--sg-color-warning);border-color:#fff;color:#1a231c}
.mk.bewegung{background:var(--sg-color-info);border-color:#fff}
.mk.alarm{background:var(--sg-color-error);border-color:#fff;animation:sg-mk 1s ease-in-out infinite}
.mk.weg{opacity:.45;border-style:dashed}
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
.stock .iso.mini{width:190px;flex:none;border-radius:10px;pointer-events:none}
.stock .iso.mini.leer{height:90px;display:flex;align-items:center;justify-content:center;color:#cfd6de}
@container sg (max-width:480px){.stock .iso.mini{width:120px}}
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
.fbild{position:relative;width:100%;background:${STAGE_BG};overflow:hidden;flex:none;display:flex;justify-content:center}
.fbild .iso{width:100%;border-radius:0}
${ISO_STYLE}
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
   und setzt je Raum Außenbereich und Ausblenden. Nur für Administratoren;
   die Befehle selbst prüft Home Assistant ebenfalls. Eingesetzt im Reiter „Einstellungen“ und im Karten-Editor. */

const VERWALTUNG_TEXTE = {
  de: {
    v_title: "Etagen und Räume", v_hint: "Das sind die Etagen und Bereiche von Home Assistant. Was du hier anlegst oder änderst, gilt überall in Home Assistant.",
    v_floor_new: "Neue Etage", v_floor_name: "Name der Etage", v_level: "Ebene", v_level_hint: "0 = Erdgeschoss, 1 = 1. OG, -1 = Keller",
    v_add_floor: "Etage anlegen", v_room_new: "Neuer Raum", v_add_room: "Raum anlegen", v_no_floor: "Ohne Etage",
    v_edit: "Bearbeiten", v_save: "Speichern", v_cancel: "Abbrechen", v_delete: "Löschen", v_sure: "Wirklich löschen?",
    v_floor_del_hint: "Die Räume dieser Etage bleiben erhalten und stehen danach unter „Ohne Etage“.",
    v_move: "Etage", v_name_missing: "Bitte einen Namen eingeben.",
    v_done: "Gespeichert", v_failed: "Fehlgeschlagen: {e}", v_rooms_none: "Noch keine Räume auf dieser Etage.",
    v_devices: "Geräte ordnest du in Home Assistant dem Bereich zu (Gerät öffnen → Bereich). Sie erscheinen dann automatisch im Raum.",
    v_admin: "Nur Administratoren können Etagen und Räume ändern.", v_close: "Fertig", v_options: "Optionen",
  },
  en: {
    v_title: "Floors and rooms", v_hint: "These are Home Assistant's floors and areas. Whatever you create or change here applies everywhere in Home Assistant.",
    v_floor_new: "New floor", v_floor_name: "Floor name", v_level: "Level", v_level_hint: "0 = ground floor, 1 = first floor, -1 = basement",
    v_add_floor: "Add floor", v_room_new: "New room", v_add_room: "Add room", v_no_floor: "No floor",
    v_edit: "Edit", v_save: "Save", v_cancel: "Cancel", v_delete: "Delete", v_sure: "Really delete?",
    v_floor_del_hint: "The rooms of this floor are kept and then appear under “No floor”.",
    v_move: "Floor", v_name_missing: "Please enter a name.",
    v_done: "Saved", v_failed: "Failed: {e}", v_rooms_none: "No rooms on this floor yet.",
    v_devices: "Assign devices to the area in Home Assistant (open the device → area). They then appear in the room automatically.",
    v_admin: "Only administrators can change floors and rooms.", v_close: "Done", v_options: "Options",
  },
  nl: {
    v_title: "Verdiepingen en ruimtes", v_hint: "Dit zijn de verdiepingen en ruimtes van Home Assistant. Wat je hier aanmaakt of wijzigt, geldt overal in Home Assistant.",
    v_floor_new: "Nieuwe verdieping", v_floor_name: "Naam van de verdieping", v_level: "Niveau", v_level_hint: "0 = begane grond, 1 = eerste verdieping, -1 = kelder",
    v_add_floor: "Verdieping aanmaken", v_room_new: "Nieuwe ruimte", v_add_room: "Ruimte aanmaken", v_no_floor: "Zonder verdieping",
    v_edit: "Bewerken", v_save: "Opslaan", v_cancel: "Annuleren", v_delete: "Verwijderen", v_sure: "Echt verwijderen?",
    v_floor_del_hint: "De ruimtes van deze verdieping blijven bestaan en staan daarna onder „Zonder verdieping”.",
    v_move: "Verdieping", v_name_missing: "Vul een naam in.",
    v_done: "Opgeslagen", v_failed: "Mislukt: {e}", v_rooms_none: "Nog geen ruimtes op deze verdieping.",
    v_devices: "Wijs apparaten in Home Assistant toe aan de ruimte (apparaat openen → ruimte). Ze verschijnen dan automatisch in de ruimte.",
    v_admin: "Alleen beheerders kunnen verdiepingen en ruimtes wijzigen.", v_close: "Klaar", v_options: "Opties",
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
.vw-raum>ha-icon{--mdc-icon-size:20px;color:var(--secondary-text-color,#666)}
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
.vw-optionen{flex-basis:100%;display:flex;gap:14px;flex-wrap:wrap;font-size:14px;align-items:center}
.vw-optionen label{display:inline-flex;gap:6px;align-items:center}
`;

class GrundrissVerwaltung {
  /** host: { hass(), lang(), layout(), saveRoom(areaId, room), toast(text, err), refresh() } */
  constructor(host) {
    this.host = host;
    this.edit = null;        // "floor:<id>" oder "room:<id>" beim Umbenennen
    this.options = null;     // area_id mit offenen Optionen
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
    row.append(icon(area.icon || "mdi:texture-box"));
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
        h("button", { class: "btn", "data-fk": `ropt-${area.area_id}`, title: this.t("v_options"), "aria-label": this.t("v_options"), onclick: () => { this.options = this.options === area.area_id ? null : area.area_id; this.host.refresh(); } }, icon("mdi:tune-variant")),
        this.deleteButton(key, () => this.ws({ type: "config/area_registry/delete", area_id: area.area_id })));
    }
    if (this.options === area.area_id) row.append(this.renderOptions(area));
    return row;
  }

  renderOptions(area) {
    const cfg = { ...(this.host.layout()?.rooms?.[area.area_id] || {}) };
    const opts = h("div", { class: "vw-optionen" });
    const check = (k, label, val) => {
      const box = h("input", { type: "checkbox", ".checked": !!val, "data-fk": `o-${area.area_id}-${k}` });
      box.addEventListener("change", async () => { await this.host.saveRoom(area.area_id, { ...cfg, [k]: box.checked }); this.host.refresh(); });
      return h("label", {}, box, label);
    };
    opts.append(check("outdoor", this.t("outdoor"), cfg.outdoor ?? OUTDOOR_RE.test(String(area.name).toLowerCase())),
      check("hidden", this.t("hidden_room"), cfg.hidden),
      h("button", { class: "btn primary", onclick: () => { this.options = null; this.host.refresh(); } }, this.t("v_close")));
    return opts;
  }
}

/* ------------------------------------------------------------------ Grundriss-Editor
   Vollbild-Fenster zum Anordnen der Räume einer Etage: Räume verschieben und in der Größe ändern, Möbel, Türen und
   Fenster setzen, Geräte platzieren. Daneben die isometrische Vorschau. Gespeichert wird erst mit „Speichern“
   (WebSocket smarter_grundriss/set_plan, nur Administratoren; ohne Integration im Browser). */

const PLAN_TEXTE = {
  de: {
    pe_draw: "Form frei zeichnen", pe_draw_title: "Raum frei zeichnen", pe_draw_hint: "Tippe die Ecken des Raums nacheinander in den Plan. Zum Schließen tippst du auf den ersten Punkt, tippst den letzten Punkt doppelt oder nimmst „Fertig“. Wände rasten waagerecht und senkrecht ein und an Ecken anderer Räume. Schräge Wände entstehen, wenn du schräg weiterklickst.", pe_draw_done: "Fertig", pe_draw_undo: "Letzten Punkt entfernen", pe_draw_cancel: "Abbrechen", pe_draw_min: "Ein Raum braucht mindestens drei Ecken.", pe_draw_points: "Ecken: {n}",
    pe_edit_corners: "Ecken frei bearbeiten", pe_to_rect: "Zurück zum Rechteck", pe_area_size: "Fläche", pe_corner: "Ecke {n}", pe_corner_delete: "Ecke löschen", pe_poly_hint: "Ecken ziehen verschiebt sie. Die Punkte in der Mitte der Wände fügen eine Ecke hinzu. Eine gewählte Ecke löschst du mit Entf.", pe_wall: "Wand", pe_dirs: "N,NO,O,SO,S,SW,W,NW",
    pe_plans: "Gespeicherte Grundrisse", pe_link: "Bereich in Home Assistant", pe_link_hint: "Jeder Raum im Grundriss ist ein Bereich in Home Assistant. Name und Etage änderst du hier direkt dort.", pe_area_name: "Name des Bereichs", pe_area: "Verknüpfter Bereich (tauscht die Fläche)", pe_area_floor: "Etage des Bereichs", pe_pos_x: "Abstand links (m)", pe_pos_y: "Abstand hinten (m)", pe_size_hint: "Maße in Metern eintippen und mit Enter bestätigen, oder im Plan an den orangefarbenen Griffen ziehen.", pe_floor_size: "Maße der Etage", pe_floor_size_hint: "Außenmaße aller Räume zusammen. Neue Werte vergrößern oder verkleinern alle Räume anteilig, Möbel und Geräte wandern mit.", pe_help: "Bedienung", pe_fetch_area: "Vorhandenen Bereich hierher holen …", pe_fetch_hint: "Bereich aus Home Assistant auf diese Etage holen", pe_overlap: "Rot markierte Räume überschneiden sich. Schiebe sie auseinander, damit die Wände sauber gezeichnet werden.", pe_title: "Grundriss bearbeiten", pe_open: "Grundriss-Editor öffnen", pe_edit: "Bearbeiten",
    pe_hint: "Ordne die Räume jeder Etage an, setze Türen, Fenster und Möbel und lege fest, wo die Geräte im Raum stehen. Die Karte zeichnet daraus die isometrische Ansicht.",
    pe_local: "Die Integration ist nicht eingerichtet. Der Grundriss wird nur in diesem Browser gespeichert.",
    pe_auto_hint: "Die Räume sind automatisch angeordnet. Im Grundriss-Editor ordnest du sie selbst an.",
    pe_floor: "Etage", pe_rooms: "Räume", pe_furniture: "Möbel", pe_openings: "Türen und Fenster", pe_preview: "Vorschau",
    pe_auto: "Automatisch anordnen", pe_discard: "Verwerfen", pe_save: "Speichern", pe_close: "Schließen",
    pe_unsaved: "Ungespeicherte Änderungen. Nochmal tippen zum Verwerfen.", pe_save_first: "Erst speichern oder verwerfen.",
    pe_saved: "Grundriss gespeichert", pe_none: "Tippe einen Raum, ein Möbelstück, eine Tür, ein Fenster oder ein Gerät an. Ziehen verschiebt, die Ecke unten rechts eines Raums ändert die Größe. Schräge Wände: Raum wählen, dann „Form frei zeichnen“ oder „Ecken frei bearbeiten“. Tasten: Entf löscht, R dreht, Pfeile verschieben.",
    pe_room: "Raum", pe_floor_type: "Boden", pe_outdoor: "Außenbereich (Geländer, Wetter)", pe_width: "Breite (m)", pe_depth: "Tiefe (m)",
    pe_add_door: "Tür", pe_add_window: "Fenster", pe_side: "Wand", pe_side_n: "hinten rechts (Nord)", pe_side_e: "vorne rechts (Ost)", pe_side_s: "vorne links (Süd)", pe_side_w: "hinten links (West)",
    pe_furnish: "Passend einrichten", pe_clear: "Möbel entfernen", pe_devices: "Geräte in diesem Raum", pe_no_devices: "Diesem Bereich sind keine Geräte zugeordnet.",
    pe_rotate: "Drehen", pe_copy: "Kopieren", pe_delete: "Löschen", pe_type: "Art", pe_door: "Tür", pe_window: "Fenster",
    pe_pos: "Lage auf der Wand", pe_sensor: "Sensor", pe_no_sensor: "Kein Sensor", pe_device: "Gerät", pe_auto_pos: "Automatisch platzieren",
    pe_pick_room: "Wähle zuerst einen Raum aus.", pe_new_room: "Neuer Raum auf dieser Etage", pe_add_room: "Anlegen", pe_hidden: "ausgeblendet",
    pe_limit: "Grenze erreicht.", pe_zoom_in: "Vergrößern", pe_zoom_out: "Verkleinern", pe_no_rooms: "Auf dieser Etage gibt es noch keine Räume. Lege unten einen an.",
    pe_floors_none: "Lege zuerst unter „Etagen und Räume“ eine Etage an.",
    fl_holz: "Holz", fl_fliese: "Fliesen", fl_beton: "Beton", fl_terrasse: "Terrassendielen", fl_teppich: "Teppich",
  },
  en: {
    pe_draw: "Draw shape freely", pe_draw_title: "Draw room freely", pe_draw_hint: "Tap the corners of the room one after another in the plan. To close it, tap the first point, tap the last point twice or use “Done”. Walls snap horizontally and vertically and to corners of other rooms. Tap at an angle for sloped walls.", pe_draw_done: "Done", pe_draw_undo: "Remove last point", pe_draw_cancel: "Cancel", pe_draw_min: "A room needs at least three corners.", pe_draw_points: "Corners: {n}",
    pe_edit_corners: "Edit corners freely", pe_to_rect: "Back to rectangle", pe_area_size: "Area", pe_corner: "Corner {n}", pe_corner_delete: "Delete corner", pe_poly_hint: "Drag corners to move them. The dots in the middle of the walls add a corner. Delete a selected corner with Del.", pe_wall: "Wall", pe_dirs: "N,NE,E,SE,S,SW,W,NW",
    pe_plans: "Saved floor plans", pe_link: "Area in Home Assistant", pe_link_hint: "Every room in the floor plan is an area in Home Assistant. Name and floor changed here are changed there directly.", pe_area_name: "Area name", pe_area: "Linked area (swaps the space)", pe_area_floor: "Floor of the area", pe_pos_x: "Distance left (m)", pe_pos_y: "Distance back (m)", pe_size_hint: "Type the size in metres and press Enter, or drag the orange handles in the plan.", pe_floor_size: "Floor size", pe_floor_size_hint: "Outer size of all rooms together. New values enlarge or shrink all rooms proportionally, furniture and devices move along.", pe_help: "How to use", pe_fetch_area: "Bring an existing area here …", pe_fetch_hint: "Move an area from Home Assistant to this floor", pe_overlap: "Rooms marked red overlap. Move them apart so the walls are drawn cleanly.", pe_title: "Edit floor plan", pe_open: "Open floor plan editor", pe_edit: "Edit",
    pe_hint: "Arrange the rooms of each floor, place doors, windows and furniture and set where the devices sit in the room. The card draws the isometric view from it.",
    pe_local: "The integration is not set up. The floor plan is only saved in this browser.",
    pe_auto_hint: "The rooms are arranged automatically. Arrange them yourself in the floor plan editor.",
    pe_floor: "Floor", pe_rooms: "Rooms", pe_furniture: "Furniture", pe_openings: "Doors and windows", pe_preview: "Preview",
    pe_auto: "Arrange automatically", pe_discard: "Discard", pe_save: "Save", pe_close: "Close",
    pe_unsaved: "Unsaved changes. Tap again to discard.", pe_save_first: "Save or discard first.",
    pe_saved: "Floor plan saved", pe_none: "Tap a room, a piece of furniture, a door, a window or a device. Dragging moves it, the bottom right corner of a room changes its size. Sloped walls: select a room, then “Draw shape freely” or “Edit corners freely”. Keys: Del deletes, R rotates, arrows move.",
    pe_room: "Room", pe_floor_type: "Floor", pe_outdoor: "Outdoor area (railing, weather)", pe_width: "Width (m)", pe_depth: "Depth (m)",
    pe_add_door: "Door", pe_add_window: "Window", pe_side: "Wall", pe_side_n: "back right (north)", pe_side_e: "front right (east)", pe_side_s: "front left (south)", pe_side_w: "back left (west)",
    pe_furnish: "Furnish to match", pe_clear: "Remove furniture", pe_devices: "Devices in this room", pe_no_devices: "No devices are assigned to this area.",
    pe_rotate: "Rotate", pe_copy: "Copy", pe_delete: "Delete", pe_type: "Type", pe_door: "Door", pe_window: "Window",
    pe_pos: "Position on the wall", pe_sensor: "Sensor", pe_no_sensor: "No sensor", pe_device: "Device", pe_auto_pos: "Place automatically",
    pe_pick_room: "Select a room first.", pe_new_room: "New room on this floor", pe_add_room: "Add", pe_hidden: "hidden",
    pe_limit: "Limit reached.", pe_zoom_in: "Zoom in", pe_zoom_out: "Zoom out", pe_no_rooms: "There are no rooms on this floor yet. Add one below.",
    pe_floors_none: "Create a floor under “Floors and rooms” first.",
    fl_holz: "Wood", fl_fliese: "Tiles", fl_beton: "Concrete", fl_terrasse: "Decking", fl_teppich: "Carpet",
  },
  nl: {
    pe_draw: "Vorm vrij tekenen", pe_draw_title: "Ruimte vrij tekenen", pe_draw_hint: "Tik de hoeken van de ruimte na elkaar in de plattegrond. Sluiten: tik op het eerste punt, tik het laatste punt twee keer of kies „Klaar”. Wanden klikken horizontaal en verticaal vast en aan hoeken van andere ruimtes. Tik schuin verder voor schuine wanden.", pe_draw_done: "Klaar", pe_draw_undo: "Laatste punt verwijderen", pe_draw_cancel: "Annuleren", pe_draw_min: "Een ruimte heeft minstens drie hoeken nodig.", pe_draw_points: "Hoeken: {n}",
    pe_edit_corners: "Hoeken vrij bewerken", pe_to_rect: "Terug naar rechthoek", pe_area_size: "Oppervlakte", pe_corner: "Hoek {n}", pe_corner_delete: "Hoek verwijderen", pe_poly_hint: "Sleep hoeken om ze te verplaatsen. De punten midden op de wanden voegen een hoek toe. Een gekozen hoek verwijder je met Del.", pe_wall: "Wand", pe_dirs: "N,NO,O,ZO,Z,ZW,W,NW",
    pe_plans: "Opgeslagen plattegronden", pe_link: "Ruimte in Home Assistant", pe_link_hint: "Elke ruimte in de plattegrond is een ruimte in Home Assistant. Naam en verdieping wijzig je hier direct daar.", pe_area_name: "Naam van de ruimte", pe_area: "Gekoppelde ruimte (wisselt het vlak)", pe_area_floor: "Verdieping van de ruimte", pe_pos_x: "Afstand links (m)", pe_pos_y: "Afstand achter (m)", pe_size_hint: "Typ de maten in meters en druk op Enter, of sleep aan de oranje grepen in de plattegrond.", pe_floor_size: "Maten van de verdieping", pe_floor_size_hint: "Buitenmaten van alle ruimtes samen. Nieuwe waarden vergroten of verkleinen alle ruimtes naar verhouding, meubels en apparaten schuiven mee.", pe_help: "Bediening", pe_fetch_area: "Bestaande ruimte hierheen halen …", pe_fetch_hint: "Ruimte uit Home Assistant naar deze verdieping halen", pe_overlap: "Rood gemarkeerde ruimtes overlappen. Schuif ze uit elkaar zodat de wanden netjes worden getekend.", pe_title: "Plattegrond bewerken", pe_open: "Plattegrond-editor openen", pe_edit: "Bewerken",
    pe_hint: "Rangschik de ruimtes van elke verdieping, plaats deuren, ramen en meubels en bepaal waar de apparaten in de ruimte staan. De kaart tekent daaruit de isometrische weergave.",
    pe_local: "De integratie is niet ingesteld. De plattegrond wordt alleen in deze browser opgeslagen.",
    pe_auto_hint: "De ruimtes zijn automatisch gerangschikt. In de plattegrond-editor rangschik je ze zelf.",
    pe_floor: "Verdieping", pe_rooms: "Ruimtes", pe_furniture: "Meubels", pe_openings: "Deuren en ramen", pe_preview: "Voorbeeld",
    pe_auto: "Automatisch rangschikken", pe_discard: "Verwerpen", pe_save: "Opslaan", pe_close: "Sluiten",
    pe_unsaved: "Niet-opgeslagen wijzigingen. Tik nogmaals om te verwerpen.", pe_save_first: "Eerst opslaan of verwerpen.",
    pe_saved: "Plattegrond opgeslagen", pe_none: "Tik op een ruimte, een meubelstuk, een deur, een raam of een apparaat. Slepen verplaatst, de hoek rechtsonder van een ruimte wijzigt de grootte. Schuine wanden: kies een ruimte, dan „Vorm vrij tekenen” of „Hoeken vrij bewerken”. Toetsen: Del verwijdert, R draait, pijlen verplaatsen.",
    pe_room: "Ruimte", pe_floor_type: "Vloer", pe_outdoor: "Buitenruimte (reling, weer)", pe_width: "Breedte (m)", pe_depth: "Diepte (m)",
    pe_add_door: "Deur", pe_add_window: "Raam", pe_side: "Wand", pe_side_n: "achter rechts (noord)", pe_side_e: "voor rechts (oost)", pe_side_s: "voor links (zuid)", pe_side_w: "achter links (west)",
    pe_furnish: "Passend inrichten", pe_clear: "Meubels verwijderen", pe_devices: "Apparaten in deze ruimte", pe_no_devices: "Aan deze ruimte zijn geen apparaten toegewezen.",
    pe_rotate: "Draaien", pe_copy: "Kopiëren", pe_delete: "Verwijderen", pe_type: "Soort", pe_door: "Deur", pe_window: "Raam",
    pe_pos: "Positie op de wand", pe_sensor: "Sensor", pe_no_sensor: "Geen sensor", pe_device: "Apparaat", pe_auto_pos: "Automatisch plaatsen",
    pe_pick_room: "Kies eerst een ruimte.", pe_new_room: "Nieuwe ruimte op deze verdieping", pe_add_room: "Aanmaken", pe_hidden: "verborgen",
    pe_limit: "Limiet bereikt.", pe_zoom_in: "Inzoomen", pe_zoom_out: "Uitzoomen", pe_no_rooms: "Op deze verdieping zijn nog geen ruimtes. Maak er hieronder een aan.",
    pe_floors_none: "Maak eerst onder „Verdiepingen en ruimtes” een verdieping aan.",
    fl_holz: "Hout", fl_fliese: "Tegels", fl_beton: "Beton", fl_terrasse: "Vlonder", fl_teppich: "Tapijt",
  },
};
const FURNITURE_NAMES = {
  de: { sofa: "Sofa", sessel: "Sessel", bett: "Bett", nachttisch: "Nachttisch", schrank: "Schrank", regal: "Regal", tisch: "Esstisch", couchtisch: "Couchtisch", teppich: "Teppich", tvboard: "TV-Board", zeile: "Küchenzeile", insel: "Kochinsel", kuehlschrank: "Kühlschrank", schreibtisch: "Schreibtisch", stuhl: "Stuhl", pflanze: "Pflanze", waermepumpe: "Wärmepumpe", speicher: "Speicher", waschmaschine: "Waschmaschine", schaltschrank: "Schaltschrank", wanne: "Badewanne", dusche: "Dusche", wc: "WC", waschbecken: "Waschbecken", gartenstuhl: "Gartenstuhl", gartentisch: "Gartentisch", liege: "Liege", treppe: "Treppe" },
  en: { sofa: "Sofa", sessel: "Armchair", bett: "Bed", nachttisch: "Bedside table", schrank: "Wardrobe", regal: "Shelf", tisch: "Dining table", couchtisch: "Coffee table", teppich: "Rug", tvboard: "TV stand", zeile: "Kitchen units", insel: "Kitchen island", kuehlschrank: "Fridge", schreibtisch: "Desk", stuhl: "Chair", pflanze: "Plant", waermepumpe: "Heat pump", speicher: "Water tank", waschmaschine: "Washing machine", schaltschrank: "Distribution board", wanne: "Bathtub", dusche: "Shower", wc: "Toilet", waschbecken: "Washbasin", gartenstuhl: "Garden chair", gartentisch: "Garden table", liege: "Lounger", treppe: "Stairs" },
  nl: { sofa: "Bank", sessel: "Fauteuil", bett: "Bed", nachttisch: "Nachtkastje", schrank: "Kast", regal: "Boekenkast", tisch: "Eettafel", couchtisch: "Salontafel", teppich: "Vloerkleed", tvboard: "Tv-meubel", zeile: "Keukenblok", insel: "Kookeiland", kuehlschrank: "Koelkast", schreibtisch: "Bureau", stuhl: "Stoel", pflanze: "Plant", waermepumpe: "Warmtepomp", speicher: "Boiler", waschmaschine: "Wasmachine", schaltschrank: "Meterkast", wanne: "Bad", dusche: "Douche", wc: "Toilet", waschbecken: "Wastafel", gartenstuhl: "Tuinstoel", gartentisch: "Tuintafel", liege: "Ligstoel", treppe: "Trap" },
};
for (const l of Object.keys(PLAN_TEXTE)) Object.assign(I18N[l], PLAN_TEXTE[l]);

const PLAN_LIMITS = { rooms: 60, items: 400, openings: 200, devices: 500, size: 60 };
const ED_FLOOR_FILL = { holz: "#e7d3bb", fliese: "#e4e2de", beton: "#d2d2cf", terrasse: "#d9cbb8", teppich: "#ddd4c6" };
const KIND_FILL = { light: "#ffc864", switch: "#8fb5ff", cover: "#a7c4a0", climate: "#ff9b7a", media: "#b9a2ff", camera: "#9aa4b2", lock: "#d6b36a", vacuum: "#7fd0c6", opening: "#ed8c2a", motion: "#039be5", alarm: "#db4437" };

const EDITOR_STYLE = `
:host{all:initial}
.hinter{position:fixed;inset:0;z-index:10;background:rgba(0,0,0,.55);display:flex;font-family:var(--paper-font-body1_-_font-family,Roboto,sans-serif);color:var(--primary-text-color,#212121)}
.ed{background:var(--card-background-color,#fff);margin:auto;width:min(1400px,100%);height:min(920px,100%);border-radius:14px;display:grid;grid-template-rows:auto 1fr;overflow:hidden;box-shadow:0 10px 40px rgba(0,0,0,.5)}
@media (max-width:700px){.ed{border-radius:0;height:100%}}
header{display:flex;align-items:center;gap:8px;padding:10px 12px;border-bottom:1px solid var(--divider-color,#ddd);flex-wrap:wrap}
header b{font-size:17px;font-weight:500}
header .grow{flex:1}
header ha-icon{--mdc-icon-size:22px;color:var(--primary-color,#3b6642)}
.haupt{display:grid;grid-template-columns:230px minmax(0,1fr) 300px;min-height:0}
@media (max-width:1000px){.haupt{grid-template-columns:200px minmax(0,1fr)}.rechts{grid-column:1 / -1;border-left:0!important;border-top:1px solid var(--divider-color,#ddd)}}
@media (max-width:700px){.haupt{display:flex;flex-direction:column;overflow:auto}.flaeche{height:56vh;flex:none;order:1}.rechts{order:2}.links{order:3}.links,.rechts{flex:none;border:0!important;border-top:1px solid var(--divider-color,#ddd)!important;overflow:visible!important}header b{font-size:15px}}
.links,.rechts{overflow:auto;padding:10px;min-height:0}
.links{border-right:1px solid var(--divider-color,#ddd)}
.rechts{border-left:1px solid var(--divider-color,#ddd)}
h4{margin:12px 0 6px;font-size:13px;font-weight:600;text-transform:uppercase;letter-spacing:.04em;color:var(--secondary-text-color,#666)}
h4:first-child{margin-top:0}
.flaeche{position:relative;overflow:auto;background:#f4f5f3;min-height:0}
.flaeche svg{display:block;user-select:none;-webkit-user-select:none}
.flaeche [data-k]{touch-action:none}
.zoom{position:sticky;left:8px;top:8px;display:inline-flex;gap:4px;z-index:2;float:left;margin:8px}
.liste{display:flex;flex-direction:column;gap:2px}
.liste button{display:flex;align-items:center;gap:8px;text-align:left;font:inherit;font-size:14px;background:none;border:1px solid transparent;border-radius:6px;padding:5px 6px;cursor:pointer;color:inherit}
.liste button:hover{background:color-mix(in srgb,var(--primary-color,#3b6642) 8%,transparent)}
.liste button.an{border-color:#ed8c2a}
.liste button small{color:var(--secondary-text-color,#888);margin-left:auto}
.liste ha-icon{--mdc-icon-size:18px;color:var(--secondary-text-color,#666)}
.moebel{display:grid;grid-template-columns:repeat(auto-fill,minmax(92px,1fr));gap:4px}
.moebel button{display:flex;flex-direction:column;align-items:center;gap:2px;font:inherit;font-size:11px;padding:6px 2px;border:1px solid var(--divider-color,#ddd);border-radius:8px;background:none;color:inherit;cursor:pointer;text-align:center}
.moebel button:hover{border-color:var(--primary-color,#3b6642)}
.moebel ha-icon{--mdc-icon-size:22px}
.btn{font:inherit;font-size:14px;border-radius:6px;border:1px solid var(--divider-color,#ccc);background:none;color:inherit;padding:6px 12px;cursor:pointer;display:inline-flex;align-items:center;gap:6px}
.btn ha-icon{--mdc-icon-size:18px}
.btn.primary{background:#3b6642;border-color:#3b6642;color:#fff}
.btn.danger{border-color:var(--error-color,#db4437);color:var(--error-color,#db4437)}
.btn.small{font-size:12px;padding:3px 8px}
.btn.icon{padding:5px 7px}
.btn[disabled]{opacity:.45;cursor:default}
.zoom .btn{background:var(--card-background-color,#fff)}
.reihe{display:flex;gap:6px;flex-wrap:wrap;align-items:center;margin:6px 0}
label.feld{display:flex;flex-direction:column;gap:3px;margin:6px 0;font-size:12px;color:var(--secondary-text-color,#666)}
label.feld.halb{flex:1 1 90px}
select,input[type=text],input[type=number]{font:inherit;font-size:14px;padding:5px 8px;border-radius:6px;border:1px solid var(--divider-color,#ccc);background:var(--card-background-color,#fff);color:var(--primary-text-color,#212121);min-width:0}
input[type=range]{width:100%}
label.haken{display:flex;align-items:center;gap:8px;margin:8px 0;font-size:14px}
.hinweis{color:var(--secondary-text-color,#666);font-size:13px;line-height:1.45}
.vorschau{border-radius:10px;overflow:hidden;background:${STAGE_BG};margin-top:6px}
.vorschau svg{display:block;width:100%;height:auto}
.toast{position:fixed;left:50%;bottom:24px;transform:translateX(-50%);background:#323232;color:#fff;padding:10px 16px;border-radius:8px;z-index:20;max-width:90vw}
.toast.err{background:var(--error-color,#db4437)}
.r .boden{stroke:#5f554a;stroke-width:.06;cursor:move;stroke-linejoin:round}
.r.aus .boden{stroke-dasharray:.2 .12}
.r.versteckt{opacity:.45}
.r.ueber .boden{stroke:#db4437;stroke-width:.1;fill-opacity:.75}
.warn{color:var(--error-color,#db4437);font-size:13px;line-height:1.4;margin-bottom:8px}
.r text{font-size:.36px;fill:#3a332c;pointer-events:none;font-weight:600}
.sel .boden,.sel>rect,.sel>line,.sel>circle{stroke:#ed8c2a!important;stroke-width:.1!important}
.griff{fill:#ed8c2a;cursor:nwse-resize}
.kante{fill:#ed8c2a;fill-opacity:.85}
.kante.e,.kante.w{cursor:ew-resize}
.kante.n,.kante.s{cursor:ns-resize}
.r text.mass{font-size:.26px;font-weight:400;fill:#5f554a}
.r text.kl{font-size:.22px;font-weight:600;fill:#8a4d10}
.ecke{fill:#fff;stroke:#ed8c2a;stroke-width:.06;cursor:move}
.ecke.an{fill:#ed8c2a}
.neu{fill:#ed8c2a;fill-opacity:.5;cursor:copy}
.zeichnen polyline{fill:rgba(237,140,42,.15);stroke:#ed8c2a;stroke-width:.06;stroke-dasharray:.15 .1;pointer-events:none}
.zeichnen circle{fill:#ed8c2a;pointer-events:none}
.zeichnen circle.start{fill:#fff;stroke:#ed8c2a;stroke-width:.07}
.flaeche.zeichnet svg{cursor:crosshair}
.etagenmass rect{fill:none;stroke:#3b6642;stroke-width:.04;stroke-dasharray:.25 .15;pointer-events:none}
.etagenmass text{font-size:.3px;fill:#3b6642;font-weight:600;pointer-events:none}
.it rect{fill:rgba(80,86,96,.22);stroke:#505660;stroke-width:.03;cursor:move}
.it line{stroke:#505660;stroke-width:.08}
.it text{font-size:.22px;fill:#2f3338;pointer-events:none}
.op line{stroke-width:.2;stroke-linecap:butt;cursor:ew-resize}
.op.door line{stroke:#8a5a35}
.op.window line{stroke:#3d9be0}
.dv circle{stroke:#fff;stroke-width:.04;cursor:move}
.dv text{font-size:.2px;fill:#1a231c;pointer-events:none;font-weight:700}
.raster line{stroke:#dfe2dd;stroke-width:.02}
.raster line.m{stroke:#cfd3cd;stroke-width:.03}
`;

/** Überschneiden sich zwei Räume (Vielecke) wirklich? Gemeinsame Wände zählen nicht. */
function polyOverlap(A, B) {
  const pa = roomPts(A), pb = roomPts(B);
  const deep = (p, q) => p.some(([x, y]) => inPoly(q, x, y) && q.every((a, i) => distSeg(x, y, a, q[(i + 1) % q.length])[0] > 0.05));
  if (deep(pa, pb) || deep(pb, pa)) return true;
  const ca = roomCenter(A), cb = roomCenter(B);
  if (inPoly(pb, ...ca) || inPoly(pa, ...cb)) return true;
  const cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  for (let i = 0; i < pa.length; i++) for (let j = 0; j < pb.length; j++) {
    const a = pa[i], b = pa[(i + 1) % pa.length], c = pb[j], d = pb[(j + 1) % pb.length];
    const d1 = cr(c, d, a), d2 = cr(c, d, b), d3 = cr(a, b, c), d4 = cr(a, b, d);
    if (((d1 > 0.01 && d2 < -0.01) || (d1 < -0.01 && d2 > 0.01)) && ((d3 > 0.01 && d4 < -0.01) || (d3 < -0.01 && d4 > 0.01))) return true;
  }
  return false;
}

class GrundrissEditor {
  /** host: { hass(), lang(), layout(), model(), integration(), savePlan(floorId, plan), saveRoom(areaId, room), marke(key), toast? } */
  constructor(host) {
    this.host = host;
    this.el = null;
    this.floorId = null;
    this.plan = null;
    this.dirty = false;
    this.sel = null;
    this.zoom = 48;
    this.sure = null;
    this.drafts = {};
  }

  t(key, params) { return translate(this.host.lang(), key, params); }

  open(floorId) {
    if (this.el) this.close(true);
    const floors = this.floors();
    this.floorId = floors.some(f => f.id === floorId) ? floorId : floors[0]?.id || null;
    this.load();
    this._sig = null;
    this._fit = false;
    const host = document.createElement("div");
    host.attachShadow({ mode: "open" });
    document.body.append(host);
    this.el = host;
    this._key = e => this.key(e);
    window.addEventListener("keydown", this._key);
    this.render();
  }

  close(force) {
    if (!force && this.dirty && this.sure !== "close") { this.sure = "close"; this.toast(this.t("pe_unsaved"), true); this.render(); return; }
    this.sure = null;
    if (this.el) this.el.remove();
    this.el = null;
    if (this._key) window.removeEventListener("keydown", this._key);
    this._key = null;
  }

  get isOpen() { return !!this.el; }

  floors() { return this.host.model().floors.filter(f => !f.rest || f.rooms.length); }
  floor() { return this.floors().find(f => f.id === this.floorId); }

  load() {
    const f = this.floor();
    this.sel = null;
    this.dirty = false;
    this.plan = f ? JSON.parse(JSON.stringify(effectivePlan({ rooms: f.rooms }, this.host.layout()?.plans?.[f.id]))) : null;
    this.drawMode = null;
    for (const r of this.plan?.rooms || []) if (r.pts) { r.pts = roomPts(r).map(p => [...p]); syncBox(r); }
  }

  /** Vom Host aufgerufen, wenn sich Register oder Zustände ändern. */
  refresh() {
    if (!this.el) return;
    const f = this.floor();
    const sig = JSON.stringify(this.floors().map(x => [x.id, x.name, x.rooms.map(r => [r.id, r.name, r.icon, r.hidden, r.entities.map(e => e.id).join()])]));
    if (sig === this._sig) return;
    this._sig = sig;
    if (!f) { this.render(); return; }
    if (!this.plan) { this.load(); this.render(); return; }
    // Neue Räume dieser Etage ergänzen, gelöschte entfernen
    const ids = new Set(f.rooms.map(r => r.id));
    const before = this.plan.rooms.length;
    this.plan.rooms = this.plan.rooms.filter(r => ids.has(r.area));
    this.plan.openings = this.plan.openings.filter(o => ids.has(o.area));
    const missing = f.rooms.filter(r => !this.plan.rooms.some(p => p.area === r.id));
    if (missing.length) {
      const maxY = Math.max(0, ...this.plan.rooms.map(r => r.y + r.d));
      const extra = autoPlan(missing, this.plan.rooms.length ? maxY + 0.6 : 0);
      this.plan.rooms.push(...extra.rooms); this.plan.items.push(...extra.items); this.plan.openings.push(...extra.openings);
      this.fillDevices();
      this.dirty = true;
      this.sel = { k: "room", i: this.plan.rooms.length - 1 };
    }
    this.render();
  }

  fillDevices() {
    const f = this.floor();
    for (const pr of this.plan.rooms) {
      const room = f.rooms.find(r => r.id === pr.area);
      const ids = (room?.entities || []).filter(e => MARKER_KINDS.includes(e.kind)).map(e => e.id);
      const free = ids.filter(id => !(this.plan.devices[id] && inRoom(pr, ...this.plan.devices[id])));
      Object.assign(this.plan.devices, autoDevicePositions(pr, free));
    }
  }

  changed(full = true) {
    this.dirty = true;
    this.sure = null;
    if (full) this.render(); else { this.drawPlan(); this.renderProps(); if (this.btnSave) this.btnSave.disabled = this.btnDiscard.disabled = false; }
    clearTimeout(this._pv);
    this._pv = setTimeout(() => this.drawPreview(), 250);
  }

  toast(text, err) {
    if (this.host.toast && !this.el) return this.host.toast(text, err);
    const root = this.el?.shadowRoot;
    if (!root) return;
    root.querySelector(".toast")?.remove();
    const t = h("div", { class: `toast ${err ? "err" : ""}`, role: "status" }, text);
    root.append(t);
    setTimeout(() => t.remove(), 4000);
  }

  roomOf(area) { return this.host.model().rooms.get(area); }

  /* ---------- Aufbau */

  render() {
    if (!this.el) return;
    const root = this.el.shadowRoot;
    const floors = this.floors();
    const f = this.floor();
    const scroll = root.querySelector(".flaeche");
    const keep = scroll ? [scroll.scrollLeft, scroll.scrollTop] : null;
    const sel = h("select", { "aria-label": this.t("pe_floor"), "data-fk": "floor" }, ...floors.map(x => h("option", { value: x.id }, x.name)));
    sel.value = this.floorId || "";
    sel.addEventListener("change", () => {
      if (this.dirty) { sel.value = this.floorId; this.toast(this.t("pe_save_first"), true); return; }
      this.floorId = sel.value; this.load(); this.render();
    });
    const head = h("header", {}, icon("mdi:floor-plan"), h("b", {}, this.t("pe_title")), floors.length ? sel : null, this.host.marke("grundriss_editor"), h("span", { class: "grow" }),
      h("button", { class: "btn", disabled: !f || !f.rooms.length, onclick: () => { this.plan = autoPlan(f.rooms); this.fillDevices(); this.sel = null; this.changed(); } }, icon("mdi:auto-fix"), this.t("pe_auto")),
      this.btnDiscard = h("button", { class: "btn", disabled: !this.dirty, onclick: () => { this.load(); this.render(); } }, icon("mdi:undo"), this.t("pe_discard")),
      this.btnSave = h("button", { class: "btn primary", disabled: !this.dirty, onclick: () => this.save() }, icon("mdi:content-save-outline"), this.t("pe_save")),
      h("button", { class: `btn icon ${this.sure === "close" ? "danger" : ""}`, title: this.t("pe_close"), "aria-label": this.t("pe_close"), onclick: () => this.close() }, icon("mdi:close")));
    const ed = h("div", { class: "ed", role: "dialog", "aria-modal": "true", "aria-label": this.t("pe_title") }, head);
    if (!f) {
      ed.append(h("div", { style: { padding: "16px" } }, h("div", { class: "hinweis" }, this.t("pe_floors_none"))));
      root.replaceChildren(h("style", {}, EDITOR_STYLE), h("div", { class: "hinter" }, ed));
      return;
    }
    this.links = h("div", { class: "links" });
    this.flaeche = h("div", { class: "flaeche" });
    this.rechts = h("div", { class: "rechts" });
    ed.append(h("div", { class: "haupt" }, this.links, this.flaeche, this.rechts));
    root.replaceChildren(h("style", {}, EDITOR_STYLE), h("div", { class: "hinter" }, ed));
    this.renderPalette();
    this.drawPlan(true);
    this.renderProps();
    this.drawPreview();
    if (keep) { this.flaeche.scrollLeft = keep[0]; this.flaeche.scrollTop = keep[1]; }
  }

  renderPalette() {
    const f = this.floor();
    const lang = this.host.lang();
    const L = this.links;
    L.replaceChildren();
    L.append(h("h4", {}, this.t("pe_rooms")));
    if (!f.rooms.length) L.append(h("div", { class: "hinweis" }, this.t("pe_no_rooms")));
    const list = h("div", { class: "liste" });
    this.plan.rooms.forEach((pr, i) => {
      const room = this.roomOf(pr.area);
      list.append(h("button", { class: this.sel?.k === "room" && this.sel.i === i ? "an" : "", onclick: () => { this.sel = { k: "room", i }; this.drawPlan(); this.renderProps(); this.renderPalette(); } },
        icon(room?.icon || "mdi:texture-box"), room?.name || pr.area, room?.hidden ? h("small", {}, this.t("pe_hidden")) : h("small", {}, `${this.fmt(pr.w)} × ${this.fmt(pr.d)} m`)));
    });
    L.append(list);
    // Neuer Raum direkt auf dieser Etage
    if (!f.rest) {
      const inp = h("input", { type: "text", placeholder: this.t("pe_new_room"), "aria-label": this.t("pe_new_room"), "data-fk": "newroom", ".value": this.drafts.newroom || "" });
      inp.addEventListener("input", () => { this.drafts.newroom = inp.value; });
      const add = h("button", { class: "btn small primary", onclick: async () => {
        const n = inp.value.trim();
        if (!n) return this.toast(this.t("v_name_missing"), true);
        try {
          await this.host.hass().callWS({ type: "config/area_registry/create", name: n, floor_id: f.id });
          this.drafts.newroom = "";
          this.toast(this.t("v_done"));
        } catch (e) { this.toast(this.t("v_failed", { e: e?.message || e }), true); }
      } }, icon("mdi:plus"), this.t("pe_add_room"));
      inp.addEventListener("keydown", e => { if (e.key === "Enter") add.click(); });
      L.append(h("div", { class: "reihe" }, inp, add));
    }
    if (!f.rest) {
      const others = Object.values(this.host.hass().areas || {}).filter(a => a.floor_id !== f.id)
        .sort((a, b) => String(a.name).localeCompare(String(b.name), lang));
      if (others.length) {
        const pick = h("select", { "aria-label": this.t("pe_fetch_area") }, h("option", { value: "" }, this.t("pe_fetch_area")),
          ...others.map(a => h("option", { value: a.area_id }, `${a.name}${a.floor_id && this.host.hass().floors?.[a.floor_id] ? ` (${this.host.hass().floors[a.floor_id].name})` : ""}`)));
        pick.addEventListener("change", () => { if (pick.value) this.ws({ type: "config/area_registry/update", area_id: pick.value, floor_id: f.id }); });
        L.append(h("label", { class: "feld" }, this.t("pe_fetch_hint"), pick));
      }
    }
    L.append(h("h4", {}, this.t("pe_furniture")));
    const grid = h("div", { class: "moebel" });
    for (const t of Object.keys(FURNITURE)) {
      grid.append(h("button", { title: (FURNITURE_NAMES[lang] || FURNITURE_NAMES.en)[t], onclick: () => this.addItem(t) }, icon(FURNITURE_ICONS[t]), (FURNITURE_NAMES[lang] || FURNITURE_NAMES.en)[t]));
    }
    L.append(grid);
    L.append(h("h4", {}, this.t("pe_openings")),
      h("div", { class: "reihe" },
        h("button", { class: "btn small", onclick: () => this.addOpening("door") }, icon("mdi:door"), this.t("pe_add_door")),
        h("button", { class: "btn small", onclick: () => this.addOpening("window") }, icon("mdi:window-closed-variant"), this.t("pe_add_window"))));
  }

  fmt(n) { return Number(n).toLocaleString(this.host.lang(), { maximumFractionDigits: 2 }); }

  selRoom() {
    if (!this.sel) return null;
    if (this.sel.k === "room") return this.plan.rooms[this.sel.i];
    if (this.sel.k === "opening") return this.plan.rooms.find(r => r.area === this.plan.openings[this.sel.i]?.area);
    if (this.sel.k === "item") { const it = this.plan.items[this.sel.i]; return it && this.plan.rooms.find(r => inRoom(r, it.x + it.w / 2, it.y + it.d / 2)); }
    if (this.sel.k === "device") { const p = this.plan.devices[this.sel.id]; return p && this.plan.rooms.find(r => inRoom(r, ...p)); }
    return null;
  }

  addItem(t) {
    if (this.plan.items.length >= PLAN_LIMITS.items) return this.toast(this.t("pe_limit"), true);
    const f = FURNITURE[t];
    const r = this.selRoom() || this.plan.rooms[0];
    const [cx, cy] = r ? roomCenter(r) : [2, 2];
    this.plan.items.push({ t, x: rnd(Math.max(0, cx - f.w / 2)), y: rnd(Math.max(0, cy - f.d / 2)), w: f.w, d: f.d, r: 0 });
    this.sel = { k: "item", i: this.plan.items.length - 1 };
    this.changed();
  }

  addOpening(t, side) {
    const r = this.selRoom();
    if (!r) return this.toast(this.t("pe_pick_room"), true);
    if (this.plan.openings.length >= PLAN_LIMITS.openings) return this.toast(this.t("pe_limit"), true);
    if (r.pts) {
      const E = roomEdges(r);
      let e = side !== undefined && side !== "" && E[Number(side)] ? E[Number(side)] : null;
      if (!e) e = [...E].sort((a, b) => b.len - a.len).find(x => (t === "window" ? x.nx + x.ny < 0 : x.nx + x.ny > 0)) || E[0];
      this.plan.openings.push({ t, area: r.area, edge: e.i, pos: 0.5, w: rnd(Math.min(t === "window" ? 1.4 : 0.9, e.len)) });
    } else {
      const s = side || (t === "window" ? "n" : "s");
      const len = s === "n" || s === "s" ? r.w : r.d;
      this.plan.openings.push({ t, area: r.area, side: s, pos: 0.5, w: rnd(Math.min(t === "window" ? 1.4 : 0.9, len)) });
    }
    this.sel = { k: "opening", i: this.plan.openings.length - 1 };
    this.changed();
  }

  /* ---------- 2D-Plan */

  bounds() {
    let w = 12, d = 9;
    for (const r of this.plan.rooms) { w = Math.max(w, r.x + r.w + 3); d = Math.max(d, r.y + r.d + 3); }
    return [Math.min(PLAN_LIMITS.size, w), Math.min(PLAN_LIMITS.size, d)];
  }

  drawPlan(first) {
    if (!this.flaeche) return;
    const [W, D] = this.bounds();
    const NS = "http://www.w3.org/2000/svg";
    if (first || !this.svg) {
      this.svg = document.createElementNS(NS, "svg");
      this.flaeche.replaceChildren(h("div", { class: "zoom" },
        h("button", { class: "btn icon", title: this.t("pe_zoom_out"), "aria-label": this.t("pe_zoom_out"), onclick: () => { this.zoom = Math.max(16, this.zoom / 1.25); this.drawPlan(); } }, icon("mdi:magnify-minus-outline")),
        h("button", { class: "btn icon", title: this.t("pe_zoom_in"), "aria-label": this.t("pe_zoom_in"), onclick: () => { this.zoom = Math.min(140, this.zoom * 1.25); this.drawPlan(); } }, icon("mdi:magnify-plus-outline"))), this.svg);
      this.bindCanvas();
    }
    if (!this._fit && this.flaeche.clientWidth) {
      this._fit = true;
      const cw = Math.max(6, ...this.plan.rooms.map(r => r.x + r.w)) + 1.5;
      this.zoom = Math.max(16, Math.min(90, (this.flaeche.clientWidth - 16) / cw));
    }
    const svg = this.svg;
    svg.setAttribute("viewBox", `-0.5 -0.5 ${W + 1} ${D + 1}`);
    svg.setAttribute("width", String(Math.round((W + 1) * this.zoom)));
    svg.setAttribute("height", String(Math.round((D + 1) * this.zoom)));
    const s = [];
    s.push(`<g class="raster">`);
    for (let x = 0; x <= W; x += 1) s.push(`<line class="${x % 5 ? "" : "m"}" x1="${x}" y1="0" x2="${x}" y2="${D}"/>`);
    for (let y = 0; y <= D; y += 1) s.push(`<line class="${y % 5 ? "" : "m"}" x1="0" y1="${y}" x2="${W}" y2="${y}"/>`);
    s.push(`</g>`);
    const esc = t => String(t).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
    const over = this.overlaps();
    this.flaeche.classList.toggle("zeichnet", !!this.drawMode);
    this.plan.rooms.forEach((r, i) => {
      const room = this.roomOf(r.area);
      const on = this.sel?.k === "room" && this.sel.i === i && !this.drawMode;
      const fill = ED_FLOOR_FILL[r.boden] || ED_FLOOR_FILL.holz;
      const cls = `r ${r.aussen ? "aus" : ""} ${room?.hidden ? "versteckt" : ""} ${over.has(i) ? "ueber" : ""} ${on ? "sel" : ""}`;
      if (r.pts) {
        const [lx, ly] = roomCenter(r);
        let g = `<g class="${cls}" data-k="room" data-i="${i}"><polygon class="boden" points="${r.pts.map(p => p.join(",")).join(" ")}" fill="${fill}"/>`
          + `<text x="${lx}" y="${ly - 0.05}" text-anchor="middle">${esc(room?.name || r.area)}</text>`
          + `<text class="mass" x="${lx}" y="${ly + 0.28}" text-anchor="middle">${esc(`${this.fmt(rnd(roomArea(r)))} m²`)}</text>`;
        if (on) {
          for (const e of roomEdges(r)) {
            const mx = e.a[0] + e.ux * e.len / 2, my = e.a[1] + e.uy * e.len / 2;
            g += `<text class="kl" x="${mx - e.nx * 0.38}" y="${my - e.ny * 0.38 + 0.07}" text-anchor="middle">${esc(`${this.fmt(rnd(e.len))} m`)}</text>`;
            if (e.len > 0.6 && r.pts.length < MAX_ROOM_POINTS) g += `<circle class="neu" data-k="mid" data-i="${i}" data-v="${e.i}" cx="${mx}" cy="${my}" r="0.12"/>`;
          }
          r.pts.forEach(([x, y], j) => { g += `<circle class="ecke ${this.sel.v === j ? "an" : ""}" data-k="vertex" data-i="${i}" data-v="${j}" cx="${x}" cy="${y}" r="0.17"/>`; });
        }
        s.push(g + `</g>`);
        return;
      }
      s.push(`<g class="${cls}" data-k="room" data-i="${i}">`
        + `<rect class="boden" x="${r.x}" y="${r.y}" width="${r.w}" height="${r.d}" fill="${fill}"/>`
        + `<text x="${r.x + 0.15}" y="${r.y + 0.45}">${esc(room?.name || r.area)}</text>`
        + `<text class="mass" x="${r.x + 0.15}" y="${r.y + 0.78}">${esc(`${this.fmt(r.w)} × ${this.fmt(r.d)} m`)}</text>`
        + (on ? [["e", r.x + r.w, r.y + r.d / 2], ["s", r.x + r.w / 2, r.y + r.d], ["w", r.x, r.y + r.d / 2], ["n", r.x + r.w / 2, r.y]]
          .map(([e, x, y]) => `<rect class="kante ${e}" data-k="edge" data-e="${e}" data-i="${i}" x="${x - (e === "e" || e === "w" ? 0.12 : 0.4)}" y="${y - (e === "n" || e === "s" ? 0.12 : 0.4)}" width="${e === "e" || e === "w" ? 0.24 : 0.8}" height="${e === "n" || e === "s" ? 0.24 : 0.8}" rx="0.06"/>`).join("")
          + `<rect class="griff" data-k="size" data-i="${i}" x="${r.x + r.w - 0.22}" y="${r.y + r.d - 0.22}" width="0.44" height="0.44" rx="0.08"/>` : "")
        + `</g>`);
    });
    // Außenmaße der Etage
    const bb = this.floorBox();
    if (bb) s.push(`<g class="etagenmass"><rect x="${bb.x}" y="${bb.y}" width="${bb.w}" height="${bb.d}"/>`
      + `<text x="${bb.x + bb.w / 2}" y="${bb.y - 0.12}" text-anchor="middle">${esc(`${this.fmt(bb.w)} m`)}</text>`
      + `<text transform="translate(${bb.x - 0.12} ${bb.y + bb.d / 2}) rotate(-90)" text-anchor="middle">${esc(`${this.fmt(bb.d)} m`)}</text></g>`);
    const lang = this.host.lang();
    this.plan.items.forEach((it, i) => {
      const on = this.sel?.k === "item" && this.sel.i === i;
      // Rückseite markieren
      const b = { 0: [it.x, it.y, it.x + it.w, it.y], 90: [it.x + it.w, it.y, it.x + it.w, it.y + it.d], 180: [it.x, it.y + it.d, it.x + it.w, it.y + it.d], 270: [it.x, it.y, it.x, it.y + it.d] }[it.r] || [0, 0, 0, 0];
      const name = (FURNITURE_NAMES[lang] || FURNITURE_NAMES.en)[it.t] || it.t;
      s.push(`<g class="it ${on ? "sel" : ""}" data-k="item" data-i="${i}"><rect x="${it.x}" y="${it.y}" width="${it.w}" height="${it.d}" rx="0.04"/>`
        + `<line x1="${b[0]}" y1="${b[1]}" x2="${b[2]}" y2="${b[3]}"/>`
        + (Math.min(it.w, it.d) > 0.45 ? `<text x="${it.x + it.w / 2}" y="${it.y + it.d / 2 + 0.07}" text-anchor="middle">${esc(name)}</text>` : "") + `</g>`);
    });
    this.plan.openings.forEach((o, i) => {
      const r = this.plan.rooms.find(x => x.area === o.area);
      if (!r) return;
      const sg = openingSeg(o, r);
      const [x1, y1, x2, y2] = [...sg.p, ...sg.q];
      const on = this.sel?.k === "opening" && this.sel.i === i;
      s.push(`<g class="op ${o.t} ${on ? "sel" : ""}" data-k="opening" data-i="${i}"><line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/></g>`);
    });
    const f = this.floor();
    for (const room of f.rooms) {
      for (const e of room.entities) {
        if (!MARKER_KINDS.includes(e.kind)) continue;
        const p = this.plan.devices[e.id];
        if (!p) continue;
        const on = this.sel?.k === "device" && this.sel.id === e.id;
        const name = this.host.hass().states[e.id]?.attributes?.friendly_name || e.id;
        s.push(`<g class="dv ${on ? "sel" : ""}" data-k="device" data-id="${esc(e.id)}"><title>${esc(name)}</title><circle cx="${p[0]}" cy="${p[1]}" r="0.2" fill="${KIND_FILL[e.kind] || "#999"}"/>`
          + `<text x="${p[0]}" y="${p[1] + 0.07}" text-anchor="middle">${esc(name.slice(0, 1).toUpperCase())}</text></g>`);
      }
    }
    if (this.drawMode) {
      const dm = this.drawMode, line = [...dm.pts, ...(dm.hover ? [dm.hover] : [])];
      s.push(`<g class="zeichnen"><polyline points="${line.map(p => p.join(",")).join(" ")}"/>`
        + dm.pts.map((p, j) => `<circle class="${j === 0 ? "start" : ""}" cx="${p[0]}" cy="${p[1]}" r="${j === 0 ? 0.2 : 0.11}"/>`).join("") + `</g>`);
    }
    svg.innerHTML = s.join("");
  }

  /** Außenmaße der Etage (umschließendes Rechteck aller Räume). */
  floorBox() {
    const R = this.plan?.rooms || [];
    if (!R.length) return null;
    const x = Math.min(...R.map(r => r.x)), y = Math.min(...R.map(r => r.y));
    return { x, y, w: rnd(Math.max(...R.map(r => r.x + r.w)) - x), d: rnd(Math.max(...R.map(r => r.y + r.d)) - y) };
  }

  /** Ganze Etage auf neue Außenmaße bringen: Räume wachsen oder schrumpfen anteilig, Möbel und Geräte wandern mit. */
  scaleFloor(w, d) {
    const bb = this.floorBox();
    if (!bb || bb.w <= 0 || bb.d <= 0) return;
    const sx = w / bb.w, sy = d / bb.d;
    const fx = x => bb.x + (x - bb.x) * sx, fy = y => bb.y + (y - bb.y) * sy;
    for (const it of this.plan.items) {
      const cx = it.x + it.w / 2, cy = it.y + it.d / 2;
      it.x = rnd(Math.max(0, fx(cx) - it.w / 2)); it.y = rnd(Math.max(0, fy(cy) - it.d / 2));
    }
    for (const [id, p] of Object.entries(this.plan.devices)) this.plan.devices[id] = [rnd(fx(p[0])), rnd(fy(p[1]))];
    for (const r of this.plan.rooms) {
      if (r.pts) { r.pts = r.pts.map(([x, y]) => [rnd(fx(x)), rnd(fy(y))]); syncBox(r); continue; }
      const x1 = fx(r.x + r.w), y1 = fy(r.y + r.d);
      r.x = rnd(fx(r.x)); r.y = rnd(fy(r.y)); r.w = rnd(Math.max(1, x1 - r.x)); r.d = rnd(Math.max(1, y1 - r.y));
    }
    this.changed();
  }

  /** Raumgröße ändern; Möbel und Geräte, die dann außerhalb lägen, rücken in den Raum. */
  resizeRoom(r, w, d) {
    const old = { ...r, pts: r.pts?.map(p => [...p]) };
    if (r.pts) {
      const sx = old.w > 0 ? w / old.w : 1, sy = old.d > 0 ? d / old.d : 1;
      r.pts = r.pts.map(([x, y]) => [rnd(old.x + (x - old.x) * sx), rnd(old.y + (y - old.y) * sy)]);
      syncBox(r);
    } else { r.w = rnd(w); r.d = rnd(d); }
    for (const it of this.plan.items) {
      if (!inRoom(old, it.x + it.w / 2, it.y + it.d / 2)) continue;
      it.x = rnd(Math.max(r.x, Math.min(r.x + r.w - it.w, it.x))); it.y = rnd(Math.max(r.y, Math.min(r.y + r.d - it.d, it.y)));
    }
    for (const [id, p] of Object.entries(this.plan.devices)) if (inRoom(old, ...p)) {
      let q = [rnd(Math.min(r.x + r.w - 0.2, p[0])), rnd(Math.min(r.y + r.d - 0.2, p[1]))];
      if (!inRoom(r, ...q)) q = roomCenter(r).map(rnd);
      this.plan.devices[id] = q;
    }
    this.changed(false);
  }

  async ws(msg) {
    try { await this.host.hass().callWS(msg); this.toast(this.t("v_done")); return true; }
    catch (e) { this.toast(this.t("v_failed", { e: e?.message || e }), true); return false; }
  }

  /** Räume, die sich überschneiden (Index). */
  overlaps() {
    const out = new Set(), R = this.plan.rooms;
    for (let i = 0; i < R.length; i++) for (let j = i + 1; j < R.length; j++) {
      const a = R[i], b = R[j];
      if (!(Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x) > 0.05 && Math.min(a.y + a.d, b.y + b.d) - Math.max(a.y, b.y) > 0.05)) continue;
      if ((!a.pts && !b.pts) || polyOverlap(a, b)) { out.add(i); out.add(j); }
    }
    return out;
  }

  /** Ecke mit Raster und Einrasten (Ecken anderer Räume, gerade Wände zu den Nachbarecken). */
  snapPt(x, y, r, near = []) {
    let nx = Math.round(x / 0.05) * 0.05, ny = Math.round(y / 0.05) * 0.05, best = 0.25;
    for (const o of this.plan.rooms) {
      if (o === r) continue;
      for (const [vx, vy] of roomPts(o)) { const dd = Math.hypot(vx - x, vy - y); if (dd < best) { best = dd; nx = vx; ny = vy; } }
    }
    if (best === 0.25) for (const [vx, vy] of near) { if (Math.abs(vx - x) < 0.15) nx = vx; if (Math.abs(vy - y) < 0.15) ny = vy; }
    return [rnd(Math.max(0, Math.min(PLAN_LIMITS.size, nx))), rnd(Math.max(0, Math.min(PLAN_LIMITS.size, ny)))];
  }

  /** Form eines Raums ändern; Türen und Fenster bleiben an ihrer Stelle und wandern zur nächsten Wand. */
  reshape(r, fn) {
    const ops = this.plan.openings.filter(o => o.area === r.area).map(o => { const sg = openingSeg(o, r); return [o, (sg.p[0] + sg.q[0]) / 2, (sg.p[1] + sg.q[1]) / 2]; });
    fn();
    if (r.pts) { if (signedArea(r.pts) < 0) r.pts.reverse(); syncBox(r); }
    const E = roomEdges(r);
    for (const [o, x, y] of ops) {
      let best = null;
      for (const e of E) { const [dd, t] = distSeg(x, y, e.a, e.b); if (!best || dd < best.dd) best = { dd, t, e }; }
      if (!best) continue;
      let pos = rnd(best.t);
      if (r.pts) { o.edge = best.e.i; delete o.side; }
      else { o.side = IDX_SIDE[best.e.i]; delete o.edge; if (o.side === "s" || o.side === "w") pos = rnd(1 - pos); }
      o.pos = pos;
    }
  }

  startDraw(i) {
    this.drawMode = { i, pts: [], hover: null };
    this.sel = { k: "room", i };
    this.render();
  }

  drawClick(x, y) {
    const dm = this.drawMode, r = this.plan.rooms[dm.i];
    const last = dm.pts[dm.pts.length - 1];
    const p = this.snapPt(x, y, r, [last, dm.pts[0]].filter(Boolean));
    if (dm.pts.length >= 3 && Math.hypot(p[0] - dm.pts[0][0], p[1] - dm.pts[0][1]) < 0.3) return this.finishDraw();
    if (last && Math.hypot(p[0] - last[0], p[1] - last[1]) < 0.05) { if (dm.pts.length >= 3) this.finishDraw(); return; }
    if (dm.pts.length >= MAX_ROOM_POINTS) return this.toast(this.t("pe_limit"), true);
    dm.pts.push(p);
    this.drawPlan(); this.renderProps();
  }

  finishDraw() {
    const dm = this.drawMode;
    if (!dm || dm.pts.length < 3 || Math.abs(signedArea(dm.pts)) < 0.25) return this.toast(this.t("pe_draw_min"), true);
    const r = this.plan.rooms[dm.i];
    this.reshape(r, () => { r.pts = dm.pts.map(p => [...p]); });
    this.drawMode = null;
    this.sel = { k: "room", i: dm.i };
    this.fillDevices();
    this.changed();
  }

  deleteCorner(r, j) {
    if (!r.pts || r.pts.length <= 3) return;
    this.reshape(r, () => { r.pts.splice(j, 1); });
    this.sel = { k: "room", i: this.plan.rooms.indexOf(r) };
    this.changed();
  }

  toPlan(ev) {
    const m = this.svg.getScreenCTM();
    if (!m) return [0, 0];
    const p = new DOMPoint(ev.clientX, ev.clientY).matrixTransform(m.inverse());
    return [p.x, p.y];
  }

  bindCanvas() {
    const svg = this.svg;
    const snap = (v, s) => Math.round(v / s) * s;
    svg.addEventListener("pointerdown", ev => {
      if (this.drawMode) { ev.preventDefault(); this.drawClick(...this.toPlan(ev)); return; }
      const g = ev.target.closest("[data-k]");
      if (!g) { if (this.sel) { this.sel = null; this.drawPlan(); this.renderProps(); this.renderPalette(); } return; }
      ev.preventDefault();
      let k = g.dataset.k, v = Number(g.dataset.v);
      const i = Number(g.dataset.i), id = g.dataset.id;
      const start = this.toPlan(ev);
      let orig = null;
      if (k === "mid") {
        // Neue Ecke in der Mitte der Wand, dann wie eine Ecke ziehen
        const r = this.plan.rooms[i], a = r.pts[v], b = r.pts[(v + 1) % r.pts.length];
        this.reshape(r, () => { r.pts.splice(v + 1, 0, [rnd((a[0] + b[0]) / 2), rnd((a[1] + b[1]) / 2)]); });
        k = "vertex"; v += 1; this.dirty = true;
      }
      if (k === "vertex") {
        orig = this.plan.rooms[i].pts[v].slice();
        this.sel = { k: "room", i, v };
      } else if (k === "room" || k === "size" || k === "edge") {
        const r = this.plan.rooms[i];
        orig = { r: { ...r, pts: r.pts?.map(p => [...p]) }, items: this.plan.items.map((it, j) => inRoom(r, it.x + it.w / 2, it.y + it.d / 2) ? [j, it.x, it.y] : null).filter(Boolean),
          dev: Object.entries(this.plan.devices).filter(([, p]) => inRoom(r, ...p)).map(([d, p]) => [d, ...p]) };
        this.sel = { k: "room", i };
      } else if (k === "item") { orig = { ...this.plan.items[i] }; this.sel = { k, i }; }
      else if (k === "opening") { orig = { ...this.plan.openings[i] }; this.sel = { k, i }; }
      else if (k === "device") { orig = [...this.plan.devices[id]]; this.sel = { k, id }; }
      svg.setPointerCapture(ev.pointerId);
      this.drag = { k, i, v, id, e: g.dataset.e, start, orig, moved: false, pid: ev.pointerId };
      this.drawPlan(); this.renderProps(); this.renderPalette();
    });
    svg.addEventListener("pointermove", ev => {
      if (this.drawMode && ev.pointerType === "mouse") {
        const dm = this.drawMode, [px, py] = this.toPlan(ev);
        dm.hover = this.snapPt(px, py, this.plan.rooms[dm.i], [dm.pts[dm.pts.length - 1], dm.pts[0]].filter(Boolean));
        this.drawPlan();
        return;
      }
      const d = this.drag;
      if (!d || d.pid !== ev.pointerId) return;
      const [px, py] = this.toPlan(ev);
      const dx = px - d.start[0], dy = py - d.start[1];
      if (!d.moved && Math.hypot(dx, dy) < 0.08) return;
      d.moved = true;
      const [W, D] = [PLAN_LIMITS.size, PLAN_LIMITS.size];
      if (d.k === "vertex") {
        const r = this.plan.rooms[d.i], n = r.pts.length;
        r.pts[d.v] = this.snapPt(d.orig[0] + dx, d.orig[1] + dy, r, [r.pts[(d.v + n - 1) % n], r.pts[(d.v + 1) % n]]);
        syncBox(r);
      } else if (d.k === "room") {
        const r = this.plan.rooms[d.i];
        let nx = snap(d.orig.r.x + dx, 0.25), ny = snap(d.orig.r.y + dy, 0.25);
        // An Kanten anderer Räume einrasten
        const fx = d.orig.r.x + dx, fy = d.orig.r.y + dy;
        let bx = 0.35, by = 0.35;
        for (const o of this.plan.rooms) {
          if (o === r) continue;
          for (const c of [o.x + o.w, o.x - r.w, o.x, o.x + o.w - r.w]) if (Math.abs(c - fx) < bx) { bx = Math.abs(c - fx); nx = c; }
          for (const c of [o.y + o.d, o.y - r.d, o.y, o.y + o.d - r.d]) if (Math.abs(c - fy) < by) { by = Math.abs(c - fy); ny = c; }
        }
        nx = Math.max(0, Math.min(W - r.w, nx)); ny = Math.max(0, Math.min(D - r.d, ny));
        const mx = nx - d.orig.r.x, my = ny - d.orig.r.y;
        r.x = rnd(nx); r.y = rnd(ny);
        if (r.pts) r.pts = d.orig.r.pts.map(([x, y]) => [rnd(x + mx), rnd(y + my)]);
        for (const [j, x, y] of d.orig.items) { this.plan.items[j].x = rnd(x + mx); this.plan.items[j].y = rnd(y + my); }
        for (const [id, x, y] of d.orig.dev) this.plan.devices[id] = [rnd(x + mx), rnd(y + my)];
      } else if (d.k === "edge") {
        const r = this.plan.rooms[d.i], o = d.orig.r;
        if (d.e === "e") r.w = rnd(Math.max(1, Math.min(W - r.x, snap(o.w + dx, 0.05))));
        else if (d.e === "s") r.d = rnd(Math.max(1, Math.min(D - r.y, snap(o.d + dy, 0.05))));
        else if (d.e === "w") { const nx = Math.max(0, Math.min(o.x + o.w - 1, snap(o.x + dx, 0.05))); r.x = rnd(nx); r.w = rnd(o.x + o.w - nx); }
        else { const ny = Math.max(0, Math.min(o.y + o.d - 1, snap(o.y + dy, 0.05))); r.y = rnd(ny); r.d = rnd(o.y + o.d - ny); }
      } else if (d.k === "size") {
        const r = this.plan.rooms[d.i];
        r.w = rnd(Math.max(1, Math.min(W - r.x, snap(d.orig.r.w + dx, 0.25))));
        r.d = rnd(Math.max(1, Math.min(D - r.y, snap(d.orig.r.d + dy, 0.25))));
      } else if (d.k === "item") {
        const it = this.plan.items[d.i];
        it.x = rnd(Math.max(0, Math.min(W - it.w, snap(d.orig.x + dx, 0.05))));
        it.y = rnd(Math.max(0, Math.min(D - it.d, snap(d.orig.y + dy, 0.05))));
      } else if (d.k === "opening") {
        const o = this.plan.openings[d.i];
        const r = this.plan.rooms.find(x => x.area === o.area);
        const e = openingSeg(o, r).e, half = Math.min(o.w, e.len) / 2 / e.len;
        let t = Math.max(half, Math.min(1 - half, distSeg(px, py, e.a, e.b)[1]));
        if (!Number.isInteger(o.edge) && (o.side === "s" || o.side === "w")) t = 1 - t;
        o.pos = rnd(t);
      } else if (d.k === "device") {
        this.plan.devices[d.id] = [rnd(Math.max(0, Math.min(W, snap(d.orig[0] + dx, 0.05)))), rnd(Math.max(0, Math.min(D, snap(d.orig[1] + dy, 0.05))))];
      }
      this.drawPlan();
    });
    const end = ev => {
      const d = this.drag;
      if (!d || d.pid !== ev.pointerId) return;
      this.drag = null;
      if (d.k === "vertex") {
        const r = this.plan.rooms[d.i];
        if (signedArea(r.pts) < 0) this.reshape(r, () => {});
        if (d.moved || this.dirty) this.changed(false);
        return;
      }
      if (d.moved) this.changed(false);
    };
    svg.addEventListener("pointerup", end);
    svg.addEventListener("pointercancel", end);
  }

  key(e) {
    if (!this.el) return;
    const path = e.composedPath();
    if (path.some(n => n.localName === "input" || n.localName === "select" || n.localName === "textarea")) return;
    if (this.drawMode) {
      if (e.key === "Escape") { this.drawMode = null; this.render(); e.stopPropagation(); }
      else if (e.key === "Enter") { this.finishDraw(); e.preventDefault(); }
      else if (e.key === "Backspace" || e.key === "Delete") { this.drawMode.pts.pop(); this.drawPlan(); this.renderProps(); e.preventDefault(); }
      return;
    }
    if (!this.sel) return;
    const s = this.sel;
    if ((e.key === "Delete" || e.key === "Backspace") && s.k === "room" && Number.isInteger(s.v)) {
      this.deleteCorner(this.plan.rooms[s.i], s.v); e.preventDefault(); return;
    }
    if (e.key === "Delete" || e.key === "Backspace") {
      if (s.k === "item") { this.plan.items.splice(s.i, 1); this.sel = null; this.changed(); e.preventDefault(); }
      else if (s.k === "opening") { this.plan.openings.splice(s.i, 1); this.sel = null; this.changed(); e.preventDefault(); }
    } else if ((e.key === "r" || e.key === "R") && s.k === "item") { this.rotate(this.plan.items[s.i]); e.preventDefault(); }
    else if (e.key.startsWith("Arrow")) {
      const st = s.k === "room" ? 0.25 : 0.05;
      const dx = e.key === "ArrowLeft" ? -st : e.key === "ArrowRight" ? st : 0, dy = e.key === "ArrowUp" ? -st : e.key === "ArrowDown" ? st : 0;
      if (s.k === "room") this.moveRoom(this.plan.rooms[s.i], dx, dy);
      else if (s.k === "item") { const it = this.plan.items[s.i]; it.x = rnd(Math.max(0, it.x + dx)); it.y = rnd(Math.max(0, it.y + dy)); }
      else if (s.k === "device") { const p = this.plan.devices[s.id]; this.plan.devices[s.id] = [rnd(Math.max(0, p[0] + dx)), rnd(Math.max(0, p[1] + dy))]; }
      else return;
      e.preventDefault();
      this.changed(false);
    } else if (e.key === "Escape") { this.sel = null; this.drawPlan(); this.renderProps(); e.stopPropagation(); }
  }

  moveRoom(r, dx, dy) {
    const nx = Math.max(0, r.x + dx), ny = Math.max(0, r.y + dy), mx = nx - r.x, my = ny - r.y;
    for (const it of this.plan.items) if (inRoom(r, it.x + it.w / 2, it.y + it.d / 2)) { it.x = rnd(it.x + mx); it.y = rnd(it.y + my); }
    for (const [id, p] of Object.entries(this.plan.devices)) if (inRoom(r, ...p)) this.plan.devices[id] = [rnd(p[0] + mx), rnd(p[1] + my)];
    r.x = rnd(nx); r.y = rnd(ny);
    if (r.pts) r.pts = r.pts.map(([x, y]) => [rnd(x + mx), rnd(y + my)]);
  }

  rotate(it) {
    const cx = it.x + it.w / 2, cy = it.y + it.d / 2;
    it.r = (it.r + 90) % 360;
    [it.w, it.d] = [it.d, it.w];
    it.x = rnd(Math.max(0, cx - it.w / 2)); it.y = rnd(Math.max(0, cy - it.d / 2));
    this.changed(false);
  }

  /* ---------- Eigenschaften */

  num(label, value, onSet, step = 0.25, min = 0.1, max = PLAN_LIMITS.size) {
    const inp = h("input", { type: "number", step: String(step), min: String(min), max: String(max), ".value": String(value) });
    inp.addEventListener("change", () => { const v = parseFloat(inp.value); if (!isNaN(v)) onSet(Math.max(min, Math.min(max, v))); });
    return h("label", { class: "feld halb" }, label, inp);
  }

  selectField(label, options, value, onSet) {
    const s = h("select", {}, ...options.map(([v, l]) => h("option", { value: v }, l)));
    s.value = value;
    s.addEventListener("change", () => onSet(s.value));
    return h("label", { class: "feld" }, label, s);
  }

  renderProps() {
    const R = this.rechts;
    if (!R) return;
    R.replaceChildren();
    const s = this.sel;
    const lang = this.host.lang();
    const sides = ["n", "e", "s", "w"].map(x => [x, this.t(`pe_side_${x}`)]);
    if (this.overlaps().size) R.append(h("div", { class: "warn" }, this.t("pe_overlap")));
    if (this.drawMode) {
      const dm = this.drawMode;
      R.append(h("h4", {}, this.t("pe_draw_title")), h("div", { class: "reihe" }, h("b", {}, this.roomOf(this.plan.rooms[dm.i]?.area)?.name || "")),
        h("div", { class: "hinweis" }, this.t("pe_draw_hint")), h("div", { class: "hinweis" }, this.t("pe_draw_points", { n: dm.pts.length })),
        h("div", { class: "reihe" },
          h("button", { class: "btn small primary", disabled: dm.pts.length < 3, onclick: () => this.finishDraw() }, icon("mdi:check"), this.t("pe_draw_done")),
          h("button", { class: "btn small", disabled: !dm.pts.length, onclick: () => { dm.pts.pop(); this.drawPlan(); this.renderProps(); } }, icon("mdi:undo"), this.t("pe_draw_undo")),
          h("button", { class: "btn small", onclick: () => { this.drawMode = null; this.render(); } }, icon("mdi:close"), this.t("pe_draw_cancel"))));
      return;
    }
    const wallName = (r, e) => {
      const dirs = this.t("pe_dirs").split(","), ang = (Math.atan2(e.nx, -e.ny) * 180 / Math.PI + 360) % 360;
      return `${this.t("pe_wall")} ${e.i + 1} · ${dirs[Math.round(ang / 45) % 8]} · ${this.fmt(rnd(e.len))} m`;
    };
    if (!s) {
      const bb = this.floorBox();
      R.append(h("h4", {}, this.t("pe_floor_size")));
      if (bb) {
        R.append(h("div", { class: "hinweis" }, this.t("pe_floor_size_hint")),
          h("div", { class: "reihe" }, this.num(this.t("pe_width"), bb.w, v => this.scaleFloor(v, bb.d), 0.05, 1),
            this.num(this.t("pe_depth"), bb.d, v => this.scaleFloor(bb.w, v), 0.05, 1)));
      }
      R.append(h("h4", {}, this.t("pe_help")), h("div", { class: "hinweis" }, this.t("pe_none")));
    }
    else if (s.k === "room") {
      const r = this.plan.rooms[s.i];
      if (!r) { this.sel = null; return this.renderProps(); }
      const room = this.roomOf(r.area);
      const f = this.floor();
      // Verknüpfung mit dem Bereich in Home Assistant
      const name = h("input", { type: "text", ".value": room?.name || "", "aria-label": this.t("pe_area_name") });
      const saveName = () => { const n = name.value.trim(); if (n && n !== room?.name) this.ws({ type: "config/area_registry/update", area_id: r.area, name: n }); };
      name.addEventListener("change", saveName);
      name.addEventListener("keydown", e => { if (e.key === "Enter") name.blur(); });
      R.append(h("h4", {}, this.t("pe_link")), h("div", { class: "hinweis" }, this.t("pe_link_hint")),
        h("label", { class: "feld" }, this.t("pe_area_name"), name),
        this.selectField(this.t("pe_area"), this.plan.rooms.map(x => [x.area, this.roomOf(x.area)?.name || x.area]), r.area, v => {
          // Fläche mit einem anderen Bereich dieser Etage tauschen
          const other = this.plan.rooms.find(x => x.area === v);
          if (!other || other === r) return;
          const geo = k => ({ x: k.x, y: k.y, w: k.w, d: k.d, boden: k.boden, aussen: k.aussen });
          const a = geo(r), b = geo(other);
          Object.assign(r, b); Object.assign(other, a);
          if (!r.aussen) delete r.aussen; if (!other.aussen) delete other.aussen;
          [r.area, other.area] = [other.area, r.area];
          [r.x, r.y, r.w, r.d, r.boden] = [a.x, a.y, a.w, a.d, a.boden]; [other.x, other.y, other.w, other.d, other.boden] = [b.x, b.y, b.w, b.d, b.boden];
          r.aussen = a.aussen; other.aussen = b.aussen;
          if (!r.aussen) delete r.aussen; if (!other.aussen) delete other.aussen;
          for (const o of this.plan.openings) { if (o.area === r.area) o.area = other.area; else if (o.area === other.area) o.area = r.area; }
          this.sel = { k: "room", i: this.plan.rooms.indexOf(other) };
          this.changed();
        }),
        f.rest ? null : this.selectField(this.t("pe_area_floor"), Object.values(this.host.hass().floors || {}).map(x => [x.floor_id, x.name]), f.id, v => {
          if (v !== f.id) this.ws({ type: "config/area_registry/update", area_id: r.area, floor_id: v });
        }),
        h("div", { class: "reihe" }, h("a", { class: "btn small", href: `/config/areas/area/${encodeURIComponent(r.area)}`, onclick: e => {
          e.preventDefault(); this.close(); history.pushState(null, "", `/config/areas/area/${encodeURIComponent(r.area)}`); window.dispatchEvent(new CustomEvent("location-changed"));
        } }, icon("mdi:open-in-new"), this.t("open_area"))),
        h("h4", {}, this.t("pe_room")),
        this.selectField(this.t("pe_floor_type"), PLAN_FLOORS.map(x => [x, this.t(`fl_${x}`)]), r.boden, v => { r.boden = v; this.changed(false); }));
      const out = h("input", { type: "checkbox", ".checked": !!r.aussen });
      out.addEventListener("change", () => { r.aussen = out.checked; if (out.checked && r.boden === "holz") r.boden = "terrasse"; this.changed(false); });
      const hid = h("input", { type: "checkbox", ".checked": !!room?.hidden });
      hid.addEventListener("change", () => { this.host.saveRoom(r.area, { ...(this.host.layout()?.rooms?.[r.area] || {}), hidden: hid.checked }); });
      R.append(h("label", { class: "haken" }, out, this.t("pe_outdoor")), h("label", { class: "haken" }, hid, this.t("hidden_room")),
        h("div", { class: "reihe" }, this.num(this.t("pe_width"), r.w, v => this.resizeRoom(r, v, r.d), 0.05, 1),
          this.num(this.t("pe_depth"), r.d, v => this.resizeRoom(r, r.w, v), 0.05, 1)),
        h("div", { class: "reihe" }, this.num(this.t("pe_pos_x"), r.x, v => { this.moveRoom(r, v - r.x, 0); this.changed(false); }, 0.05, 0),
          this.num(this.t("pe_pos_y"), r.y, v => { this.moveRoom(r, 0, v - r.y); this.changed(false); }, 0.05, 0)),
        h("div", { class: "hinweis" }, this.t("pe_size_hint")));
      // Freie Form: zeichnen, Ecken bearbeiten, zurück zum Rechteck
      if (r.pts) {
        R.append(h("div", { class: "hinweis" }, `${this.t("pe_area_size")}: ${this.fmt(rnd(roomArea(r)))} m²`), h("div", { class: "hinweis" }, this.t("pe_poly_hint")));
        if (Number.isInteger(s.v) && r.pts[s.v]) {
          const j = s.v, pt = r.pts[j];
          const setPt = (x, y) => { r.pts[j] = [rnd(x), rnd(y)]; syncBox(r); if (signedArea(r.pts) < 0) this.reshape(r, () => {}); this.changed(false); };
          R.append(h("h4", {}, this.t("pe_corner", { n: j + 1 })),
            h("div", { class: "reihe" }, this.num(this.t("pe_pos_x"), pt[0], v => setPt(v, pt[1]), 0.05, 0), this.num(this.t("pe_pos_y"), pt[1], v => setPt(pt[0], v), 0.05, 0)),
            h("div", { class: "reihe" }, h("button", { class: "btn small danger", disabled: r.pts.length <= 3, onclick: () => this.deleteCorner(r, j) }, icon("mdi:vector-point-minus"), this.t("pe_corner_delete"))));
        }
      }
      R.append(h("div", { class: "reihe" },
        h("button", { class: "btn small", onclick: () => this.startDraw(s.i) }, icon("mdi:draw"), this.t("pe_draw")),
        r.pts ? h("button", { class: "btn small", onclick: () => { this.reshape(r, () => { delete r.pts; }); this.changed(); } }, icon("mdi:rectangle-outline"), this.t("pe_to_rect"))
          : h("button", { class: "btn small", onclick: () => { this.reshape(r, () => { r.pts = roomPts(r).map(p => [...p]); }); this.changed(); } }, icon("mdi:vector-polygon"), this.t("pe_edit_corners"))));
      const wallOpts = r.pts ? roomEdges(r).map(e => [String(e.i), wallName(r, e)]) : sides;
      const side = h("select", { "aria-label": this.t("pe_side") }, ...wallOpts.map(([v, l]) => h("option", { value: v }, l)));
      side.value = r.pts ? String((roomEdges(r).find(e => e.nx + e.ny > 0) || { i: 0 }).i) : "s";
      R.append(h("label", { class: "feld" }, this.t("pe_side"), side), h("div", { class: "reihe" },
        h("button", { class: "btn small", onclick: () => this.addOpening("door", side.value) }, icon("mdi:door"), this.t("pe_add_door")),
        h("button", { class: "btn small", onclick: () => this.addOpening("window", side.value) }, icon("mdi:window-closed-variant"), this.t("pe_add_window"))),
      h("div", { class: "reihe" },
        h("button", { class: "btn small", onclick: () => {
          this.plan.items = this.plan.items.filter(it => !inRoom(r, it.x + it.w / 2, it.y + it.d / 2));
          this.plan.items.push(...furniturePreset(r.aussen ? "aussen" : roomType(room?.name), r));
          this.changed();
        } }, icon("mdi:sofa-outline"), this.t("pe_furnish")),
        h("button", { class: "btn small", onclick: () => { this.plan.items = this.plan.items.filter(it => !inRoom(r, it.x + it.w / 2, it.y + it.d / 2)); this.changed(); } }, icon("mdi:broom"), this.t("pe_clear"))));
      R.append(h("h4", {}, this.t("pe_devices")));
      const devs = (room?.entities || []).filter(e => MARKER_KINDS.includes(e.kind));
      if (!devs.length) R.append(h("div", { class: "hinweis" }, this.t("pe_no_devices")));
      const list = h("div", { class: "liste" });
      for (const e of devs) list.append(h("button", { onclick: () => { this.sel = { k: "device", id: e.id }; this.drawPlan(); this.renderProps(); } },
        icon(FALLBACK_ICONS[e.kind]?.[0] || "mdi:circle"), this.host.hass().states[e.id]?.attributes?.friendly_name || e.id));
      R.append(list);
    } else if (s.k === "item") {
      const it = this.plan.items[s.i];
      if (!it) { this.sel = null; return this.renderProps(); }
      R.append(h("h4", {}, this.t("pe_furniture")), h("div", { class: "reihe" }, icon(FURNITURE_ICONS[it.t]), h("b", {}, (FURNITURE_NAMES[lang] || FURNITURE_NAMES.en)[it.t])),
        h("div", { class: "reihe" }, this.num(this.t("pe_width"), it.w, v => { it.w = rnd(v); this.changed(false); }, 0.05, 0.1, 20),
          this.num(this.t("pe_depth"), it.d, v => { it.d = rnd(v); this.changed(false); }, 0.05, 0.1, 20)),
        h("div", { class: "reihe" },
          h("button", { class: "btn small", onclick: () => this.rotate(it) }, icon("mdi:rotate-right"), this.t("pe_rotate")),
          h("button", { class: "btn small", onclick: () => {
            if (this.plan.items.length >= PLAN_LIMITS.items) return this.toast(this.t("pe_limit"), true);
            this.plan.items.push({ ...it, x: rnd(it.x + 0.3), y: rnd(it.y + 0.3) }); this.sel = { k: "item", i: this.plan.items.length - 1 }; this.changed();
          } }, icon("mdi:content-copy"), this.t("pe_copy")),
          h("button", { class: "btn small danger", onclick: () => { this.plan.items.splice(s.i, 1); this.sel = null; this.changed(); } }, icon("mdi:delete-outline"), this.t("pe_delete"))));
    } else if (s.k === "opening") {
      const o = this.plan.openings[s.i];
      if (!o) { this.sel = null; return this.renderProps(); }
      const room = this.roomOf(o.area);
      const sensors = (room?.entities || []).filter(e => e.kind === "opening");
      const pos = h("input", { type: "range", min: "0", max: "1", step: "0.01", ".value": String(o.pos) });
      pos.addEventListener("input", () => { o.pos = Number(pos.value); this.dirty = true; this.drawPlan(); });
      pos.addEventListener("change", () => this.changed(false));
      R.append(h("h4", {}, o.t === "door" ? this.t("pe_door") : this.t("pe_window")), h("div", { class: "reihe" }, icon(room?.icon || "mdi:texture-box"), h("b", {}, room?.name || o.area)),
        this.selectField(this.t("pe_type"), [["door", this.t("pe_door")], ["window", this.t("pe_window")]], o.t, v => { o.t = v; this.changed(false); }),
        (() => {
          const r = this.plan.rooms.find(x => x.area === o.area);
          if (r?.pts) return this.selectField(this.t("pe_side"), roomEdges(r).map(e => [String(e.i), wallName(r, e)]), String(openingEdge(o, r)), v => { o.edge = Number(v); delete o.side; this.changed(false); });
          return this.selectField(this.t("pe_side"), sides, o.side, v => { o.side = v; this.changed(false); });
        })(),
        h("label", { class: "feld" }, this.t("pe_pos"), pos),
        h("div", { class: "reihe" }, this.num(this.t("pe_width"), o.w, v => { o.w = rnd(v); this.changed(false); }, 0.1, 0.3, 12)),
        this.selectField(this.t("pe_sensor"), [["", this.t("pe_no_sensor")], ...sensors.map(e => [e.id, this.host.hass().states[e.id]?.attributes?.friendly_name || e.id])], o.entity || "",
          v => { if (v) o.entity = v; else delete o.entity; this.changed(false); }),
        h("div", { class: "reihe" }, h("button", { class: "btn small danger", onclick: () => { this.plan.openings.splice(s.i, 1); this.sel = null; this.changed(); } }, icon("mdi:delete-outline"), this.t("pe_delete"))));
    } else if (s.k === "device") {
      const st = this.host.hass().states[s.id];
      R.append(h("h4", {}, this.t("pe_device")), h("div", { class: "reihe" }, h("b", {}, st?.attributes?.friendly_name || s.id)), h("div", { class: "hinweis" }, s.id),
        h("div", { class: "reihe" }, h("button", { class: "btn small", onclick: () => {
          const r = this.selRoom() || this.plan.rooms.find(x => this.roomOf(x.area)?.entities.some(e => e.id === s.id));
          if (!r) return;
          const room = this.roomOf(r.area);
          const ids = room.entities.filter(e => MARKER_KINDS.includes(e.kind)).map(e => e.id);
          this.plan.devices[s.id] = autoDevicePositions(r, ids)[s.id];
          this.changed(false);
        } }, icon("mdi:auto-fix"), this.t("pe_auto_pos"))));
    }
    R.append(h("h4", {}, this.t("pe_preview")));
    this.vorschau = h("div", { class: "vorschau" });
    R.append(this.vorschau);
    this.drawPreview();
  }

  drawPreview() {
    if (!this.vorschau || !this.plan) return;
    const f = this.floor();
    const visible = new Set(f.rooms.filter(r => !r.hidden).map(r => r.id));
    const plan = { ...this.plan, rooms: this.plan.rooms.filter(r => visible.has(r.area)) };
    this.vorschau.innerHTML = plan.rooms.length ? isoSvg(plan, {}).svg : "";
  }

  async save() {
    const f = this.floor();
    if (!f) return;
    const plan = {
      rooms: this.plan.rooms.map(r => ({ area: r.area, x: r.x, y: r.y, w: r.w, d: r.d, boden: r.boden, ...(r.aussen ? { aussen: true } : {}), ...(r.pts ? { pts: roomPts(r).map(([x, y]) => [rnd(x), rnd(y)]) } : {}) })),
      items: this.plan.items.slice(0, PLAN_LIMITS.items).map(it => ({ t: it.t, x: it.x, y: it.y, w: it.w, d: it.d, r: it.r })),
      openings: this.plan.openings.slice(0, PLAN_LIMITS.openings).map(o => {
        const r = this.plan.rooms.find(x => x.area === o.area);
        const where = r?.pts ? { edge: openingEdge(o, r) } : { side: o.side || IDX_SIDE[o.edge] || "n" };
        return { t: o.t, area: o.area, ...where, pos: o.pos, w: o.w, ...(o.entity ? { entity: o.entity } : {}) };
      }),
      devices: Object.fromEntries(Object.entries(this.plan.devices).filter(([id]) => f.rooms.some(r => r.entities.some(e => e.id === id))).slice(0, PLAN_LIMITS.devices)),
    };
    const ok = await this.host.savePlan(f.id, plan);
    if (ok) { this.dirty = false; this.sure = null; this.toast(this.t("pe_saved")); this.render(); }
  }
}

/* ------------------------------------------------------------------ Karte */

const DEFAULTS = {
  title: undefined, show_title: true, show_overview: true, show_unassigned: true, default_tab: "",
  show_stats: true, show_markers: true, dim_dark_rooms: true, show_glow: true, show_weather: true,
  weather_entity: "", zoom: 100, tile_width: 260, read_only: false, language: "",
};

/** Etagen, Räume und Geräte aus den Registern von Home Assistant (ohne Zwischenspeicher). */
function buildModel(hass, layout, lang) {
  const floorsReg = hass.floors || {}, areasReg = hass.areas || {}, entReg = hass.entities || {}, devReg = hass.devices || {};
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
    byArea.get(area).push({ id: ent.entity_id, kind, dc: st.attributes?.device_class || "" });
  }
  const floors = Object.values(floorsReg).map(f => ({
    id: f.floor_id, name: f.name, level: typeof f.level === "number" ? f.level : null,
    icon: f.icon || (typeof f.level === "number" && f.level >= -1 && f.level <= 3 ? `mdi:home-floor-${f.level < 0 ? "negative-1" : f.level}` : "mdi:layers"),
    rooms: [],
  }));
  floors.sort((a, b) => (a.level ?? 99) - (b.level ?? 99) || String(a.name).localeCompare(String(b.name), lang));
  const floorById = new Map(floors.map(f => [f.id, f]));
  const rest = { id: "_ohne", name: translate(lang, "unassigned"), level: null, icon: "mdi:floor-plan", rooms: [], rest: true };
  const rooms = new Map();
  for (const a of Object.values(areasReg)) {
    const cfg = layout?.rooms?.[a.area_id] || {};
    const ents = (byArea.get(a.area_id) || []).sort((x, y) => x.id.localeCompare(y.id));
    const room = {
      id: a.area_id, name: a.name, icon: a.icon || "mdi:texture-box", floorId: floorById.has(a.floor_id) ? a.floor_id : "_ohne", entities: ents,
      outdoor: cfg.outdoor ?? OUTDOOR_RE.test(String(a.name).toLowerCase()), hidden: !!cfg.hidden, cfg,
    };
    rooms.set(a.area_id, room);
    (floorById.get(a.floor_id) || rest).rooms.push(room);
  }
  for (const f of [...floors, rest]) f.rooms.sort((x, y) => String(x.name).localeCompare(String(y.name), lang));
  const allFloors = rest.rooms.length ? [...floors, rest] : floors;
  return { floors: allFloors, realFloors: floors.length, rooms };
}

function readLocalLayout() {
  try {
    const l = JSON.parse(localStorage.getItem(LOCAL_LAYOUT_KEY) || "");
    if (l && typeof l === "object" && l.rooms) return { plans: {}, ...l };
  } catch (e) { /* nichts gespeichert */ }
  return { rooms: {}, plans: {} };
}

class SmarterGrundrissCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._config = { ...DEFAULTS };
    this._hass = null;
    this._tab = null;
    this._filter = "";
    this._layout = { rooms: {}, plans: {} };
    this._plans = new Map();
    this._editor = null;
    this._layoutRev = 0;
    this._integration = null; // null = unbekannt, true/false nach dem Abo
    this._version = null;
    this._acc = { app_version: true, status: true, rooms: true, plan: true, look: false, msw: true };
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
        this._layout = msg.layout && msg.layout.rooms ? { plans: {}, ...msg.layout } : { rooms: {}, plans: {} };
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
    this._layout = readLocalLayout();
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
        this._layout = { ...this._layout, rooms };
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
    const roots = [this.shadowRoot, this._popupHost?.shadowRoot, this._editor?.el?.shadowRoot].filter(Boolean);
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
    const key = [hass.floors, hass.areas, hass.entities, hass.devices, this._layoutRev, Object.keys(hass.states).length, resolveLang(this._config, hass)];
    if (this._model && this._modelKey && key.every((v, i) => v === this._modelKey[i])) return this._model;
    this._model = buildModel(hass, this._layout, resolveLang(this._config, hass));
    this._modelKey = key;
    this._plans = new Map();
    return this._model;
  }

  /** Grundriss einer Etage für die Anzeige (ohne ausgeblendete Räume). */
  _planFor(floor) {
    this._buildModel();
    let p = this._plans.get(floor.id);
    if (!p) {
      p = effectivePlan({ rooms: floor.rooms.filter(r => !r.hidden) }, this._layout.plans?.[floor.id]);
      this._plans.set(floor.id, p);
    }
    return p;
  }

  async _savePlan(floorId, plan) {
    try {
      if (this._integration) await this._hass.callWS({ type: `${DOMAIN}/set_plan`, floor: floorId, plan });
      else {
        const plans = { ...(this._layout.plans || {}) };
        if (plan) plans[floorId] = plan; else delete plans[floorId];
        this._layout = { ...this._layout, plans };
        localStorage.setItem(LOCAL_LAYOUT_KEY, JSON.stringify(this._layout));
        this._layoutRev++;
        this._signature = "";
        this._update();
      }
      return true;
    } catch (e) {
      this._editor?.toast(this._t("save_failed", { e: e?.message || e }), true);
      return false;
    }
  }

  _openEditor(floorId) {
    if (!this._canEdit()) return;
    if (!this._editor) {
      this._editor = new GrundrissEditor({
        hass: () => this._hass, lang: () => resolveLang(this._config, this._hass), layout: () => this._layout, model: () => this._buildModel(),
        savePlan: (f, p) => this._savePlan(f, p), saveRoom: (a, r) => this._saveRoom(a, r), marke: k => this._marke(k),
      });
    }
    const current = this._tab?.startsWith("floor:") ? this._tab.slice(6) : null;
    this._editor.open(floorId || current);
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
    const sig = JSON.stringify([this._tab, this._filter, shown, this._layoutRev, this._rawConfig,
      model.floors.map(f => [f.id, f.name, f.level, f.icon, f.rooms.map(r => [r.id, r.name, r.icon, r.hidden, r.outdoor, r.entities.map(e => e.id).join()])]),
      alarms.map(a => a.key), this._integration, this._version, resolveLang(this._config, this._hass), this._tab === "settings" ? this._hass.user?.is_admin : 0]);
    if (sig !== this._signature) {
      this._signature = sig;
      this._render(model, tabs, liveRooms, alarms);
    }
    this._updateLive(model, liveRooms);
    this._refreshPopup();
    this._editor?.refresh();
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
    this._refs = { stages: [] };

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
    for (const st of this._refs?.stages || []) {
      const rr = st.rooms.get(room.id);
      const el = rr?.label || rr?.tile;
      if (!el) continue;
      el.scrollIntoView({ behavior: "smooth", block: "center" });
      el.classList.add("blitz");
      setTimeout(() => el.classList.remove("blitz"), 2500);
      break;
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
      const plan = this._planFor(f);
      const mini = plan.rooms.length ? this._stage(plan, { cls: "mini" }) : h("div", { class: "iso mini leer" }, icon(f.icon));
      const werte = h("div", { class: "werte" },
        h("span", { class: "wert licht" }, icon("mdi:lightbulb-on-outline"), String(lightsOn)),
        open ? h("span", { class: "wert warn" }, icon("mdi:window-open-variant"), `${open} ${this._t("open")}`) : null,
        temps.length ? h("span", { class: "wert" }, icon("mdi:thermometer"), `${this._fmt(temps.reduce((a, b) => a + b, 0) / temps.length)} ${this._tempUnit()}`) : null,
        alarm ? h("span", { class: "wert warn" }, icon("mdi:alert"), String(alarm)) : null);
      wrap.append(h("button", { class: `stock ${alarm ? "alarm" : ""}`, onclick: () => this._setTab(`floor:${f.id}`) }, mini,
        h("div", { class: "info" }, h("b", {}, f.name), h("small", {}, rooms.length === 1 ? this._t("room1") : this._t("rooms", { n: rooms.length })), werte),
        icon("mdi:chevron-right")));
    }
    return wrap;
  }

  _renderFloor(floor, liveRooms) {
    const wrap = h("div");
    if (!floor) return wrap;
    const rooms = floor.rooms.filter(r => !r.hidden);
    wrap.append(h("div", { class: "kopfzeile" }, icon(floor.icon), h("h3", {}, floor.name),
      h("small", {}, rooms.length === 1 ? this._t("room1") : this._t("rooms", { n: rooms.length })), this._marke("geschoss_reiter"),
      this._canEdit() ? h("button", { class: "btn small", title: this._t("pe_title"), onclick: () => this._openEditor(floor.id) }, icon("mdi:floor-plan"), this._t("pe_edit")) : null));
    if (!rooms.length) { wrap.append(h("div", { class: "hinweis" }, this._t("no_rooms"))); return wrap; }
    // Funktionen ohne eigenen Knopf: Badge mit kurzer Beschriftung über der Zeichnung (Regel 0.10)
    const lang = resolveLang(this._config, this._hass);
    wrap.append(h("div", { class: "exp-zeile" }, ...["iso_ansicht", "licht_live", "symbole_tippen"].map(k => {
      const f = EXPERIMENTAL.find(x => x.key === k);
      return h("span", { class: "exp-item" }, h("small", {}, f.kurz[lang] || f.kurz.en), this._marke(k));
    })));
    const plan = this._planFor(floor);
    wrap.append(this._stage(plan, { labels: true, markers: true, hit: true, cls: "etage" }));
    if (plan.auto && this._canEdit()) wrap.append(h("div", { class: "hinweis" }, this._t("pe_auto_hint")));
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
    for (const r of rooms) {
      const floor = model.floors.find(x => x.id === r.floorId);
      const sub = floor && roomSubPlan(this._planFor(floor), r.id);
      if (!sub) continue;
      const werte = h("span", { class: "werte-reihe", style: { display: "contents" } });
      const stage = this._stage(sub, { markers: true, hit: true, cls: "einzel" });
      const tile = h("div", { class: "kachel" }, stage,
        h("div", { class: "etikett" }, icon(r.icon), h("span", { class: "name", title: r.name }, `${r.name}${floor && !floor.rest ? ` · ${floor.name}` : ""}`), werte));
      const ref = this._refs.stages[this._refs.stages.length - 1].rooms.get(r.id);
      if (ref) { ref.werte = werte; ref.tile = tile; }
      grid.append(tile);
    }
    wrap.append(grid);
    return wrap;
  }

  /**
   * Isometrische Bühne: SVG-Zeichnung plus Ebene mit Symbolen, Raumnamen und Wetter.
   * opts: { labels, markers, hit, cls, register (Standard true) }
   */
  _stage(plan, opts = {}) {
    const model = this._buildModel();
    const lights = [];
    for (const pr of plan.rooms) {
      const room = model.rooms.get(pr.area);
      for (const e of room?.entities || []) {
        if (e.kind !== "light") continue;
        const pos = plan.devices[e.id] || roomCenter(pr);
        lights.push({ id: e.id, area: pr.area, x: pos[0], y: pos[1], led: LED_RE.test(`${e.id} ${this._entityName(e.id)}`.toLowerCase()) });
      }
    }
    const iso = isoSvg(plan, { lights, hit: !!opts.hit });
    const flaeche = h("div", { class: "flaeche" });
    flaeche.innerHTML = iso.svg; // nur eigene, geprüfte Werte (Zahlen, Farben, Bereichs- und Entitäts-IDs)
    const svg = flaeche.firstElementChild;
    const lage = h("div", { class: "lage" });
    flaeche.append(lage);
    // Große Etagen nicht höher als etwa drei Viertel des Bildschirms
    const maxH = { etage: 74, pop: 30 }[opts.cls];
    if (maxH) flaeche.style.maxWidth = `calc(${(iso.vb[2] / iso.vb[3]).toFixed(3)} * ${maxH}vh)`;
    const wrap = h("div", { class: `iso ${opts.cls || ""}` }, flaeche);
    const ref = { svg, rooms: new Map(), markers: new Map(), glows: new Map(), openings: [] };
    svg.querySelectorAll(".gl-l").forEach(el => {
      const l = lights[Number(el.dataset.l)];
      const gid = /url\(#([^)]+)\)/.exec(el.getAttribute("fill") || "")?.[1];
      const stops = gid ? [...svg.querySelectorAll(`[id="${gid}"] stop`)] : [];
      if (!ref.glows.has(l.id)) ref.glows.set(l.id, []);
      ref.glows.get(l.id).push({ el, stops, led: l.led });
    });
    svg.querySelectorAll("[data-e]").forEach(el => ref.openings.push({ el, id: el.dataset.e }));
    svg.querySelectorAll(".hit").forEach(el => el.addEventListener("click", () => this._openPopup(el.dataset.room)));
    for (const pr of plan.rooms) {
      const room = model.rooms.get(pr.area);
      if (!room) continue;
      const rr = { room, alarm: svg.querySelector(`.al[data-room="${pr.area}"]`), label: null, werte: null, wetter: null };
      if (opts.labels) {
        const [lx, ly] = pr.pts ? isoPct(iso.vb, ...roomCenter(pr), 0) : isoPct(iso.vb, pr.x + pr.w / 2, pr.y + pr.d - Math.min(0.6, pr.d * 0.25), 0);
        rr.werte = h("span", { class: "werte-reihe", style: { display: "contents" } });
        rr.label = h("button", { class: "rl", style: { left: `${lx}%`, top: `${ly}%` }, title: room.name, onclick: () => this._openPopup(room.id) },
          icon(room.icon), h("span", { class: "n" }, room.name), rr.werte);
        lage.append(rr.label);
      }
      if (pr.aussen || room.outdoor) {
        const H = 2.4, corners = [[pr.x, pr.y, H], [pr.x + pr.w, pr.y, H], [pr.x + pr.w, pr.y, 0], [pr.x + pr.w, pr.y + pr.d, 0], [pr.x, pr.y + pr.d, 0], [pr.x, pr.y + pr.d, H]]
          .map(([x, y, z]) => isoPct(iso.vb, x, y, z));
        const xs = corners.map(c => c[0]), ys = corners.map(c => c[1]);
        const l = Math.min(...xs), t = Math.min(...ys), w = Math.max(...xs) - l, hh = Math.max(...ys) - t;
        rr.wetter = h("div", { class: "wetter", style: { left: `${l}%`, top: `${t}%`, width: `${w}%`, height: `${hh}%`,
          clipPath: `polygon(${corners.map(([x, y]) => `${(((x - l) / w) * 100).toFixed(1)}% ${(((y - t) / hh) * 100).toFixed(1)}%`).join(",")})` } });
        lage.prepend(rr.wetter);
      }
      ref.rooms.set(pr.area, rr);
      if (opts.markers && this._config.show_markers !== false) {
        for (const e of room.entities) {
          if (!MARKER_KINDS.includes(e.kind) || !plan.devices[e.id]) continue;
          const [mx, my] = isoPct(iso.vb, plan.devices[e.id][0], plan.devices[e.id][1], 1.0);
          const btn = h("button", { class: "mk", style: { left: `${mx}%`, top: `${my}%` } });
          const ic = customElements.get("ha-state-icon") ? h("ha-state-icon") : h("ha-icon");
          btn.append(ic);
          this._bindMarker(btn, e);
          lage.append(btn);
          ref.markers.set(e.id, { btn, ic, kind: e.kind, room });
        }
      }
    }
    if (opts.register !== false) this._refs.stages.push(ref);
    wrap._ref = ref;
    return wrap;
  }

  _bindMarker(btn, m) {
    let timer = null, held = false;
    const moreInfo = () => this._moreInfo(m.id);
    btn.addEventListener("contextmenu", e => { e.preventDefault(); moreInfo(); });
    btn.addEventListener("pointerdown", e => {
      e.stopPropagation();
      held = false;
      timer = setTimeout(() => { held = true; moreInfo(); }, 550);
    });
    const stop = () => { if (timer) { clearTimeout(timer); timer = null; } };
    btn.addEventListener("pointerup", stop);
    btn.addEventListener("pointerleave", stop);
    btn.addEventListener("pointercancel", () => { stop(); held = true; });
    btn.addEventListener("click", e => {
      e.stopPropagation();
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
    const wparts = this._weatherParts(this._weather());
    for (const ref of this._refs.stages) this._liveStage(ref, liveRooms, wparts);
  }

  /** Live-Zustand einer Bühne: dunkle Räume, Lichtschein, offene Fenster, Warnungen, Symbole, Werte, Wetter. */
  _liveStage(ref, liveRooms, wparts) {
    for (const [id, rr] of ref.rooms) {
      const live = liveRooms.get(id);
      if (!live) continue;
      const dark = this._config.dim_dark_rooms !== false && live.lights > 0 && live.lightsOn === 0;
      ref.svg.classList.toggle(`dk-${id}`, dark);
      rr.alarm?.classList.toggle("an", live.alarm.length > 0);
      rr.label?.classList.toggle("alarm", live.alarm.length > 0);
      rr.tile?.classList.toggle("alarm", live.alarm.length > 0);
      if (rr.werte) {
        const parts = [];
        if (live.temp !== null) parts.push(h("span", { class: "wert" }, icon("mdi:thermometer"), `${this._fmt(live.temp)}°`));
        if (rr.tile && live.hum !== null) parts.push(h("span", { class: "wert" }, icon("mdi:water-percent"), `${this._fmt(live.hum, 0)} %`));
        if (live.lights) parts.push(h("span", { class: "wert licht" }, icon(live.lightsOn ? "mdi:lightbulb-on" : "mdi:lightbulb-outline"), `${live.lightsOn}/${live.lights}`));
        if (live.open) parts.push(h("span", { class: "wert warn" }, icon("mdi:window-open-variant"), String(live.open)));
        if (live.motion) parts.push(h("span", { class: "wert punkt" }, rr.tile ? this._t("motion") : ""));
        const key = parts.map(p => p.textContent + p.className).join("|");
        if (rr.werte.dataset.k !== key) { rr.werte.dataset.k = key; rr.werte.replaceChildren(...parts); }
      }
      if (rr.wetter) {
        const wkey = wparts.join(" ");
        if (rr.wetter.dataset.k !== wkey) {
          rr.wetter.dataset.k = wkey;
          rr.wetter.className = `wetter ${wparts.includes("dunkel") ? "dunkel" : ""}`;
          rr.wetter.replaceChildren(...wparts.filter(c => c !== "dunkel").map(c => h("div", { class: c })));
        }
      }
    }
    for (const [id, list] of ref.glows) {
      const st = this._st(id);
      const on = isActive("light", st) && this._config.show_glow !== false;
      const bri = Number(st?.attributes?.brightness);
      const color = lightColor(st) || "var(--sg-color-glow)";
      for (const g of list) {
        g.el.style.opacity = on ? String(0.55 + 0.45 * (isNaN(bri) ? 1 : bri / 255)) : "0";
        if (g.led) g.el.style.stroke = color;
        else for (const s of g.stops) s.style.stopColor = color;
      }
    }
    for (const o of ref.openings) o.el.classList.toggle("auf", isActive("opening", this._st(o.id)));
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
      const name = this._entityName(id, mk.room);
      mk.btn.title = `${name}: ${this._stateText(mk.kind, st)}`;
      mk.btn.setAttribute("aria-label", mk.btn.title);
      if (mk.ic.localName === "ha-state-icon") { mk.ic.hass = this._hass; mk.ic.stateObj = st; }
      else mk.ic.setAttribute("icon", st?.attributes?.icon || FALLBACK_ICONS[mk.kind][on ? 1 : 0]);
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

    const markers = [...model.rooms.values()].reduce((n, r) => n + r.entities.filter(e => MARKER_KINDS.includes(e.kind)).length, 0);
    wrap.append(this._acco("status", "mdi:floor-plan", this._t("status"), "", h("div", {},
      this._line(this._t("connected"), this._integration ? this._t("yes") : this._t("no"), this._integration ? "" : "warn"),
      this._line(this._t("floors"), String(model.realFloors)),
      this._line(this._t("areas"), String(model.rooms.size)),
      this._line(this._t("devices_placed"), String(markers)),
      this._line(this._t("pe_plans"), String(Object.keys(this._layout.plans || {}).length)),
      !model.realFloors ? h("div", { class: "hinweis" }, this._t("no_floors")) : null)));

    if (this._canEdit()) {
      const area = h("div", {}, h("div", { class: "knopfreihe", style: { marginTop: "0", marginBottom: "8px" } }, this._marke("etagen_raeume")), this._vw.render());
      wrap.append(this._acco("rooms", "mdi:home-edit-outline", this._t("v_title"), `${model.realFloors} · ${model.rooms.size}`, area));
    }
    if (this._canEdit()) {
      wrap.append(this._acco("plan", "mdi:floor-plan", this._t("pe_title"), "", h("div", {},
        h("div", { class: "hinweis" }, this._t("pe_hint")),
        this._integration === false ? h("div", { class: "hinweis", style: { color: "var(--sg-color-warning)" } }, this._t("pe_local")) : null,
        h("div", { class: "knopfreihe" }, h("button", { class: "btn primary", onclick: () => this._openEditor() }, icon("mdi:floor-plan"), this._t("pe_open")), this._marke("grundriss_editor")))));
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
      this._layoutRev, resolveLang(this._config, this._hass)]);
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
    const fl = this._buildModel().floors.find(x => x.id === room.floorId);
    const sub = fl && !room.hidden ? roomSubPlan(this._planFor(fl), room.id) : null;
    if (sub) {
      const stage = this._stage(sub, { register: false, cls: "pop" });
      this._liveStage(stage._ref, new Map([[room.id, this._roomLive(room)]]), this._weatherParts(this._weather()));
      fenster.append(h("div", { class: "fbild" }, stage));
    }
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
    const check = (key, label, val) => {
      const box = h("input", { type: "checkbox", "data-fk": key, ".checked": !!val });
      box.addEventListener("change", () => this._saveRoom(room.id, { ...cfg, [key]: box.checked }));
      return h("label", { class: "haken" }, box, label);
    };
    const head = h("div", { class: "knopfreihe", style: { marginTop: "0" } }, this._marke("raum_darstellung"));
    const edit = h("div", { class: "knopfreihe" }, h("button", { class: "btn small", "data-fk": "plan", onclick: () => { this._closePopup(); this._openEditor(room.floorId); } }, icon("mdi:floor-plan"), this._t("pe_title")));
    return this._popupAcco("look", this._t("g_look"), "", [head, check("outdoor", this._t("outdoor"), room.outdoor), check("hidden", this._t("hidden_room"), room.hidden), edit], false);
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
    this._layout = { rooms: {}, plans: {} };
    this._vw = new GrundrissVerwaltung({
      hass: () => this._hass, lang: () => resolveLang(this._config, this._hass), layout: () => this._layout,
      saveRoom: (a, r) => this._saveRoom(a, r), toast: (t, e) => this._toast(t, e), refresh: () => this._renderRooms(),
    });
    this._editor = new GrundrissEditor({
      hass: () => this._hass, lang: () => resolveLang(this._config, this._hass), layout: () => this._layout, model: () => this._model(),
      savePlan: (f, p) => this._savePlan(f, p), saveRoom: (a, r) => this._saveRoom(a, r), marke: () => h("span"),
    });
  }

  _model() {
    const hass = this._hass, lang = resolveLang(this._config, hass);
    const key = [hass.floors, hass.areas, hass.entities, hass.devices, this._layout, Object.keys(hass.states).length, lang];
    if (!this._mKey || key.some((v, i) => v !== this._mKey[i])) { this._m = buildModel(hass, this._layout, lang); this._mKey = key; }
    return this._m;
  }

  async _savePlan(floorId, plan) {
    try {
      if (this._version === false) {
        this._layout = { ...this._layout, plans: { ...(this._layout.plans || {}), [floorId]: plan } };
        localStorage.setItem(LOCAL_LAYOUT_KEY, JSON.stringify(this._layout));
      } else await this._hass.callWS({ type: `${DOMAIN}/set_plan`, floor: floorId, plan });
      return true;
    } catch (e) {
      this._editor.toast(translate(resolveLang(this._config, this._hass), "save_failed", { e: e?.message || e }), true);
      return false;
    }
  }

  async _saveRoom(areaId, room) {
    const clean = room && Object.keys(room).length ? room : null;
    try {
      if (this._version === false) {
        const rooms = { ...(this._layout.rooms || {}) };
        if (clean) rooms[areaId] = clean; else delete rooms[areaId];
        this._layout = { ...this._layout, rooms };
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
    const lang = resolveLang(this._config, this._hass);
    this._rooms.replaceChildren(h("summary", {}, translate(lang, "v_title")),
      h("div", { class: "plan" }, h("div", { class: "hinweis" }, translate(lang, "pe_hint")),
        h("button", { class: "planknopf", disabled: !this._hass.user?.is_admin, onclick: () => this._editor.open() }, h("ha-icon", { icon: "mdi:floor-plan" }), translate(lang, "pe_open"))),
      this._vw.render());
    if (focusKey) this.shadowRoot.querySelector(`[data-fk="${CSS.escape(focusKey)}"]`)?.focus();
  }

  setConfig(config) { this._config = { ...(config || {}) }; this._render(); }

  set hass(hass) {
    const first = !this._hass;
    this._hass = hass;
    if (first) {
      hass.connection?.subscribeMessage?.(msg => { this._version = msg.version; this._layout = { rooms: {}, plans: {}, ...(msg.layout || {}) }; this._render(); this._editor.refresh(); }, { type: `${DOMAIN}/subscribe` })
        .then?.(unsub => { this._unsub = unsub; }).catch?.(() => {
          this._version = false;
          this._layout = readLocalLayout();
          this._render();
        });
    }
    this._editor.refresh();
    if (this._form) {
      this._form.hass = hass;
      // Etagen und Räume neu zeichnen, wenn Home Assistant die Register ändert
      if (hass.floors !== this._lastFloors || hass.areas !== this._lastAreas) { this._lastFloors = hass.floors; this._lastAreas = hass.areas; this._form.schema = this._schema(); this._renderRooms(); }
    } else this._render();
  }

  disconnectedCallback() { if (this._unsub) { this._unsub(); this._unsub = null; } this._editor.close(true); }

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
    else if (v === false) state = "Ohne Integration speichert die Karte den Grundriss nur im Browser.";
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
        .plan{border:1px solid var(--divider-color);border-radius:10px;padding:10px;margin-bottom:10px}
        .plan .hinweis{color:var(--secondary-text-color);font-size:13px;line-height:1.4;margin-bottom:8px}
        .planknopf{font:inherit;display:inline-flex;align-items:center;gap:6px;padding:6px 12px;border-radius:6px;border:1px solid #3b6642;background:#3b6642;color:#fff;cursor:pointer}
        .planknopf[disabled]{opacity:.5;cursor:default}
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
  window.customCards.push({ type: "smarter-grundriss-card", name: "Smarter Grundriss", description: "Etagen als Reiter, selbst gezeichnet in isometrischer Ansicht, live mit Licht, Fenstern, Wetter und Warnungen. Mit Grundriss-Editor.", preview: false, documentationURL: "https://github.com/Meine-smarte-Welt/smarter_grundriss" });
}
console.info(`%c SMARTER GRUNDRISS %c v${CARD_VERSION} `, "color:#fff;background:#3b6642;font-weight:700", "color:#3b6642;background:#eef5ef;font-weight:700");
