# SHA256 (Inhalt ab Zeile 2, d.h. dieser Datei ohne diese erste Zeile): e0f6356013f575f71f25496cdf1232ef971a82f6420700d94ceec96163d95f64
"""Datenhaltung: Raumanordnung, Versionspruefung und Benachrichtigung der Karten."""

from __future__ import annotations

from collections.abc import Callable
from datetime import timedelta
import logging
from typing import Any

import aiohttp

from homeassistant.core import CALLBACK_TYPE, HomeAssistant, callback
from homeassistant.helpers.aiohttp_client import async_get_clientsession
from homeassistant.helpers.event import async_track_time_interval
from homeassistant.helpers.storage import Store
from homeassistant.util import dt as dt_util

from .const import (
    GITHUB_REPO,
    SAVE_DELAY,
    STORAGE_KEY,
    STORAGE_VERSION,
    UPDATE_INTERVAL_HOURS,
    VERSION,
)
from .layout import clean_layout, clean_plan, clean_room
from .updates import build_version_info, parse_release, parse_release_list

_LOGGER = logging.getLogger(__name__)


class GrundrissManager:
    """Haelt die Anordnung und den Versionsstand und meldet Aenderungen an die Karten."""

    def __init__(self, hass: HomeAssistant, check_updates: bool) -> None:
        self.hass = hass
        self._store: Store[dict[str, Any]] = Store(hass, STORAGE_VERSION, STORAGE_KEY)
        self.layout: dict[str, Any] = {"rooms": {}, "plans": {}}
        self._check_updates = check_updates
        self._release: dict[str, str] | None = None
        self._checked: str | None = None
        self._check_failed = False
        self._listeners: set[Callable[[dict[str, Any]], None]] = set()
        self._unsub_timer: CALLBACK_TYPE | None = None

    async def async_load(self) -> None:
        """Laedt die gespeicherte Anordnung; defekte Daten werden verworfen."""
        stored = await self._store.async_load()
        if stored:
            try:
                self.layout = clean_layout(stored)
            except ValueError:
                _LOGGER.warning("Gespeicherte Raumanordnung ist ungueltig und wird ignoriert")
        if self._check_updates:
            self.hass.async_create_background_task(self.async_check_update(), "smarter_grundriss_update")
            self._unsub_timer = async_track_time_interval(
                self.hass, self._async_timer, timedelta(hours=UPDATE_INTERVAL_HOURS)
            )

    async def _async_timer(self, _now: Any) -> None:
        await self.async_check_update()

    @callback
    def async_unload(self) -> None:
        if self._unsub_timer:
            self._unsub_timer()
            self._unsub_timer = None
        self._listeners.clear()

    # ------------------------------------------------------------------ Daten

    @property
    def version_info(self) -> dict[str, Any]:
        info = build_version_info(VERSION, self._release, self._checked)
        info["check_failed"] = self._check_failed
        info["check_enabled"] = self._check_updates
        return info

    def snapshot(self) -> dict[str, Any]:
        return {"version": self.version_info, "layout": self.layout}

    @callback
    def async_subscribe(self, listener: Callable[[dict[str, Any]], None]) -> CALLBACK_TYPE:
        self._listeners.add(listener)

        @callback
        def _remove() -> None:
            self._listeners.discard(listener)

        return _remove

    @callback
    def _notify(self) -> None:
        data = self.snapshot()
        for listener in list(self._listeners):
            try:
                listener(data)
            except Exception:  # noqa: BLE001 - eine defekte Verbindung darf die anderen nicht stoeren
                _LOGGER.debug("Karte konnte nicht benachrichtigt werden", exc_info=True)

    # --------------------------------------------------------------- Anordnung

    @callback
    def async_set_room(self, area_id: str, room: dict[str, Any] | None) -> None:
        """Setzt die Angaben eines Raums (``None`` = auf Standard zuruecksetzen)."""
        rooms = dict(self.layout.get("rooms", {}))
        cleaned = clean_room(room) if room is not None else {}
        if cleaned:
            rooms[area_id] = cleaned
        else:
            rooms.pop(area_id, None)
        self.layout = clean_layout({"rooms": rooms, "plans": self.layout.get("plans", {})})
        self._store.async_delay_save(lambda: self.layout, SAVE_DELAY)
        self._notify()

    @callback
    def async_set_plan(self, floor_id: str, plan: dict[str, Any] | None) -> None:
        """Speichert den Grundriss einer Etage (``None`` = automatisch anordnen)."""
        plans = dict(self.layout.get("plans", {}))
        if plan is None:
            plans.pop(floor_id, None)
        else:
            plans[floor_id] = clean_plan(plan)
        self.layout = clean_layout({"rooms": self.layout.get("rooms", {}), "plans": plans})
        self._store.async_delay_save(lambda: self.layout, SAVE_DELAY)
        self._notify()

    # ----------------------------------------------------------------- Version

    async def async_check_update(self) -> dict[str, Any]:
        """Fragt GitHub nach der neuesten Version (Release, sonst hoechstes Tag)."""
        session = async_get_clientsession(self.hass)
        headers = {"Accept": "application/vnd.github+json", "User-Agent": "smarter-grundriss"}
        timeout = aiohttp.ClientTimeout(total=15)
        release: dict[str, str] | None = None
        failed = False
        try:
            async with session.get(
                f"https://api.github.com/repos/{GITHUB_REPO}/releases/latest", headers=headers, timeout=timeout
            ) as resp:
                if resp.status == 200:
                    release = parse_release(await resp.json())
                elif resp.status != 404:
                    failed = True
            if release is None and not failed:
                async with session.get(
                    f"https://api.github.com/repos/{GITHUB_REPO}/releases?per_page=20", headers=headers, timeout=timeout
                ) as resp:
                    if resp.status == 200:
                        release = parse_release_list(await resp.json(), include_prereleases=False)
                    elif resp.status != 404:
                        failed = True
        except (aiohttp.ClientError, TimeoutError, ValueError):
            failed = True
        self._check_failed = failed
        if not failed:
            self._release = release
        self._checked = dt_util.utcnow().isoformat()
        self._notify()
        return self.version_info
