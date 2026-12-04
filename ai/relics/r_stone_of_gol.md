# Stone of Gol

- **Type:** Relic
- **ID:** `r_stone_of_gol`
- **Listed in:** [Relics](https://www.stnewhorizons.org/ai/relics/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=relics&select=r_stone_of_gol](https://www.stnewhorizons.org/economy.html?tab=relics&select=r_stone_of_gol)

## Description

Collection: Weapons and Armor

Category: Psionic Weapons

Origin: Vulcan40 EridaniAlpha Quadrant

Description: The Stone of Gol is an ancient weapon conceived on Vulcan during the turbulent times before the Time of Awakening. It functioned as a psionic resonator which focused and amplified telepathic energy, specifically any violent thoughts and emotions many hold and then turned them back upon the person experiencing them.

It became useless to the Vulcans long ago as they began to follow the teachings of Surak.

## Stats

- **Activation Duration:** 3600
- **Cooldown after activation:** 3600 days (the active effect applies the modifier `relic_activation_cooldown` for this long)
- **Score:** 1000 (victory score)
- **Icon:** `r_stone_of_gol`
- **Portrait:** `GFX_relic_stone_of_gol`
- **File:** `STH_vulcan_relics.txt`

## Resources (activation cost and production)

- Category: Relics
- **Cost:**
  - +150 Unity
- **Produces:**
  - **Trigger:**
    - **Any one of:**
      - Species class is **Humanoid**
      - **Any Owned Pop Group:**
        - Species class is **Humanoid**
        - Has Citizenship Rights: **yes**
  - +10 Unity

## Active Effect (triggered effect when activated)

- *Utilise Stone of Gol.*
- *Relic Activation Cooldown: 3600*
- ***Behind the scenes:***
  - Apply modifier **"Relic Activation Cooldown"** for 3600 days
  - Apply modifier **"Utilise Stone of Gol."** for 3600 days

## Possible (conditions to activate)

- **Not:** Has active modifier **Relic Activation Cooldown**

## AI weight (how much the AI wants to activate it)

- Base priority: 10

---

[Relics index](https://www.stnewhorizons.org/ai/relics/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
