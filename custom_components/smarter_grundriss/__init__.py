# SHA256 (Inhalt ab Zeile 2, d.h. dieser Datei ohne diese erste Zeile): e088208d888c2397914a1c3269cfab22698d1a1b56258e1241a2795d7815be86
"""Smarter Grundriss: Geschosse und Raeume als lebendige Grundriss-Karte."""

from __future__ import annotations

import logging
import os

from homeassistant.components.http import StaticPathConfig
from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant
from homeassistant.helpers import config_validation as cv
from homeassistant.helpers.typing import ConfigType

from .const import (
    CARD_FILENAME,
    CARD_URL,
    CONF_CHECK_UPDATES,
    DEFAULT_CHECK_UPDATES,
    DOMAIN,
    URL_BASE,
    URL_BRAND,
    VERSION,
)
from .manager import GrundrissManager
from .websocket_api import async_register as async_register_ws

_LOGGER = logging.getLogger(__name__)

CONFIG_SCHEMA = cv.config_entry_only_config_schema(DOMAIN)

type GrundrissConfigEntry = ConfigEntry[GrundrissManager]


async def async_setup(hass: HomeAssistant, config: ConfigType) -> bool:
    """WebSocket-Befehle einmalig anmelden."""
    async_register_ws(hass)
    return True


async def async_setup_entry(hass: HomeAssistant, entry: GrundrissConfigEntry) -> bool:
    manager = GrundrissManager(hass, entry.options.get(CONF_CHECK_UPDATES, DEFAULT_CHECK_UPDATES))
    await manager.async_load()
    entry.runtime_data = manager
    hass.data[DOMAIN] = manager
    await _async_register_card(hass)
    return True


async def async_unload_entry(hass: HomeAssistant, entry: GrundrissConfigEntry) -> bool:
    entry.runtime_data.async_unload()
    hass.data.pop(DOMAIN, None)
    return True


async def async_remove_entry(hass: HomeAssistant, entry: ConfigEntry) -> None:
    """Beim Loeschen die Karte wieder aus den Ressourcen nehmen."""
    await _async_remove_lovelace_resource(hass)


# ---------------------------------------------------------------------------
# Dashboard-Karte
# ---------------------------------------------------------------------------


async def _async_register_card(hass: HomeAssistant) -> None:
    """Stellt Karte, Raumbilder und Logo bereit und traegt die Karte als Ressource ein."""
    base = os.path.dirname(__file__)
    registered = hass.data.setdefault(f"{DOMAIN}_static_paths", set())
    paths = []
    if URL_BASE not in registered:
        paths.append(StaticPathConfig(URL_BASE, os.path.join(base, "www"), False))
        registered.add(URL_BASE)
    if URL_BRAND not in registered and os.path.isdir(os.path.join(base, "brand")):
        paths.append(StaticPathConfig(URL_BRAND, os.path.join(base, "brand"), False))
        registered.add(URL_BRAND)
    if paths:
        await hass.http.async_register_static_paths(paths)
    if not os.path.exists(os.path.join(base, "www", CARD_FILENAME)):
        _LOGGER.warning("Karten-Datei %s nicht gefunden", CARD_FILENAME)
        return
    await _async_ensure_lovelace_resource(hass)


def _resources(hass: HomeAssistant):
    lovelace = hass.data.get("lovelace")
    if lovelace is None:
        return None
    resources = getattr(lovelace, "resources", None)
    if resources is None and isinstance(lovelace, dict):
        resources = lovelace.get("resources")
    return resources


async def _async_ensure_lovelace_resource(hass: HomeAssistant) -> None:
    """Traegt die Karte einmalig ein; ein vorhandener Eintrag bekommt die neue Version.

    Bewusst kein ``add_extra_js_url()`` zusaetzlich: ein doppelter Ladeweg laesst
    die Karte stumm scheitern.
    """
    versioned_url = f"{CARD_URL}?v={VERSION}"
    resources = _resources(hass)
    if resources is None:
        return
    if getattr(resources, "store", None) is None:
        _LOGGER.info("Lovelace laeuft im YAML-Modus. Bitte '%s' als Modul-Ressource eintragen", versioned_url)
        return
    if not getattr(resources, "loaded", False):
        await resources.async_load()
        resources.loaded = True
    for item in resources.async_items():
        url = str(item.get("url", ""))
        if url.split("?")[0] != CARD_URL:
            continue
        if url != versioned_url:
            await resources.async_update_item(item["id"], {"url": versioned_url})
        return
    await resources.async_create_item({"res_type": "module", "url": versioned_url})


async def _async_remove_lovelace_resource(hass: HomeAssistant) -> None:
    try:
        resources = _resources(hass)
        if resources is None or getattr(resources, "store", None) is None:
            return
        if not getattr(resources, "loaded", False):
            await resources.async_load()
            resources.loaded = True
        for item in list(resources.async_items()):
            if str(item.get("url", "")).split("?")[0] == CARD_URL:
                await resources.async_delete_item(item["id"])
    except Exception:  # noqa: BLE001 - reines Aufraeumen
        _LOGGER.debug("Lovelace-Ressource konnte nicht entfernt werden", exc_info=True)
