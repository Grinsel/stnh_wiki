# The crashed remains of a Hero Ship

- **Type:** Relic
- **ID:** `r_veridian_ship_crash`
- **Listed in:** [Relics](https://www.stnewhorizons.org/ai/relics/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=relics&select=r_veridian_ship_crash](https://www.stnewhorizons.org/economy.html?tab=relics&select=r_veridian_ship_crash)

## Description

Collection: Starships

Category: Historical Vessels

Origin: EarthSolAlpha Quadrant

Description: The crashed remains of a hero ship from a battle over Veridian III.

## Stats

- **Activation Duration:** 2500
- **Cooldown after activation:** 2500 days (the active effect applies the modifier `relic_activation_cooldown` for this long)
- **Score:** 1000 (victory score)
- **Icon:** `r_entD`
- **Portrait:** `GFX_relic_entD`
- **File:** `STH_human_relics.txt`

## Resources (activation cost and production)

- Category: Relics
- **Cost:**
  - +25 Unity
- **Produces:**
  - **Trigger:**
    - **Any one of:**
      - Species class is **Humanoid**
      - **Any Owned Pop Group:**
        - Species class is **Humanoid**
        - Has Citizenship Rights: **yes**
  - +5 Unity

## Active Effect (triggered effect when activated)

- *Activate to remind all of the Federation the importance of First Contact Day.*
- ***Behind the scenes:***
  - Apply modifier **"Relic Activation Cooldown"** for 2500 days
- Trigger event [STH_relics_flavour.2170](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2170.md)

## Possible (conditions to activate)

- **Not:** Has active modifier **Relic Activation Cooldown**

## AI weight (how much the AI wants to activate it)

- Base priority: 10

---

[Relics index](https://www.stnewhorizons.org/ai/relics/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
