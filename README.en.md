| [🇩🇪<br>**Deutsch**](README.md) | 🇬🇧<br>**English** | [🇳🇱<br>**Nederlands**](README.nl.md) |
|:-:|:-:|:-:|

[![Subscribe on YouTube](https://img.shields.io/badge/YouTube-Subscribe-FF0000?logo=youtube&logoColor=white)](https://www.youtube.com/@meinesmartewelt?sub_confirmation=1)
[![Facebook](https://img.shields.io/badge/Facebook-Follow-1877F2?logo=facebook&logoColor=white)](https://www.facebook.com/meinesmartewelt)
[![Instagram](https://img.shields.io/badge/Instagram-Follow-E4405F?logo=instagram&logoColor=white)](https://www.instagram.com/meinesmartewelt)
[![TikTok](https://img.shields.io/badge/TikTok-Follow-000000?logo=tiktok&logoColor=white)](https://www.tiktok.com/@meinesmartewelt)
[![Blog](https://img.shields.io/badge/Blog-Read-3b6642)](https://meinesmartewelt.de)
[![Support](https://img.shields.io/badge/Support-Linktree-ed8c2a)](https://meinesmartewelt.de/linktree)

![Smarter Grundriss](docs/images/banner.png)

# Smarter Grundriss (Smart Floor Plan)

📖 **Blog post and video:** coming soon on [meinesmartewelt.de](https://meinesmartewelt.de) (German).

> This is a shortened version. The complete documentation is the [German README](README.md).

Smarter Grundriss shows your home as a living floor plan on the dashboard. Every floor from Home Assistant becomes a tab, every area a room tile with an isometric room picture. Lights glow in their colour, rooms without light go dark, open windows turn orange, smoke and water detectors make the room pulse red, and the current weather drifts over terraces and balconies. Nothing to draw: floors, areas and devices come straight from Home Assistant.

> **Everything experimental.** 0.2.0 was tested with invented test data in a browser and in the Home Assistant test environment, not yet on a real installation. Feedback helps: hover or tap “Experimental” in the card, then ✓ or ✕.

## Features

- **Create floors and rooms in the card** (Settings → “Floors and rooms”, also in the visual card editor): add, rename, move and delete floors and rooms, pick the room picture from a gallery or upload your own. These are Home Assistant's own floors and areas.
- **Floors as tabs**, sorted by level; areas without a floor under “Other rooms”. Each tab can be hidden in the card editor.
- **Overview** of all floors with room pictures, lights on, open windows, average temperature and alerts.
- **Room pictures**: living room, bedroom, kitchen, office, utility room, roof terrace and an empty room, chosen by the room name. An area picture from Home Assistant or your own picture (`/local/…`) takes precedence.
- **Live light**: glow in the lamp's colour and brightness, dark rooms when all lights are off.
- **Icons in the room**: tap toggles lights and switches, hold (0.5 s) or right-click opens the Home Assistant dialog. Administrators drag icons into place; positions are stored in Home Assistant.
- **Room window** with all devices of the area: switches, blinds ▲ ■ ▼, thermostat − / +, scenes, “All off”.
- **Weather** over outdoor areas (clouds, rain, snow, fog, thunderstorm, sun).
- **Alerts** for smoke, water, gas, CO and window open in the rain, with a jump to the room.
- **Status chips** that double as filters. 360 px without horizontal scrolling, light and dark, zoom, read-only mode for wall tablets.
- German, English, Dutch. Free, local, no account, no cloud, no paid features.

## Pictures

Pictures show 0.2.0 with invented test data.

| Overview | Ground floor with alert |
|---|---|
| ![Overview of all floors](docs/images/uebersicht.webp) | ![Ground floor: kitchen pulsing red](docs/images/erdgeschoss-warnung.webp) |
| **Room window** | **Phone, dark theme** |
| ![Room window of the living room](docs/images/raum-fenster.webp) | ![Upper floor on a phone](docs/images/handy-obergeschoss.webp) |

## Installation and setup

1. HACS → Integrations → ⋮ → Custom repositories → `https://github.com/Meine-smarte-Welt/smarter_grundriss`, category “Integration”. Install and restart Home Assistant.
2. Settings → Devices & services → Add integration → “Smarter Grundriss” → Submit.
3. Add the card “Smarter Grundriss” to a dashboard:

```yaml
type: custom:smarter-grundriss-card
```

Requirements: Home Assistant 2025.6 or newer, areas (ideally with floors). All card options are listed in the [German README](README.md#die-karte).

## Privacy

Everything stays in your Home Assistant except the version check at `api.github.com` (can be switched off). The feedback window loads `https://feedback.meinesmartewelt.de/` only after a click and sends only after “Submit”. Names, entity IDs and addresses are never sent. Individual help: [meinesmartewelt.de/meine-tickets](https://meinesmartewelt.de/meine-tickets).

## Known limitations

Not yet tested on a real installation. No 3D and no floor plan drawing: rooms are pictures in tiles. Only six built-in room pictures plus an empty room. Devices are still assigned to rooms in Home Assistant itself. Dutch texts are not reviewed by native speakers.

## Version history

| Version | Changes |
|---|---|
| **0.2.0** | Create, rename, move and delete floors and rooms in the card and the card editor; room picture from a gallery or upload. Experimental. |
| **0.1.0** | First version (not released). |

## License

MIT, see [LICENSE](LICENSE).
