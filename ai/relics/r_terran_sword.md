# Terran Sword of State

- **Type:** Relic
- **ID:** `r_terran_sword`
- **Listed in:** [Relics](https://www.stnewhorizons.org/ai/relics/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=relics&select=r_terran_sword](https://www.stnewhorizons.org/economy.html?tab=relics&select=r_terran_sword)

## Description

Collection: Weapons and Armor

Category: Melee Weapons

Origin: Mirror Universe TerraSolAlpha Quadrant

Description: The Terran Sword of State is part of the Regalia of some of the Terran Emperors, symbolising the power of the wielder to use the might of the state against its enemies.

## Stats

- **Activation Duration:** 3600
- **Cooldown after activation:** 3600 days (the active effect applies the modifier `relic_activation_cooldown` for this long)
- **Score:** 500 (victory score)
- **Icon:** `r_terran_sword`
- **Portrait:** `GFX_relic_terran_sword`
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

- *Wield the Sword of the Empire.*
- Large Scaling Crew Reward: **yes**
- ***Behind the scenes:***
  - Apply modifier **"Relic Activation Cooldown"** for 3600 days

## Possible (conditions to activate)

- **Not:** Has active modifier **Relic Activation Cooldown**

## AI weight (how much the AI wants to activate it)

- Base priority: 10

---

[Relics index](https://www.stnewhorizons.org/ai/relics/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
