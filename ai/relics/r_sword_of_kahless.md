# Sword of Kahless

- **Type:** Relic
- **ID:** `r_sword_of_kahless`
- **Listed in:** [Relics](https://www.stnewhorizons.org/ai/relics/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=relics&select=r_sword_of_kahless](https://www.stnewhorizons.org/economy.html?tab=relics&select=r_sword_of_kahless)

## Description

Collection: Weapons and Armor

Category: Melee Weapons

Origin: Qo'noSQo'noSBeta Quadrant

Description: The first Bat'leth ever forged. It was designed and created by Kahless the Unforgettable and was dated to the 9th century AD. According to Klingon mythology, Kahless created the sword by dropping a lock of his hair into a river of lava from Kri'stak's summit, and then cooling the burning lock in the Lake of Lusor and forging it into a blade.

## Stats

- **Activation Duration:** 600
- **Cooldown after activation:** 3600 days (the active effect applies the modifier `relic_activation_cooldown` for this long)
- **Score:** 1000 (victory score)
- **Icon:** `r_klingon_sword_of_kahless`
- **Portrait:** `GFX_relic_klingon_sword_of_kahless`
- **File:** `STH_klingon_relics.txt`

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

## Modifiers (passive effect while owned)

- **Triggered Country Modifier:**
  - **Potential:**
    - **Any one of:**
      - Species class is **Humanoid**
      - **Any Owned Pop Group:**
        - Species class is **Humanoid**
        - Has Citizenship Rights: **yes**
  - +0.2 Army Morale

## Active Effect (triggered effect when activated)

- *Wield the Sword of Kahless and summon a great host of warriors.*
- Gain Trained Officers +2000
- *Relic Activation Cooldown: 3600*
- ***Behind the scenes:***
  - Apply modifier **"Relic Activation Cooldown"** for 3600 days

## Possible (conditions to activate)

- **Not:** Has active modifier **Relic Activation Cooldown**

## AI weight (how much the AI wants to activate it)

- Base priority: 100

---

[Relics index](https://www.stnewhorizons.org/ai/relics/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
