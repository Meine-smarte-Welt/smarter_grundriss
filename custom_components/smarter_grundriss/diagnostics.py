# SHA256 (Inhalt ab Zeile 2, d.h. dieser Datei ohne diese erste Zeile): a327822faeb118ff56092fce9e073e32ef18a83546058db629e1b8ff8c1d3734
"""Diagnose-Download: nur Zahlen, keine Namen, Bereiche oder Entitaets-IDs."""

from __future__ import annotations

from typing import Any

from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant

from .const import VERSION


async def async_get_config_entry_diagnostics(hass: HomeAssistant, entry: ConfigEntry) -> dict[str, Any]:
    manager = entry.runtime_data
    rooms = manager.layout.get("rooms", {})
    return {
        "version": VERSION,
        "options": dict(entry.options),
        "version_info": {k: v for k, v in manager.version_info.items() if k != "release_url"},
        "rooms_configured": len(rooms),
        "markers_placed": sum(len(r.get("markers", {})) for r in rooms.values()),
        "own_images": sum(1 for r in rooms.values() if str(r.get("image", "")).startswith(("/", "https://"))),
        "outdoor_rooms": sum(1 for r in rooms.values() if r.get("outdoor")),
        "hidden_rooms": sum(1 for r in rooms.values() if r.get("hidden")),
    }
