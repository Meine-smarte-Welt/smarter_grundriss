# SHA256 (Inhalt ab Zeile 2, d.h. dieser Datei ohne diese erste Zeile): a91feb8e0c772b1e77c6b750787330fd9a61384a085d58882a63ad85a36080dd
"""Konstanten fuer Smarter Grundriss."""

from __future__ import annotations

DOMAIN = "smarter_grundriss"
NAME = "Smarter Grundriss"
VERSION = "0.1.0"
GITHUB_REPO = "Meine-smarte-Welt/smarter_grundriss"
RELEASES_URL = f"https://github.com/{GITHUB_REPO}/releases"

URL_BASE = "/smarter_grundriss_files"
URL_BRAND = "/smarter_grundriss_brand"
CARD_FILENAME = "smarter-grundriss-card.js"
CARD_URL = f"{URL_BASE}/{CARD_FILENAME}"

STORAGE_KEY = f"{DOMAIN}.layout"
STORAGE_VERSION = 1
SAVE_DELAY = 2

UPDATE_INTERVAL_HOURS = 12
CONF_CHECK_UPDATES = "check_updates"
DEFAULT_CHECK_UPDATES = True

FEEDBACK_URL = "https://feedback.meinesmartewelt.de/"
YOUTUBE_SUB_URL = "https://www.youtube.com/@meinesmartewelt?sub_confirmation=1"
SUPPORT_URL = "https://meinesmartewelt.de/linktree"

# Eingebaute Raumbilder (www/raeume/<name>.webp)
BUILTIN_IMAGES = ("wohnzimmer", "schlafzimmer", "kueche", "buero", "technik", "dachterrasse", "leer")

# Grenzen fuer gespeicherte Daten (Schutz vor uebergrossen Eingaben)
MAX_ROOMS = 200
MAX_MARKERS_PER_ROOM = 80

# Registry der experimentellen Funktionen. Gleich zu EXPERIMENTAL in der Karte
# und zu EXPERIMENTELL.md (Regelwerk 0.10).
EXPERIMENTAL_FEATURES = (
    "geschoss_reiter",
    "uebersicht",
    "raumbilder",
    "licht_live",
    "symbole_tippen",
    "positionen_bearbeiten",
    "raum_popup",
    "raum_darstellung",
    "wetter",
    "warnungen",
    "status_filter",
)
