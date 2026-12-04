# Hand of Kull

- **Type:** Relic
- **ID:** `r_hand_of_kull`
- **Listed in:** [Relics](https://www.stnewhorizons.org/ai/relics/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=relics&select=r_hand_of_kull](https://www.stnewhorizons.org/economy.html?tab=relics&select=r_hand_of_kull)

## Description

Collection: Weapons and Armor

Category: Melee Weapons

Origin: Qo'noSQo'noSBeta Quadrant

Description: The Hand of Kull is a Klingon hand-held weapon, once wielded by the legendary warrior Kull. During the battle against Kinaan the Foul, Kull lost his left hand when slaying the tyrant.

## Stats

- **Activation Duration:** 600
- **Score:** 100 (victory score)
- **Icon:** `r_hand_of_kull`
- **Portrait:** `GFX_relic_hand_of_kull`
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
  - +0.05 Army Morale

## Active Effect (triggered effect when activated)

- *This relic has no active effect but can be granted to a Klingon house to boost their standing.*

## Possible (conditions to activate)

- **Not:** Has active modifier **Relic Activation Cooldown**

## AI weight (how much the AI wants to activate it)

- Base priority: 0

---

[Relics index](https://www.stnewhorizons.org/ai/relics/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
