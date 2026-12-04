# Gomtuu

- **Type:** Relic
- **ID:** `r_gomtuu`
- **Listed in:** [Relics](https://www.stnewhorizons.org/ai/relics/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=relics&select=r_gomtuu](https://www.stnewhorizons.org/economy.html?tab=relics&select=r_gomtuu)

## Description

Collection: Space Debris

Category: Monster Fragment

Origin: Extragalactic

Description: Dissected hull of the space creature Gomtuu.

## Stats

- **Activation Duration:** 600
- **Cooldown after activation:** 3600 days (the active effect applies the modifier `relic_activation_cooldown` for this long)
- **Score:** 400 (victory score)
- **Icon:** `r_gomtuu`
- **Portrait:** `GFX_relic_gomtuu`
- **File:** `STH_monster_relics.txt`

## Resources (activation cost and production)

- Category: Relics
- **Cost:**
  - +100 Unity

## Modifiers (passive effect while owned)

- **Triggered Country Modifier:**
  - **Potential:**
    - *Always*
  - +10 Base Energy Production

## Active Effect (triggered effect when activated)

- *Speak to Gomtuu.*
- ***Behind the scenes:***
  - Apply modifier **"Relic Activation Cooldown"** for 3600 days
  - Trigger event [STH_relics_flavour.2107](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2107.md)

## Possible (conditions to activate)

- **Not:** Has active modifier **Relic Activation Cooldown**

## AI weight (how much the AI wants to activate it)

- Base priority: 100

---

[Relics index](https://www.stnewhorizons.org/ai/relics/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
