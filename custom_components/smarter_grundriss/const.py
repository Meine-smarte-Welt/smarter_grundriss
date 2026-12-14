# SHA256 (Inhalt ab Zeile 2, d.h. dieser Datei ohne diese erste Zeile): f60d4564cb2beabcc222db78e135b59b0073684c9cd0cd533352b89b6f781c7a
"""Konstanten fuer Smarter Grundriss."""

from __future__ import annotations

DOMAIN = "smarter_grundriss"
NAME = "Smarter Grundriss"
VERSION = "0.5.0"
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

# Grundriss: Bodenarten und Moebel (gleich zu FLOORS/FURNITURE in der Karte)
FLOORS = ("holz", "fliese", "beton", "terrasse", "teppich")
FURNITURE = (
    "sofa", "sessel", "bett", "nachttisch", "schrank", "regal", "tisch", "couchtisch", "teppich",
    "tvboard", "zeile", "insel", "kuehlschrank", "schreibtisch", "stuhl", "pflanze", "waermepumpe",
    "speicher", "waschmaschine", "schaltschrank", "wanne", "dusche", "wc", "waschbecken",
    "gartenstuhl", "gartentisch", "liege", "treppe",
)

# Grenzen fuer gespeicherte Daten (Schutz vor uebergrossen Eingaben)
MAX_ROOMS = 200
MAX_PLANS = 20
MAX_PLAN_SIZE = 60
MAX_ROOMS_PER_PLAN = 60
MAX_ITEMS_PER_PLAN = 400
MAX_OPENINGS_PER_PLAN = 200
MAX_DEVICES_PER_PLAN = 500
MAX_ROOM_POINTS = 32

# Registry der experimentellen Funktionen. Gleich zu EXPERIMENTAL in der Karte
# und zu EXPERIMENTELL.md (Regelwerk 0.10).
EXPERIMENTAL_FEATURES = (
    "geschoss_reiter",
    "uebersicht",
    "iso_ansicht",
    "licht_live",
    "symbole_tippen",
    "etagen_raeume",
    "grundriss_editor",
    "raum_popup",
    "raum_darstellung",
    "wetter",
    "warnungen",
    "status_filter",
)
