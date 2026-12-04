# Zefram Cochrane's Shotgun

- **Type:** Relic
- **ID:** `r_zefram_shotgun`
- **Listed in:** [Relics](https://www.stnewhorizons.org/ai/relics/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=relics&select=r_zefram_shotgun](https://www.stnewhorizons.org/economy.html?tab=relics&select=r_zefram_shotgun)

## Description

Collection: Weapons and Armor

Category: Ranged Weapons

Origin: Mirror Universe TerraSolAlpha Quadrant

Description: Zefram Cochrane used this very shotgun to kill the first Vulcan who set foot on the planet Earth in 2063, beginning the Terran Empire's advance across the Alpha and Beta Quadrants. It still holds a special place in every Terran's heart, as well as serving as a reminder of Terran rule to the alien species who have been subjugated by it.

## Stats

- **Activation Duration:** 3600
- **Cooldown after activation:** 3600 days (the active effect applies the modifier `relic_activation_cooldown` for this long)
- **Score:** 500 (victory score)
- **Icon:** `r_zefram_shotgun`
- **Portrait:** `GFX_relic_zefram_shotgun`
- **File:** `STH_mirror_relics.txt`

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

- *Use the Shotgun as a symbol of power.*
- Large Scaling Unity Reward: **yes**
- ***Behind the scenes:***
  - Apply modifier **"Relic Activation Cooldown"** for 3600 days

## Possible (conditions to activate)

- **Not:** Has active modifier **Relic Activation Cooldown**

## AI weight (how much the AI wants to activate it)

- Base priority: 10

---

[Relics index](https://www.stnewhorizons.org/ai/relics/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
