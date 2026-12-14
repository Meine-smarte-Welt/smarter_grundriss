# SHA256 (Inhalt ab Zeile 2, d.h. dieser Datei ohne diese erste Zeile): 58e6ab6c12566c3dfd2435bcd442dd3204feb1f1133e7acb2f2e26629a02ec6d
"""WebSocket-Befehle fuer die Karte."""

from __future__ import annotations

from typing import Any

import voluptuous as vol

from homeassistant.components import websocket_api
from homeassistant.core import HomeAssistant, callback

from .const import DOMAIN
from .layout import AREA_RE, FLOOR_RE, LayoutError


def _manager(hass: HomeAssistant):
    return hass.data.get(DOMAIN)


@callback
def async_register(hass: HomeAssistant) -> None:
    websocket_api.async_register_command(hass, ws_subscribe)
    websocket_api.async_register_command(hass, ws_set_room)
    websocket_api.async_register_command(hass, ws_set_plan)
    websocket_api.async_register_command(hass, ws_check_update)


@websocket_api.websocket_command({vol.Required("type"): f"{DOMAIN}/subscribe"})
@callback
def ws_subscribe(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    """Liefert Version und Anordnung und danach jede Aenderung."""
    manager = _manager(hass)
    if manager is None:
        connection.send_error(msg["id"], "not_loaded", "Smarter Grundriss ist nicht eingerichtet")
        return

    @callback
    def _forward(data: dict[str, Any]) -> None:
        connection.send_message(websocket_api.event_message(msg["id"], data))

    connection.subscriptions[msg["id"]] = manager.async_subscribe(_forward)
    connection.send_result(msg["id"])
    _forward(manager.snapshot())


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/set_room",
        vol.Required("area"): vol.All(str, vol.Match(AREA_RE)),
        vol.Optional("room"): vol.Any(None, dict),
    }
)
@websocket_api.require_admin
@callback
def ws_set_room(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    """Speichert die Schalter eines Raums (nur Administratoren)."""
    manager = _manager(hass)
    if manager is None:
        connection.send_error(msg["id"], "not_loaded", "Smarter Grundriss ist nicht eingerichtet")
        return
    try:
        manager.async_set_room(msg["area"], msg.get("room"))
    except LayoutError as err:
        connection.send_error(msg["id"], "invalid_format", f"Ungueltige Angabe: {err}")
        return
    connection.send_result(msg["id"], {"ok": True})


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/set_plan",
        vol.Required("floor"): vol.All(str, vol.Match(FLOOR_RE)),
        vol.Optional("plan"): vol.Any(None, dict),
    }
)
@websocket_api.require_admin
@callback
def ws_set_plan(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    """Speichert den Grundriss einer Etage (nur Administratoren)."""
    manager = _manager(hass)
    if manager is None:
        connection.send_error(msg["id"], "not_loaded", "Smarter Grundriss ist nicht eingerichtet")
        return
    try:
        manager.async_set_plan(msg["floor"], msg.get("plan"))
    except LayoutError as err:
        connection.send_error(msg["id"], "invalid_format", f"Ungueltige Angabe: {err}")
        return
    connection.send_result(msg["id"], {"ok": True})


@websocket_api.websocket_command({vol.Required("type"): f"{DOMAIN}/check_update"})
@websocket_api.require_admin
@websocket_api.async_response
async def ws_check_update(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    """Prueft sofort auf eine neue Version (nur Administratoren)."""
    manager = _manager(hass)
    if manager is None:
        connection.send_error(msg["id"], "not_loaded", "Smarter Grundriss ist nicht eingerichtet")
        return
    connection.send_result(msg["id"], await manager.async_check_update())
