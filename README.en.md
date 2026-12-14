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

Smarter Grundriss shows your home as a living floor plan on the dashboard. Every floor from Home Assistant becomes a tab, and the card draws it itself in an isometric view: white walls, wooden floors, furniture, doors and windows, cut-away front walls. Lights glow in their colour, rooms without light go dark, open windows turn orange, smoke and water detectors make the room pulse red, and the current weather drifts over terraces and balconies. Nothing to draw: the card arranges and furnishes the rooms automatically, and the floor plan editor lets you arrange them yourself.

> **Everything experimental.** 0.5.0 was tested with invented test data in a browser and in the Home Assistant test environment, not yet on a real installation. Feedback helps: hover or tap “Experimental” in the card, then ✓ or ✕.

## Features

- **Isometric floors drawn by the card**: rooms side by side to scale, tall back walls with windows, low cut-away front walls, doors as openings, wood, tile, concrete, decking or carpet floors and 28 pieces of furniture. Outdoor areas get a glass railing. No photos, no image files.
- **Floor plan editor** (“Edit” on a floor tab, Settings → “Edit floor plan” or the card editor): drag rooms (they snap to neighbours), resize them, set the floor type, add doors and windows and link them to sensors, add, rotate and copy furniture, place devices. Isometric preview next to it. Stored in Home Assistant.
- **Room and floor dimensions** (new in 0.4.0): change a room's width, depth and position in metres (5 cm steps) or drag the handle on any edge; the size is shown inside the room. With nothing selected, “Floor size” scales the whole floor.
- **Draw rooms freely** (new in 0.5.0): “Draw shape freely” lets you tap the corners of a room, sloped walls included (up to 32 corners). “Edit corners freely” turns a rectangle into a polygon: drag corners, the dot in the middle of a wall adds one, Del removes the selected one. The card draws sloped walls with windows and doors.
- **Linked to Home Assistant areas** (new in 0.4.0): in the editor, rename the area, link the rectangle to another area, move the area to another floor, open it in Home Assistant, or pull an existing area from another floor into the plan.
- **Automatic layout**: without a saved plan, rooms are placed in rows, outdoor areas at the front, and furnished to match their name.
- **Create floors and rooms in the card** (Settings → “Floors and rooms”, also in the visual card editor). These are Home Assistant's own floors and areas.
- **Floors as tabs**, sorted by level; areas without a floor under “Other rooms”. Each tab can be hidden in the card editor.
- **Overview** of all floors as small isometric drawings with lights on, open windows, average temperature and alerts.
- **Live light**: glow in the lamp's colour and brightness on the floor, LED strips (name contains LED/strip) along the wall, dark rooms when all lights are off, open windows in orange.
- **Icons in the room**: tap toggles lights and switches, hold (0.5 s) or right-click opens the Home Assistant dialog.
- **Room window** with a drawing of the room and all devices of the area: switches, blinds ▲ ■ ▼, thermostat − / +, scenes, “All off”.
- **Weather** over outdoor areas (clouds, rain, snow, fog, thunderstorm, sun).
- **Alerts** for smoke, water, gas, CO and window open in the rain, with a jump to the room.
- **Status chips** that double as filters. 360 px without horizontal scrolling, light and dark, zoom, read-only mode for wall tablets.
- German, English, Dutch. Free, local, no account, no cloud, no paid features.

## Pictures

Pictures show 0.3.0 and the editor of 0.4.0 and 0.5.0 with invented test data.

| Overview | Ground floor with alert |
|---|---|
| ![Overview of all floors as isometric drawings](docs/images/uebersicht.webp) | ![Ground floor: kitchen pulsing red](docs/images/erdgeschoss-warnung.webp) |
| **Floor plan editor** | **Phone, dark theme** |
| ![Floor plan editor with grid, furniture and preview](docs/images/editor.webp) | ![Upper floor on a phone](docs/images/handy-obergeschoss.webp) |
| **Room drawn freely (0.5.0)** | |
| ![Living room with a sloped wall, corners and wall lengths in the editor](docs/images/freie-form.webp) | |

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

Not yet tested on a real installation. Changing the floor size scales all rooms proportionally; furniture keeps its size. Renaming or moving an area takes effect in Home Assistant immediately, not only on “Save”. Sloped walls only in the floor plan, no sloped roofs, one fixed viewing direction. In freely drawn rooms “Furnish to match” uses the bounding rectangle. Overlapping rooms look untidy (the editor marks them red). Positions from 0.2.0 (percent on the photos) are not carried over. Devices are still assigned to rooms in Home Assistant itself. Dutch texts are not reviewed by native speakers.

## Version history

| Version | Changes |
|---|---|
| **0.5.0** | Draw rooms freely (polygons with sloped walls, up to 32 corners), drag, add and delete corners, wall lengths and area in the editor; the card draws sloped walls with windows and doors. Fixed: “Save” after only dragging. Experimental. |
| **0.4.0** | Change room dimensions afterwards (fields and handles on every edge, size shown in the room), change the size of the whole floor, link rooms in the editor with Home Assistant areas (rename, link, change floor, open, pull in an existing area). Experimental. |
| **0.3.0** | The card draws the floors itself in isometric view; floor plan editor; automatic layout and furniture; open windows in orange, LED strips on the wall. Room photos, gallery and picture upload removed. Experimental. |
| **0.2.0** | Create, rename, move and delete floors and rooms in the card and the card editor; room picture from a gallery or upload (removed in 0.3.0). Experimental. |
| **0.1.0** | First version (not released). |

## License

MIT, see [LICENSE](LICENSE).
