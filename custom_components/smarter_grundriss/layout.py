# SHA256 (Inhalt ab Zeile 2, d.h. dieser Datei ohne diese erste Zeile): 8409fc0c1babdbeebf88ba438ea996419cf063b147d9e0cbb99201123db7773d
"""Pruefung und Ablage der Raumanordnung (Positionen der Symbole, Bild je Raum).

Ohne Home-Assistant-Importe, damit die Pruefung ohne laufendes Home Assistant
testbar bleibt.
"""

from __future__ import annotations

import re
from typing import Any

from .const import BUILTIN_IMAGES, MAX_MARKERS_PER_ROOM, MAX_ROOMS

AREA_RE = re.compile(r"^[a-z0-9_]{1,64}$")
ENTITY_RE = re.compile(r"^[a-z0-9_]{1,64}\.[a-z0-9_]{1,200}$")
# Eigene Bilder nur aus Home Assistant selbst oder per https; keine Anfuehrungszeichen,
# spitzen Klammern oder Leerzeichen (das Bild landet als CSS-Hintergrund in der Karte).
IMAGE_RE = re.compile(r"^(?:/local/|/media/local/|/api/image/serve/|https://)[A-Za-z0-9._~/%:?=&+,@!$*-]{1,500}$")


class LayoutError(ValueError):
    """Ungueltige Daten fuer die Raumanordnung."""


def clean_image(value: Any) -> str:
    """Gibt ein erlaubtes Bild zurueck: eingebauter Name, eigene Adresse oder leer."""
    text = str(value or "").strip()
    if not text:
        return ""
    if text in BUILTIN_IMAGES:
        return text
    if IMAGE_RE.match(text) and ".." not in text:
        return text
    raise LayoutError("image")


def _coord(value: Any) -> float:
    try:
        number = float(value)
    except (TypeError, ValueError) as err:
        raise LayoutError("position") from err
    if number != number:  # NaN
        raise LayoutError("position")
    return round(min(100.0, max(0.0, number)), 2)


def clean_room(data: Any) -> dict[str, Any]:
    """Prueft die Angaben zu einem Raum und gibt eine bereinigte Kopie zurueck."""
    if not isinstance(data, dict):
        raise LayoutError("room")
    room: dict[str, Any] = {}
    if "image" in data:
        image = clean_image(data.get("image"))
        if image:
            room["image"] = image
    for flag in ("outdoor", "hidden"):
        if flag in data and data[flag] is not None:
            room[flag] = bool(data[flag])
    markers = data.get("markers") or {}
    if not isinstance(markers, dict) or len(markers) > MAX_MARKERS_PER_ROOM:
        raise LayoutError("markers")
    clean_markers: dict[str, list[float]] = {}
    for entity_id, pos in markers.items():
        if not isinstance(entity_id, str) or not ENTITY_RE.match(entity_id):
            raise LayoutError("entity")
        if not isinstance(pos, (list, tuple)) or len(pos) != 2:
            raise LayoutError("position")
        clean_markers[entity_id] = [_coord(pos[0]), _coord(pos[1])]
    if clean_markers:
        room["markers"] = clean_markers
    return room


def clean_layout(data: Any) -> dict[str, Any]:
    """Prueft die gesamte Anordnung ``{"rooms": {area_id: {...}}}``."""
    if not isinstance(data, dict):
        raise LayoutError("layout")
    rooms = data.get("rooms") or {}
    if not isinstance(rooms, dict) or len(rooms) > MAX_ROOMS:
        raise LayoutError("rooms")
    result: dict[str, Any] = {}
    for area_id, room in rooms.items():
        if not isinstance(area_id, str) or not AREA_RE.match(area_id):
            raise LayoutError("area")
        cleaned = clean_room(room)
        if cleaned:
            result[area_id] = cleaned
    return {"rooms": result}
