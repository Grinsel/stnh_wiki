# Programme of the Moriarty character

- **Type:** Relic
- **ID:** `r_hologram_bottle`
- **Listed in:** [Relics](https://www.stnewhorizons.org/ai/relics/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=relics&select=r_hologram_bottle](https://www.stnewhorizons.org/economy.html?tab=relics&select=r_hologram_bottle)

## Description

Collection: Cultural Artifacts

Category: Holograms

Origin: EarthSolAlpha Quadrant

Description: An entire holographic universe designed as a containment device for Moriarty, a genius level rogue hologram.

## Stats

- **Activation Duration:** 1800
- **Cooldown after activation:** 3600 days (the active effect applies the modifier `relic_activation_cooldown` for this long)
- **Score:** 500 (victory score)
- **Icon:** `r_moriarty`
- **Portrait:** `GFX_relic_moriarty`
- **File:** `STH_monster_relics.txt`

## Resources (activation cost and production)

- Category: Relics
- **Cost:**
  - +25 Unity

## Modifiers (passive effect while owned)

- **Triggered Country Modifier:**
  - **Potential:**
    - *Always*
  - +5% Country Physics Tech Research Speed
  - +5% Country Engineering Tech Research Speed

## Active Effect (triggered effect when activated)

- *Utilise Holographic Genius.*
- ***Behind the scenes:***
  - Apply modifier **"Relic Activation Cooldown"** for 3600 days
- Trigger event [STH_technology.1510](https://www.stnewhorizons.org/ai/events/STH_technology.1510.md)

## Possible (conditions to activate)

- **Not:** Has active modifier **Relic Activation Cooldown**

## AI weight (how much the AI wants to activate it)

- Base priority: 10

---

[Relics index](https://www.stnewhorizons.org/ai/relics/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
