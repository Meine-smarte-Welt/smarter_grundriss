| [🇩🇪<br>**Deutsch**](README.md) | [🇬🇧<br>**English**](README.en.md) | 🇳🇱<br>**Nederlands** |
|:-:|:-:|:-:|

[![Abonneer op YouTube](https://img.shields.io/badge/YouTube-Abonneren-FF0000?logo=youtube&logoColor=white)](https://www.youtube.com/@meinesmartewelt?sub_confirmation=1)
[![Facebook](https://img.shields.io/badge/Facebook-Volgen-1877F2?logo=facebook&logoColor=white)](https://www.facebook.com/meinesmartewelt)
[![Instagram](https://img.shields.io/badge/Instagram-Volgen-E4405F?logo=instagram&logoColor=white)](https://www.instagram.com/meinesmartewelt)
[![TikTok](https://img.shields.io/badge/TikTok-Volgen-000000?logo=tiktok&logoColor=white)](https://www.tiktok.com/@meinesmartewelt)
[![Blog](https://img.shields.io/badge/Blog-Lezen-3b6642)](https://meinesmartewelt.de)
[![Steunen](https://img.shields.io/badge/Steunen-Linktree-ed8c2a)](https://meinesmartewelt.de/linktree)

![Smarter Grundriss](docs/images/banner.png)

# Smarter Grundriss (Slimme plattegrond)

📖 **Blogartikel en video:** volgen op [meinesmartewelt.de](https://meinesmartewelt.de) (Duits).

> Dit is een verkorte versie. De volledige documentatie is de [Duitse README](README.md).

Smarter Grundriss toont je huis als levende plattegrond op het dashboard. Elke verdieping uit Home Assistant wordt een tabblad, elke ruimte een tegel met een isometrische ruimtefoto. Lampen schijnen in hun kleur, ruimtes zonder licht worden donker, open ramen kleuren oranje, rook- en watermelders laten de ruimte rood pulseren en boven terras en balkon trekt het actuele weer. Niets te tekenen: verdiepingen, ruimtes en apparaten komen rechtstreeks uit Home Assistant.

> **Alles experimenteel.** 0.2.0 is getest met verzonnen testgegevens in de browser en in de testomgeving van Home Assistant, nog niet in een echte installatie. Feedback helpt: ga met de muis over „Experimenteel” of tik erop, dan ✓ of ✕.

## Functies

- **Verdiepingen en ruimtes aanmaken in de kaart** (Instellingen → „Verdiepingen en ruimtes”, ook in de kaarteditor): aanmaken, hernoemen, verplaatsen en verwijderen, ruimtefoto uit de galerij of zelf uploaden.
- **Verdiepingen als tabbladen**, ruimtes zonder verdieping onder „Overige ruimtes”; elk tabblad is in de kaarteditor te verbergen.
- **Overzicht** van alle verdiepingen met ruimtefoto's, lampen aan, open ramen, gemiddelde temperatuur en waarschuwingen.
- **Ruimtefoto's** op naam (woonkamer, slaapkamer, keuken, kantoor, technische ruimte, dakterras, lege ruimte); een foto bij de ruimte of een eigen afbeelding (`/local/…`) gaat voor.
- **Licht live** in lampkleur en helderheid, donkere ruimtes bij licht uit.
- **Symbolen**: tikken schakelt, vasthouden opent het Home Assistant-venster; beheerders slepen symbolen naar hun plek.
- **Ruimtevenster** met alle apparaten, **weer** boven buitenruimtes, **waarschuwingen** voor rook, water, gas en raam open bij regen, **statuschips** als filter.
- Duits, Engels, Nederlands. Gratis, lokaal, geen account, geen cloud, geen betaalde functies.

## Installatie

1. HACS → Integraties → ⋮ → Aangepaste repositories → `https://github.com/Meine-smarte-Welt/smarter_grundriss`, categorie „Integratie”. Installeren en Home Assistant herstarten.
2. Instellingen → Apparaten & diensten → Integratie toevoegen → „Smarter Grundriss”.
3. Kaart toevoegen:

```yaml
type: custom:smarter-grundriss-card
```

## Privacy

Alles blijft in je Home Assistant, behalve de versiecontrole bij `api.github.com` (uit te schakelen). Het feedbackvenster laadt `https://feedback.meinesmartewelt.de/` pas na een klik en verstuurt pas na „Versturen”. Namen, entiteit-ID's en adressen worden nooit verstuurd. Persoonlijke hulp: [meinesmartewelt.de/meine-tickets](https://meinesmartewelt.de/meine-tickets).

## Bekende beperkingen

Nog niet getest in een echte installatie. Geen 3D en geen tekentool. Zes ingebouwde ruimtefoto's plus een lege ruimte. Nederlandse teksten zijn niet door moedertaalsprekers gecontroleerd.

## Versiegeschiedenis

| Versie | Wijzigingen |
|---|---|
| **0.2.0** | Verdiepingen en ruimtes aanmaken, hernoemen, verplaatsen en verwijderen in de kaart en de kaarteditor; ruimtefoto uit galerij of uploaden. Experimenteel. |
| **0.1.0** | Eerste versie (niet uitgebracht). |

## Licentie

MIT, zie [LICENSE](LICENSE).
