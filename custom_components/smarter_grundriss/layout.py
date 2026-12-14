# SHA256 (Inhalt ab Zeile 2, d.h. dieser Datei ohne diese erste Zeile): 66eab77ebe8bb81fff8489160667232fb03ae6326142bf60be0150b8ea2bda02
"""Pruefung und Ablage des Grundrisses (Raeume, Moebel, Tueren, Fenster, Geraete je Etage).

Ohne Home-Assistant-Importe, damit die Pruefung ohne laufendes Home Assistant
testbar bleibt. Alle Masse in Metern.
"""

from __future__ import annotations

import math
import re
from typing import Any

from .const import (
    FLOORS,
    FURNITURE,
    MAX_DEVICES_PER_PLAN,
    MAX_ITEMS_PER_PLAN,
    MAX_OPENINGS_PER_PLAN,
    MAX_PLAN_SIZE,
    MAX_PLANS,
    MAX_ROOM_POINTS,
    MAX_ROOMS,
    MAX_ROOMS_PER_PLAN,
)

AREA_RE = re.compile(r"^[a-z0-9_]{1,64}$")
FLOOR_RE = re.compile(r"^[a-z0-9_]{1,64}$")
ENTITY_RE = re.compile(r"^[a-z0-9_]{1,64}\.[a-z0-9_]{1,200}$")
SIDES = ("n", "e", "s", "w")
OPENING_TYPES = ("door", "window")


class LayoutError(ValueError):
    """Ungueltige Daten fuer den Grundriss."""


def _num(value: Any, low: float, high: float, what: str) -> float:
    try:
        number = float(value)
    except (TypeError, ValueError) as err:
        raise LayoutError(what) from err
    if not math.isfinite(number):
        raise LayoutError(what)
    return round(min(high, max(low, number)), 3)


def _area(value: Any) -> str:
    if not isinstance(value, str) or not AREA_RE.match(value):
        raise LayoutError("area")
    return value


def clean_room(data: Any) -> dict[str, Any]:
    """Schalter eines Raums (ausgeblendet, Aussenbereich). Alte Felder (Bild, Prozent-Positionen) fallen weg."""
    if not isinstance(data, dict):
        raise LayoutError("room")
    room: dict[str, Any] = {}
    for flag in ("outdoor", "hidden"):
        if flag in data and data[flag] is not None:
            room[flag] = bool(data[flag])
    return room


def _clean_points(data: Any) -> list[list[float]]:
    """Ecken eines frei gezeichneten Raums (Vieleck, 3 bis MAX_ROOM_POINTS Ecken, Flaeche > 0)."""
    if not isinstance(data, list) or not 3 <= len(data) <= MAX_ROOM_POINTS:
        raise LayoutError("points")
    points: list[list[float]] = []
    for point in data:
        if not isinstance(point, (list, tuple)) or len(point) != 2:
            raise LayoutError("points")
        points.append([
            _num(point[0], 0, MAX_PLAN_SIZE, "position"),
            _num(point[1], 0, MAX_PLAN_SIZE, "position"),
        ])
    area = 0.0
    for i, (x0, y0) in enumerate(points):
        x1, y1 = points[(i + 1) % len(points)]
        area += x0 * y1 - x1 * y0
    if abs(area) / 2 < 0.25:
        raise LayoutError("points")
    return points


def _clean_plan_room(data: Any) -> dict[str, Any]:
    if not isinstance(data, dict):
        raise LayoutError("plan_room")
    if data.get("pts") is not None:
        points = _clean_points(data.get("pts"))
        xs = [p[0] for p in points]
        ys = [p[1] for p in points]
        room = {
            "area": _area(data.get("area")),
            "x": min(xs),
            "y": min(ys),
            "w": round(max(xs) - min(xs), 3),
            "d": round(max(ys) - min(ys), 3),
            "pts": points,
        }
        if room["w"] < 0.5 or room["d"] < 0.5:
            raise LayoutError("size")
        floor = data.get("boden", "holz")
        if floor not in FLOORS:
            raise LayoutError("boden")
        room["boden"] = floor
        if data.get("aussen"):
            room["aussen"] = True
        return room
    room = {
        "area": _area(data.get("area")),
        "x": _num(data.get("x"), 0, MAX_PLAN_SIZE, "position"),
        "y": _num(data.get("y"), 0, MAX_PLAN_SIZE, "position"),
        "w": _num(data.get("w"), 0.5, MAX_PLAN_SIZE, "size"),
        "d": _num(data.get("d"), 0.5, MAX_PLAN_SIZE, "size"),
    }
    floor = data.get("boden", "holz")
    if floor not in FLOORS:
        raise LayoutError("boden")
    room["boden"] = floor
    if data.get("aussen"):
        room["aussen"] = True
    return room


def _clean_item(data: Any) -> dict[str, Any]:
    if not isinstance(data, dict) or data.get("t") not in FURNITURE:
        raise LayoutError("item")
    rot = data.get("r", 0)
    if rot not in (0, 90, 180, 270):
        raise LayoutError("rotation")
    return {
        "t": data["t"],
        "x": _num(data.get("x"), 0, MAX_PLAN_SIZE, "position"),
        "y": _num(data.get("y"), 0, MAX_PLAN_SIZE, "position"),
        "w": _num(data.get("w"), 0.1, 20, "size"),
        "d": _num(data.get("d"), 0.1, 20, "size"),
        "r": rot,
    }


def _clean_opening(data: Any) -> dict[str, Any]:
    if not isinstance(data, dict) or data.get("t") not in OPENING_TYPES:
        raise LayoutError("opening")
    opening: dict[str, Any] = {"t": data["t"], "area": _area(data.get("area"))}
    edge = data.get("edge")
    if edge is not None:
        # Wand eines frei gezeichneten Raums (Nummer der Kante)
        if isinstance(edge, bool) or not isinstance(edge, int) or not 0 <= edge < MAX_ROOM_POINTS:
            raise LayoutError("edge")
        opening["edge"] = edge
    elif data.get("side") in SIDES:
        opening["side"] = data["side"]
    else:
        raise LayoutError("side")
    opening |= {
        "pos": _num(data.get("pos", 0.5), 0, 1, "position"),
        "w": _num(data.get("w", 0.9), 0.3, 12, "size"),
    }
    entity = data.get("entity")
    if entity:
        if not isinstance(entity, str) or not ENTITY_RE.match(entity):
            raise LayoutError("entity")
        opening["entity"] = entity
    return opening


def _list(data: Any, limit: int, what: str) -> list[Any]:
    if data is None:
        return []
    if not isinstance(data, list) or len(data) > limit:
        raise LayoutError(what)
    return data


def clean_plan(data: Any) -> dict[str, Any]:
    """Prueft den Grundriss einer Etage und gibt eine bereinigte Kopie zurueck."""
    if not isinstance(data, dict):
        raise LayoutError("plan")
    rooms = [_clean_plan_room(r) for r in _list(data.get("rooms"), MAX_ROOMS_PER_PLAN, "rooms")]
    seen: set[str] = set()
    for room in rooms:
        if room["area"] in seen:
            raise LayoutError("duplicate_area")
        seen.add(room["area"])
    items = [_clean_item(i) for i in _list(data.get("items"), MAX_ITEMS_PER_PLAN, "items")]
    openings = [_clean_opening(o) for o in _list(data.get("openings"), MAX_OPENINGS_PER_PLAN, "openings")]
    devices_in = data.get("devices") or {}
    if not isinstance(devices_in, dict) or len(devices_in) > MAX_DEVICES_PER_PLAN:
        raise LayoutError("devices")
    devices: dict[str, list[float]] = {}
    for entity_id, pos in devices_in.items():
        if not isinstance(entity_id, str) or not ENTITY_RE.match(entity_id):
            raise LayoutError("entity")
        if not isinstance(pos, (list, tuple)) or len(pos) != 2:
            raise LayoutError("position")
        devices[entity_id] = [
            _num(pos[0], 0, MAX_PLAN_SIZE, "position"),
            _num(pos[1], 0, MAX_PLAN_SIZE, "position"),
        ]
    return {"rooms": rooms, "items": items, "openings": openings, "devices": devices}


def clean_layout(data: Any) -> dict[str, Any]:
    """Prueft die gesamte Ablage ``{"rooms": {area_id: {...}}, "plans": {floor_id: {...}}}``."""
    if not isinstance(data, dict):
        raise LayoutError("layout")
    rooms = data.get("rooms") or {}
    if not isinstance(rooms, dict) or len(rooms) > MAX_ROOMS:
        raise LayoutError("rooms")
    result: dict[str, Any] = {}
    for area_id, room in rooms.items():
        cleaned = clean_room(room)
        if cleaned:
            result[_area(area_id)] = cleaned
    plans_in = data.get("plans") or {}
    if not isinstance(plans_in, dict) or len(plans_in) > MAX_PLANS:
        raise LayoutError("plans")
    plans: dict[str, Any] = {}
    for floor_id, plan in plans_in.items():
        if not isinstance(floor_id, str) or not FLOOR_RE.match(floor_id):
            raise LayoutError("floor")
        plans[floor_id] = clean_plan(plan)
    return {"rooms": result, "plans": plans}
