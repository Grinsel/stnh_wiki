# Sabak's Armour

- **Type:** Relic
- **ID:** `r_sabaks_armour`
- **Listed in:** [Relics](https://www.stnewhorizons.org/ai/relics/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=relics&select=r_sabaks_armour](https://www.stnewhorizons.org/economy.html?tab=relics&select=r_sabaks_armour)

## Description

Collection: Weapons and Armor

Category: Personal Armor

Origin: Qo'noSQo'noSBeta Quadrant

Description: Sabak's armour is a highly revered artifact from the history of the Klingon civilization, based on the storied exploits of Sabak who held the pass of Gri'mash against a thousand enemies.

## Stats

- **Activation Duration:** 600
- **Score:** 100 (victory score)
- **Icon:** `r_sabaks_armour`
- **Portrait:** `GFX_relic_sabaks_armour`
- **File:** `STH_klingon_relics.txt`

## Resources (activation cost and production)

- Category: Relics
- **Produces:**
  - **Trigger:**
    - **Not:** Species class is **Humanoid**
  - +5 Society Research

## Modifiers (passive effect while owned)

- **Triggered Country Modifier:**
  - **Potential:**
    - **Any one of:**
      - Species class is **Humanoid**
      - **Any Owned Pop Group:**
        - Species class is **Humanoid**
        - Has Citizenship Rights: **yes**
  - +10% Army Defense Health Mult

## Active Effect (triggered effect when activated)

- *This relic has no active effect but can be granted to a Klingon house to boost their standing.*

## Possible (conditions to activate)

- **Not:** Has active modifier **Relic Activation Cooldown**

## AI weight (how much the AI wants to activate it)

- Base priority: 0

---

[Relics index](https://www.stnewhorizons.org/ai/relics/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
