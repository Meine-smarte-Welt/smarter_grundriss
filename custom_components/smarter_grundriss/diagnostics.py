# SHA256 (Inhalt ab Zeile 2, d.h. dieser Datei ohne diese erste Zeile): ffa5a87bb0e7c673cb1ebd82077294228eb9c21e00c04045989d8de0a9048a47
"""Diagnose-Download: nur Zahlen, keine Namen, Bereiche oder Entitaets-IDs."""

from __future__ import annotations

from typing import Any

from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant

from .const import VERSION


async def async_get_config_entry_diagnostics(hass: HomeAssistant, entry: ConfigEntry) -> dict[str, Any]:
    manager = entry.runtime_data
    rooms = manager.layout.get("rooms", {})
    plans = manager.layout.get("plans", {})
    return {
        "version": VERSION,
        "options": dict(entry.options),
        "version_info": {k: v for k, v in manager.version_info.items() if k != "release_url"},
        "rooms_configured": len(rooms),
        "plans_saved": len(plans),
        "plan_rooms": sum(len(p.get("rooms", [])) for p in plans.values()),
        "plan_items": sum(len(p.get("items", [])) for p in plans.values()),
        "plan_openings": sum(len(p.get("openings", [])) for p in plans.values()),
        "devices_placed": sum(len(p.get("devices", {})) for p in plans.values()),
        "outdoor_rooms": sum(1 for r in rooms.values() if r.get("outdoor")),
        "hidden_rooms": sum(1 for r in rooms.values() if r.get("hidden")),
    }
