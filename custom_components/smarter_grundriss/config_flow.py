# SHA256 (Inhalt ab Zeile 2, d.h. dieser Datei ohne diese erste Zeile): fab6490455290264c638a0e1b846c6a4a6f7b9c321ceb28940c51c909f38c3b3
"""Einrichtung und Optionen fuer Smarter Grundriss."""

from __future__ import annotations

from typing import Any

import voluptuous as vol

from homeassistant.config_entries import ConfigEntry, ConfigFlow, ConfigFlowResult, OptionsFlowWithReload
from homeassistant.core import callback

from .const import (
    CONF_CHECK_UPDATES,
    DEFAULT_CHECK_UPDATES,
    DOMAIN,
    FEEDBACK_URL,
    NAME,
    SUPPORT_URL,
    VERSION,
    YOUTUBE_SUB_URL,
)
from .updates import is_newer

SUPPORT_PLACEHOLDERS = {"youtube_url": YOUTUBE_SUB_URL, "support_url": SUPPORT_URL}


class GrundrissConfigFlow(ConfigFlow, domain=DOMAIN):
    """Einrichtung ohne Angaben: Geschosse und Raeume kommen aus Home Assistant."""

    VERSION = 1

    async def async_step_user(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        if self._async_current_entries():
            return self.async_abort(reason="single_instance_allowed")
        if user_input is not None:
            return self.async_create_entry(title=NAME, data={})
        return self.async_show_form(step_id="user", data_schema=vol.Schema({}), description_placeholders=SUPPORT_PLACEHOLDERS)

    @staticmethod
    @callback
    def async_get_options_flow(config_entry: ConfigEntry) -> GrundrissOptionsFlow:
        return GrundrissOptionsFlow()


class GrundrissOptionsFlow(OptionsFlowWithReload):
    """Optionen mit Version, Update-Hinweis und Rueckmeldeseite."""

    async def async_step_init(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        if user_input is not None:
            return self.async_create_entry(data=user_input)
        options = self.config_entry.options
        manager = getattr(self.config_entry, "runtime_data", None)
        info = manager.version_info if manager else {}
        latest = info.get("latest")
        update_info = f" · ⬆ v{latest}" if latest and is_newer(latest, VERSION) else ""
        schema = vol.Schema(
            {vol.Optional(CONF_CHECK_UPDATES, default=options.get(CONF_CHECK_UPDATES, DEFAULT_CHECK_UPDATES)): bool}
        )
        return self.async_show_form(
            step_id="init",
            data_schema=schema,
            description_placeholders={
                "version": VERSION,
                "update_info": update_info,
                "feedback_url": FEEDBACK_URL,
                **SUPPORT_PLACEHOLDERS,
            },
        )
