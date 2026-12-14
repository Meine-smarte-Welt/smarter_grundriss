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

Smarter Grundriss toont je huis als levende plattegrond op het dashboard. Elke verdieping uit Home Assistant wordt een tabblad, en de kaart tekent die zelf in isometrische weergave: witte wanden, houten vloeren, meubels, deuren en ramen, aangesneden voorwanden. Lampen schijnen in hun kleur, ruimtes zonder licht worden donker, open ramen kleuren oranje, rook- en watermelders laten de ruimte rood pulseren en boven terras en balkon trekt het actuele weer. Niets te tekenen: de kaart rangschikt en richt de ruimtes automatisch in, met de plattegrond-editor rangschik je ze zelf.

> **Alles experimenteel.** 0.5.0 is getest met verzonnen testgegevens in de browser en in de testomgeving van Home Assistant, nog niet in een echte installatie. Feedback helpt: ga met de muis over „Experimenteel” of tik erop, dan ✓ of ✕.

## Functies

- **Isometrische verdiepingen**, door de kaart zelf getekend: ruimtes op schaal naast elkaar, hoge achterwanden met ramen, lage voorwanden, deuren, vloeren van hout, tegels, beton, vlonder of tapijt en 28 meubelstukken. Geen foto's, geen afbeeldingsbestanden.
- **Plattegrond-editor** („Bewerken” bij een verdieping, Instellingen → „Plattegrond bewerken” of de kaarteditor): ruimtes slepen (klikken vast aan buren), grootte wijzigen, vloer kiezen, deuren en ramen plaatsen en aan sensoren koppelen, meubels toevoegen, draaien en kopiëren, apparaten plaatsen, met isometrisch voorbeeld.
- **Maten van ruimte en verdieping** (nieuw in 0.4.0): breedte, diepte en positie in meters (stappen van 5 cm) of aan de greep op elke rand slepen; de maten staan in de ruimte. Zonder selectie schaalt „Maten van de verdieping” de hele verdieping.
- **Ruimtes vrij tekenen** (nieuw in 0.5.0): met „Vorm vrij tekenen” tik je de hoeken van een ruimte aan, ook met schuine wanden (tot 32 hoeken). „Hoeken vrij bewerken” maakt van een rechthoek een veelhoek: hoeken slepen, het punt midden op een wand voegt een hoek toe, Del verwijdert de gekozen hoek. De kaart tekent schuine wanden met ramen en deuren.
- **Gekoppeld aan de ruimtes van Home Assistant** (nieuw in 0.4.0): in de editor de ruimte hernoemen, een andere ruimte koppelen, naar een andere verdieping verplaatsen, in Home Assistant openen of een bestaande ruimte van een andere verdieping in de plattegrond halen.
- **Automatische indeling** zolang er geen plattegrond is opgeslagen.
- **Verdiepingen en ruimtes aanmaken in de kaart** (Instellingen → „Verdiepingen en ruimtes”, ook in de kaarteditor).
- **Verdiepingen als tabbladen**, ruimtes zonder verdieping onder „Overige ruimtes”; elk tabblad is in de kaarteditor te verbergen.
- **Overzicht** van alle verdiepingen als kleine isometrische tekeningen met lampen aan, open ramen, gemiddelde temperatuur en waarschuwingen.
- **Licht live** in lampkleur en helderheid op de vloer, ledstrips aan de wand, donkere ruimtes bij licht uit, open ramen oranje.
- **Symbolen**: tikken schakelt, vasthouden opent het Home Assistant-venster.
- **Ruimtevenster** met tekening en alle apparaten, **weer** boven buitenruimtes, **waarschuwingen** voor rook, water, gas en raam open bij regen, **statuschips** als filter.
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

Nog niet getest in een echte installatie. Bij een andere verdiepingsmaat schalen alle ruimtes mee; meubels houden hun maat. Hernoemen of verplaatsen van een ruimte geldt meteen in Home Assistant, niet pas bij „Opslaan”. Schuine wanden alleen in de plattegrond, geen dakschuinten, één vaste kijkrichting. Bij vrij getekende ruimtes richt „Passend inrichten” in volgens de omsluitende rechthoek. Posities uit 0.2.0 worden niet overgenomen. Nederlandse teksten zijn niet door moedertaalsprekers gecontroleerd.

## Versiegeschiedenis

| Versie | Wijzigingen |
|---|---|
| **0.5.0** | Ruimtes vrij tekenen (veelhoeken met schuine wanden, tot 32 hoeken), hoeken slepen, toevoegen en verwijderen, wandlengtes en oppervlakte in de editor; de kaart tekent schuine wanden met ramen en deuren. Opgelost: „Opslaan” na alleen slepen. Experimenteel. |
| **0.4.0** | Maten van ruimtes achteraf wijzigen (velden en grepen aan elke rand, maten in de ruimte), maten van de hele verdieping wijzigen, ruimtes in de editor koppelen aan de ruimtes van Home Assistant (hernoemen, koppelen, verdieping wisselen, openen, bestaande ruimte ophalen). Experimenteel. |
| **0.3.0** | De kaart tekent de verdiepingen zelf isometrisch; plattegrond-editor; automatische indeling en inrichting; open ramen oranje, ledstrips aan de wand. Ruimtefoto's, galerij en upload verwijderd. Experimenteel. |
| **0.2.0** | Verdiepingen en ruimtes aanmaken, hernoemen, verplaatsen en verwijderen in de kaart en de kaarteditor; ruimtefoto uit galerij of uploaden. Experimenteel. |
| **0.1.0** | Eerste versie (niet uitgebracht). |

## Licentie

MIT, zie [LICENSE](LICENSE).
