# Singing Hologram

- **Type:** Relic
- **ID:** `r_singing_doctor`
- **Listed in:** [Relics](https://www.stnewhorizons.org/ai/relics/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=relics&select=r_singing_doctor](https://www.stnewhorizons.org/economy.html?tab=relics&select=r_singing_doctor)

## Description

Collection: Cultural Artifacts

Category: Holograms

Origin: EarthSolAlpha Quadrant

Description: This semi-sentient hologram, discovered while researching holographic technology, has a great love of performing opera.

## Stats

- **Activation Duration:** 3600
- **Cooldown after activation:** 3600 days (the active effect applies the modifier `relic_activation_cooldown` for this long)
- **Score:** 25 (victory score)
- **Icon:** `r_singing_doctor`
- **Portrait:** `GFX_relic_singing_doctor`
- **File:** `STH_monster_relics.txt`

## Resources (activation cost and production)

- Category: Relics
- **Cost:**
  - +25 Unity

## Modifiers (passive effect while owned)

- **Triggered Country Modifier:**
  - **Potential:**
    - *Always*
  - +1% Country Physics Tech Research Speed

## Active Effect (triggered effect when activated)

- *Sing us a song, hologram. Sing us a song tonight.*
- ***Behind the scenes:***
  - Apply modifier **"Relic Activation Cooldown"** for 3600 days
- Trigger event [STH_technology.1502](https://www.stnewhorizons.org/ai/events/STH_technology.1502.md)

## Possible (conditions to activate)

- **Not:** Has active modifier **Relic Activation Cooldown**

## AI weight (how much the AI wants to activate it)

- Base priority: 10

---

[Relics index](https://www.stnewhorizons.org/ai/relics/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
